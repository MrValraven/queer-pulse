import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArchive, FiClock, FiEdit3 } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { Thread } from "./forum.data";
import { DATE_AND_TIME } from "./threadNoticeFormats";
import styles from "./ThreadPage.module.css";

/**
 * The notice on a thread the forum cannot see yet, in the author's voice for
 * the author and in a neutral voice for a moderator.
 *
 * The backend lets an author reach their own scheduled or under-review thread
 * by link while every member-facing read path hides the row, so somebody
 * standing on this page can be looking at a post nobody else can open. This
 * says which of the two it is and when, so that silence reads as the plan
 * and the thread reads as waiting.
 *
 * `isPublished` is the server's own conjunction; the state underneath it comes
 * from `isHeldByArchive`, `reviewState` and `publishedAt`, in that order. A
 * thread its community's archive holds (ENG-770, decision 8) waits for an
 * unarchive whatever its date or review says, so it gets its own notice and
 * never a "goes live {date}" that the archive would break. A thread sent for
 * review is awaiting a person, and a scheduled one is awaiting a clock.
 *
 * A moderator reaches the same page from Forum review ("Read the thread"), and
 * "You sent this for review" would misname them. The server's own flags tell
 * the two apart: `canEditTitle` is the thread author's permission, `canLock`
 * and `canPin` are the moderator's. A moderator who wrote the thread keeps the
 * author's voice. Demo threads carry none of these flags, so demo keeps the
 * author's notice it was written to show.
 */
export function ThreadStateNotice({ thread }: { thread: Thread }) {
  const { t } = useTranslation();
  const format = useFormat();
  if (thread.isPublished !== false) return null;

  const isModeratorViewer =
    !thread.canEditTitle && !!(thread.canLock || thread.canPin);
  if (isModeratorViewer) return <ModeratorStateNotice thread={thread} />;

  if (thread.isHeldByArchive) {
    return (
      <Notice
        icon={<FiArchive aria-hidden="true" />}
        title={t("forum:unpublished.heldTitle")}
        body={t("forum:unpublished.heldBody")}
      />
    );
  }
  if (thread.reviewState === "pending") {
    return (
      <Notice
        icon={<FiEdit3 aria-hidden="true" />}
        title={t("forum:unpublished.reviewTitle")}
        body={t("forum:unpublished.reviewBody")}
      />
    );
  }
  if (thread.reviewState === "rejected") {
    return (
      <Notice
        icon={<FiEdit3 aria-hidden="true" />}
        title={t("forum:unpublished.rejectedTitle")}
        body={t("forum:unpublished.rejectedBody")}
      />
    );
  }
  return (
    <Notice
      icon={<FiClock aria-hidden="true" />}
      title={t("forum:unpublished.scheduledTitle")}
      body={
        thread.publishedAt
          ? t("forum:unpublished.scheduledBody", {
              date: format.date(new Date(thread.publishedAt), DATE_AND_TIME),
            })
          : t("forum:unpublished.scheduledBodyNoDate")
      }
    />
  );
}

/**
 * What a moderator reads on a held, scheduled, pending or sent-back thread:
 * the same four states, said about the author. A pending thread links back to
 * Forum review, where the approve and decline controls live. The thread page
 * itself carries none.
 */
function ModeratorStateNotice({ thread }: { thread: Thread }) {
  const { t } = useTranslation();
  const format = useFormat();
  if (thread.isHeldByArchive) {
    return (
      <Notice
        icon={<FiArchive aria-hidden="true" />}
        title={t("forum:unpublished.heldTitle")}
        body={t("forum:unpublished.moderatorHeldBody")}
      />
    );
  }
  if (thread.reviewState === "pending") {
    return (
      <Notice
        icon={<FiEdit3 aria-hidden="true" />}
        title={t("forum:unpublished.moderatorReviewTitle")}
        body={
          <Translation
            i18nKey="forum:unpublished.moderatorReviewBody"
            components={{
              link: (
                <Link
                  to={routes.adminForumReview}
                  className={styles.stateNoticeLink}
                />
              ),
            }}
          />
        }
      />
    );
  }
  if (thread.reviewState === "rejected") {
    return (
      <Notice
        icon={<FiEdit3 aria-hidden="true" />}
        title={t("forum:unpublished.moderatorRejectedTitle")}
        body={t("forum:unpublished.moderatorRejectedBody")}
      />
    );
  }
  return (
    <Notice
      icon={<FiClock aria-hidden="true" />}
      title={t("forum:unpublished.scheduledTitle")}
      body={
        thread.publishedAt
          ? t("forum:unpublished.moderatorScheduledBody", {
              date: format.date(new Date(thread.publishedAt), DATE_AND_TIME),
            })
          : t("forum:unpublished.moderatorScheduledBodyNoDate")
      }
    />
  );
}

/** The shared shape of the state notices above. */
function Notice({
  icon,
  title,
  body,
}: {
  icon: ReactNode;
  title: string;
  body: ReactNode;
}) {
  return (
    <div className={styles.stateNotice} role="status">
      <span className={styles.stateNoticeIcon}>{icon}</span>
      <div>
        <p className={styles.stateNoticeTitle}>{title}</p>
        <p className={styles.stateNoticeBody}>{body}</p>
      </div>
    </div>
  );
}
