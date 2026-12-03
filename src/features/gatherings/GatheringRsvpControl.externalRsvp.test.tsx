import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { GatheringDetail } from "./data";
import { GatheringRsvpControl } from "./GatheringRsvpControl";
import type { GatheringRsvpState } from "./useGatheringRsvp";

const EXTERNAL_RSVP_URL =
  "https://shotgun.live/events/queer-and-of-colour-monthly-event";

function externalGathering(externalRsvpUrl: string | null): GatheringDetail {
  return {
    slug: "external-rsvp-control",
    host: "Tomas",
    hostSlug: "tomas",
    ctaKey: "gatherings:cta.rsvp",
    isFull: false,
    capacity: null,
    myRsvpStatus: null,
    cancelled: false,
    viewerIsOrganizer: false,
    externalRsvpUrl,
  } as unknown as GatheringDetail;
}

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

async function renderControl(
  gathering: GatheringDetail,
  rsvp: GatheringRsvpState,
  isViewerHost = false,
) {
  const view = render(
    <TestProviders>
      <GatheringRsvpControl
        gathering={gathering}
        connected={false}
        isViewerHost={isViewerHost}
        contact={vi.fn()}
        rsvp={rsvp}
      />
    </TestProviders>,
  );
  // The gatherings catalog loads on demand: wait for it before reading copy.
  await awaitCatalog("gatherings");
  return view;
}

describe("GatheringRsvpControl with an external RSVP link", () => {
  it("leads with the link, then the caption, mark me going and Maybe, with no waitlist", async () => {
    await renderControl(externalGathering(EXTERNAL_RSVP_URL), rsvpState({}));

    const link = screen.getByRole("link", { name: /RSVP on shotgun\.live/ });
    expect(link).toHaveAttribute("href", EXTERNAL_RSVP_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer nofollow");
    expect(link).toHaveAccessibleName(/opens in a new tab/);
    expect(
      screen.getByText("Already RSVP'd on shotgun.live?"),
    ).toBeInTheDocument();
    const markGoing = screen.getByRole("button", { name: "Mark me going" });
    const maybe = screen.getByRole("button", { name: "Maybe" });
    // The link, then "Mark me going", then Maybe, in document order.
    expect(
      link.compareDocumentPosition(markGoing) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      markGoing.compareDocumentPosition(maybe) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.queryByText("Join the waitlist")).not.toBeInTheDocument();
  });

  it("keeps the link but drops mark me going once the cutoff has passed", async () => {
    await renderControl(
      externalGathering(EXTERNAL_RSVP_URL),
      rsvpState({ isRsvpClosed: true, rsvpClosesAt: new Date(2020, 0, 1) }),
    );

    expect(
      screen.getByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Marking going here has closed"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Marking yourself going here has closed. You can still RSVP on shotgun.live.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/RSVPs have/)).not.toBeInTheDocument();
    expect(screen.queryByText(/stopped taking RSVPs/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Mark me going" }),
    ).not.toBeInTheDocument();
  });

  it("gives a maybe the link and mark me going, with no find-your-RSVP line", async () => {
    await renderControl(
      externalGathering(EXTERNAL_RSVP_URL),
      rsvpState({ status: "maybe", isMaybe: true }),
    );

    expect(
      screen.getByText(
        "Decide when you're ready. Once you've RSVP'd on shotgun.live, mark yourself going here.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mark me going" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).toHaveAttribute("href", EXTERNAL_RSVP_URL);
    expect(screen.queryByText(/Find your RSVP/)).not.toBeInTheDocument();
  });

  it("shows no link on a cancelled event", async () => {
    await renderControl(
      externalGathering(EXTERNAL_RSVP_URL),
      rsvpState({ canRsvp: false, isCancelled: true }),
    );

    expect(
      screen.queryByRole("link", { name: /RSVP on shotgun\.live/ }),
    ).not.toBeInTheDocument();
  });

  it("tells a going member where to find their RSVP, with the host as a link", async () => {
    await renderControl(
      externalGathering(EXTERNAL_RSVP_URL),
      rsvpState({ status: "going", isConfirmed: true }),
    );

    expect(screen.getByText(/Find your RSVP on/)).toBeInTheDocument();
    const hostLink = screen.getByRole("link", { name: /^shotgun\.live/ });
    expect(hostLink).toHaveAttribute("href", EXTERNAL_RSVP_URL);
    expect(hostLink).toHaveAttribute("target", "_blank");
    expect(hostLink).toHaveAttribute("rel", "noopener noreferrer nofollow");
  });

  it("tells the host that guests RSVP on the other site", async () => {
    await renderControl(
      externalGathering(EXTERNAL_RSVP_URL),
      rsvpState({ status: "going", isConfirmed: true }),
      true,
    );

    expect(screen.getByText(/Guests RSVP on/)).toBeInTheDocument();
    expect(
      screen.getByText(
        /This count covers people who also marked themselves going here\./,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /^shotgun\.live/ }),
    ).toHaveAttribute("href", EXTERNAL_RSVP_URL);
  });
});

describe("GatheringRsvpControl without an external RSVP link", () => {
  it("keeps the primary RSVP button and shows no link", async () => {
    await renderControl(externalGathering(null), rsvpState({}));

    expect(screen.getByRole("button", { name: "RSVP" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /RSVP on/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Mark me going" }),
    ).not.toBeInTheDocument();
  });
});
