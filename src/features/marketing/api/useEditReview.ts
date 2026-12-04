import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DirectoryPlace, Review } from "../directoryPlaces";
import type { EditReviewInput } from "./directory.api";
import { DIRECTORY_KEY } from "./directoryQueryKey";
import { useDirectorySource } from "./useDirectorySource";

/** Mean of a review set to one decimal, as the detail page displays it. */
function recomputeRating(reviews: Review[]): { score: string; count: number } {
  if (reviews.length === 0) return { score: "0", count: 0 };
  const total = reviews.reduce((sum, review) => sum + review.stars, 0);
  return { score: (total / reviews.length).toFixed(1), count: reviews.length };
}

export interface EditReviewVariables extends EditReviewInput {
  reviewId: string;
}

/**
 * Rewrite your own review in place.
 *
 * The endpoint is author-gated and answers 403 for anybody else, so the UI
 * offers the affordance only on a review whose `authorSlug` matches the
 * signed-in member (see `DirectoryReviewCard`). The API is the enforcement;
 * this is the matching signifier.
 *
 * The live adapter PATCHes and the hook invalidates the listing's detail
 * query, so the edited text, the recomputed star rating and the server-owned
 * `editedAt`/`isEditedAfterOwnerReply` flags all come straight from the
 * server. The demo adapter never hits the network: without
 * `isServerReconciled` the hook patches the matching review in the cached
 * detail directly, mirroring `useSubmitReview`.
 */
export function useEditReview(slug: string) {
  const source = useDirectorySource();
  const queryClient = useQueryClient();

  return useMutation<Review | null, Error, EditReviewVariables>({
    // The composer toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ reviewId, ...input }) =>
      source.editReview(slug, reviewId, input),
    onSuccess: (updated, variables) => {
      if (!source.capabilities.isServerReconciled) {
        const editedAt = new Date().toISOString();
        queryClient.setQueriesData<DirectoryPlace | undefined>(
          { queryKey: [DIRECTORY_KEY, "detail", slug] },
          (place) => {
            if (!place) return place;
            const reviews = place.reviews.map((review) =>
              review.id === variables.reviewId
                ? {
                    ...review,
                    stars: variables.stars,
                    text: variables.text,
                    editedAt,
                  }
                : review,
            );
            return { ...place, reviews, rating: recomputeRating(reviews) };
          },
        );
        return;
      }
      // Patch the server's own answer straight in so the row settles without a
      // flash, then revalidate for the recomputed listing rating.
      if (updated) {
        queryClient.setQueriesData<DirectoryPlace | undefined>(
          { queryKey: [DIRECTORY_KEY, "detail", slug] },
          (place) =>
            place
              ? {
                  ...place,
                  reviews: place.reviews.map((review) =>
                    review.id === updated.id ? updated : review,
                  ),
                }
              : place,
        );
      }
      void queryClient.invalidateQueries({
        queryKey: [DIRECTORY_KEY, "detail", slug],
      });
    },
  });
}
