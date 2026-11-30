import { beforeAll, describe, expect, it } from "vitest";
import { catalogs, loadNamespace } from "../../../shared/i18n/catalogs";
import { createFormatters } from "../../../shared/i18n/format";
import { resolveEntry } from "../../../shared/i18n/translate";
import type { TFunction } from "../../../shared/i18n/types";
import { gatheringDetails, type GatheringDetail } from "../data";
import {
  buildStoryContentFromDetail,
  isStoryShareable,
} from "./storyContentFromDetail";

/** A real (English) `t`, resolved against the shipped gatherings catalog. The
 *  namespace loads lazily, so `beforeAll` swaps the real catalog in. */
let gatheringsCatalog = catalogs.en.gatherings;
beforeAll(async () => {
  gatheringsCatalog = await loadNamespace("en", "gatherings");
});

const t: TFunction = (key, options) => {
  const path = key.startsWith("gatherings:")
    ? key.slice("gatherings:".length)
    : key;
  return resolveEntry(gatheringsCatalog, path, "en", options) ?? key;
};
const fmt = createFormatters("en");
const DISPLAY_URL = "queerpulse.example/g/supper-club-12";

function demoEvent(): GatheringDetail {
  const event = gatheringDetails["supper-club-12"];
  if (!event) {
    throw new Error(
      "Demo event supper-club-12 is missing from gatheringDetails",
    );
  }
  return event;
}

function eventWith(overrides: Partial<GatheringDetail>): GatheringDetail {
  return { ...demoEvent(), ...overrides };
}

function contentFor(overrides: Partial<GatheringDetail>) {
  return buildStoryContentFromDetail(eventWith(overrides), {
    t,
    fmt,
    displayUrl: DISPLAY_URL,
  });
}

describe("buildStoryContentFromDetail", () => {
  it("prints the day and time on the event's own clock", () => {
    const date = new Date("2026-12-05T23:30:00Z");
    const inNewYork = contentFor({ date, timezone: "America/New_York" });
    expect(inNewYork.dayNumber).toBe("5");
    expect(inNewYork.monthAndTime).toContain("18:30");
    const inLisbon = contentFor({ date, timezone: "Europe/Lisbon" });
    expect(inLisbon.dayNumber).toBe("5");
    expect(inLisbon.monthAndTime).toContain("23:30");
  });

  it("prints the weekday and month with a capital letter", () => {
    const content = contentFor({
      date: new Date("2026-12-05T23:30:00Z"),
      timezone: "Europe/Lisbon",
    });
    expect(content.weekday).toBe("Saturday");
    expect(content.monthAndTime.startsWith("December")).toBe(true);
  });

  it("reads Lisbon when the event names no place", () => {
    const content = contentFor({
      venue: null,
      venueListing: undefined,
      hood: "Other in Lisbon",
      neighbourhood: null,
    });
    expect(content.place).toBe(
      t("gatherings:create.v2.success.storyPlaceFallback"),
    );
  });

  it("reads Online for an online event", () => {
    expect(contentFor({ isOnline: true }).place).toBe("Online");
  });

  it("never prints the street address", () => {
    const gathering = eventWith({ address: "Rua do Benformoso 42" });
    const content = buildStoryContentFromDetail(gathering, {
      t,
      fmt,
      displayUrl: DISPLAY_URL,
    });
    expect(JSON.stringify(content)).not.toContain("Benformoso");
    expect(JSON.stringify(content)).not.toContain(gathering.host);
  });

  it("carries the cover url, or null without one", () => {
    const cover = "https://example.test/cover.jpg";
    expect(contentFor({ coverImageUrl: cover }).coverImageUrl).toBe(cover);
    expect(contentFor({ coverImageUrl: undefined }).coverImageUrl).toBeNull();
    expect(contentFor({ coverImageUrl: null }).coverImageUrl).toBeNull();
  });

  it("joins the spots and the host's cost words", () => {
    const content = contentFor({
      spots: { key: "gatherings:spots.seatsLeft", values: { count: 8 } },
      costKind: "fixed",
      cost: "10 EUR, clay and tea included",
    });
    expect(content.details).toBe(
      "8 seats left · 10 EUR, clay and tea included",
    );
  });

  it("reads Free for an event that costs nothing", () => {
    const content = contentFor({
      costKind: "free",
      cost: null,
      isFree: true,
    });
    expect(content.details.endsWith("Free")).toBe(true);
  });

  it("reads Free when only isFree says so", () => {
    const content = contentFor({
      costKind: undefined,
      cost: null,
      isFree: true,
    });
    expect(content.details.endsWith("Free")).toBe(true);
  });

  it("prints no cost part when the event states no cost", () => {
    const content = contentFor({
      spots: {
        key: "gatherings:spots.goingWithPrice",
        values: { count: 55, priceEur: 8 },
      },
      costKind: undefined,
      cost: null,
      isFree: undefined,
    });
    expect(content.details).toBe(`55 going · ${fmt.currency(8)}`);
  });

  it("keeps the cost words of a paid event", () => {
    const content = contentFor({
      spots: { key: "gatherings:spots.going", values: { count: 12 } },
      costKind: "fixed",
      cost: "12 EUR at the door",
      isFree: false,
    });
    expect(content.details).toBe("12 going · 12 EUR at the door");
  });

  it("prints Online once for an online event", () => {
    const content = contentFor({
      isOnline: true,
      spots: { key: "gatherings:spots.online" },
      costKind: "free",
      cost: null,
      isFree: true,
    });
    expect(content.place).toBe("Online");
    expect(content.details).toBe("Free");
  });
});

describe("isStoryShareable", () => {
  it.each([
    [{ visibility: "public" }, true, true],
    [{ visibility: undefined }, true, true],
    [{ visibility: "members" }, true, false],
    [{ visibility: "invite_only" }, true, false],
    [{ visibility: "public", isDraft: true }, true, false],
    [{ visibility: "public", cancelled: true }, true, false],
    [{ visibility: "public" }, false, false],
    [{ visibility: "members", viewerIsOrganizer: true }, true, true],
    [{ visibility: "invite_only", viewerIsOrganizer: true }, true, true],
    [{ visibility: "community", viewerIsOrganizer: true }, true, true],
    [{ visibility: "network", viewerIsOrganizer: true }, true, true],
    [
      { visibility: "invite_only", isDraft: true, viewerIsOrganizer: true },
      true,
      false,
    ],
    [
      { visibility: "invite_only", cancelled: true, viewerIsOrganizer: true },
      true,
      false,
    ],
    [{ visibility: "invite_only", viewerIsOrganizer: true }, false, false],
    [{ visibility: "invite_only", viewerIsOrganizer: false }, true, false],
  ] as const)(
    "%o with calendar %s gives %s",
    (fields, isCalendarAvailable, expected) => {
      expect(isStoryShareable(fields, isCalendarAvailable)).toBe(expected);
    },
  );
});
