import { useId } from "react";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { ReadinessItem } from "./createGatheringChapters";
import { CreateGatheringAccessReadback } from "./CreateGatheringReadback";
import {
  ReviewGroup,
  ReviewRow,
  ReviewRows,
} from "./CreateGatheringReviewParts";
import {
  reviewCohostsText,
  reviewContentNotesText,
  reviewCostText,
  reviewCustomQuestionText,
  reviewExternalRsvpHostText,
  reviewGuestCommunitiesText,
  reviewLanguageText,
  reviewPaymentText,
  reviewRsvpCutoffText,
  reviewRsvpQuestionsText,
  reviewSpotsText,
  reviewVisibilityText,
} from "./reviewRecapReadings";
import { communityOptionLabel } from "../communities/communityKind";
import { useEventHostScope } from "./eventHostScope";
import { isPaidCostKind } from "./paymentDetails";
import type { GatheringForm } from "./useGatheringForm";
import { useHostableCommunities } from "./useHostableCommunities";

/** What every recap group receives from the recap. */
export interface ReviewGroupProps {
  form: GatheringForm;
  /** From `publishReadiness(form)`, for the rows that offer "Needed". */
  readinessItems: readonly ReadinessItem[];
  /** A group's Edit: open that chapter with focus on its head. */
  onEditChapter: (chapterIndex: number) => void;
  /** An unmet field: open its chapter and jump to it. */
  onJumpToItem: (item: ReadinessItem) => void;
}

/**
 * Chapter 3 read back: spots (or where guests RSVP instead), language, cost and, for a paid event, how
 * guests pay, who can see it, the waitlist, when RSVPs close, the community
 * (only for a host who runs or moderates one, as the chapter itself shows the
 * field), the guest communities with when their invites go out, and the
 * co-hosts picked. An event QueerPulse hosts asks none of the last three, so
 * its recap leaves them out.
 */
export function WhoReviewGroup({ form, onEditChapter }: ReviewGroupProps) {
  const { t } = useTranslation();
  const { isHouseEvent } = useEventHostScope();
  const { options: myCommunityOptions } = useHostableCommunities();
  const hostCommunity = form.communitySlug
    ? myCommunityOptions.find(
        (community) => community.slug === form.communitySlug,
      )
    : undefined;
  const communityName = hostCommunity
    ? communityOptionLabel(hostCommunity.name, hostCommunity.kind, t)
    : form.communitySlug;
  return (
    <ReviewGroup
      title={t("gatherings:create.v2.review.group.who")}
      chapterId="who"
      onEditChapter={onEditChapter}
    >
      <ReviewRows>
        {/* Guests RSVP on another site: the event has no spots here, so the
            link's row stands where the spots would. */}
        {form.isExternalRsvp ? (
          <ReviewRow
            label={t("gatherings:create.v2.who.externalRsvpLinkLabel")}
            value={reviewExternalRsvpHostText(form)}
          />
        ) : (
          <ReviewRow
            label={t("gatherings:create.v2.review.row.spots")}
            value={reviewSpotsText(form, t)}
          />
        )}
        <ReviewRow
          label={t("gatherings:create.v2.review.row.language")}
          value={reviewLanguageText(form, t)}
        />
        <ReviewRow
          label={t("gatherings:create.step3.costLabel")}
          value={reviewCostText(form, t)}
        />
        {isPaidCostKind(form.costKind) && (
          <ReviewRow
            label={t("gatherings:gathering.where.paymentHeading")}
            value={reviewPaymentText(form)}
            isMultiline
          />
        )}
        <ReviewRow
          label={t("gatherings:create.v2.review.row.visibility")}
          value={reviewVisibilityText(form, t)}
        />
        {!form.isExternalRsvp && (
          <ReviewRow
            label={t("gatherings:create.v2.who.waitlistTitle")}
            value={t(
              form.allowWaitlist
                ? "gatherings:create.v2.review.value.on"
                : "gatherings:create.v2.review.value.off",
            )}
          />
        )}
        <ReviewRow
          label={t("gatherings:create.v2.who.rsvpCutoffLabel")}
          value={reviewRsvpCutoffText(form, t)}
        />
        {!isHouseEvent && myCommunityOptions.length > 0 && (
          <ReviewRow
            label={t("gatherings:create.v2.review.row.community")}
            value={communityName}
          />
        )}
        {!isHouseEvent && myCommunityOptions.length > 0 && (
          <ReviewRow
            label={t("gatherings:guestCommunities.label")}
            value={reviewGuestCommunitiesText(form, t)}
          />
        )}
        {!isHouseEvent && (
          <ReviewRow
            label={t("gatherings:create.v2.review.row.cohosts")}
            value={reviewCohostsText(form)}
          />
        )}
      </ReviewRows>
    </ReviewGroup>
  );
}

/** The six accessibility answers, the host's note and what is still open. */
export function AccessReviewGroup({
  form,
  onEditChapter,
  onJumpToAccess,
}: ReviewGroupProps & { onJumpToAccess: () => void }) {
  const { t } = useTranslation();
  const titleId = useId();
  return (
    <ReviewGroup
      title={t("gatherings:create.v2.review.group.access")}
      titleId={titleId}
      chapterId="access"
      onEditChapter={onEditChapter}
    >
      <CreateGatheringAccessReadback
        form={form}
        labelledById={titleId}
        onJumpToAccess={onJumpToAccess}
      />
    </ReviewGroup>
  );
}

/** House rules, content notes, what the RSVP form asks and the host's own
 *  question. */
export function CareReviewGroup({ form, onEditChapter }: ReviewGroupProps) {
  const { t } = useTranslation();
  return (
    <ReviewGroup
      title={t("gatherings:create.v2.review.group.care")}
      chapterId="care"
      onEditChapter={onEditChapter}
    >
      <ReviewRows>
        <ReviewRow
          label={t("gatherings:create.v2.review.row.houseRules")}
          value={form.houseRules}
          isMultiline
        />
        <ReviewRow
          label={t("gatherings:create.v2.review.row.contentNotes")}
          value={reviewContentNotesText(form, t)}
        />
        <ReviewRow
          label={t("gatherings:create.v2.review.row.rsvpQuestions")}
          value={reviewRsvpQuestionsText(form, t)}
        />
        <ReviewRow
          label={t("gatherings:create.v2.care.customQuestionLabel")}
          value={reviewCustomQuestionText(form, t)}
        />
      </ReviewRows>
    </ReviewGroup>
  );
}
