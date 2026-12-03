import { useState } from "react";
import { Link } from "react-router-dom";
import { FiThumbsUp } from "react-icons/fi";
import { useToast } from "../../shared/components/feedback/useToast";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useFormat } from "../../shared/i18n/format";
import { useAuth } from "../../app/providers/authContext";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { useReviewHelpful } from "./api/useReviewHelpful";
import type { Review } from "./directoryPlaces";
import { REVIEW_HELPFUL_OVERRIDES, failureToast } from "./marketingErrorCopy";
import s from "./DirectorySpacePage.module.css";

interface Props {
  review: Review;
  slug: string;
  /** True when the signed-in member wrote this review. The endpoint answers
   *  400 for your own review, so the control never offers the action. */
  isOwnReview: boolean;
  /** Moderation preview: the count is still worth seeing, the action is not
   *  offered. */
  isReadOnly: boolean;
}

/**
 * "Members found this helpful": a real button with the real count.
 *
 * The directory reads are members only and never cached for another reader,
 * so each review carries the reading member's own `hasVoted`. The control
 * opens in that state, moves optimistically on the press, and then takes the
 * mutation response as the truth for both the count and the vote state. A
 * failed press puts both back. Until the member presses, the prop drives the
 * state, so a refetch shows what the server sent.
 */
export function DirectoryReviewHelpful({
  review,
  slug,
  isOwnReview,
  isReadOnly,
}: Props) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { user } = useAuth();
  const { showToast } = useToast();
  const helpfulVote = useReviewHelpful(slug);
  const [localHasVoted, setLocalHasVoted] = useState<boolean | null>(null);
  const [localHelpful, setLocalHelpful] = useState<number | null>(null);

  const hasVoted = localHasVoted ?? review.hasVoted ?? false;
  const count = localHelpful ?? review.helpful;
  const label = t("marketing:directory.detail.reviews.helpfulCta");
  // The accessible name opens with the visible label, then says what the
  // number means, so the count is never a bare digit to a screen reader.
  const ariaLabel = t("marketing:directory.detail.reviews.helpfulAria", {
    count,
  });
  const face = (
    <>
      <FiThumbsUp aria-hidden />
      {label}
      <span className={s.helpfulCount}>
        <RollingNumber value={fmt.number(count)} numericValue={count} />
      </span>
    </>
  );

  if (isReadOnly || isOwnReview) {
    return <span className={s.helpfulStatic}>{face}</span>;
  }

  // A viewer with no session sees the count exactly as members do. Pressing
  // routes them to sign in, matching how Save already behaves here.
  if (!user) {
    return (
      <Link
        to={routes.signIn}
        className={s.helpfulBtn}
        aria-label={t("marketing:directory.detail.reviews.helpfulSignIn")}
      >
        {face}
      </Link>
    );
  }

  const handlePress = () => {
    if (helpfulVote.isPending) return;
    const isVoting = !hasVoted;
    const previousCount = count;
    setLocalHasVoted(isVoting);
    setLocalHelpful(Math.max(0, previousCount + (isVoting ? 1 : -1)));
    helpfulVote.mutate(
      { reviewId: review.id, isVoting, currentHelpful: previousCount },
      {
        onSuccess: (response) => {
          setLocalHasVoted(response.hasVoted);
          setLocalHelpful(response.helpful);
        },
        onError: (error) => {
          setLocalHasVoted(!isVoting);
          setLocalHelpful(previousCount);
          showToast(
            failureToast(
              error,
              t,
              "marketing:directory.detail.reviews.helpfulErrorTitle",
              REVIEW_HELPFUL_OVERRIDES,
            ),
            "error",
          );
        },
      },
    );
  };

  return (
    <button
      type="button"
      className={[s.helpfulBtn, hasVoted && s.helpfulBtnOn]
        .filter(Boolean)
        .join(" ")}
      aria-pressed={hasVoted}
      aria-label={ariaLabel}
      onClick={handlePress}
    >
      {face}
    </button>
  );
}
