import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { FiCalendar, FiImage, FiLink } from "react-icons/fi";
import { AddToCalendarSheet } from "../../../shared/components/calendar/AddToCalendarSheet";
import { Button } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { StoryImagePreviewModal } from "../../../shared/storyShare/StoryImagePreviewModal";
import type { GatheringForm } from "../useGatheringForm";
import { useShareKitActions } from "./useShareKitActions";
import styles from "./ShareKitRow.module.css";

/**
 * The share row on the published screen: copy the link, share on WhatsApp,
 * preview a story image and then download or share it, and open the "Add to
 * calendar" picker (web links add the first date, the downloaded file holds
 * every date). Rendered only once the backend has returned the gathering's
 * slug.
 */
export function ShareKitRow({
  form,
  slug,
  occurrenceSlugs,
}: {
  form: GatheringForm;
  /** The first date's slug: the link, WhatsApp and the story image. */
  slug: string;
  /** Every saved date's slug in series order, for the calendar file. */
  occurrenceSlugs: readonly string[];
}) {
  const { t } = useTranslation();
  const actions = useShareKitActions(form, slug, occurrenceSlugs);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const { calendarSheet } = actions;
  return (
    <div
      role="group"
      aria-label={t("gatherings:create.v2.success.shareLabel")}
      className={styles.share}
    >
      <Button
        variant="ghost-dark"
        size="sm"
        onClick={() => void actions.copyLink()}
      >
        <FiLink aria-hidden /> {t("gatherings:create.v2.success.copyLink")}
      </Button>
      <Button
        variant="ghost-dark"
        size="sm"
        href={actions.whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp aria-hidden /> {t("gatherings:create.v2.success.whatsApp")}
        <span className="visuallyHidden">
          {" "}
          {t("gatherings:create.v2.success.opensInNewTab")}
        </span>
      </Button>
      <Button
        variant="ghost-dark"
        size="sm"
        onClick={() => void actions.openStoryPreview()}
        aria-disabled={actions.isStoryImageBusy}
        aria-busy={actions.isStoryImageBusy}
      >
        <FiImage aria-hidden />{" "}
        {actions.isStoryImageBusy
          ? t("gatherings:create.v2.success.storyImageBusy")
          : t("gatherings:create.v2.success.storyImage")}
      </Button>
      <Button
        variant="ghost-dark"
        size="sm"
        onClick={() => setIsCalendarOpen(calendarSheet !== null)}
      >
        <FiCalendar aria-hidden />{" "}
        {t("gatherings:create.v2.success.addToCalendar")}
      </Button>
      {actions.storyPreviewBlob && (
        <StoryImagePreviewModal
          blob={actions.storyPreviewBlob}
          fileNameStem={slug}
          subjectTitle={form.title}
          title={t("gatherings:create.v2.success.storyPreviewTitle")}
          sub={t("gatherings:create.v2.success.storyPreviewSub")}
          alt={t("gatherings:create.v2.success.storyPreviewAlt", {
            title: form.title,
          })}
          making={t("gatherings:headerToolbar.share.story.making")}
          ready={t("gatherings:headerToolbar.share.story.ready")}
          onClose={actions.closeStoryPreview}
        />
      )}
      {isCalendarOpen && calendarSheet && (
        <AddToCalendarSheet
          {...calendarSheet}
          onClose={() => setIsCalendarOpen(false)}
        />
      )}
    </div>
  );
}
