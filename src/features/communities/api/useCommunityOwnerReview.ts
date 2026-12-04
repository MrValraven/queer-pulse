import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CommunityOwnerReviewStateDTO } from "./communityOwnerReview.api";
import { communityKeyRoots, communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityOwnerReviewResult {
  state: CommunityOwnerReviewStateDTO | null;
  isLoading: boolean;
  isError: boolean;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch: () => void;
}

/**
 * `GET /communities/:slug/owner-review`: the open request if there is one,
 * the community's own review flag, and what this viewer may do about it,
 * read through the communities port (`source/roster.ts`). The demo snapshot
 * answers a healthy community's state synchronously (the mock has no review
 * rows).
 *
 * `canOpen`/`canWithdraw` come from the server, so the danger zone never
 * reimplements the role rules: filing is moderators and co-owners, withdrawal
 * is the filer or the owner.
 */
export function useCommunityOwnerReview(
  slug: string | undefined,
  enabled = true,
): CommunityOwnerReviewResult {
  const source = useCommunitySource();
  const read = useCommunityRead<CommunityOwnerReviewStateDTO>({
    queryKey: communityKeysFor(source.scope).ownerReview(slug),
    snapshot: source.communityOwnerReviewSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityOwnerReview(slug!),
    enabled: enabled && Boolean(slug),
  });
  return {
    state: read.data ?? null,
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}

/** `POST /communities/:slug/owner-review`: file a request (moderators and
 *  co-owners). The reason is required by the backend. */
export function useOpenCommunityOwnerReview(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { reason: string }>({
    meta: { silentError: true },
    mutationFn: ({ reason }) => source.openCommunityOwnerReview(slug, reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.ownerReview(slug),
      });
    },
  });
}

/** `DELETE /communities/:slug/owner-review`: withdraw the open request (the
 *  moderator who filed it, or the owner). */
export function useWithdrawCommunityOwnerReview(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    meta: { silentError: true },
    mutationFn: () => source.withdrawCommunityOwnerReview(slug),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.ownerReview(slug),
      });
    },
  });
}
