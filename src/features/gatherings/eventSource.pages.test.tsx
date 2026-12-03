import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import type { TFunction } from "../../shared/i18n/types";
import { memberProfiles } from "../members/data/memberProfiles";
import type { EventSource, EventSourceEnv } from "./api/eventSource";
import { createDemoEventSource } from "./api/eventSource.demo";
import { createHttpEventSource } from "./api/eventSource.http";
import type { EventHostDTO } from "./api/events.api";
import { EventSourceProvider } from "./api/useEventSource";
import { gatheringDetails, type GatheringDetail } from "./data";
import { CANCELLATION_REASON } from "./gatheringCancelled.data";
import { PHOTOS_TOTAL_COUNT, PICS } from "./gatheringPhotos.data";
import { RECAP_EVENT_TITLE } from "./gatheringRecap.data";
import { GatheringSharePlansButton } from "./GatheringSharePlansButton";
import { demoGoingAttendeesPreview } from "./GoingAttendeesPreview.data";
import { INITIAL_COHOSTS } from "./manageCohosts.data";

/**
 * The event page pieces read through the source port: the capabilities that
 * gate demo-only UI, the sidebar's host card, the collapsed "Who's going"
 * row, the static cancelled / recap / album stories and the co-host seed.
 * Demo answers from the mock registries; HTTP never reaches them.
 */

const translateKey: TFunction = (key) => key;

function newEnv(): EventSourceEnv {
  return { t: translateKey, queryClient: new QueryClient() };
}

const demoSource = createDemoEventSource(newEnv());
const httpSource = createHttpEventSource(newEnv());

/** A demo event whose mock host is a persona in the member registry. */
const demoGatheringWithPersonaHost = Object.values(gatheringDetails).find(
  (gathering) =>
    gathering.hostSlug !== "" &&
    memberProfiles[gathering.hostSlug] !== undefined,
)!;

describe("event page capabilities", () => {
  it("offers share plans and photo reports only over HTTP", () => {
    expect(demoSource.capabilities.hasSharePlans).toBe(false);
    expect(demoSource.capabilities.hasReportablePhotos).toBe(false);
    expect(httpSource.capabilities.hasSharePlans).toBe(true);
    expect(httpSource.capabilities.hasReportablePhotos).toBe(true);
  });
});

describe("hostCard", () => {
  it("demo answers the mock persona behind the host slug", () => {
    const member = memberProfiles[demoGatheringWithPersonaHost.hostSlug]!;
    expect(demoSource.hostCard(demoGatheringWithPersonaHost)).toEqual({
      slug: member.slug,
      first: member.first,
      last: member.last,
      initials: member.initials,
      tint: member.tint,
      photo: member.photo,
      role: member.role,
    });
  });

  it("HTTP builds the card from the detail's host fields alone", () => {
    const liveGathering = {
      ...demoGatheringWithPersonaHost,
      hostFirst: "Real",
      hostLast: "Host",
      hostAvatarUrl: null,
    } as GatheringDetail;
    expect(httpSource.hostCard(liveGathering)).toEqual({
      slug: demoGatheringWithPersonaHost.hostSlug,
      first: "Real",
      last: "Host",
      initials: "RH",
      tint: "plum",
      photo: undefined,
      role: "",
    });
  });

  it("HTTP answers null when the detail names no host, whatever the registry holds", () => {
    const liveGathering = {
      ...demoGatheringWithPersonaHost,
      hostFirst: undefined,
      hostLast: undefined,
    } as GatheringDetail;
    expect(httpSource.hostCard(liveGathering)).toBeNull();
  });
});

describe("goingPreviewSnapshot", () => {
  it("demo answers the derived preview, HTTP leaves it to the detail", () => {
    const gathering = demoGatheringWithPersonaHost;
    expect(demoSource.goingPreviewSnapshot(gathering)).toEqual(
      demoGoingAttendeesPreview(gathering),
    );
    expect(httpSource.goingPreviewSnapshot(gathering)).toBeUndefined();
  });
});

describe("static page stories", () => {
  it("demo answers each prototype from its mock file", () => {
    expect(demoSource.cancelledPrototype()?.reason).toBe(CANCELLATION_REASON);
    expect(demoSource.recapPrototype()?.title).toBe(RECAP_EVENT_TITLE);
    const album = demoSource.photoAlbumPrototype();
    expect(album?.totalCount).toBe(PHOTOS_TOTAL_COUNT);
    expect(album?.pics).toBe(PICS);
  });

  it("HTTP has no static story, so every page reads the real event", () => {
    expect(httpSource.cancelledPrototype()).toBeNull();
    expect(httpSource.recapPrototype()).toBeNull();
    expect(httpSource.photoAlbumPrototype()).toBeNull();
  });
});

describe("cohostSeed", () => {
  const cohosts: EventHostDTO[] = [
    { slug: "real-cohost", firstName: "Real", lastName: "Cohost" },
  ];

  it("demo starts from the mock co-hosts", () => {
    expect(demoSource.cohostSeed(cohosts, "Co-host")).toBe(INITIAL_COHOSTS);
  });

  it("HTTP maps the detail's own co-hosts", () => {
    expect(httpSource.cohostSeed(cohosts, "Co-host")).toEqual([
      expect.objectContaining({
        slug: "real-cohost",
        name: "Real Cohost",
        role: "Co-host",
      }),
    ]);
    expect(httpSource.cohostSeed(undefined, "Co-host")).toEqual([]);
  });
});

describe("GatheringSharePlansButton through EventSourceProvider", () => {
  function renderButton(source: EventSource) {
    const gathering = {
      slug: "pride-picnic",
      myRsvpStatus: "going",
    } as unknown as GatheringDetail;
    render(
      <QueryClientProvider client={new QueryClient()}>
        <EventSourceProvider source={source}>
          <MemoryRouter>
            <I18nProvider>
              <GatheringSharePlansButton gathering={gathering} />
            </I18nProvider>
          </MemoryRouter>
        </EventSourceProvider>
      </QueryClientProvider>,
    );
  }

  it("shows the button where the source sends plans", async () => {
    renderButton(httpSource);
    expect(await screen.findByRole("button")).toBeInTheDocument();
  });

  it("leaves the header without it where the source cannot", () => {
    renderButton(demoSource);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
