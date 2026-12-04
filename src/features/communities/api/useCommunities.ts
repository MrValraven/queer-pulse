import { useTranslation } from "../../../shared/i18n/useTranslation";
import type {
  CommunitiesQuery,
  CommunityBrowseFacets,
} from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityDirectoryPage } from "./source/directory";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";
import type { Community } from "../../homepage/data/types";

export interface CommunitiesResult {
  /** Every community fetched so far, flattened across the loaded pages. */
  items: Community[];
  /** Server-reported total across all pages (demo: the registry length). */
  total: number;
  /** True when another page is available (live only; always false in demo). */
  hasNextPage: boolean;
  /** Fetch and append the next page (no-op once `hasNextPage` is false). */
  fetchNextPage: () => void;
  /** True while a subsequent page is loading. */
  isFetchingNextPage: boolean;
  /** True while the first page is in flight. */
  isLoading: boolean;
  /**
   * True when the list request failed. Without it an outage renders as the
   * "no communities match" empty state, which reads as an answer to a
   * directory that never loaded (DES-22).
   */
  isError: boolean;
  /** ENG-501: the latest next-page fetch failed. react-query also sets
   *  `isError` then, so a grid keeps the cards already loaded and lets its
   *  footer retry the page. Demo's single synthetic page never sets it. */
  isFetchNextPageError: boolean;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch: () => void;
  /**
   * Availability counts for the filters that carry them, read off the FIRST
   * page: every page of one filter run shares the same facets (mirrors
   * `useMembers`). `undefined` until the first page lands, and per-option
   * `undefined` for anything the server didn't count: such a chip shows no
   * badge, because "not counted" and "nobody is here" are different answers
   * and only the second one greys the chip out.
   */
  facets?: CommunityBrowseFacets;
  /**
   * True while the rows on screen belong to the PREVIOUS params, held there by
   * `shouldKeepPreviousResults` until the new run's first page lands. Callers
   * use it to hold "Load more" (its `hasNextPage` still describes the old run)
   * and to stop reporting a count that is about to change.
   */
  isShowingPreviousResults: boolean;
}

/**
 * `CommunitiesQuery` with the sort union the backend actually accepts.
 *
 * `CommunitiesService.list` orders by `newest` (`created_at DESC`, the default
 * when the param is omitted), `name` (`name ASC, id ASC`) or `active`
 * (`active_this_week DESC, created_at DESC, id ASC`, off the indexed
 * `IDX_communities_active_this_week` counter), and `ListCommunitiesQuery.sort`
 * validates all three. `communities.api.ts`'s own union still lists only the
 * first two, so it is widened here until that file catches up. `getCommunities`
 * already serialises whatever value it is given.
 */
export type CommunitiesListQuery = Omit<CommunitiesQuery, "sort"> & {
  sort?: "newest" | "name" | "active";
};

/**
 * Discover-grid source, paginated, read through the communities port
 * (`source/directory.ts`). Demo answers the static registry, narrowed by the
 * session, as a single synthetic page (full fidelity for the type chips and
 * the living-card stats); `getNextPageParam` then sees loaded === total and
 * yields `undefined`, so demo never shows a "Load more". Live calls
 * GET /communities?filter=…&type=…&page= and appends each page, adapting
 * every card to the same view model and stopping at the server `total`.
 *
 * The page's category chips are a `type` query param on both paths, so a chip
 * narrows the WHOLE result set across every page (COM-3: a category with more
 * than one page used to false-negative "no communities match" past page 1).
 * Live hides private communities from non-members (the API omits them).
 */
export function useCommunities(
  params: CommunitiesListQuery = {},
  options: { enabled?: boolean; shouldKeepPreviousResults?: boolean } = {},
): CommunitiesResult {
  const { enabled = true, shouldKeepPreviousResults = false } = options;
  const source = useCommunitySource();
  // `language` sits in the key because `cardDtoToCommunity` resolves catalog
  // keys ("48 members" / "Members only"): a language switch has to re-map the
  // already-fetched DTOs as well as re-render.
  const { language } = useTranslation();
  // The narrowed demo list's identity: joining, leaving, founding or renaming
  // a community in demo has to re-derive the cached page, and none of them
  // touches `params`. Null on the live path, where the server owns the list.
  const demoSourceKey = source.directorySourceKey(params);
  const read = useCommunityPagedRead<CommunityDirectoryPage, never>({
    queryKey: communityKeysFor(source.scope).directory(
      params,
      language,
      demoSourceKey,
    ),
    // Demo keeps its query too (a local read with no request), so its cache
    // and its loading beat stay what they were.
    snapshot: undefined,
    // Callers may gate this fetch off when its result is unused (a profile
    // viewing another member, say).
    enabled,
    // Opt-in, because only the discover grid changes its params while
    // mounted: every facet and the sort ride in the query key, so each pick is
    // a fresh key that would otherwise drop the whole grid to `isLoading` and
    // flash six skeletons over rows that are mostly about to come back.
    // Holding the previous run on screen until the new first page lands makes
    // a re-sort a straight swap with no blank (`useMembers` does the same).
    // The other call sites pass fixed params, so their loading stays as it was.
    shouldKeepPreviousPages: shouldKeepPreviousResults,
    initialPageParam: 1,
    readPage: (pageParam) => source.readDirectoryPage(params, pageParam),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (count, page) => count + page.items.length,
        0,
      );
      return loadedCount < lastPage.total ? lastPage.page + 1 : undefined;
    },
  });

  const pages = read.pages ?? [];
  return {
    items: pages.flatMap((page) => page.items),
    total: pages[0]?.total ?? 0,
    hasNextPage: read.hasNextPage,
    fetchNextPage: read.fetchNextPage,
    isFetchingNextPage: read.isFetchingNextPage,
    isLoading: read.isLoading,
    isError: read.isError,
    isFetchNextPageError: read.isFetchNextPageError,
    refetch: read.refetch,
    facets: pages[0]?.facets,
    isShowingPreviousResults: read.isPlaceholderData,
  };
}
