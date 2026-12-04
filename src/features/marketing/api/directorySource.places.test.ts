import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { Formatters } from "../../../shared/i18n/format";
import { BUSINESS_COORDS } from "../businessCoords";
import {
  FILTERABLE_ATTRIBUTE_SLUGS,
  NO_LISTING_FACT_FILTERS,
} from "../directoryListingFactFilters";
import { ADULT_ONLINE_DIRECTORY_PLACES } from "../directoryOnlinePlaces.data";
import { DIRECTORY_PLACES, type DirectoryPlace } from "../directoryPlaces";
import { ACCESSIBILITY_QUESTION_SLUGS } from "../listBusiness/listingAccessibility.data";
import { listingKindOf } from "../listBusiness/listingMobile.data";
import { isSellingOnline } from "../listBusiness/listingOnline.data";
import { LISTING_OWNED_BY } from "../listBusiness/listingOwnedBy.data";
import {
  businessToLocal,
  categoryForScope,
  mergeLocalPlaces,
  venueToLocal,
} from "../localPlaces";
import type { DirectoryFacetCountsDTO } from "./directoryFacets.api";
import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { createDemoDirectorySource } from "./directorySource.demo";
import type {
  DirectoryPlacesPage,
  DirectoryPlacesPageRequest,
} from "./directorySource/places";
import { useDirectoryPlacesPage } from "./useDirectory";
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

function demoEnv(isLoggedIn: boolean): DirectorySourceEnv {
  return {
    fmt: {} as Formatters,
    language: "en",
    viewer: { isLoggedIn, avatarUrl: null },
    readSubmittedListings: () => [],
  };
}

const NO_FILTERS: DirectoryPlacesPageRequest = {
  query: "",
  categories: [],
  safe: undefined,
  access: [],
  owned: [],
  isOnlineOnly: false,
  isOutAndAbout: false,
  listingFacts: NO_LISTING_FACT_FILTERS,
};

function requestWith(
  overrides: Partial<DirectoryPlacesPageRequest>,
): DirectoryPlacesPageRequest {
  return { ...NO_FILTERS, ...overrides };
}

function demoPage(
  overrides: Partial<DirectoryPlacesPageRequest> = {},
  page = 1,
): Promise<DirectoryPlacesPage> {
  return createDemoDirectorySource(demoEnv(false)).placesPage(
    requestWith(overrides),
    page,
  );
}

/** What the grid lists for a page: its businesses with its venues merged
 *  in, the way `useLocalPlaces` merges them. */
function listedOf(page: DirectoryPlacesPage) {
  return mergeLocalPlaces(
    page.items.map((place) => businessToLocal(place)),
    page.venues.map(venueToLocal),
  );
}

async function unfilteredFacets(
  overrides: Partial<DirectoryPlacesPageRequest> = {},
): Promise<DirectoryFacetCountsDTO> {
  const facets = (await demoPage(overrides)).facets;
  expect(facets).toBeDefined();
  return facets!;
}

describe("the demo directory page adapter", () => {
  it("answers the whole pool as one terminal page with no filter on", async () => {
    const page = await demoPage();
    expect(page.page).toBe(1);
    expect(page.items.map((place) => place.slug)).toEqual(
      DIRECTORY_PLACES.map((place) => place.slug),
    );
    expect(page.total).toBe(page.items.length);
    expect(page.venues.length).toBeGreaterThan(0);
    expect(page.facets?.allCategories).toBe(listedOf(page).length);
  });

  it("answers nothing on a page past the first", async () => {
    const page = await demoPage({}, 2);
    expect(page.items).toEqual([]);
    expect(page.venues).toEqual([]);
    expect(page.facets).toBeUndefined();
  });

  it("stamps the demo pin on a place whose fixture carries none", async () => {
    const page = await demoPage();
    const atelier = page.items.find((place) => place.slug === "atelier-pulso");
    expect(atelier).toMatchObject(BUSINESS_COORDS["atelier-pulso"]!);
    expect(businessToLocal(atelier!).coords).toEqual(
      BUSINESS_COORDS["atelier-pulso"],
    );
  });

  it("keeps the 18+ fixture out of the grid", async () => {
    const page = await demoPage({ isOnlineOnly: true });
    expect(page.items.some((place) => place.isAdultsOnly)).toBe(false);
  });

  it("narrows by search and counts the total after filtering", async () => {
    const page = await demoPage({ query: "bertha" });
    expect(page.items.map((place) => place.slug)).toContain("livraria-bertha");
    expect(page.total).toBe(page.items.length);
    expect(page.total).toBeLessThan(DIRECTORY_PLACES.length);
  });

  it("narrows by category, counted the way the category chip counts it", async () => {
    const facets = await unfilteredFacets();
    const page = await demoPage({ categories: ["food"] });
    const listed = listedOf(page);
    expect(listed.length).toBeGreaterThan(0);
    expect(
      listed.every((place) => categoryForScope(place, false) === "food"),
    ).toBe(true);
    expect(facets.categories.food).toBe(listed.length);
  });

  it("narrows to verified safe spaces, counted by the safe facet", async () => {
    const facets = await unfilteredFacets();
    const page = await demoPage({ safe: "verified" });
    expect(
      page.items.every((place) => place.safeSpaceStatus === "verified"),
    ).toBe(true);
    expect(page.venues).toEqual([]);
    expect(facets.safe).toBe(listedOf(page).length);
  });

  it("narrows to out and about, counted by its facet", async () => {
    const facets = await unfilteredFacets();
    const page = await demoPage({ isOutAndAbout: true });
    expect(page.items.length).toBeGreaterThan(0);
    expect(page.items.every((place) => listingKindOf(place) === "mobile")).toBe(
      true,
    );
    expect(facets.outAndAbout).toBe(listedOf(page).length);
  });

  it("narrows by an access need, counted by its facet", async () => {
    const facets = await unfilteredFacets();
    const slug = ACCESSIBILITY_QUESTION_SLUGS[0];
    const page = await demoPage({ access: [slug] });
    expect(
      page.items.every((place) => place.accessibility?.answers[slug] === "yes"),
    ).toBe(true);
    expect(facets.access[slug]).toBe(listedOf(page).length);
  });

  it("narrows by an owner tag, counted by its facet", async () => {
    const facets = await unfilteredFacets();
    const tag = LISTING_OWNED_BY[0];
    const page = await demoPage({ owned: [tag] });
    expect(
      page.items.every((place) => (place.ownedBy ?? []).includes(tag)),
    ).toBe(true);
    expect(facets.owned[tag]).toBe(listedOf(page).length);
  });

  it("narrows by a listing attribute, counted by its facet", async () => {
    const facets = await unfilteredFacets();
    const slug = FILTERABLE_ATTRIBUTE_SLUGS[0]!;
    const page = await demoPage({
      listingFacts: { ...NO_LISTING_FACT_FILTERS, attributes: [slug] },
    });
    expect(page.total).toBe(page.items.length);
    expect(facets.attributes[slug]).toBe(listedOf(page).length);
  });

  it("narrows the Online tab to what sells online, with no venue", async () => {
    const page = await demoPage({ isOnlineOnly: true });
    expect(page.items.length).toBeGreaterThan(0);
    expect(page.items.every((place) => isSellingOnline(place))).toBe(true);
    expect(page.venues).toEqual([]);
    expect(page.total).toBe(page.items.length);
  });

  it("lists a venue named like a business once, folded into it", async () => {
    const listed = listedOf(await demoPage());
    const navalhaEntries = listed.filter(
      (place) => place.name.toLowerCase() === "navalha",
    );
    expect(navalhaEntries).toHaveLength(1);
    expect(navalhaEntries[0]!.kind).toBe("business");
    expect(navalhaEntries[0]!.beenHere).toBeDefined();
  });

  it("answers a venue by id and nothing for an unknown one", () => {
    const source = createDemoDirectorySource(demoEnv(false));
    expect(source.venue("v1")?.id).toBe("v1");
    expect(source.venue("no-such-venue")).toBeUndefined();
  });
});

describe("the demo 18+ adapter", () => {
  it("answers nothing to a signed-out viewer", async () => {
    const source = createDemoDirectorySource(demoEnv(false));
    expect(await source.adultPlaces("")).toEqual([]);
  });

  it("answers a signed-in member with the fixture", async () => {
    const source = createDemoDirectorySource(demoEnv(true));
    expect(await source.adultPlaces("")).toEqual(ADULT_ONLINE_DIRECTORY_PLACES);
  });
});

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

function renderPage(
  source: DirectorySource,
  filters: Parameters<typeof useDirectoryPlacesPage>[0],
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client: queryClient },
      createElement(DirectorySourceProvider, { source, children }),
    );
  return renderHook(() => useDirectoryPlacesPage(filters), { wrapper });
}

const firstPlace: DirectoryPlace = DIRECTORY_PLACES[0]!;
const secondPlace: DirectoryPlace = DIRECTORY_PLACES[1]!;

describe("useDirectoryPlacesPage through the directory source", () => {
  it("sends the normalised filters and returns what the source answers", async () => {
    const facets = await unfilteredFacets();
    const placesPage = vi.fn<DirectorySource["placesPage"]>(() =>
      Promise.resolve({
        items: [firstPlace],
        total: 1,
        page: 1,
        facets,
        venues: [],
      }),
    );
    const { result } = renderPage(stubSource({ placesPage }), {
      query: "  bertha  ",
      access: [
        ACCESSIBILITY_QUESTION_SLUGS[1],
        ACCESSIBILITY_QUESTION_SLUGS[0],
      ],
    });
    await waitFor(() => expect(result.current.places).toEqual([firstPlace]));
    expect(result.current.total).toBe(1);
    expect(result.current.facets).toBe(facets);
    expect(result.current.hasNextPage).toBe(false);
    expect(placesPage).toHaveBeenCalledWith(
      expect.objectContaining({
        query: "bertha",
        access: [
          ACCESSIBILITY_QUESTION_SLUGS[1],
          ACCESSIBILITY_QUESTION_SLUGS[0],
        ].sort(),
        isOnlineOnly: false,
      }),
      1,
    );
  });

  it("pages through the source while the total says more remain", async () => {
    const placesPage = vi.fn<DirectorySource["placesPage"]>((_request, page) =>
      Promise.resolve({
        items: [page === 1 ? firstPlace : secondPlace],
        total: 2,
        page,
        venues: [],
      }),
    );
    const { result } = renderPage(stubSource({ placesPage }), {});
    await waitFor(() => expect(result.current.hasNextPage).toBe(true));
    act(() => result.current.fetchNextPage());
    await waitFor(() =>
      expect(result.current.places).toEqual([firstPlace, secondPlace]),
    );
    expect(result.current.hasNextPage).toBe(false);
    expect(placesPage).toHaveBeenLastCalledWith(expect.anything(), 2);
  });

  it("hands a failed read to the grid as an error", async () => {
    const placesPage = vi.fn<DirectorySource["placesPage"]>(() =>
      Promise.reject(new Error("offline")),
    );
    const { result } = renderPage(stubSource({ placesPage }), {});
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.places).toEqual([]);
  });

  it("reads the venues off the first page", async () => {
    const demoSource = createDemoDirectorySource(demoEnv(false));
    const { result } = renderPage(demoSource, {});
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.venues.length).toBeGreaterThan(0);
    expect(result.current.total).toBe(result.current.places.length);
    expect(result.current.facets).toBeDefined();
  });
});
