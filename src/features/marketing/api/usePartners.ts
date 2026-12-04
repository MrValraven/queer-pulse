import { useInfiniteQuery } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { Partner } from "../partnerDetails.types";
import type { PartnersPage } from "./partnershipSource";
import type { Region } from "./partners.api";
import { usePartnershipSource } from "./usePartnershipSource";

export interface PartnersResult {
  /** All partners fetched so far, flattened across loaded pages. */
  items: Partner[];
  /** Server-reported total across all pages. */
  total: number;
  /** True when another page is available (always false in demo). */
  hasNextPage: boolean;
  /** Fetch and append the next page (no-op once exhausted / in demo). */
  fetchNextPage: () => void;
  /** True while a subsequent page loads. */
  isFetchingNextPage: boolean;
  /**
   * ENG-501: the latest next-page fetch failed. React Query also sets
   * `isError` then, so the page keeps the partners already loaded and lets
   * the load-more footer retry that page. Always false in demo, which serves
   * one page.
   */
  isFetchNextPageError: boolean;
  /** True while the first page is in flight. */
  isLoading: boolean;
  /**
   * True when the list read failed (DES-22). The page MUST branch on this
   * before it branches on `items.length === 0`: an outage rendered as "no
   * partners" tells a visitor nobody stands with us.
   */
  isError: boolean;
  /** Re-run the failed read, for the error state's retry. */
  refetch: () => void;
}

/**
 * Partners listing source (approved partners only), paginated in live mode.
 *
 * The demo adapter returns the page's own `PARTNERS` registry as a single
 * synthetic page: same items, no network, and `hasNextPage` resolves to false
 * (loaded === total) so no "Load more" ever appears and the demo render is
 * unchanged.
 *
 * The live adapter calls GET /partners?region=&page= and the hook appends
 * each page, stopping at the server `total`. The page's region chips filter
 * client-side over whatever has been loaded, in both modes, exactly as the
 * prototype does today.
 */
export function usePartners(params: { region?: Region } = {}): PartnersResult {
  const source = usePartnershipSource();
  const query = useInfiniteQuery<PartnersPage>({
    queryKey: ["partners", isDemoScope(source.scope), params],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      source.readPartnersPage(params, pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce(
        (loadedCount, page) => loadedCount + page.items.length,
        0,
      );
      return loaded < lastPage.total ? lastPage.page + 1 : undefined;
    },
  });

  const pages = query.data?.pages ?? [];
  return {
    items: pages.flatMap((page) => page.items),
    total: pages[0]?.total ?? 0,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
