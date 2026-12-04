import { useMemo } from "react";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { postsToPulse } from "./communities.adapters";
import { communityKeysFor } from "./communityQueryKeys";
import type {
  CommunityPostsPage,
  CommunityPostsSnapshot,
} from "./source/posts";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";
import type { Post } from "../community.model";

/** The Pulse feed's pagination controls, threaded down to the Pulse tab.
 *  All three are inert in demo mode, where `hasNextPage` is always false. */
export interface PulsePaging {
  /** True when another page is available (live only — always false in demo). */
  hasNextPage: boolean;
  /** Fetch and append the next page of posts (no-op in demo). */
  fetchNextPage: () => void;
  /** True while a subsequent page is loading. */
  isFetchingNextPage: boolean;
  /** True while the FIRST page is in flight, where the source knows it.
   *  Optional because the roster/discussion sources fold their first-page
   *  wait into the page's own skeleton. */
  isLoading?: boolean;
  /** True when the list request failed. A tab that paints its "nothing here
   *  yet" empty state on an outage tells a member the feed is empty when it
   *  never loaded (DES-22), so every paginated source reports its failure. */
  isError?: boolean;
  /** ENG-501: the latest next-page fetch failed. react-query also sets
   *  `isError` then, so a tab keeps the rows it already loaded and lets its
   *  footer retry the page. Optional because a test stub or a source
   *  without a next page may omit it. */
  isFetchNextPageError?: boolean;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch?: () => void;
}

export interface CommunityPostsResult extends PulsePaging {
  /** Pinned announcements across every loaded page, in server order. */
  pinned: Post[];
  /** The running Pulse feed (non-pinned posts) across every loaded page. */
  pulse: Post[];
  /** True while the FIRST page is in flight. The Pulse tab used to paint a
   *  fixed 500ms fake skeleton instead, which made cached data wait and hid
   *  the real fetch state entirely. Always false in demo mode (no network). */
  isLoading: boolean;
}

/** The next posts page, or undefined once the loaded posts reach the
 *  server's `total`. */
function nextPostsPage(
  lastPage: CommunityPostsPage,
  allPages: CommunityPostsPage[],
): number | undefined {
  const loadedCount = allPages.reduce(
    (count, page) => count + page.items.length,
    0,
  );
  return loadedCount < lastPage.total ? lastPage.page + 1 : undefined;
}

/**
 * A community's Pulse feed, paginated, read through the communities port
 * (`source/posts.ts`). Demo answers the flagship's mock pinned/pulse posts
 * synchronously with `hasNextPage: false`, with this session's "Share to a
 * community" posts above the mock board, so the Pulse tab never touches the
 * network.
 *
 * Live mode calls GET /communities/:slug/posts?page= and appends each page,
 * stopping at the server `total`. Pages are kept as raw DTOs and flattened
 * BEFORE the pinned/pulse split: `postsToPulse` is a pure map+filter over the
 * array, so running it once over the flattened list keeps pinned announcements
 * in stable server order and never duplicates or re-shuffles them as later
 * pages arrive (splitting per page and concatenating would interleave them).
 */
export function useCommunityPosts(
  slug: string | undefined,
): CommunityPostsResult {
  const source = useCommunitySource();
  const { t } = useTranslation();
  const paged = useCommunityPagedRead<
    CommunityPostsPage,
    CommunityPostsSnapshot
  >({
    // The scope is part of the key so demo and live caches never cross.
    queryKey: communityKeysFor(source.scope).posts(slug),
    snapshot: source.postsSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    readPage: (page) => source.readPostsPage(slug!, page),
    initialPageParam: 1,
    getNextPageParam: nextPostsPage,
    enabled: Boolean(slug),
  });

  const rawPosts = useMemo(
    () => (paged.pages ?? []).flatMap((page) => page.items),
    [paged.pages],
  );
  // Mapped outside the read (pages stay raw DTOs), so the adapter's
  // translated fallbacks follow a language switch with no refetch.
  const split = useMemo(
    () => postsToPulse(rawPosts, slug ?? "", t),
    [rawPosts, slug, t],
  );

  // The demo board comes whole from the snapshot, and the paging fields
  // below are inert then (`hasNextPage` false, no-op fetches).
  const board = paged.snapshot ?? split;
  return {
    pinned: board.pinned,
    pulse: board.pulse,
    hasNextPage: paged.hasNextPage,
    fetchNextPage: paged.fetchNextPage,
    isFetchingNextPage: paged.isFetchingNextPage,
    isFetchNextPageError: paged.isFetchNextPageError,
    isLoading: paged.isLoading,
    isError: paged.isError,
    refetch: paged.refetch,
  };
}

/** What a Pulse search came back with. `pinned` is deliberately absent: a
 *  result list is one flat set of matches, so a pinned match reads in the same
 *  place as any other rather than being lifted to the top of a search. */
export interface CommunityPostSearchResult extends PulsePaging {
  /** Every matching post across the loaded result pages. */
  matches: Post[];
  isLoading: boolean;
  isError: boolean;
  isFetchNextPageError: boolean;
}

/**
 * Server-side search across a community's whole post history, page by page.
 *
 * Genuinely server-side (the backend applies `q` in-query, so `total` counts
 * matches), which is what lets the Pulse tab present results plainly: unlike
 * the roster's client-side filter, there is no "only the posts already loaded"
 * caveat to make. Its own infinite query, keyed by the term, so switching back
 * to an empty search restores the untouched feed from cache instead of
 * refetching it.
 *
 * The demo snapshot answers no matches (demo has no server search), and the
 * query waits for a non-empty term, so the Pulse tab can call it
 * unconditionally and simply ignore the result while nobody is searching.
 */
export function useCommunityPostSearch(
  slug: string | undefined,
  searchTerm: string,
): CommunityPostSearchResult {
  const source = useCommunitySource();
  const { t } = useTranslation();
  const trimmedTerm = searchTerm.trim();
  const paged = useCommunityPagedRead<CommunityPostsPage, Post[]>({
    queryKey: communityKeysFor(source.scope).postSearch(slug, trimmedTerm),
    snapshot: source.postSearchSnapshot(slug, trimmedTerm),
    // `enabled` holds the slug back, so the read only runs with one.
    readPage: (page) => source.searchPostsPage(slug!, trimmedTerm, page),
    initialPageParam: 1,
    getNextPageParam: nextPostsPage,
    enabled: Boolean(slug) && trimmedTerm.length > 0,
  });

  const rawPosts = useMemo(
    () => (paged.pages ?? []).flatMap((page) => page.items),
    [paged.pages],
  );
  const split = useMemo(
    () => postsToPulse(rawPosts, slug ?? "", t),
    [rawPosts, slug, t],
  );
  const snapshotMatches = paged.snapshot;
  const matches = useMemo(
    () => snapshotMatches ?? [...split.pinned, ...split.pulse],
    [snapshotMatches, split.pinned, split.pulse],
  );

  return {
    matches,
    hasNextPage: paged.hasNextPage,
    fetchNextPage: paged.fetchNextPage,
    isFetchingNextPage: paged.isFetchingNextPage,
    isLoading: paged.isLoading,
    isError: paged.isError,
    // ENG-501: also sets `isError`; the results keep their loaded matches.
    isFetchNextPageError: paged.isFetchNextPageError,
  };
}
