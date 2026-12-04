import { apiPatch } from "../../../../shared/api/client";
import type { Review } from "../../directoryPlaces";
import {
  clearReviewHelpful,
  editReview,
  voteReviewHelpful,
  type EditReviewInput,
  type ReviewHelpfulResponse,
} from "../directory.api";

export interface ReviewHelpfulVariables {
  reviewId: string;
  /** The state the member is moving TO: `true` casts the vote, `false` takes
   *  it back. Both endpoints are idempotent, so a repeat of either is safe. */
  isVoting: boolean;
  /** The count currently on screen, used only to synthesise a demo-mode
   *  answer. Live mode always takes the server's number instead. */
  currentHelpful: number;
}

/** The writes on a listing's reviews after one exists: a helpful vote, the
 *  author's own edit and the owner's reply. */
export interface DirectoryReviewsPort {
  /** Casts or withdraws a helpful vote and answers the new count and vote
   *  state. */
  readonly reviewHelpful: (
    slug: string,
    variables: ReviewHelpfulVariables,
  ) => Promise<ReviewHelpfulResponse>;
  /** Rewrites the member's own review. Live answers the server's updated
   *  review; demo answers `null` and the hook patches the cache itself. */
  readonly editReview: (
    slug: string,
    reviewId: string,
    input: EditReviewInput,
  ) => Promise<Review | null>;
  /** Posts or overwrites the owner's single public reply. Addressed by the
   *  listing's `ref`, which is a different identifier from its `slug`. */
  readonly replyToReview: (
    ref: string,
    reviewId: string,
    text: string,
  ) => Promise<void>;
}

/** Live: the member-gated review endpoints. Each lets an `ApiError`
 *  propagate untouched, so the control can revert and name the failure. */
export function httpDirectoryReviews(): DirectoryReviewsPort {
  return {
    reviewHelpful: (slug, { reviewId, isVoting }) =>
      isVoting
        ? voteReviewHelpful(slug, reviewId)
        : clearReviewHelpful(slug, reviewId),
    editReview: (slug, reviewId, input) => editReview(slug, reviewId, input),
    replyToReview: async (ref, reviewId, text) => {
      await apiPatch(`/listings/${ref}/reviews/${reviewId}/reply`, { text });
    },
  };
}

/** Demo: nothing touches the network. The vote answers from the count on
 *  screen, and the edit and the reply resolve at once for the hook to patch
 *  into the cached detail. */
export function demoDirectoryReviews(): DirectoryReviewsPort {
  return {
    reviewHelpful: (_slug, { reviewId, isVoting, currentHelpful }) =>
      Promise.resolve({
        reviewId,
        helpful: Math.max(0, currentHelpful + (isVoting ? 1 : -1)),
        hasVoted: isVoting,
      }),
    editReview: () => Promise.resolve(null),
    replyToReview: () => Promise.resolve(),
  };
}
