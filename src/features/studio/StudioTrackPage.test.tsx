import { render, screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../app/routeMap";
import { TestProviders } from "../../test/TestProviders";
import type { StudioLoadState } from "./api/studioLoadState";
import { resetDemoCreditLedger } from "./api/studioDemoCreditLedger";
import { resetDemoPurchases } from "./api/studioDemoPurchaseStore";
import { STUDIO_TRACK_ROUTE } from "./studioPaths";
import { StudioTrackPage } from "./StudioTrackPage";

// Set by a test to stand in for the hook's load state; null keeps the real
// hook's answer.
const trackOverride = vi.hoisted(() => ({
  loadState: null as StudioLoadState | null,
}));
vi.mock("./api/useStudioTrack", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./api/useStudioTrack")>();
  return {
    useStudioTrack: (trackIdOrLinkParam: string | null) => {
      const actualResult = actual.useStudioTrack(trackIdOrLinkParam);
      return trackOverride.loadState === null
        ? actualResult
        : { track: null, loadState: trackOverride.loadState };
    },
  };
});

const TRACK_URL = "/studio/track?id=demo-track-cidade-dos-santos-06";

beforeEach(() => {
  resetDemoCreditLedger();
  trackOverride.loadState = null;
});

// The page replaces an old `?id=` link with its readable link, so it mounts
// on both routes, as it does in the app.
function StudioTrackRoutes() {
  return (
    <Routes>
      <Route path={routes.studioTrack} element={<StudioTrackPage />} />
      <Route path={STUDIO_TRACK_ROUTE} element={<StudioTrackPage />} />
    </Routes>
  );
}

describe("StudioTrackPage (demo fixture)", () => {
  it("shows credits and lyrics from data, with no fake language switch", async () => {
    render(
      <TestProviders initialEntries={[TRACK_URL]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Carta para a santa",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Querida santa, não me ouves/)).toBeInTheDocument();
    expect(screen.getByText("João Anjos")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "EN" }),
    ).not.toBeInTheDocument();
  });

  it("names the artist in the More from heading", async () => {
    render(
      <TestProviders initialEntries={[TRACK_URL]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /more from mariana sol/i,
      }),
    ).toBeInTheDocument();
  });

  it("links the crumbs to the artist and the release", async () => {
    render(
      <TestProviders initialEntries={[TRACK_URL]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
    const crumbs = await screen.findByRole("navigation", {
      name: /breadcrumb/i,
    });
    expect(
      within(crumbs).getByRole("link", { name: "Mariana Sol" }),
    ).toHaveAttribute("href", "/studio/artist?id=demo-persona-mariana-sol");
    expect(
      within(crumbs).getByRole("link", { name: "Cidade dos santos" }),
    ).toHaveAttribute("href", "/studio/album/cidade-dos-santos-cda5f879");
  });
});

describe("StudioTrackPage: a track on a withdrawn release", () => {
  it("shows the withdrawn view in place", async () => {
    render(
      <TestProviders
        initialEntries={["/studio/track?id=demo-track-withdrawn-01"]}
      >
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "This release was withdrawn",
      }),
    ).toBeInTheDocument();
  });
});

describe("StudioTrackPage: the Like heart", () => {
  it("offers Like on a track of a live release", async () => {
    render(
      <TestProviders initialEntries={[TRACK_URL]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("button", { name: "Like Carta para a santa" }),
    ).toBeInTheDocument();
  });

  it("leaves Like off the owner's taken-down track", async () => {
    render(
      <TestProviders
        initialEntries={["/studio/track?id=demo-track-taken-down-bairro-01"]}
      >
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", { level: 1, name: "Bairro antigo" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Like Bairro antigo" }),
    ).not.toBeInTheDocument();
  });
});

describe("StudioTrackPage: the buy card (demo)", () => {
  beforeEach(() => resetDemoPurchases());

  function renderTrack(trackId: string) {
    render(
      <TestProviders initialEntries={[`/studio/track?id=${trackId}`]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
  }

  it("tells the owner of Mariana Sol why they cannot buy track six", async () => {
    renderTrack("demo-track-cidade-dos-santos-06");
    expect(
      await screen.findByText(
        "You are a member of this artist, so you cannot buy its music",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Buy track/ })).toBeNull();
  });

  it("offers Buy track on a priced track of an EP the viewer has pending", async () => {
    renderTrack("demo-track-lua-01");
    expect(
      await screen.findByRole("button", { name: /^Buy track/ }),
    ).toBeInTheDocument();
  });

  it("shows no Tip pill and no checkout link on a demo track page", async () => {
    renderTrack("demo-track-cidade-dos-santos-06");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Carta para a santa",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Tip/ })).toBeNull();
    const checkoutLinks = screen
      .queryAllByRole("link")
      .filter((link) => link.getAttribute("href") === "/studio/checkout");
    expect(checkoutLinks).toHaveLength(0);
  });

  it("keeps the curator note and leaves the split card out", async () => {
    renderTrack("demo-track-cidade-dos-santos-06");
    expect(await screen.findByText("Curator's note")).toBeInTheDocument();
    expect(screen.queryByText("Where €1 goes when you play this")).toBeNull();
  });
});

describe("StudioTrackPage: a link that matches more than one track", () => {
  it("shows the ambiguous link state", async () => {
    trackOverride.loadState = {
      isLoading: false,
      isError: false,
      isRetrying: false,
      isNotFound: false,
      isWithdrawn: false,
      isLinkAmbiguous: true,
      retry: vi.fn(),
    };
    render(
      <TestProviders initialEntries={["/studio/track/silver-hour-7c2d90e1"]}>
        <StudioTrackRoutes />
      </TestProviders>,
    );
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: "This link matches more than one item",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to Studio home" }),
    ).toHaveAttribute("href", "/studio");
  });
});
