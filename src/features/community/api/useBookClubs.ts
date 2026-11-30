import { useMemo } from "react";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  getCommunities,
  type CommunitiesPage,
  type CommunityCardDTO,
} from "../../communities/api/communities.api";
import type { Format } from "../readingGroups.data";

/** The curated tag each format chip asks the listing for. A club that meets
 *  either way carries both tags, so it answers both chips. */
const FORMAT_TAGS: Record<Format, string[]> = {
  irl: ["in-person-meetups"],
  online: ["virtual-online"],
  either: ["in-person-meetups", "virtual-online"],
};

const EMPTY_ITEMS: CommunityCardDTO[] = [];

export interface BookClubsResult {
  items: CommunityCardDTO[];
  total: number;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  /** The latest next-page fetch failed; the rows already loaded stay. */
  isFetchNextPageError: boolean;
  /** The failure behind `isError` or `isFetchNextPageError`, for its cause. */
  error: unknown;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * The LIVE book club directory: `GET /communities?kind=book_club`, newest
 * first, one page at a time. The server picks the page size, and paging
 * stops once the loaded rows reach the page's `total`.
 *
 * Demo mode never calls it: the demo directory is the curated `GROUPS` set,
 * filtered on the client.
 */
export function useBookClubs(format: Format | "all"): BookClubsResult {
  const { demoMode } = useDemoMode();
  const query = useInfiniteQuery<CommunitiesPage>({
    queryKey: ["book-clubs", "directory", format],
    enabled: !demoMode,
    // A chip pick is a fresh key; holding the previous rows until the new
    // first page lands keeps the grid from flashing skeletons.
    placeholderData: keepPreviousData,
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getCommunities({
        kind: "book_club",
        sort: "newest",
        page: pageParam as number,
        ...(format === "all" ? {} : { tags: FORMAT_TAGS[format] }),
      }),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (sum, page) => sum + page.items.length,
        0,
      );
      const hasMoreRows =
        lastPage.items.length > 0 && loadedCount < lastPage.total;
      return hasMoreRows ? lastPage.page + 1 : undefined;
    },
  });

  const pages = query.data?.pages;
  // Memoised on the pages, so a caller mapping the rows maps them once a page.
  const items = useMemo(
    () => (pages ? pages.flatMap((page) => page.items) : EMPTY_ITEMS),
    [pages],
  );
  const total = pages?.[pages.length - 1]?.total ?? 0;

  return {
    items,
    total,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    isFetchNextPageError: query.isFetchNextPageError,
    error: query.error,
    isLoading: query.isLoading,
    isError: query.isError && !query.isFetchNextPageError,
    refetch: () => void query.refetch(),
  };
}
