import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiExternalLink, FiPlay } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_SUBMISSION_OPEN_STATUSES,
  type AdminCinemaSubmission,
} from "../../../cinema/api/cinema.types";
import { formatDurationLabel } from "../../../cinema/cinemaLabels";
import {
  cinemaVideoFailureMessageKey,
  isCinemaSubmissionWithoutFilm,
} from "../../../cinema/cinemaSubmissionFilm";
import { AdminNotice } from "../../ui";
import {
  CinemaAdminSubmissionFilmChips,
  isCinemaAdminFileBeingPrepared,
} from "./CinemaAdminSubmissionFilmChips";
import { CinemaAdminSubmissionPlayerDialog } from "./CinemaAdminSubmissionPlayerDialog";
import css from "./CinemaAdminQueues.module.css";

/** Only an https address becomes a link. Anything else shows as text, so a
 *  `javascript:` or `http:` address never gets a clickable control. */
function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/** The film of a submission: the state of its uploaded file, the staff player
 *  for a ready file, the screener link, and a warning while an open submission
 *  has no film or its file is still being prepared. The screener address only
 *  renders here: it goes to no toast, log or analytics call. */
export function CinemaAdminSubmissionFilm({
  submission,
}: {
  submission: AdminCinemaSubmission;
}) {
  const { t } = useTranslation();
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const { video, screenerUrl } = submission;
  const isOpen = (
    CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]
  ).includes(submission.status);
  const isFilePlayable = video.status === "ready" && !video.hasMovedToFilm;
  const runtimeLabel =
    video.status === "ready"
      ? formatDurationLabel(video.durationSeconds, t)
      : null;
  const isFileBeingPrepared = isCinemaAdminFileBeingPrepared(video);
  return (
    <section className={css.film}>
      <h3 className={css.factHeading}>
        {t("admin:cinema.submissions.film.heading")}
      </h3>
      <span className={css.rowChips}>
        <CinemaAdminSubmissionFilmChips
          row={submission}
          shouldFlagNoFilm={isOpen}
        />
      </span>
      {runtimeLabel !== null && (
        <p className={css.factsMeta}>
          {t("admin:cinema.submissions.film.runtime", {
            runtime: runtimeLabel,
          })}
        </p>
      )}
      {video.status === "failed" && (
        <p className={css.factsMeta}>
          {t(
            video.failureReason === null
              ? "cinema:errors.videoUploadFailed"
              : cinemaVideoFailureMessageKey(video.failureReason),
          )}
        </p>
      )}
      {video.status === "ready" && video.hasMovedToFilm && (
        <p className={css.factsMeta}>
          {t("admin:cinema.submissions.film.movedNote")}
        </p>
      )}
      {isFilePlayable && (
        <div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPlayerOpen(true)}
          >
            <FiPlay aria-hidden /> {t("admin:cinema.submissions.film.watchCta")}
          </Button>
        </div>
      )}
      {screenerUrl !== null && (
        <div className={css.screener}>
          {isHttpsUrl(screenerUrl) ? (
            <Button
              variant="ghost"
              size="sm"
              href={screenerUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiExternalLink aria-hidden />{" "}
              {t("admin:cinema.submissions.openScreener")}
            </Button>
          ) : (
            <p className={css.factsMeta}>{screenerUrl}</p>
          )}
        </div>
      )}
      <Collapse
        isOpen={
          isOpen &&
          isCinemaSubmissionWithoutFilm(submission) &&
          !isFileBeingPrepared
        }
      >
        <AdminNotice tone="warn">
          {t("admin:cinema.submissions.film.noFilmNotice")}
        </AdminNotice>
      </Collapse>
      <Collapse isOpen={isOpen && isFileBeingPrepared}>
        <AdminNotice tone="warn">
          {t("admin:cinema.submissions.film.processingNotice")}
        </AdminNotice>
      </Collapse>
      <AnimatePresence>
        {isPlayerOpen && (
          <CinemaAdminSubmissionPlayerDialog
            key="player"
            submission={submission}
            onClose={() => setIsPlayerOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
