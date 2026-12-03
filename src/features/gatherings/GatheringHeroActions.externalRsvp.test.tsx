import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { GatheringDetail } from "./data";
import { GatheringHeroActions } from "./GatheringHeroActions";
import type { GatheringRsvpState } from "./useGatheringRsvp";

const EXTERNAL_RSVP_URL =
  "https://shotgun.live/events/queer-and-of-colour-monthly-event";

const gathering = {
  slug: "external-rsvp-hero",
  ctaKey: "gatherings:cta.rsvp",
  isFull: false,
  externalRsvpUrl: EXTERNAL_RSVP_URL,
} as unknown as GatheringDetail;

function rsvpState(overrides: Partial<GatheringRsvpState>): GatheringRsvpState {
  return {
    status: null,
    isConfirmed: false,
    isWaitlisted: false,
    isMaybe: false,
    isPending: false,
    canRsvp: true,
    isCancelled: false,
    hasEnded: false,
    isRsvpClosed: false,
    rsvpClosesAt: null,
    goOrWaitlist: vi.fn(),
    markMaybe: vi.fn(),
    cancelRsvp: vi.fn(),
    ...overrides,
  };
}

async function renderHero(rsvp: GatheringRsvpState, isViewerHost: boolean) {
  const view = render(
    <TestProviders>
      <GatheringHeroActions
        gathering={gathering}
        rsvp={rsvp}
        isViewerHost={isViewerHost}
      />
    </TestProviders>,
  );
  // The gatherings catalog loads on demand: wait for it before reading copy.
  await awaitCatalog("gatherings");
  return view;
}

describe("GatheringHeroActions with an external RSVP link", () => {
  it("shows the link and mark me going to a guest who is not going", async () => {
    const goOrWaitlist = vi.fn();
    await renderHero(rsvpState({ goOrWaitlist }), false);

    const link = screen.getByRole("link", { name: /RSVP on shotgun\.live/ });
    expect(link).toHaveAttribute("href", EXTERNAL_RSVP_URL);
    expect(link).toHaveAttribute("rel", "noopener noreferrer nofollow");
    const markGoing = screen.getByRole("button", { name: "Mark me going" });
    fireEvent.click(markGoing);
    expect(goOrWaitlist).toHaveBeenCalledTimes(1);
    expect(
      screen.queryByRole("button", { name: /RSVP/ }),
    ).not.toBeInTheDocument();
  });

  it("keeps the link alone past the cutoff, with a banner that names the host", async () => {
    await renderHero(rsvpState({ isRsvpClosed: true }), false);

    expect(
      screen.getByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Marking yourself going here has closed. You can still RSVP on shotgun.live.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/RSVPs for this event/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Mark me going" }),
    ).not.toBeInTheDocument();
  });

  it("shows the link to a maybe viewer too", async () => {
    await renderHero(rsvpState({ status: "maybe", isMaybe: true }), false);

    expect(
      screen.getByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).toHaveAttribute("href", EXTERNAL_RSVP_URL);
    expect(
      screen.queryByRole("button", { name: /RSVP/ }),
    ).not.toBeInTheDocument();
  });

  it("keeps the ghost Cancel RSVP for a confirmed guest", async () => {
    await renderHero(rsvpState({ status: "going", isConfirmed: true }), false);

    expect(
      screen.getByRole("button", { name: "Cancel RSVP" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).not.toBeInTheDocument();
  });

  it("gives the host Manage event and no RSVP link", async () => {
    await renderHero(rsvpState({}), true);

    expect(
      screen.getByRole("link", { name: /Manage event/ }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).not.toBeInTheDocument();
  });
});
