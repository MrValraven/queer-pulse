import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import {
  Button,
  Collapse,
  SideSheet,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_SUBMISSION_OPEN_STATUSES,
  type AdminCinemaSubmission,
} from "../../../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../../../cinema/cinemaPaths";
import { AdminNotice } from "../../ui";
import { cinemaFailureCopyOf, cinemaFailureLine } from "../cinemaAdmin.model";
import {
  useCinemaAdminSubmission,
  useSetCinemaAdminSubmissionStatus,
} from "../hooks/useCinemaAdminSubmissions";
import { CinemaAdminAcceptDialog } from "./CinemaAdminAcceptDialog";
import { CinemaAdminDeclineDialog } from "./CinemaAdminDeclineDialog";
import { CinemaAdminSubmissionFacts } from "./CinemaAdminSubmissionFacts";
import { cinemaAdminAcceptBlockOf } from "./CinemaAdminSubmissionFilmChips";
import { CinemaAdminSubmissionStatusChip } from "./CinemaAdminSubmissionRow";
import css from "./CinemaAdminQueues.module.css";

/** Who decided a submission, when, and the note the filmmaker was sent. An
 *  accepted submission with a draft film links to it. */
function SubmissionDecision({
  submission,
}: {
  submission: AdminCinemaSubmission;
}) {
  const { t } = useTranslation();
  const formatters = useFormat();
  if (submission.decidedAt === null) return null;
  const date = formatters.date(new Date(submission.decidedAt), {
    dateStyle: "medium",
  });
  return (
    <section className={css.decision}>
      <p className={css.factsMeta}>
        {submission.decidedBy
          ? t("admin:cinema.submissions.decidedBy", {
              staff: submission.decidedBy.displayName,
              date,
            })
          : t("admin:cinema.submissions.decidedOn", { date })}
      </p>
      {submission.decisionNote && (
        <>
          <h3 className={css.factHeading}>
            {t("admin:cinema.submissions.decisionNote")}
          </h3>
          <p className={css.factText}>{submission.decisionNote}</p>
        </>
      )}
      {submission.status === "accepted" && submission.createdTitle && (
        <div>
          <Button
            variant="ghost"
            size="sm"
            to={adminCinemaFilmPath(submission.createdTitle.id)}
          >
            {t("admin:cinema.submissions.openDraft")}
          </Button>
        </div>
      )}
    </section>
  );
}

/** One submission in a side sheet: every field, then the decision for a
 *  decided one, or the actions for an open one (Mark in review or Move back
 *  to received, Accept submission, Decline submission). A withdrawn or decided
 *  submission has no actions. */
export function CinemaAdminSubmissionSheet({
  submissionId,
  onClose,
}: {
  submissionId: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const query = useCinemaAdminSubmission(submissionId);
  const setStatus = useSetCinemaAdminSubmissionStatus();
  const [openDialog, setOpenDialog] = useState<"accept" | "decline" | null>(
    null,
  );
  const [statusFailureLine, setStatusFailureLine] = useState<string | null>(
    null,
  );
  const acceptReasonId = useId();
  const submission = query.data;
  const acceptBlock =
    submission === undefined ? null : cinemaAdminAcceptBlockOf(submission);
  const isOpen =
    submission !== undefined &&
    (CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]).includes(
      submission.status,
    );
  const loadCopy = query.isError ? cinemaFailureCopyOf(query.error) : null;

  function changeStatus(current: AdminCinemaSubmission) {
    if (setStatus.isPending) return;
    setStatusFailureLine(null);
    setStatus.mutate(
      {
        submissionId: current.id,
        status: current.status === "received" ? "in_review" : "received",
      },
      {
        onError: (cause) =>
          setStatusFailureLine(
            cinemaFailureLine(
              t,
              "admin:cinema.submissions.statusFailed",
              cause,
            ),
          ),
      },
    );
  }

  return (
    <SideSheet
      title={submission?.title ?? t("admin:cinema.tabs.submissions")}
      onClose={onClose}
      footer={
        submission !== undefined && isOpen ? (
          <div className={css.sheetFooter}>
            <Collapse isOpen={statusFailureLine !== null}>
              <p className={css.error} role="alert">
                {statusFailureLine}
              </p>
            </Collapse>
            <Collapse isOpen={acceptBlock !== null}>
              <p id={acceptReasonId} className={css.fieldHint}>
                {t("admin:cinema.submissions.acceptLockedHint")}
              </p>
            </Collapse>
            <div className={css.sheetActions}>
              <Button
                variant="ghost"
                aria-disabled={setStatus.isPending || undefined}
                onClick={() => changeStatus(submission)}
              >
                {t(
                  submission.status === "received"
                    ? "admin:cinema.submissions.markInReviewCta"
                    : "admin:cinema.submissions.markReceivedCta",
                )}
              </Button>
              <Button variant="danger" onClick={() => setOpenDialog("decline")}>
                {t("admin:cinema.submissions.declineCta")}
              </Button>
              <Button
                variant="jade"
                aria-disabled={acceptBlock !== null || undefined}
                aria-describedby={
                  acceptBlock !== null ? acceptReasonId : undefined
                }
                onClick={() => {
                  if (acceptBlock === null) setOpenDialog("accept");
                }}
              >
                {t("admin:cinema.submissions.acceptCta")}
              </Button>
            </div>
          </div>
        ) : undefined
      }
    >
      <div className={css.sheetBody}>
        <Collapse isOpen={query.isLoading}>
          <SkeletonBlock className={css.loadingBlock} />
        </Collapse>
        <Collapse isOpen={query.isError && submission === undefined}>
          <AdminNotice
            tone="error"
            title={t("admin:cinema.submissions.loadFailed")}
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void query.refetch()}
              >
                {t("common:error.retry")}
              </Button>
            }
          >
            {loadCopy ? t(loadCopy.key, loadCopy.values) : null}
          </AdminNotice>
        </Collapse>
        {submission && (
          <>
            <CinemaAdminSubmissionStatusChip status={submission.status} />
            <CinemaAdminSubmissionFacts submission={submission} />
            <SubmissionDecision submission={submission} />
          </>
        )}
      </div>
      <AnimatePresence>
        {submission && openDialog === "accept" && (
          <CinemaAdminAcceptDialog
            submission={submission}
            onClose={() => setOpenDialog(null)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {submission && openDialog === "decline" && (
          <CinemaAdminDeclineDialog
            submission={submission}
            onClose={() => setOpenDialog(null)}
          />
        )}
      </AnimatePresence>
    </SideSheet>
  );
}
