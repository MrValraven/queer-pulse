import { useMemo } from "react";
import type { Venue } from "../map.data";
import {
  businessToLocal,
  mergeLocalPlaces,
  venueToLocal,
  type LocalPlace,
} from "../localPlaces";
import {
  useDirectoryPlacesPage,
  type DirectoryPlacesPageFilters,
} from "./useDirectory";
import type { DirectoryFacetCountsDTO } from "./directoryFacets.api";
import { useDirectorySource } from "./useDirectorySource";

export interface LocalPlacesResult {
  places: LocalPlace[];
  /**
   * The size of the whole population `places` is a window onto, so a caller can
   * say "showing X of Y": the source's grand total of listings matching the
   * current filters, which counts pages not yet fetched, plus every venue
   * that lists on its own beside them (demo only). Never smaller than
   * `places.length`.
   */
  total: number;
  isLoading: boolean;
  /** True when the businesses read failed (DES-25). Callers must render an
   *  error state rather than "no places listed yet". */
  isError: boolean;
  /** True when the latest next-page fetch failed (ENG-501); the loaded
   *  places stay in `places`. */
  isFetchNextPageError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  /** The source's availability count for every filter option (see
   *  `DirectoryPlacesPageResult.facets`). Undefined means "not counted". */
  facets: DirectoryFacetCountsDTO | undefined;
}

/**
 * Unified, paginated source for the Local page's list + map (gap-audit
 * HSG-5). Businesses come from `useDirectoryPlacesPage` (the directory
 * source: server-filtered and paginated live, filtered in memory the same
 * way in demo), with every filter forwarded so the read matches what is
 * being searched for. The venues the source lists beside them merge in by
 * name (business canonical). Only the demo source lists any, so live shows
 * businesses alone and no mock venue reaches production.
 *
 * Every filter but "Open now" goes to the source, the categories and "Out
 * and about" included, and the source answers each option's count in
 * `facets` (see `useDirectoryFacetCounts`).
 *
 * The Online tab passes `online`, so its pool comes narrowed and no venue
 * joins it.
 */
export function useLocalPlaces(
  filters: DirectoryPlacesPageFilters = {},
): LocalPlacesResult {
  const {
    places: businesses,
    total,
    isLoading,
    isError,
    isFetchNextPageError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    facets,
    venues,
  } = useDirectoryPlacesPage(filters);

  // Venues all have a door, so the Online tab never merges them, even while
  // the list tab's page stays on screen as the placeholder for its read.
  const isOnlineOnly = filters.online === true;
  const places = useMemo(
    () =>
      mergeLocalPlaces(
        businesses.map((business) => businessToLocal(business)),
        isOnlineOnly ? [] : venues.map(venueToLocal),
      ),
    [businesses, venues, isOnlineOnly],
  );

  // `total` counts listings. A venue with a business twin folds into it, and
  // every other venue lists on its own, so the population is that total plus
  // the venues the merge kept (none live, where the source lists no venues).
  // Without them demo read "Showing 30 of 24 places".
  const standaloneVenueCount = places.length - businesses.length;

  return {
    places,
    total: total + standaloneVenueCount,
    isLoading,
    isError,
    isFetchNextPageError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    facets,
  };
}

/**
 * A single venue by id, for the (demo-only) venue detail page, read through
 * the directory source. The live source lists no venues and answers
 * undefined, so the page redirects to the directory.
 */
export function useLocalVenue(id: string | undefined): {
  venue: Venue | undefined;
  isLoading: boolean;
} {
  const source = useDirectorySource();
  const venue = id ? source.venue(id) : undefined;
  return { venue, isLoading: false };
}
