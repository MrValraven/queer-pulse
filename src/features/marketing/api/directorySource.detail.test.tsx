import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import type { Formatters } from "../../../shared/i18n/format";
import { getPlace, type DirectoryPlace } from "../directoryPlaces";
import { ADULT_ONLINE_DIRECTORY_PLACES } from "../directoryOnlinePlaces.data";
import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { createDemoDirectorySource } from "./directorySource.demo";
import { useDirectoryPlace } from "./useDirectory";
import { DirectorySourceProvider } from "./useDirectorySource";

// The seam still gathers its env from the tree under a provider, so the
// tree's hooks answer fixed values here.
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));

vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ user: null, loggedIn: false }),
}));

vi.mock("../../../app/providers/useDirectoryListingsActions", () => ({
  useDirectoryListingsActions: () => ({ local: [] }),
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ language: "en", t: (key: string) => key }),
}));

vi.mock("../../../shared/i18n/format", () => ({
  useFormat: () => ({}),
}));

const knownSlug = "a-farinha";
const adultSlug = ADULT_ONLINE_DIRECTORY_PLACES[0]!.slug;

function stubSource(overrides: Partial<DirectorySource>): DirectorySource {
  const base: DirectorySource = {
    scope: "live",
    capabilities: {
      isDetailViewerScoped: false,
      isPageFilteredInMemory: false,
      hasFiledClaimsPage: true,
      isListingEditorOpenToModerators: false,
      isListingFilingLocal: false,
      isServerReconciled: true,
    },
    place: vi.fn<DirectorySource["place"]>(() => Promise.resolve(null)),
    placeSnapshot: vi.fn<DirectorySource["placeSnapshot"]>(() => undefined),
    placePin: vi.fn<DirectorySource["placePin"]>(() => null),
    membersHereLately: vi.fn<DirectorySource["membersHereLately"]>(() => []),
    catalog: vi.fn<DirectorySource["catalog"]>(() => Promise.resolve([])),
    catalogSnapshot: vi.fn<DirectorySource["catalogSnapshot"]>(() => undefined),
    placesPage: vi.fn<DirectorySource["placesPage"]>(() =>
      Promise.resolve({ items: [], total: 0, page: 1, venues: [] }),
    ),
    venue: vi.fn<DirectorySource["venue"]>(() => undefined),
    adultPlaces: vi.fn<DirectorySource["adultPlaces"]>(() =>
      Promise.resolve([]),
    ),
    partners: vi.fn<DirectorySource["partners"]>(() => Promise.resolve([])),
    claimListing: vi.fn<DirectorySource["claimListing"]>(() =>
      Promise.resolve(),
    ),
    disputeListing: vi.fn<DirectorySource["disputeListing"]>(() =>
      Promise.resolve(),
    ),
    suggestEdit: vi.fn<DirectorySource["suggestEdit"]>(() => Promise.resolve()),
    listingContact: vi.fn<DirectorySource["listingContact"]>(() =>
      Promise.reject(new Error("listingContact is not stubbed")),
    ),
    sendListingEnquiry: vi.fn<DirectorySource["sendListingEnquiry"]>(() =>
      Promise.reject(new Error("sendListingEnquiry is not stubbed")),
    ),
    reviewHelpful: vi.fn<DirectorySource["reviewHelpful"]>(() =>
      Promise.reject(new Error("reviewHelpful is not stubbed")),
    ),
    editReview: vi.fn<DirectorySource["editReview"]>(() =>
      Promise.resolve(null),
    ),
    replyToReview: vi.fn<DirectorySource["replyToReview"]>(() =>
      Promise.resolve(),
    ),
  };
  return { ...base, ...overrides };
}

function renderDetail(source: DirectorySource, slug: string) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <DirectorySourceProvider source={source}>
        {children}
      </DirectorySourceProvider>
    </QueryClientProvider>
  );
  return renderHook(() => useDirectoryPlace(slug), { wrapper });
}

function demoEnv(isLoggedIn: boolean): DirectorySourceEnv {
  return {
    fmt: {} as Formatters,
    language: "en",
    viewer: { isLoggedIn, avatarUrl: null },
    readSubmittedListings: () => [],
  };
}

describe("useDirectoryPlace through the directory source", () => {
  it("returns the place the source answers", async () => {
    const answer = { ...getPlace(knownSlug)! } satisfies DirectoryPlace;
    const place = vi.fn<DirectorySource["place"]>(() =>
      Promise.resolve(answer),
    );
    const { result } = renderDetail(stubSource({ place }), knownSlug);
    await waitFor(() => expect(result.current.place).toEqual(answer));
    expect(place).toHaveBeenCalledWith(knownSlug);
    expect(result.current.isError).toBe(false);
  });

  it("hands a 404 to the page untouched", async () => {
    const notFound = new ApiError(404, "Not found");
    const place = vi.fn<DirectorySource["place"]>(() =>
      Promise.reject(notFound),
    );
    const { result } = renderDetail(stubSource({ place }), "missing-slug");
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBe(notFound);
    expect(result.current.place).toBeUndefined();
  });

  it("paints a snapshot on the first render", () => {
    const snapshot = getPlace(knownSlug)!;
    const source = stubSource({
      scope: "demo",
      capabilities: {
        isDetailViewerScoped: true,
        isPageFilteredInMemory: true,
        hasFiledClaimsPage: false,
        isListingEditorOpenToModerators: true,
        isListingFilingLocal: true,
        isServerReconciled: false,
      },
      placeSnapshot: vi.fn<DirectorySource["placeSnapshot"]>(() => snapshot),
      place: vi.fn<DirectorySource["place"]>(() => Promise.resolve(snapshot)),
    });
    const { result } = renderDetail(source, knownSlug);
    expect(result.current.place?.slug).toBe(knownSlug);
  });
});

describe("the demo directory detail adapter", () => {
  it("answers a known fixture slug", async () => {
    const source = createDemoDirectorySource(demoEnv(false));
    expect(source.placeSnapshot(knownSlug)?.slug).toBe(knownSlug);
    expect((await source.place(knownSlug))?.slug).toBe(knownSlug);
  });

  it("hides the 18+ fixture from a signed-out viewer", async () => {
    const source = createDemoDirectorySource(demoEnv(false));
    expect(source.placeSnapshot(adultSlug)).toBeNull();
    expect(await source.place(adultSlug)).toBeNull();
  });

  it("answers a signed-in member with the 18+ fixture", () => {
    const source = createDemoDirectorySource(demoEnv(true));
    expect(source.placeSnapshot(adultSlug)?.isAdultsOnly).toBe(true);
  });

  it("answers null for a slug that names nothing", () => {
    const source = createDemoDirectorySource(demoEnv(true));
    expect(source.placeSnapshot("no-such-place")).toBeNull();
  });
});
