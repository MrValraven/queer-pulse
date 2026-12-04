import { useMemo, useState } from "react";
import type { ItemsPage } from "../../../shared/api/pagination";
import type { CommunityReplyDTO } from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityRepliesResult {
  /** Replies beyond the post's embedded preview, oldest-first, in the order
   *  loaded so far. Append after the embedded `post.replies` preview. */
  extraReplies: CommunityReplyDTO[];
  /** True once another page of replies is known/likely to exist. */
  hasMore: boolean;
  /** Fetch the next page (a no-op in demo, or once nothing more exists). */
  loadMore: () => void;
  isLoadingMore: boolean;
}

/**
 * "Load more replies" for a single community post, continuing past the
 * bounded preview `CommunityPostDTO.replies` already embeds (see
 * `community-posts.service.ts`'s `topRepliesByPost`). `page=1` there is the
 * SAME window as the embedded preview (same page size, same oldest-first
 * order), so this hook starts requesting at `page=2` — no separate cursor to
 * keep in sync between the embedded preview and this endpoint.
 *
 * Lazy by design: nothing fetches until `loadMore()` is called once (a click
 * on "Load more replies"), so simply expanding a thread never issues an extra
 * request for posts that fit entirely in the preview. The demo snapshot
 * answers no replies past the preview (a mock post embeds its full array),
 * so this is always inert there.
 */
export function useCommunityReplies(
  slug: string,
  postId: string | undefined,
  replyCount: number,
  previewCount: number,
): CommunityRepliesResult {
  const source = useCommunitySource();
  const [hasRequestedMore, setHasRequestedMore] = useState(false);

  const paged = useCommunityPagedRead<
    ItemsPage<CommunityReplyDTO>,
    CommunityReplyDTO[]
  >({
    queryKey: communityKeysFor(source.scope).postReplies(slug, postId),
    snapshot: source.postRepliesSnapshot(slug, postId),
    // Never auto-fetches on mount/enable: every fetch (first page and every
    // "load more" after) is driven explicitly by `loadMore()` below, so
    // simply expanding a thread never issues a request on its own.
    enabled: false,
    initialPageParam: 2,
    // `loadMore` only runs with a post id (`canLoadMore` below).
    readPage: (page) => source.readPostRepliesPage(slug, postId!, page),
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount =
        previewCount +
        allPages.reduce((count, page) => count + page.items.length, 0);
      return loadedCount < lastPage.total ? lastPage.page + 1 : undefined;
    },
  });
  const canLoadMore =
    !paged.isSnapshotAnswered && Boolean(postId) && previewCount < replyCount;

  const snapshotReplies = paged.snapshot;
  const extraReplies = useMemo(
    () => snapshotReplies ?? (paged.pages ?? []).flatMap((page) => page.items),
    [snapshotReplies, paged.pages],
  );

  return {
    extraReplies,
    hasMore: canLoadMore && (!hasRequestedMore || paged.hasNextPage),
    loadMore: () => {
      if (!canLoadMore) return;
      setHasRequestedMore(true);
      paged.fetchNextPage();
    },
    isLoadingMore:
      hasRequestedMore && (paged.isLoading || paged.isFetchingNextPage),
  };
}
