import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useDirectoryListingsActions } from "../../../app/providers/useDirectoryListingsActions";
import { toItemsPage } from "../../../shared/api/pagination";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  DIRECTORY_PLACES,
  getPlace,
  type DirectoryPlace,
} from "../directoryPlaces";
import { ADULT_ONLINE_DIRECTORY_PLACES } from "../directoryOnlinePlaces.data";
import { applyDemoPhotoFraming } from "../listingPhotoFramingDemoOverlay";
import { demoPublicListingTeam } from "../listBusiness/api/listingTeam.demo";
import { toListingTeamMemberViews } from "../listBusiness/api/listingTeam.adapters";
import type { AccessibilitySlug } from "../listBusiness/listingAccessibility.data";
import {
  normalizeOwnedBy,
  type ListingOwnedBy,
} from "../listBusiness/listingOwnedBy.data";
import { isSellingOnline } from "../listBusiness/listingOnline.data";
import {
  hasListingFactFilters,
  listingFactFilterKey,
  NO_LISTING_FACT_FILTERS,
  type DirectoryListingFactFilters,
} from "../directoryListingFactFilters";
import {
  cardDtoToPlace,
  detailDtoToPlace,
  submittedToPlace,
} from "./directory.adapters";
import {
  getDirectory,
  getDirectoryPage,
  getDirectorySpace,
} from "./directory.api";
import { DIRECTORY_KEY } from "./directoryQueryKey";
import {
  readDirectoryFacets,
  type DirectoryFacetCountsDTO,
} from "./directoryFacets.api";

export { DIRECTORY_KEY };

/**
 * Whole-catalog source for callers that need every live business client-side
 * as one list: the gatherings venue picker, @mention suggestions, and the
 * directory detail page's "related places" strip. The `/local/directory` grid
 * itself uses `useDirectoryPlacesPage` below (real server-side filtering +
 * pagination); this hook stays a small, unfiltered, unpaginated read for surfaces that just want "every business" to search/
 * match against locally.
 *
 * Demo mode returns the prototype's own `DIRECTORY_PLACES` registry and never
 * hits the network. Live mode fetches the members-only `GET /directory` (every
 * live listing, capped at the backend's `DEFAULT_LIST_LIMIT`; the read is
 * `private, no-store`) and adapts each card, so with "Populate platform" OFF
 * these surfaces work against real businesses, and the fabricated fixture only
 * appears in demo.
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
  const { demoMode } = useDemoMode();
  const query = useQuery<DirectoryPlace[]>({
    queryKey: [DIRECTORY_KEY, demoMode],
    initialData: demoMode ? DIRECTORY_PLACES : undefined,
    queryFn: async () => {
      if (demoMode) return DIRECTORY_PLACES;
      const cards = await getDirectory();
      return cards.map(cardDtoToPlace);
    },
  });
  return {
    places: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

export interface DirectoryPlacesPageFilters {
  /** Free-text search, sent server-side as `q` in live mode. */
  query?: string;
  /** Category chip ids of the tab, any of which the primary category must
   *  read as, sent server-side as `cat` live; the demo fixture is narrowed
   *  by `useDirectoryFilterResults` with the same semantics. */
  categories?: string[];
  /** "Out and about" only, sent server-side as `mobile=true` live. */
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
  /** Only listings that sell online: sent as `online=true` live, where the
   *  server narrows and counts them; the demo fixture is narrowed here. */
  online?: boolean;
  /** The attribute and fact filters: sent server-side live (`attr`, `entry`,
   *  `pay`, `lang`, `practice`); the demo fixture is narrowed client-side by
   *  `useDirectoryFilterResults` with the same semantics. */
  listingFacts?: DirectoryListingFactFilters;
}

export interface DirectoryPlacesPageResult {
  /** Every place loaded so far, flattened across loaded pages. */
  places: DirectoryPlace[];
  /** Server-reported grand total matching the current query/safe filter
   * (live); the full fixture length in demo. */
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
   * (every page of one filter run shares them). Undefined in demo (the page
   * counts the fixture itself), while that page is in flight, after it
   * failed, and on a server that predates the facets. Undefined means "not
   * counted", which must never render as a `0`.
   */
  facets: DirectoryFacetCountsDTO | undefined;
}

interface DirectoryPageVM {
  items: DirectoryPlace[];
  total: number;
  page: number;
  facets?: DirectoryFacetCountsDTO;
}

/** The demo registry as one page, narrowed to listings that sell online for
 *  the Online tab. The 18+ fixture is never part of it. */
export function demoDirectoryPlaces(isOnlineOnly: boolean): DirectoryPlace[] {
  return isOnlineOnly
    ? DIRECTORY_PLACES.filter((place) => isSellingOnline(place))
    : DIRECTORY_PLACES;
}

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
 * Demo mode returns the full `DIRECTORY_PLACES` fixture as a single terminal
 * page (`hasNextPage: false`), so demo renders exactly as before with no
 * "Load more" ever offered. Mirrors `useCompanies`'s identical
 * `useInfiniteQuery` shape.
 *
 * `online` is sent server-side too, so the Online tab's pool, totals and
 * paging come from the server.
 */
export function useDirectoryPlacesPage(
  filters: DirectoryPlacesPageFilters = {},
): DirectoryPlacesPageResult {
  const { demoMode } = useDemoMode();
  const trimmedQuery = (filters.query ?? "").trim();
  const safe = filters.safe ?? undefined;
  // Sorted + joined so the cache key is stable whatever order the member
  // ticked the boxes in, and so two identical filter sets share one page cache.
  const access = [...(filters.access ?? [])].sort();
  const accessKey = access.join(",");
  // Canonical order, so the cache key is stable whatever order they were
  // picked in.
  const owned = normalizeOwnedBy(filters.owned);
  const ownedKey = owned.join(",");
  const isOnlineOnly = filters.online === true;
  const listingFacts = filters.listingFacts ?? NO_LISTING_FACT_FILTERS;
  const listingFactsKey = listingFactFilterKey(listingFacts);
  // Already in chip order (`toCategories`). Demo narrows the fixture
  // client-side, so the two server-only filters stay out of its key and a
  // demo chip press never reloads the page.
  const categories = filters.categories ?? [];
  const categoriesKey = demoMode ? null : categories.join(",");
  const isOutAndAbout = !demoMode && filters.isOutAndAbout === true;

  const query = useInfiniteQuery<DirectoryPageVM>({
    queryKey: [
      DIRECTORY_KEY,
      "page",
      demoMode,
      trimmedQuery,
      safe,
      accessKey,
      ownedKey,
      listingFactsKey,
      isOnlineOnly,
      categoriesKey,
      isOutAndAbout,
    ],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      if (demoMode) {
        const demoItems = demoDirectoryPlaces(isOnlineOnly);
        return { items: demoItems, total: demoItems.length, page: 1 };
      }
      const response = await getDirectoryPage({
        q: trimmedQuery || undefined,
        categories: categories.length > 0 ? categories : undefined,
        safe,
        access: access.length > 0 ? access : undefined,
        owned: owned.length > 0 ? owned : undefined,
        online: isOnlineOnly || undefined,
        isOutAndAbout: isOutAndAbout || undefined,
        listingFacts: hasListingFactFilters(listingFacts)
          ? listingFacts
          : undefined,
        page: pageParam as number,
      });
      const res = toItemsPage(response);
      return {
        items: res.items.map(cardDtoToPlace),
        total: res.total,
        page: res.page,
        facets: readDirectoryFacets(response),
      };
    },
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
  };
}

/**
 * A single directory place by slug, for the detail page
 * (`/local/directory/:slug`). Demo resolves against the mock registry, then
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
  const { demoMode } = useDemoMode();
  const { language } = useTranslation();
  const fmt = useFormat();
  const { user, loggedIn } = useAuth();
  // Hook-safe: read the demo/session listings overlay at the hook's top
  // level (never inside queryFn). `local` is the whole demo store (the same
  // source `useDirectoryListings`' `submitted` reads in demo mode) and, in
  // live mode, only ever a same-session optimistic overlay never consulted
  // below (the demo branch is the sole caller of `demoPlace`).
  const { local: submittedListings } = useDirectoryListingsActions();

  // Fixture-first, then the member's own submitted listing for that slug.
  // Kept synchronous to match `getPlace`'s existing demo pattern. A demo
  // submission is always the signed-in viewer's own listing, so their real
  // profile photo is the right "who runs it" avatar, with no mock registry
  // lookup. It mirrors the live detail's resolved `owner.avatarUrl`.
  const demoPlace = (): DirectoryPlace | null => {
    // The 18+ fixture answers only a signed-in member, as the live detail
    // read 404s for everybody else.
    const fixture =
      getPlace(slug) ??
      (loggedIn
        ? ADULT_ONLINE_DIRECTORY_PLACES.find((place) => place.slug === slug)
        : undefined);
    // Both returns pass through the photo-framing overlay so a demo refetch or remount keeps the repositioned photos.
    if (fixture) {
      return applyDemoPhotoFraming({
        ...fixture,
        team: toListingTeamMemberViews(demoPublicListingTeam(fixture.slug)),
      });
    }
    const submitted = submittedListings.find(
      (listing) => listing.slug === slug,
    );
    return submitted
      ? applyDemoPhotoFraming(
          submittedToPlace(submitted, user?.profile.avatarUrl),
        )
      : null;
  };

  const query = useQuery<DirectoryPlace | null>({
    // Demo keys on `loggedIn`, so signing in re-reads an 18+ fixture page that
    // answered nothing while signed out. Live leaves it out: the request
    // carries the session cookie anyway, live sign-in is a full reload and
    // sign-out clears the cache, so keying on it would only fetch every
    // detail twice on a signed-in hard load (`loggedIn` settles after
    // `/auth/me`) and flash the loader.
    queryKey: [
      DIRECTORY_KEY,
      "detail",
      slug,
      demoMode,
      language,
      demoMode ? loggedIn : null,
    ],
    enabled: slug !== undefined,
    // `null` for a demo slug that names nothing:
    // `undefined` reads as "no initial data" and would put the query into a
    // pending state the demo registry can answer synchronously.
    initialData: demoMode ? demoPlace() : undefined,
    queryFn: async () => {
      if (demoMode) return demoPlace();
      if (slug === undefined) return null;
      // A 404 propagates deliberately: the page reads it off `error` and
      // renders its not-found panel. See the doc comment above.
      return detailDtoToPlace(await getDirectorySpace(slug), fmt);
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
