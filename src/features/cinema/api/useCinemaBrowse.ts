import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
  type InfiniteData,
  type UseInfiniteQueryResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  CinemaBrowseFacets,
  CinemaTitleCard,
  CinemaTitleKind,
  Paginated,
} from "./cinema.types";
import {
  BROWSE_PAGE_SIZE,
  normalizeBrowseQuery,
  type CinemaBrowseQuery,
} from "./cinemaBrowseQuery";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
  type CinemaKeys,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const FACETS_STALE_MS = 5 * 60 * 1000;

/** True when the query holds typed search text or a who-made-it or country filter. */
function hasPrivateFilter(query: CinemaBrowseQuery): boolean {
  return (
    query.q.length > 0 || query.madeBy.length > 0 || query.countries.length > 0
  );
}

/**
 * One page of browse results at a time, appended as the member asks for more.
 * The key holds the normalized query, so the typed search text is in it:
 * `meta.isPrivateQueryKey` keeps it out of Sentry `extra` whenever `q`, `madeBy` or `countries` is set.
 * The previous results stay on screen while a changed filter loads.
 */
export function useCinemaTitlesInfinite(
  query: CinemaBrowseQuery,
  options?: { enabled?: boolean },
): UseInfiniteQueryResult<InfiniteData<Paginated<CinemaTitleCard>>> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const normalizedQuery = normalizeBrowseQuery(query);
  return useInfiniteQuery<
    Paginated<CinemaTitleCard>,
    Error,
    InfiniteData<Paginated<CinemaTitleCard>>,
    ReturnType<CinemaKeys["titles"]>,
    number
  >({
    queryKey: keys.titles(normalizedQuery),
    enabled: options?.enabled ?? true,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      source.readTitlesPage(
        normalizedQuery,
        pageParam,
        BROWSE_PAGE_SIZE,
        signal,
      ),
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.pageSize < lastPage.total
        ? lastPage.page + 1
        : undefined,
    placeholderData: keepPreviousData,
    retry: retryUnlessNotFound,
    meta: hasPrivateFilter(normalizedQuery)
      ? INLINE_ERROR_PRIVATE_READ_META
      : INLINE_ERROR_READ_META,
  });
}

/** The filter options and their counts, for one kind or for everything. */
export function useCinemaFacets(
  kind: CinemaTitleKind | null,
): UseQueryResult<CinemaBrowseFacets> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery<CinemaBrowseFacets>({
    queryKey: keys.facets(kind),
    queryFn: ({ signal }) => source.readFacets(kind, signal),
    staleTime: FACETS_STALE_MS,
    retry: retryUnlessNotFound,
  });
}
