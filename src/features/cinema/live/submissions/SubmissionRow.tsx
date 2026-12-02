import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { SubmissionRowView } from "../../api/cinemaListings.adapters";
import { PosterSlot } from "../../CinemaAtoms";
import styles from "../cinemaLiveLists.module.css";

const TONE_CLASS: Record<SubmissionRowView["statusTone"], string | undefined> =
  {
    open: undefined,
    accepted: styles.toneAccepted,
    declined: styles.toneDeclined,
    withdrawn: styles.toneWithdrawn,
  };

/** One of the member's own submissions: poster, title, status, the call it
 *  answered, the persona it is credited to, both dates, and the note from our
 *  team when the decision came with one. Withdraw shows only while a withdraw
 *  is possible. `children` render after the decision note (the film panel).
 *  The row sits on the dark Cinema shell. */
export function SubmissionRow({
  view,
  onWithdraw,
  children,
}: {
  view: SubmissionRowView;
  onWithdraw: () => void;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const badgeClassName = [styles.badge, TONE_CLASS[view.statusTone]]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={styles.row}>
      <div className={styles.thumb}>
        <PosterSlot src={view.posterUrl} alt="" radius={14} />
      </div>
      <div className={styles.body}>
        <div className={styles.rowHead}>
          <h2 className={styles.rowTitle}>{view.title}</h2>
          <span className={badgeClassName}>{view.statusLabel}</span>
        </div>
        <ul className={styles.meta}>
          <li>{view.formatLabel}</li>
          {view.callTitle !== null && (
            <li>
              {t("cinema:live.submissions.callLabel")}:{" "}
              {view.callHref ? (
                <Link to={view.callHref} className={styles.link}>
                  {view.callTitle}
                </Link>
              ) : (
                view.callTitle
              )}
            </li>
          )}
          {view.personaName !== null && (
            <li>
              {t("cinema:live.submissions.personaLabel")}: {view.personaName}
            </li>
          )}
          <li>
            {t("cinema:live.submissions.sentOn", { date: view.createdLabel })}
          </li>
          {view.decidedLabel !== null && (
            <li>
              {t("cinema:live.submissions.decidedOn", {
                date: view.decidedLabel,
              })}
            </li>
          )}
        </ul>
        {view.decisionNote !== null && view.decisionNote.trim() !== "" && (
          <div className={styles.note}>
            <h3 className={styles.noteTitle}>
              {t("cinema:live.submissions.noteTitle")}
            </h3>
            <p className={styles.noteText}>{view.decisionNote}</p>
          </div>
        )}
        {children}
        {view.isWithdrawable && (
          <div className={styles.actions}>
            <Button variant="ghost-dark" size="sm" onClick={onWithdraw}>
              {t("cinema:live.submissions.withdrawCta")}
            </Button>
          </div>
        )}
      </div>
    </li>
  );
}
