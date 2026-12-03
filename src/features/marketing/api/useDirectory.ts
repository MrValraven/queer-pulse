import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { DirectoryPlace } from "../directoryPlaces";
import type { AccessibilitySlug } from "../listBusiness/listingAccessibility.data";
import {
  normalizeOwnedBy,
  type ListingOwnedBy,
} from "../listBusiness/listingOwnedBy.data";
import type { Venue } from "../map.data";
import {
  NO_LISTING_FACT_FILTERS,
  type DirectoryListingFactFilters,
} from "../directoryListingFactFilters";
import { DIRECTORY_KEY, directoryKeysFor } from "./directoryQueryKey";
import type { DirectoryFacetCountsDTO } from "./directoryFacets.api";
import type {
  DirectoryPlacesPage,
  DirectoryPlacesPageRequest,
} from "./directorySource/places";
import { useDirectorySource } from "./useDirectorySource";

export { DIRECTORY_KEY };
export { demoDirectoryPlaces } from "./directorySource/places";

/**
 * Whole-catalog source for callers that need every live business client-side
 * as one list: the gatherings venue picker, @mention suggestions, and the
 * directory detail page's "related places" strip. The `/local/directory` grid
 * itself uses `useDirectoryPlacesPage` below (real server-side filtering +
 * pagination); this hook stays a small, unfiltered, unpaginated read for surfaces that just want "every business" to search/
 * match against locally.
 *
 * Read through the directory source port (`directorySource/catalog.ts`).
 * Demo answers the prototype's own `DIRECTORY_PLACES` registry, synchronously
 * on the first render, and never hits the network. Live fetches the
 * members-only `GET /directory` (every live listing, capped at the backend's
 * `DEFAULT_LIST_LIMIT`; the read is `private, no-store`) and adapts each card,
 * so with "Populate platform" OFF these surfaces work against real
 * businesses, and the fabricated fixture only appears in demo.
 *
 * Returns a plain array (callers keep their own loading UI), so this stays a
 * drop-in for the previous synchronous read point.
 */
export function useDirectoryPlaces(): DirectoryPlace[] {
  return useDirectoryPlacesQuery().places;
}

export interface DirectoryPlacesResult {
  places: DirectoryPlace[];
  isLoading: boolean;
  /** True when the whole-catalog read failed. Consumers that show the places
   *  as their own content must render an error in place of an empty rail. */
  isError: boolean;
  refetch: () => void;
}

/**
 * The same whole-catalog read as `useDirectoryPlaces`, with the query state
 * attached (DES-22). A caller that renders these places as content needs to
 * tell "the catalog is empty" apart from "the catalog did not load", which a
 * bare array cannot say. `useDirectoryPlaces` stays as the array-returning
 * convenience for callers that keep their own loading UI.
 */
export function useDirectoryPlacesQuery(): DirectoryPlacesResult {
  const source = useDirectorySource();
  const query = useQuery<DirectoryPlace[]>({
    queryKey: directoryKeysFor(source.scope).catalog(),
    initialData: source.catalogSnapshot(),
    queryFn: () => source.catalog(),
  });
  return {
    places: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

export interface DirectoryPlacesPageFilters {
  /** Free-text search, sent server-side as `q` (demo matches it in memory
   *  the same way). */
  query?: string;
  /** Category chip ids of the tab, any of which the primary category must
   *  read as, sent server-side as `cat`. */
  categories?: string[];
  /** "Out and about" only, sent server-side as `mobile=true`. */
  isOutAndAbout?: boolean;
  /** `"verified"` restricts to safe-space-verified listings, sent
   * server-side as `safe`. `null`/absent = no restriction. */
  safe?: "verified" | null;
  /**
   * Accessibility needs that must ALL be met, sent server-side as `access`,
   * where the match is on a stored answer of exactly `"yes"`. Empty/absent
   * applies no accessibility filter. Only the six canonical slugs are ever
   * sent: the endpoint answers 400 to anything else and ignores nothing
   * quietly, which is the behaviour that keeps a filter honest.
   */
  access?: AccessibilitySlug[];
  /** Ownership tags, ANY of which a listing must carry, sent server-side as
   * `owned`. Empty/absent = no restriction. */
  owned?: ListingOwnedBy[];
  /** Only listings that sell online: sent as `online=true`, where the
   *  server narrows and counts them. */
  online?: boolean;
  /** The attribute and fact filters, sent server-side (`attr`, `entry`,
   *  `pay`, `lang`, `practice`). */
  listingFacts?: DirectoryListingFactFilters;
}

export interface DirectoryPlacesPageResult {
  /** Every place loaded so far, flattened across loaded pages. */
  places: DirectoryPlace[];
  /** The source's grand total of listings matching the current filters,
   *  across every page (demo counts its pool after filtering). */
  total: number;
  /** True while the first page is in flight. */
  isLoading: boolean;
  /**
   * True when the read failed (DES-25). The grid MUST branch on this before it
   * branches on `places.length === 0`: an outage rendered as "no places listed
   * yet" tells a member Lisbon has no queer-owned places, which is the single
   * most misleading thing this surface can say.
   */
  isError: boolean;
  /**
   * True when the latest next-page fetch failed. React-query sets `isError`
   * then too, so a grid shows its full error state only while `places` is
   * empty, keeps the loaded places, and retries through `fetchNextPage`
   * (ENG-501). Always false in demo, which is one terminal page.
   */
  isFetchNextPageError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
  /** True when another page is available (always false in demo). */
  hasNextPage: boolean;
  /** Fetch and append the next page. */
  fetchNextPage: () => void;
  /** True while a subsequent page loads. */
  isFetchingNextPage: boolean;
  /**
   * The availability count of every filter option, read off the FIRST page
   * (every page of one filter run shares them). Undefined while that page is
   * in flight, after it failed, and on a server that predates the facets.
   * Undefined means "not counted", which must never render as a `0`.
   */
  facets: DirectoryFacetCountsDTO | undefined;
  /** Venues listed beside the businesses, read off the FIRST page. Demo
   *  only: the live directory has none, so live this is always empty. */
  venues: readonly Venue[];
}

/** Returned while the first page is in flight: one shared array, so a
 *  caller's memo over `venues` stays stable from render to render. */
const NO_VENUES: readonly Venue[] = [];

/**
 * Paginated, server-filtered source for the `/local/directory` grid
 * (gap-audit HSG-5): sends the active search, category, safe-space, out and
 * about, access, owned-by and listing-fact filters to the backend as query
 * params (`q`, `cat`, `safe`, `mobile`, `access`, `owned`, `attr`, `entry`,
 * `pay`, `lang`, `practice`), so the server narrows the list
 * (`useDirectoryPlaces` fetches every live listing unfiltered) and counts
 * every option's facet, and pages through the real backend `total` via
 * `getDirectoryPage` all the way past `DEFAULT_LIST_LIMIT`. "Open now" alone
 * stays a client-side filter (see `isPlaceOpenNow`).
 *
 * Read through the directory source port (`directorySource/places.ts`). Demo
 * filters the `DIRECTORY_PLACES` fixture and the venues in memory the way the
 * server filters, and answers one terminal page (`hasNextPage: false`) with
 * its total and facets, so no "Load more" is ever offered. Demo keeps the
 * previous page on screen while a filter change lands
 * (`capabilities.isPageFilteredInMemory`), so a chip press or a keystroke
 * paints no skeleton. Mirrors `useCompanies`'s identical `useInfiniteQuery`
 * shape.
 *
 * `online` is sent server-side too, so the Online tab's pool, totals and
 * paging come from the server.
 */
export function useDirectoryPlacesPage(
  filters: DirectoryPlacesPageFilters = {},
): DirectoryPlacesPageResult {
  const source = useDirectorySource();
  const request: DirectoryPlacesPageRequest = {
    query: (filters.query ?? "").trim(),
    // Already in chip order (`toCategories`).
    categories: filters.categories ?? [],
    safe: filters.safe ?? undefined,
    // Sorted so the cache key is stable whatever order the member ticked
    // the boxes in, and so two identical filter sets share one page cache.
    access: [...(filters.access ?? [])].sort(),
    // Canonical order, so the cache key is stable whatever order they were
    // picked in.
    owned: normalizeOwnedBy(filters.owned),
    isOnlineOnly: filters.online === true,
    isOutAndAbout: filters.isOutAndAbout === true,
    listingFacts: filters.listingFacts ?? NO_LISTING_FACT_FILTERS,
  };

  const query = useInfiniteQuery<DirectoryPlacesPage>({
    queryKey: directoryKeysFor(source.scope).page(request),
    initialPageParam: 1,
    // An in-memory source answers a filter change at once, so the grid keeps
    // the page it shows until the new one lands. Live loads from scratch.
    placeholderData: source.capabilities.isPageFilteredInMemory
      ? keepPreviousData
      : undefined,
    queryFn: ({ pageParam }) => source.placesPage(request, pageParam as number),
    getNextPageParam: (last, all) => {
      const loaded = all.reduce((count, page) => count + page.items.length, 0);
      return loaded < last.total ? last.page + 1 : undefined;
    },
  });

  const pages = query.data?.pages ?? [];
  return {
    places: pages.flatMap((page) => page.items),
    total: pages[0]?.total ?? 0,
    isLoading: query.isLoading,
    isError: query.isError,
    isFetchNextPageError: query.isFetchNextPageError,
    refetch: () => void query.refetch(),
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    facets: pages[0]?.facets,
    venues: pages[0]?.venues ?? NO_VENUES,
  };
}

/**
 * A single directory place by slug, for the detail page
 * (`/local/directory/:slug`), read through the directory source port
 * (`directorySource/detail.ts`). Demo resolves against the mock registry, then
 * falls back to the member's own submitted-listings overlay (so a demo
 * user's wizard-created listing is viewable and its owner-only affordances,
 * "Edit this listing" and replying to reviews, are reachable); live fetches the
 * members-only `GET /directory/:slug` (`private, no-store`) and adapts it.
 *
 * Returns `{ place, isLoading, isError, error, refetch }` as a whole object:
 * the live fetch is async, so the detail page must distinguish "still
 * loading" (show a skeleton), "settled and missing" (an honest not-found
 * panel), and "the read failed" (show a retry), and must never redirect on
 * the initial undefined.
 *
 * The 404 is handed to the PAGE as an `ApiError`, the same shape
 * `useHousingListing`/`HousingListingPage` settled on, and is never caught
 * here. Catching it and returning `undefined` looked like "resolve to not
 * found", but react-query rejects `undefined` as query data outright (it throws
 * `<queryHash> data is undefined`), so every 404 landed in the query's ERROR
 * state anyway: the page rendered a retry panel for a listing that genuinely
 * does not exist, the failure was retried once, and the cache-level handler
 * raised a "Something went wrong" toast that a real 404 is explicitly exempt
 * from. `null` is the value that means "nothing here", and react-query accepts
 * it.
 */
export function useDirectoryPlace(slug: string | undefined): {
  place: DirectoryPlace | undefined;
  isLoading: boolean;
  isError: boolean;
  /** The raw failure, so the page can tell a 404 (not found) from an outage
   *  (retryable). Mirrors `HousingListingPage`'s `isNotFound` computation. */
  error: unknown;
  refetch: () => void;
} {
  const source = useDirectorySource();
  const { language } = useTranslation();
  const { loggedIn } = useAuth();

  const query = useQuery<DirectoryPlace | null>({
    // A viewer scoped adapter (demo) keys on `loggedIn`, so signing in
    // re-reads an 18+ fixture page that answered nothing while signed out.
    // Live leaves it out (see `isDetailViewerScoped`) and loads once.
    queryKey: directoryKeysFor(source.scope).detail(
      slug,
      language,
      source.capabilities.isDetailViewerScoped ? loggedIn : null,
    ),
    enabled: slug !== undefined,
    // The demo snapshot is `null` for a slug that names nothing:
    // `undefined` reads as "no initial data" and would put the query into a
    // pending state the demo registry can answer synchronously. Live has no
    // snapshot and loads.
    initialData: slug === undefined ? undefined : source.placeSnapshot(slug),
    queryFn: async () => {
      if (slug === undefined) return null;
      // A 404 propagates deliberately: the page reads it off `error` and
      // renders its not-found panel. See the doc comment above.
      return source.place(slug);
    },
  });
  return {
    place: query.data ?? undefined,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: () => void query.refetch(),
  };
}
