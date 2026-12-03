import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { DirectoryPlace } from "../directoryPlaces";
import {
  clearReviewHelpful,
  voteReviewHelpful,
  type ReviewHelpfulResponse,
} from "./directory.api";
import { DIRECTORY_KEY } from "./directoryQueryKey";

export interface ReviewHelpfulVariables {
  reviewId: string;
  /** The state the member is moving TO: `true` casts the vote, `false` takes
   *  it back. Both endpoints are idempotent, so a repeat of either is safe. */
  isVoting: boolean;
  /** The count currently on screen, used only to synthesise a demo-mode
   *  answer. Live mode always takes the server's number instead. */
  currentHelpful: number;
}

/**
 * Cast or withdraw a "this was helpful" vote on a review.
 *
 * The directory reads are members only and sent `private, no-store`, so each
 * review in the detail read carries the reading member's own `hasVoted`.
 * `DirectoryReviewHelpful` opens in that state, moves optimistically on the
 * press, and then takes the mutation response as the truth.
 *
 * The response's count and vote state are both patched into the cached detail,
 * so a remount of the review shows the member's vote without a refetch. Demo
 * mode never hits the network and answers locally.
 */
export function useReviewHelpful(slug: string) {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();

  return useMutation<ReviewHelpfulResponse, Error, ReviewHelpfulVariables>({
    // The control reverts itself and toasts on failure, so silence the
    // global duplicate.
    meta: { silentError: true },
    mutationFn: async ({ reviewId, isVoting, currentHelpful }) => {
      if (demoMode) {
        return {
          reviewId,
          helpful: Math.max(0, currentHelpful + (isVoting ? 1 : -1)),
          hasVoted: isVoting,
        };
      }
      return isVoting
        ? voteReviewHelpful(slug, reviewId)
        : clearReviewHelpful(slug, reviewId);
    },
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
