import { useMemo } from "react";
import {
  useInfiniteQuery,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CommunitySource } from "../../api/communitySource";
import { useCommunitySource } from "../../api/useCommunitySource";
import type {
  CommunityGiftAllowanceDTO,
  CommunityMemberGiftsResponse,
  CommunityShelfGiftDTO,
} from "./communityBadges.api";
import { communityBadgeKeysFor } from "./communityBadgeKeys";

/**
 * Gift reads through the communities port: the sender's weekly allowance, the
 * recipient's own shelf and the marks anyone can see on a member. A refusal
 * the adapter answers is the query's error in both modes. No caller mounts
 * these in a space.
 */

interface GiftReadOptions {
  enabled?: boolean;
}

interface ShelfPage {
  items: CommunityShelfGiftDTO[];
  total: number;
  page: number;
}

export interface MyCommunityGiftsResult {
  gifts: CommunityShelfGiftDTO[];
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  isLoading: boolean;
  isError: boolean;
  /** The failure behind `isError`, for a cause line that names it. */
  error: unknown;
  /** The latest next-page fetch failed; the pages already loaded stay. */
  isFetchNextPageError: boolean;
  /** A retry or background read is in flight. */
  isRefetching: boolean;
  refetch: () => void;
}

/** An adapter that is not server kept answers from a store that never
 *  changes on its own, so its read stays fresh until a write invalidates it. */
const giftStaleTime = (source: CommunitySource) =>
  source.capabilities.isServerKept ? undefined : Infinity;

/** The port's viewer part for the key: what a demo answer depends on (the
 *  viewer's membership and seat), so a demo join, leave or role change reads
 *  fresh. Live has none, and neither does a read with no slug yet. */
function viewerKeyPartFor(
  source: CommunitySource,
  slug: string | undefined,
): readonly unknown[] {
  return slug ? source.badgeViewerKeyPart(slug) : [];
}

/** The staff caller's gifts sent in the last 7 days against the weekly cap. */
export function useCommunityGiftAllowance(
  slug: string | undefined,
  options: GiftReadOptions = {},
): UseQueryResult<CommunityGiftAllowanceDTO> {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  return useQuery<CommunityGiftAllowanceDTO>({
    queryKey: communityBadgeKeysFor(source.scope).allowance(
      slug ?? "",
      language,
      viewerKeyPartFor(source, slug),
    ),
    enabled: enabled && Boolean(slug),
    staleTime: giftStaleTime(source),
    queryFn: () => source.readCommunityGiftAllowance(slug!),
  });
}

/**
 * The viewer's own received gifts, newest first, hidden ones included. Pages
 * of 20 are appended until the server `total`, shaped like `useRoster`.
 */
export function useMyCommunityGifts(
  slug: string | undefined,
  options: GiftReadOptions = {},
): MyCommunityGiftsResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  const isEnabled = enabled && Boolean(slug);
  const query = useInfiniteQuery<ShelfPage>({
    queryKey: communityBadgeKeysFor(source.scope).shelf(
      slug ?? "",
      language,
      viewerKeyPartFor(source, slug),
    ),
    enabled: isEnabled,
    initialPageParam: 1,
    staleTime: giftStaleTime(source),
    queryFn: async ({ pageParam }) => {
      const page = pageParam as number;
      const response = await source.readMyCommunityGifts(slug!, page);
      return {
        items: response.items,
        total: response.total,
        page: response.page,
      };
    },
    getNextPageParam: (last, all) => {
      const loaded = all.reduce((count, page) => count + page.items.length, 0);
      return last.items.length > 0 && loaded < last.total
        ? last.page + 1
        : undefined;
    },
  });

  const gifts = useMemo(
    () => (query.data?.pages ?? []).flatMap((page) => page.items),
    [query.data],
  );

  return {
    gifts,
    hasNextPage: query.hasNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
    isFetchingNextPage: query.isFetchingNextPage,
    // Status-based: a query paused offline has no data and is not fetching.
    isLoading: isEnabled && query.isPending,
    isError: query.isError,
    error: query.error,
    isFetchNextPageError: query.isFetchNextPageError,
    isRefetching: query.isRefetching,
    refetch: () => void query.refetch(),
  };
}

/** The visible gift marks on one member, with whether the viewer may remove each. */
export function useCommunityMemberGifts(
  slug: string | undefined,
  memberSlug: string | undefined,
  options: GiftReadOptions = {},
): UseQueryResult<CommunityMemberGiftsResponse> {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  return useQuery<CommunityMemberGiftsResponse>({
    queryKey: communityBadgeKeysFor(source.scope).memberGifts(
      slug ?? "",
      memberSlug ?? "",
      language,
      viewerKeyPartFor(source, slug),
    ),
    enabled: enabled && Boolean(slug) && Boolean(memberSlug),
    staleTime: giftStaleTime(source),
    queryFn: () => source.readCommunityMemberGifts(slug!, memberSlug!),
  });
}
