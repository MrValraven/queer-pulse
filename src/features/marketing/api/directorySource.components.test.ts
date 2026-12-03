import { describe, expect, it } from "vitest";
import type { Formatters } from "../../../shared/i18n/format";
import { BUSINESS_COORDS, directionsHref } from "../businessCoords";
import { getPlace, type DirectoryPlace } from "../directoryPlaces";
import { MEMBERS_HERE } from "../directorySpace.data";
import { nearbyPlaces } from "../nearbyPlaces";
import type { DirectorySourceEnv } from "./directorySource";
import { createDemoDirectorySource } from "./directorySource.demo";
import { createHttpDirectorySource } from "./directorySource.http";

function sourceEnv(): DirectorySourceEnv {
  return {
    fmt: {} as Formatters,
    language: "en",
    viewer: { isLoggedIn: true, avatarUrl: null },
    readSubmittedListings: () => [],
  };
}

const demoSource = createDemoDirectorySource(sourceEnv());
const httpSource = createHttpDirectorySource(sourceEnv());

const pinnedSlug = "a-farinha";
const tablePin = BUSINESS_COORDS[pinnedSlug]!;

/** A fixture place with its stored pin removed, so only the demo table can
 *  place it. */
function unpinnedPlace(slug: string): DirectoryPlace {
  return { ...getPlace(slug)!, latitude: null, longitude: null };
}

const storedPin = { latitude: 38.7, longitude: -9.1 };

describe("placePin", () => {
  it("answers the stored pin on both sides", () => {
    const place = { ...unpinnedPlace(pinnedSlug), ...storedPin };
    expect(demoSource.placePin(place)).toEqual(storedPin);
    expect(httpSource.placePin(place)).toEqual(storedPin);
  });

  it("falls back to the hand-placed demo table in demo only", () => {
    const place = unpinnedPlace(pinnedSlug);
    expect(demoSource.placePin(place)).toEqual(tablePin);
    expect(httpSource.placePin(place)).toBeNull();
  });

  it("answers null on both sides when neither pin exists", () => {
    const place = { ...unpinnedPlace(pinnedSlug), slug: "no-such-slug" };
    expect(demoSource.placePin(place)).toBeNull();
    expect(httpSource.placePin(place)).toBeNull();
  });

  it("feeds directionsHref the same spot the map shows", () => {
    const place = unpinnedPlace(pinnedSlug);
    expect(directionsHref(place, demoSource.placePin(place))).toContain(
      `destination=${tablePin.latitude},${tablePin.longitude}`,
    );
    expect(directionsHref(place, httpSource.placePin(place))).toContain(
      `destination=${encodeURIComponent(place.address)}`,
    );
  });

  it("lets nearbyPlaces measure from the demo table and nothing in live", () => {
    const origin = unpinnedPlace(pinnedSlug);
    const candidates = Object.keys(BUSINESS_COORDS)
      .map((slug) => getPlace(slug))
      .filter((place): place is DirectoryPlace => place !== undefined)
      .map((place) => ({ ...place, latitude: null, longitude: null }));
    expect(nearbyPlaces(origin, candidates, httpSource.placePin)).toEqual([]);
    for (const neighbour of nearbyPlaces(
      origin,
      candidates,
      demoSource.placePin,
    )) {
      expect(BUSINESS_COORDS[neighbour.place.slug]).toBeDefined();
    }
  });
});

describe("membersHereLately", () => {
  it("answers the fabricated roster in demo", () => {
    expect(demoSource.membersHereLately(pinnedSlug)).toEqual(MEMBERS_HERE);
  });

  it("answers an empty roster in live, so no invented visitor shows", () => {
    expect(httpSource.membersHereLately(pinnedSlug)).toEqual([]);
  });
});

describe("component capabilities", () => {
  it("shows the filed claims links in live only", () => {
    expect(demoSource.capabilities.hasFiledClaimsPage).toBe(false);
    expect(httpSource.capabilities.hasFiledClaimsPage).toBe(true);
  });

  it("opens the admin listing editor link to every moderator in demo only", () => {
    expect(demoSource.capabilities.isListingEditorOpenToModerators).toBe(true);
    expect(httpSource.capabilities.isListingEditorOpenToModerators).toBe(false);
    expect(demoSource.capabilities.isListingFilingLocal).toBe(true);
    expect(httpSource.capabilities.isListingFilingLocal).toBe(false);
  });
});
