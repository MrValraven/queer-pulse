import { render, screen, waitFor } from "@testing-library/react";
import { Route, Routes, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { routes } from "../../app/routeMap";
import { ApiError } from "../../shared/api/client";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import { CommunityDetailPage } from "./CommunityDetailPage";
import { CommunityKindProvider } from "./CommunityKindProvider";
import { ModToolsTab } from "./ModToolsTab";
import { getLiving } from "./livingCommunities.data";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "./startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "./startCommunity/useCommunityForm";

const mocks = vi.hoisted(() => ({
  demoModeState: { isDemoMode: true },
  // The live answer for the gated case. It only ever rejects.
  getCommunityMock: vi.fn<(slug: string) => Promise<never>>(),
}));

// Demo by default. The gated case flips to live, because only the server
// answers the coded 403.
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useDemoMode: () => ({
    demoMode: mocks.demoModeState.isDemoMode,
    setDemoMode: vi.fn(),
  }),
}));

vi.mock("./api/communities.api", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("./api/communities.api")>();
  return {
    ...original,
    getCommunity: (slug: string) =>
      mocks.demoModeState.isDemoMode
        ? original.getCommunity(slug)
        : mocks.getCommunityMock(slug),
  };
});

const BOOK_CLUB_DRAFT = {
  ...emptyDraft(ownerStewardFrom(null)),
  name: "Lisbon Readers",
  handle: "lisbon-readers",
  purpose: "We read together and talk it through over coffee",
  accessTier: "public" as const,
  nowReading: "Orlando",
};

const rosterPaging = {
  hasNextPage: false,
  fetchNextPage: () => Promise.resolve(),
  isFetchingNextPage: false,
  isFetchNextPageError: false,
};

// Spread as props: a literal `role` prop on a component trips jsx-a11y.
const MOD_VIEWER = { role: "mod" } as const;

/** Prints the router's current address, so a redirect can be asserted. */
function LocationProbe() {
  const location = useLocation();
  return (
    <output data-testid="location">{`${location.pathname}${location.search}`}</output>
  );
}

function renderDetailRoutes(path: string) {
  return render(
    <TestProviders initialEntries={[path]}>
      <MotionProvider>
        <Routes>
          <Route
            path="/community/:slug"
            element={
              <CommunityKindProvider kind="community">
                <CommunityDetailPage />
              </CommunityKindProvider>
            }
          />
          <Route
            path={routes.bookClubDetail}
            element={
              <CommunityKindProvider kind="book_club">
                <CommunityDetailPage />
              </CommunityKindProvider>
            }
          />
          <Route path={routes.bookClubs} element={<p>Book club directory</p>} />
          <Route
            path={routes.communities}
            element={<p>Community directory</p>}
          />
        </Routes>
        <LocationProbe />
      </MotionProvider>
    </TestProviders>,
  );
}

function currentLocation(): string {
  return screen.getByTestId("location").textContent ?? "";
}

describe("CommunityDetailPage on a book club", () => {
  beforeEach(() => {
    resetCreatedCommunities();
    mocks.demoModeState.isDemoMode = true;
    mocks.getCommunityMock.mockReset();
  });

  it("frames a book club with its label and Now reading lead", async () => {
    const record = createCommunityRecord(BOOK_CLUB_DRAFT, "me", "book_club");
    renderDetailRoutes(`/book-club/${record.slug}`);
    await awaitCatalog("communities");

    const heading = await screen.findByRole("heading", {
      level: 1,
      name: "Lisbon Readers",
    });
    expect(screen.getByText("Book club")).toBeInTheDocument();
    const readingLead = screen.getByText(/Orlando/);
    expect(
      readingLead.compareDocumentPosition(heading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("links the breadcrumb to the book club directory", async () => {
    const record = createCommunityRecord(BOOK_CLUB_DRAFT, "me", "book_club");
    renderDetailRoutes(`/book-club/${record.slug}`);
    await awaitCatalog("communities");

    const breadcrumb = await screen.findByRole("link", {
      name: /All book clubs/,
    });
    expect(breadcrumb).toHaveAttribute("href", "/book-clubs");
  });

  it("offers no Spaces tab or pane on a book club", async () => {
    const record = createCommunityRecord(BOOK_CLUB_DRAFT, "me", "book_club");
    const { unmount } = renderDetailRoutes(
      `/book-club/${record.slug}?tab=modtools&mod=spaces`,
    );
    await awaitCatalog("communities");
    await screen.findByRole("heading", { level: 1, name: "Lisbon Readers" });
    expect(screen.queryByRole("tab", { name: /Spaces/ })).toBeNull();
    unmount();

    // A hub that would host spaces as a community leaves the pane out of its
    // mod rail once the route frames it as a book club.
    const living = getLiving("queer-runners");
    if (!living) throw new Error("No demo community queer-runners");
    render(
      <TestProviders
        initialEntries={["/book-club/queer-runners?tab=modtools&mod=spaces"]}
      >
        <MotionProvider>
          <CommunityKindProvider kind="book_club">
            <ModToolsTab
              living={{ ...living, allowsSubcommunities: true }}
              {...MOD_VIEWER}
              communityName={living.slug}
              rosterPaging={rosterPaging}
            />
          </CommunityKindProvider>
        </MotionProvider>
      </TestProviders>,
    );
    expect(
      await screen.findByRole("tab", { name: /Overview/ }),
    ).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByRole("tab", { name: /Spaces/ })).toBeNull();
  });

  it("sends a gated book club route to the book club directory gate", async () => {
    mocks.demoModeState.isDemoMode = false;
    mocks.getCommunityMock.mockRejectedValue(
      new ApiError(403, "Members only", { code: "COMMUNITY_MEMBERS_ONLY" }),
    );
    renderDetailRoutes("/book-club/x");

    expect(await screen.findByText("Book club directory")).toBeInTheDocument();
    expect(currentLocation()).toBe("/book-clubs?gate=x");
  });

  it("redirects /community/<book club> to /book-club", async () => {
    const record = createCommunityRecord(BOOK_CLUB_DRAFT, "me", "book_club");
    renderDetailRoutes(`/community/${record.slug}?tab=about`);
    await awaitCatalog("communities");

    await screen.findByRole("heading", { level: 1, name: "Lisbon Readers" });
    await waitFor(() => {
      expect(currentLocation()).toBe(`/book-club/${record.slug}?tab=about`);
    });
  });
});
