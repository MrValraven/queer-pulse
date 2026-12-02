import { FiClock, FiFilm, FiMusic } from "react-icons/fi";
import { JoinRequestSelectCheckbox } from "./JoinRequestSelectCheckbox";
import { QueueOverdueChip } from "./QueueAssignmentControls";
import { queueRowUrgency } from "./queueClock";
import { AdminAvatar } from "./ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { JoinRequestView } from "./api/useJoinRequests";
import styles from "./AdminMembersPage.module.css";

/**
 * The top of a join-request card: the applicant's initials, name and applied
 * line, the Studio and Cinema chips, the wait chip once the due date matters,
 * and the bulk-selection checkbox on pending rows.
 */
export function JoinRequestCardHead({
  item,
  stage,
  selected,
  disableSelect,
  onToggleSelect,
}: {
  item: JoinRequestView;
  stage: "pending" | "waitlisted";
  selected: boolean;
  disableSelect: boolean;
  onToggleSelect: (id: string) => void;
}) {
  const { t } = useTranslation();
  const urgency = queueRowUrgency(item.dueAt);
  return (
    <div className={styles.queueHead}>
      {/* Initials only, never a photo: an applicant has no account and so
          no avatar of their own, and the demo portrait registry is keyed by
          name, so it would put a stranger's face on the record a reviewer is
          deciding about. */}
      <AdminAvatar initials={item.initials} tone={item.tone} size="md" />
      <div className={styles.queueHeadText}>
        <div className={styles.queueName}>{item.name}</div>
        <div className={styles.queueApplied}>{item.appliedLine}</div>
        {item.isStudioArtist && (
          <span className={styles.queueStudioArtist}>
            <FiMusic aria-hidden />
            {t("admin:members.verify.studioArtistChip")}
          </span>
        )}
        {item.isCinemaLanding && (
          <span className={styles.queueStudioArtist}>
            <FiFilm aria-hidden />
            {t("admin:members.verify.cinemaChip")}
          </span>
        )}
        {/* OPS-04. The stored due date speaks only once it matters: a row
            past due shows the red chip alone, since it already says how
            late; a row in its last day shows the amber wait; any other row
            lets the "Applied" line above carry the age. A request with no
            stored clock reads neutral and shows nothing here. */}
        {urgency !== "neutral" && (
          <div className={styles.queueStatusRow}>
            {urgency === "overdue" ? (
              <QueueOverdueChip dueAt={item.dueAt} />
            ) : (
              <span
                className={`${styles.queueWaiting} ${styles["queueWaiting--approaching"]}`}
              >
                <FiClock aria-hidden />
                {t("admin:members.verify.waitingDays", {
                  count: item.daysWaiting,
                })}
              </span>
            )}
          </div>
        )}
      </div>
      {stage === "pending" && (
        <JoinRequestSelectCheckbox
          applicantName={item.name}
          requestId={item.id}
          isSelected={selected}
          isDisabled={disableSelect}
          onToggleSelect={onToggleSelect}
        />
      )}
    </div>
  );
}
