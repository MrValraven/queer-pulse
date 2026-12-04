import { useInfiniteQuery } from "@tanstack/react-query";
import type { Cause, Commit, VolunteerFacets } from "./volunteering.api";
import { opportunityKeysFor } from "./opportunityKeys";
import type { OpportunitiesPage } from "./opportunitySource";
import { useOpportunitySource } from "./useOpportunitySource";
import type { VolunteerOpportunity } from "../volunteerOpportunities";

export interface OpportunitiesResult {
  /** All opportunities fetched so far, flattened across loaded pages. */
  items: VolunteerOpportunity[];
  /** Server-reported total across all pages. */
  total: number;
  /** True when another page is available (always false in demo). */
  hasNextPage: boolean;
  /** Fetch and append the next page (no-op once exhausted / in demo). */
  fetchNextPage: () => void;
  /** True while a subsequent page loads. */
  isFetchingNextPage: boolean;
  /**
   * True when only the NEXT page failed (ENG-501). react-query sets `isError`
   * as well, so the page keeps the roles already loaded and retries that page
   * from its footer with `fetchNextPage`.
   */
  isFetchNextPageError: boolean;
  /** True while the first page is in flight. */
  isLoading: boolean;
  /**
   * True when the list read failed (DES-22). The page MUST branch on this
   * before it branches on `items.length === 0`: an outage rendered as "no
   * opportunities" tells a member nobody needs help.
   */
  isError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
  /**
   * The sidebar's availability counts, read off the FIRST page: every page of
   * one filter run shares them. Undefined while that page is in flight, after
   * it failed, and on a server that predates the facets. Undefined means "not
   * counted", which must never render as a `0`.
   */
  facets: VolunteerFacets | undefined;
}

/**
 * Volunteer opportunities list, read through the volunteering source port and
 * appended page by page until the reported `total`.
 *
 * The demo source answers the whole registry as a single synthetic page, so
 * `hasNextPage` resolves to false (loaded === total) and no "Load more"
 * appears. The live source calls GET /volunteering?cause=&commit=&page=.
 * `cause` is lowercase on the wire; the page Title-cases it for display. The
 * page's own cause/commitment chips filter client-side over whatever has been
 * loaded, with either source, as they do today.
 */
export function useOpportunities(
  params: { cause?: Cause; commit?: Commit } = {},
): OpportunitiesResult {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const query = useInfiniteQuery<OpportunitiesPage>({
    queryKey: keys.list(params),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      source.readOpportunitiesPage(params, pageParam as number),
    getNextPageParam: (last, all) => {
      const loaded = all.reduce((n, p) => n + p.items.length, 0);
      return loaded < last.total ? last.page + 1 : undefined;
    },
  });

  const pages = query.data?.pages ?? [];
  return {
    items: pages.flatMap((p) => p.items),
    total: pages[0]?.total ?? 0,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
    facets: pages[0]?.facets,
  };
}
