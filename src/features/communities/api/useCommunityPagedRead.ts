import {
  keepPreviousData,
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
} from "@tanstack/react-query";
import type { CommunityReadContext } from "./useCommunityRead";

export interface CommunityPagedReadOptions<Page, Snapshot> {
  queryKey: QueryKey;
  /**
   * The port's synchronous answer for the WHOLE paged result, read in render:
   * the demo adapter's snapshot, or undefined when the adapter pages from the
   * server. Its type is the caller's own (a ready view model, an empty list,
   * or null for "this adapter keeps no such list"), because a demo answer is
   * usually already mapped where a live page is still a raw DTO.
   */
  snapshot: Snapshot | undefined;
  /** The port's read for one page, run only while `snapshot` is undefined. */
  readPage: (pageParam: number, context: CommunityReadContext) => Promise<Page>;
  initialPageParam: number;
  /** The next page's param, or undefined once every page is loaded. */
  getNextPageParam: (lastPage: Page, allPages: Page[]) => number | undefined;
  /** The caller's own gate (a missing slug, an empty search term, or false
   *  for a list that only loads on an explicit `fetchNextPage`). Defaults to
   *  true. */
  enabled?: boolean;
  /** Keeps the previous key's pages on screen while a new key loads
   *  (react-query's `keepPreviousData`). Defaults to false. */
  shouldKeepPreviousPages?: boolean;
}

export interface CommunityPagedReadResult<Page, Snapshot> {
  /** The port's synchronous answer, or undefined on the live path. */
  snapshot: Snapshot | undefined;
  /** True when the snapshot answered: every paging field below is inert. */
  isSnapshotAnswered: boolean;
  /** Every page loaded so far, or undefined before the first one lands (and
   *  always when the snapshot answered). Stable until the cache changes, so
   *  it is safe as a `useMemo` dependency. */
  pages: Page[] | undefined;
  hasNextPage: boolean;
  /** Fetches and appends the next page; a no-op when the snapshot answered. */
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  /** The latest next-page fetch failed. react-query also sets `isError`
   *  then, so a list keeps the pages it already loaded. */
  isFetchNextPageError: boolean;
  /** The first page is in flight. */
  isLoading: boolean;
  /** No page has landed yet, whether or not a fetch is running. */
  isPending: boolean;
  isError: boolean;
  /** The pages on screen belong to the previous key
   *  (`shouldKeepPreviousPages`). */
  isPlaceholderData: boolean;
  /** Re-runs the paged query; a no-op when the snapshot answered. */
  refetch: () => void;
}

const NOTHING_TO_FETCH = () => {};

/**
 * One paged read through the communities port: the `useInfiniteQuery` twin of
 * `useCommunityRead` (ADR 0002).
 *
 * The contract. The snapshot answers the whole paged result in render, so a
 * demo list is synchronous with no loading flash, never fetches, and reports
 * no further page (`hasNextPage` false, every flag false, `fetchNextPage` and
 * `refetch` no-ops). The infinite query runs only when the snapshot is
 * undefined and the caller's `enabled` holds, which is the live path; it then
 * reports react-query's own paging state unchanged. The query stays mounted
 * either way, so the hook order is the same on every render.
 *
 * The caller keeps its key (from `communityKeysFor(source.scope)`), its page
 * mapping and its returned shape, and reads `snapshot` or `pages` to build it.
 */
export function useCommunityPagedRead<Page, Snapshot>({
  queryKey,
  snapshot,
  readPage,
  initialPageParam,
  getNextPageParam,
  enabled = true,
  shouldKeepPreviousPages = false,
}: CommunityPagedReadOptions<Page, Snapshot>): CommunityPagedReadResult<
  Page,
  Snapshot
> {
  const isSnapshotAnswered = snapshot !== undefined;
  const query = useInfiniteQuery<
    Page,
    Error,
    InfiniteData<Page>,
    QueryKey,
    number
  >({
    queryKey,
    enabled: enabled && !isSnapshotAnswered,
    placeholderData: shouldKeepPreviousPages ? keepPreviousData : undefined,
    initialPageParam,
    // The query context passes through whole, so `signal` stays a lazy
    // getter until the read asks for it.
    queryFn: (queryContext) => readPage(queryContext.pageParam, queryContext),
    getNextPageParam: (lastPage, allPages) =>
      getNextPageParam(lastPage, allPages),
  });
  if (isSnapshotAnswered) {
    return {
      snapshot,
      isSnapshotAnswered: true,
      pages: undefined,
      hasNextPage: false,
      fetchNextPage: NOTHING_TO_FETCH,
      isFetchingNextPage: false,
      isFetchNextPageError: false,
      isLoading: false,
      isPending: false,
      isError: false,
      isPlaceholderData: false,
      refetch: NOTHING_TO_FETCH,
    };
  }
  return {
    snapshot: undefined,
    isSnapshotAnswered: false,
    pages: query.data?.pages,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    isLoading: query.isLoading,
    isPending: query.isPending,
    isError: query.isError,
    isPlaceholderData: query.isPlaceholderData,
    refetch: () => void query.refetch(),
  };
}
