import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DirectoryPlace } from "../directoryPlaces";
import type { ReviewHelpfulResponse } from "./directory.api";
import { DIRECTORY_KEY } from "./directoryQueryKey";
import type { ReviewHelpfulVariables } from "./directorySource/reviews";
import { useDirectorySource } from "./useDirectorySource";

export type { ReviewHelpfulVariables } from "./directorySource/reviews";

/**
 * Cast or withdraw a "this was helpful" vote on a review.
 *
 * The directory reads are members only and sent `private, no-store`, so each
 * review in the detail read carries the reading member's own `hasVoted`.
 * `DirectoryReviewHelpful` opens in that state, moves optimistically on the
 * press, and then takes the mutation response as the truth.
 *
 * The response's count and vote state are both patched into the cached detail,
 * so a remount of the review shows the member's vote without a refetch. The
 * demo adapter never hits the network and answers locally.
 */
export function useReviewHelpful(slug: string) {
  const source = useDirectorySource();
  const queryClient = useQueryClient();

  return useMutation<ReviewHelpfulResponse, Error, ReviewHelpfulVariables>({
    // The control reverts itself and toasts on failure, so silence the
    // global duplicate.
    meta: { silentError: true },
    mutationFn: (variables) => source.reviewHelpful(slug, variables),
    onSuccess: (response) => {
      queryClient.setQueriesData<DirectoryPlace | undefined>(
        { queryKey: [DIRECTORY_KEY, "detail", slug] },
        (place) =>
          place
            ? {
                ...place,
                reviews: place.reviews.map((review) =>
                  review.id === response.reviewId
                    ? {
                        ...review,
                        helpful: response.helpful,
                        hasVoted: response.hasVoted,
                      }
                    : review,
                ),
              }
            : place,
      );
    },
  });
}
