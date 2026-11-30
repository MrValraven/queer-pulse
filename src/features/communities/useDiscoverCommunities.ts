import { useState } from "react";
import { useDebouncedValue, useSimulatedLoad } from "../../shared/hooks";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import type { Community, CommunityType } from "../homepage/data/types";
import { useCommunities } from "./api/useCommunities";
import { useFeaturedCommunity } from "./api/useFeaturedCommunity";
import { useCommunitiesTagsFilter } from "./useCommunitiesTagsFilter";
import { toDiscoverCategoryCounts } from "./discoverCategoryCounts";
import {
  MEMBERSHIP_API_FILTER,
  type CommunitiesMembership,
  type DiscoverSort,
} from "./communitiesDiscover.data";

/**
 * All communities-grid state, queries and derived lists, so `CommunitiesGrid`
 * is layout only and stays under the repo's 200-line-per-component limit. A
 * plain hook (no JSX), so the limit doesn't apply here.
 *
 * Called ONCE per `/communities` visit, up in `CommunitiesHubPage`, which
 * threads it through the filter layout (sidebar, search, sort, chips) and the
 * grid it feeds.
 *
 * `membership` is the Membership control's pick. Every option draws the same
 * grid, facets and cards; only the list endpoint's `filter` param changes
 * ("joined" sends `mine`, "not-joined" sends `not_joined`, "all" sends
 * nothing), so the three cannot drift in behaviour. Search, filters and sort
 * stay as they are when the pick changes.
 */
/** Everything `CommunitiesFilterLayout` and `CommunitiesGrid` need, as one
 *  object, so the hub page can thread the shared state through both without
 *  20 props at every level. */
export type DiscoverCommunities = ReturnType<typeof useDiscoverCommunities>;

export function useDiscoverCommunities(
  membership: CommunitiesMembership = "all",
) {
  const { demoMode } = useDemoMode();
  const { isMember } = useCommunityMembership();
  const isJoinedOnly = membership === "joined";
  const [searchInput, setSearchInput] = useState("");
  // Search only fans out to the network once the member pauses typing for
  // 300ms (same debounce timing as the other list-with-search controls, e.g.
  // AdminListingsHeader). Every distinct debounced term is its own react-query
  // key, so a fresh search naturally restarts pagination at page 1 and leaves
  // the previous term's loaded pages behind.
  const debouncedSearch = useDebouncedValue(searchInput, 300);
  const q = debouncedSearch.trim();
  // Sort fans out immediately with no debounce: it is a discrete pick from the
  // sort select. The same mechanism resets pagination to page 1: it's part of
  // the react-query key `useCommunities` builds from `params`, so a changed
  // sort is a fresh key that starts its own pages.
  const [sort, setSort] = useState<DiscoverSort>("newest");
  const [filter, setFilter] = useState<"all" | CommunityType>("all");
  const [isOpenOnly, setIsOpenOnly] = useState(false);
  const [isBusyOnly, setIsBusyOnly] = useState(false);
  // Synced with `?tags=`; see the hook's doc comment for why only this
  // filter round-trips through the URL.
  const [tagIds, setTagIds] = useCommunitiesTagsFilter();
  const [joining, setJoining] = useState<Community | null>(null);

  const {
    items: communities,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isLoading: isFetchingFirstPage,
    isError: isListError,
    isFetchNextPageError,
    refetch: retryList,
    facets,
    isShowingPreviousResults: isShowingStaleResults,
  } = useCommunities(
    {
      filter: MEMBERSHIP_API_FILTER[membership],
      q: q || undefined,
      // Every sort the sort select offers is a server sort: "name" orders by
      // `name ASC, id ASC` and "active" by the indexed
      // `communities.active_this_week DESC` (then `created_at DESC, id ASC`), so
      // page 1 of "Most active" really is the most active overall. "Newest" is
      // the endpoint's own default order, so it travels as an omitted param:
      // that keeps the default grid's query key identical to the plain
      // `useCommunities({})` key other surfaces mount, so they share one
      // cache entry and one request.
      sort: sort === "newest" ? undefined : sort,
      type: filter === "all" ? undefined : filter,
      access: isOpenOnly ? "public" : undefined,
      // Server-side since the backend gained `?busy=true` over the indexed
      // `communities.active_this_week` counter. It used to be a client-side cut
      // that first had to drain every remaining page into the browser.
      busy: isBusyOnly || undefined,
      tags: tagIds.length ? tagIds : undefined,
    },
    {
      // Sort and every facet ride in the query key, so each pick is a fresh
      // key. Holding the previous run's cards on screen until the new first
      // page lands keeps a re-sort a straight swap from old cards to new.
      shouldKeepPreviousResults: true,
    },
  );
  // ENG-501: react-query also sets `isError` when only the next page failed,
  // or a background refetch did. The error panel is for a directory with
  // nothing loaded; loaded cards stay and the footer retries the failed page.
  const hasListFailed = isListError && communities.length === 0;
  // The 600ms placeholder skeleton is a demo-prototype device; live mode waits
  // on the real first page alone, so a visit gains no extra half second.
  const isSimulatedLoading = useSimulatedLoad();
  const isLoading = demoMode ? isSimulatedLoading : isFetchingFirstPage;

  // The featured community shows in the page header's spotlight
  // (CommunitiesHubHeader, its own always-on call on this same query key).
  // Here it only decides the grid's dedupe: on the platform's whole pool
  // ("all" and "not-joined", nothing narrowed) the grid leaves it out so it
  // appears once on the page, and once the member narrows the list (search,
  // category, either quick filter, tags) it comes back as an ordinary result.
  // On "joined" the fetch is skipped outright and the grid lists every
  // joined community as it is. On "not-joined" a featured community the
  // viewer has joined is out of the pool already.
  const featured = useFeaturedCommunity({ enabled: !isJoinedOnly });
  const isFeaturedJoined = featured
    ? demoMode
      ? Boolean(featured.slug && isMember(featured.slug))
      : featured.myRole != null
    : false;
  const isShowingFeatured =
    !isJoinedOnly &&
    !(membership === "not-joined" && isFeaturedJoined) &&
    Boolean(featured) &&
    !q &&
    filter === "all" &&
    !isOpenOnly &&
    !isBusyOnly &&
    tagIds.length === 0;

  const isShowingSkeletons = isLoading;

  // The server does the real `type`/`q`/`access`/`busy` filtering AND the real
  // ordering (`useCommunities`'s params), so `communities` already IS the
  // filtered, sorted set: no client-side re-filter or re-sort over the pages
  // that happen to be loaded. "Most active" used to be the exception. It left
  // the server on its default order and then pulled every remaining page into
  // the browser, one request after another, purely to re-sort in memory: 20
  // sequential round trips for a 400-community directory, with six skeletons
  // on screen for all of them. It is `sort=active` now, one request, ordered
  // by the server off the indexed `active_this_week` counter, which is also
  // what makes it paginate: page 2 continues the same ranking that page 1
  // started.
  const visible = communities;
  const gridItems = isShowingFeatured
    ? visible.filter((community) => community.slug !== featured!.slug)
    : visible;

  // Tag counts are a live facet: the server counts them over this same request's filters with the
  // `tags` filter itself lifted, so a number answers "how many would I get if
  // I picked this tag as well", and a 0 is a dead end worth greying out.
  // Nothing narrows or reorders the list client-side any more, so what the
  // server counted is what the grid shows. `undefined` until the first page
  // lands.
  const tagCounts = facets?.tags;
  // The same live facet for the two quick-filter checkboxes, each counted with
  // its own predicate lifted and the other still applied. `undefined` until
  // the first page lands (and on a server that predates the facet), which the
  // panel renders as no count: "not counted" and "nobody is here" are
  // different answers and only the second one may grey a checkbox out.
  const openToAllCount = facets?.openToAll;
  const busyCount = facets?.busy;

  // The Category rows are the same live facet, counted with the `type` filter
  // lifted and search, both quick filters and tags applied, so each row's
  // number follows whatever else the member has narrowed by. Off the same
  // response as the grid: no extra request. Empty until the first page lands.
  const categoryCounts = toDiscoverCategoryCounts(facets);

  const hasActiveRefinement =
    Boolean(q) ||
    filter !== "all" ||
    isOpenOnly ||
    isBusyOnly ||
    tagIds.length > 0;

  const resetRefinements = () => {
    setSearchInput("");
    setFilter("all");
    setIsOpenOnly(false);
    setIsBusyOnly(false);
    setTagIds([]);
    setSort("newest");
  };

  return {
    demoMode,
    membership,
    q,
    searchInput,
    setSearchInput,
    sort,
    setSort,
    filter,
    setFilter,
    isOpenOnly,
    setIsOpenOnly,
    isBusyOnly,
    setIsBusyOnly,
    tagIds,
    setTagIds,
    joining,
    setJoining,
    featured,
    isShowingFeatured,
    isShowingSkeletons,
    // True while the grid is still showing the PREVIOUS sort/filter's rows.
    // "Load more" is held during it: `hasNextPage` describes the run on
    // screen, and paging it would append the incoming run's page 2 under it.
    isShowingStaleResults,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    visible,
    gridItems,
    // Kept apart from "nothing matched": a failed directory read must not be
    // rendered as an empty result set (DES-22).
    hasListFailed,
    retryList,
    categoryCounts,
    tagCounts,
    openToAllCount,
    busyCount,
    hasActiveRefinement,
    resetRefinements,
  };
}
