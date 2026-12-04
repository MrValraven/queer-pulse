import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DirectoryPlace } from "../directoryPlaces";
import { DIRECTORY_KEY } from "./directoryQueryKey";
import { useDirectorySource } from "./useDirectorySource";

/** Body for `PATCH /listings/:ref/reviews/:reviewId/reply`. */
export interface ReplyToReviewInput {
  reviewId: string;
  text: string;
}

/**
 * Post (or overwrite) the listing owner's single public reply to a review.
 *
 * The live adapter PATCHes the owner-gated endpoint, addressed by the
 * listing's `ref` (a different identifier from its `slug`, see
 * `DirectorySpacePage`'s `owned.ref`), and the hook invalidates the detail
 * query so the refreshed reply comes straight from the server. The demo
 * adapter never hits the network: without `isServerReconciled` the hook
 * patches the matching review's `ownerReply` directly into the cached detail
 * (keyed by `slug`, the detail page's own read key), mirroring
 * `useSubmitReview`'s cache-patch approach.
 */
export function useReplyToReview(ref: string, slug: string) {
  const source = useDirectorySource();
  const queryClient = useQueryClient();

  return useMutation<void, Error, ReplyToReviewInput>({
    // The composer toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ reviewId, text }) =>
      source.replyToReview(ref, reviewId, text),
    onSuccess: (_data, { reviewId, text }) => {
      if (!source.capabilities.isServerReconciled) {
        const at = new Date().toISOString();
        queryClient.setQueriesData<DirectoryPlace | undefined>(
          { queryKey: [DIRECTORY_KEY, "detail", slug] },
          (place) => {
            if (!place) return place;
            return {
              ...place,
              reviews: place.reviews.map((review) =>
                review.id === reviewId
                  ? { ...review, ownerReply: { text, at } }
                  : review,
              ),
            };
          },
        );
        return;
      }
      void queryClient.invalidateQueries({
        queryKey: [DIRECTORY_KEY, "detail", slug],
      });
    },
  });
}
