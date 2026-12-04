import { useMemo } from "react";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { postDtoToPost } from "./communities.adapters";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityPostAnswer } from "./source/posts";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";
import type { Post } from "../community.model";

export interface CommunityPostResult {
  post: Post | null;
  /** True when the post does not exist, or exists behind a wall this viewer
   *  is not inside. The backend answers both with the same 404 on purpose, so
   *  holding a post id never confirms that a private community has it. */
  notFound: boolean;
  isLoading: boolean;
  /** A non-404 failure: the page offers a retry rather than a permanent
   *  "this post is gone". Never true in demo mode (no network). */
  isError: boolean;
  refetch: () => void;
}

const NOOP = () => {};

/**
 * One community post by id, for the permalink page
 * (`/community/:slug/post/:postId`).
 *
 * Read through the communities port (`source/posts.ts`). Demo reads the
 * flagship mock's own pinned/pulse arrays synchronously, so the page works
 * standalone with no server. Live calls `GET /communities/:slug/posts/:id`,
 * which applies exactly the gates the timeline applies to the same row.
 *
 * The query key is prefixed `["community-posts", slug]` deliberately: every
 * post mutation in `useCommunityMutations` already invalidates that prefix, so
 * a reply, reaction, edit, delete or restore performed on this page refreshes
 * it without a single new invalidation call.
 */
export function useCommunityPost(
  slug: string | undefined,
  postId: string | undefined,
): CommunityPostResult {
  const source = useCommunitySource();
  const { t } = useTranslation();
  const snapshot = source.postSnapshot(slug, postId);
  const read = useCommunityRead<CommunityPostAnswer>({
    queryKey: communityKeysFor(source.scope).post(slug, postId),
    snapshot,
    // `enabled` holds the slug and the id back, so the read only runs with
    // both.
    read: () => source.readPost(slug!, postId!),
    enabled: Boolean(slug) && Boolean(postId),
  });

  // Mapped outside the read (the cached answer stays a raw DTO) so the
  // adapter's translated fallbacks follow a language switch with no refetch,
  // matching `useCommunityPosts`.
  const liveAnswer = read.data;
  const livePost = useMemo(
    () =>
      liveAnswer?.dto ? postDtoToPost(liveAnswer.dto, slug ?? "", t) : null,
    [liveAnswer, slug, t],
  );

  if (snapshot !== undefined) {
    const snapshotPost = snapshot.post ?? null;
    return {
      post: snapshotPost,
      notFound: !snapshotPost,
      isLoading: false,
      isError: false,
      refetch: NOOP,
    };
  }

  return {
    post: livePost,
    notFound: Boolean(liveAnswer) && !liveAnswer?.dto,
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}
