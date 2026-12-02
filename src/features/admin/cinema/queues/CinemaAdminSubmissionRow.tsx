import { useId } from "react";
import { Button } from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_SUBMISSION_OPEN_STATUSES,
  type AdminCinemaSubmissionRow,
  type CinemaSubmissionStatus,
} from "../../../cinema/api/cinema.types";
import { AdminChip, type AdminTone } from "../../ui";
import {
  CINEMA_FORMAT_LABEL_KEY,
  CINEMA_SUBMISSION_STATUS_LABEL_KEY,
} from "../cinemaAdmin.model";
import { CinemaAdminSubmissionFilmChips } from "./CinemaAdminSubmissionFilmChips";
import { CinemaAdminSubmitter } from "./CinemaAdminSubmissionFacts";
import css from "./CinemaAdminQueues.module.css";

const STATUS_TONE: Record<CinemaSubmissionStatus, AdminTone> = {
  received: "amber",
  in_review: "violet",
  accepted: "jade",
  declined: "danger",
  withdrawn: "ghost",
};

/** The status of a submission as one chip. */
export function CinemaAdminSubmissionStatusChip({
  status,
}: {
  status: CinemaSubmissionStatus;
}) {
  const { t } = useTranslation();
  return (
    <AdminChip tone={STATUS_TONE[status]}>
      {t(CINEMA_SUBMISSION_STATUS_LABEL_KEY[status])}
    </AdminChip>
  );
}

/** One line of the submissions queue: title, director, format, who sent it,
 *  the open call it names and when. Open submission shows the full sheet. */
export function CinemaAdminSubmissionRow({
  submission,
  onOpen,
}: {
  submission: AdminCinemaSubmissionRow;
  onOpen: () => void;
}) {
  const { t } = useTranslation();
  const formatters = useFormat();
  const titleId = useId();
  const isOpen = (
    CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]
  ).includes(submission.status);
  return (
    <div className={css.row}>
      <div className={css.rowMain}>
        <span id={titleId} className={css.rowTitle}>
          {submission.title}
        </span>
        <span className={css.rowMeta}>
          {t("admin:cinema.submissions.rowMeta", {
            director: submission.directorName,
            format: t(CINEMA_FORMAT_LABEL_KEY[submission.format]),
          })}
        </span>
        <span className={css.rowMeta}>
          <Translation
            i18nKey={
              submission.openCall
                ? "admin:cinema.submissions.rowOriginCall"
                : "admin:cinema.submissions.rowOrigin"
            }
            values={{
              call: submission.openCall
                ? t("admin:cinema.submissions.viaCall", {
                    call: submission.openCall.title,
                  })
                : "",
              received: t("admin:cinema.submissions.received", {
                date: formatters.date(new Date(submission.createdAt), {
                  dateStyle: "medium",
                }),
              }),
            }}
            slots={{
              submitter: (
                <Translation
                  i18nKey="admin:cinema.submissions.submittedBy"
                  slots={{
                    name: (
                      <CinemaAdminSubmitter submitter={submission.submitter} />
                    ),
                  }}
                />
              ),
            }}
          />
        </span>
      </div>
      <span className={css.rowChips}>
        <CinemaAdminSubmissionStatusChip status={submission.status} />
        <CinemaAdminSubmissionFilmChips
          row={submission}
          shouldFlagNoFilm={isOpen}
        />
      </span>
      <Button
        variant="ghost"
        size="sm"
        aria-describedby={titleId}
        onClick={onOpen}
      >
        {t("admin:cinema.submissions.openCta")}
      </Button>
    </div>
  );
}
