import { AnimatePresence } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";
import { FiUpload } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaSubmissionMine } from "../../api/cinema.types";
import {
  cinemaVideoFailureMessageKey,
  isCinemaSubmissionFilmEditable,
  isCinemaSubmissionWithoutFilm,
} from "../../cinemaSubmissionFilm";
import { formatDurationLabel } from "../../cinemaLabels";
import { CinemaUploadProgress } from "../../upload/CinemaUploadProgress";
import {
  cinemaVideoFileProblem,
  type CinemaVideoFileProblem,
} from "../../upload/cinemaUploadFile";
import {
  useCinemaSubmissionUpload,
  useStartCinemaSubmissionUpload,
} from "../../upload/useCinemaSubmissionUpload";
import { CINEMA_ERROR_MESSAGE_KEY } from "../../cinemaErrors.data";
import styles from "../cinemaLiveLists.module.css";
import { SubmissionScreenerDialog } from "./SubmissionScreenerDialog";

/** Upload phases that still have bytes to send, so a second file waits. */
const ACTIVE_UPLOAD_PHASES: ReadonlySet<string> = new Set([
  "preparing",
  "uploading",
  "paused",
]);

/** The line naming why a chosen file was refused, folded in and out. It holds
 *  the last refusal while it folds away, so the text never blanks mid-motion. */
function FileProblemLine({
  problem,
}: {
  problem: CinemaVideoFileProblem | null;
}) {
  const { t } = useTranslation();
  const [heldProblem, setHeldProblem] = useState<CinemaVideoFileProblem | null>(
    null,
  );
  if (problem !== null && problem !== heldProblem) setHeldProblem(problem);
  return (
    <Collapse isOpen={problem !== null}>
      {heldProblem !== null && (
        <p role="alert" className={styles.cause}>
          {t(CINEMA_ERROR_MESSAGE_KEY[heldProblem])}
        </p>
      )}
    </Collapse>
  );
}

/** The file button sits inside a Collapse, so it fills that wrapper. */
const FILL_FOLD_STYLE = { width: "100%" } as const;

/** The film file failure line when the server names no reason. */
const VIDEO_UPLOAD_FAILED_KEY = "cinema:errors.videoUploadFailed";

/** Whether the server's state has a line to show. Once this tab finished
 *  sending the file, the server's awaiting line is out of date until its
 *  processing starts, so it stays folded away. */
function hasServerFilmLine(
  submission: CinemaSubmissionMine,
  isLocalUploadFinished: boolean,
): boolean {
  const { status } = submission.video;
  if (status === "none") return isCinemaSubmissionWithoutFilm(submission);
  if (status === "awaiting_upload") return !isLocalUploadFinished;
  return true;
}

/** What the server says about the film file of this submission. The panel
 *  folds it in and out with `hasServerFilmLine`, so it keeps its line while it
 *  folds away. */
function ServerFilmState({ submission }: { submission: CinemaSubmissionMine }) {
  const { t } = useTranslation();
  const { video } = submission;
  if (video.status === "none") {
    return (
      <>
        <p className={styles.filmState}>
          {t("cinema:live.submissions.film.noFilm")}
        </p>
        <p className={styles.quietLine}>
          {t("cinema:live.submissions.film.noFilmHint")}
        </p>
      </>
    );
  }
  if (video.status === "awaiting_upload") {
    return (
      <p className={styles.filmState}>
        {t("cinema:live.submissions.film.awaiting")}
      </p>
    );
  }
  if (video.status === "processing") {
    return (
      <p className={styles.filmState}>
        {t("cinema:live.submissions.film.processing")}
      </p>
    );
  }
  if (video.status === "ready") {
    if (video.hasMovedToFilm) {
      return (
        <p className={styles.filmState}>
          {t("cinema:live.submissions.film.moved")}
        </p>
      );
    }
    const durationLabel = formatDurationLabel(video.durationSeconds, t);
    return (
      <p className={styles.filmState}>
        {durationLabel === null
          ? t("cinema:live.submissions.film.readyNoDuration")
          : t("cinema:live.submissions.film.ready", {
              duration: durationLabel,
            })}
      </p>
    );
  }
  return (
    <>
      <p className={styles.filmStateFailed}>
        {t("cinema:live.submissions.film.failed")}
      </p>
      <p className={styles.quietLine}>
        {t(
          video.failureReason === null
            ? VIDEO_UPLOAD_FAILED_KEY
            : cinemaVideoFailureMessageKey(video.failureReason),
        )}
      </p>
    </>
  );
}

/**
 * The film of one of the member's own submissions: the upload running in this
 * tab, or where the file stands on the server, a note when a screener link is
 * set, and (while the submission is open) the actions to upload or replace the
 * file and to add or change the screener link. A decided submission shows the
 * state alone.
 */
export function SubmissionFilmPanel({
  submission,
}: {
  submission: CinemaSubmissionMine;
}) {
  const { t } = useTranslation();
  const upload = useCinemaSubmissionUpload(submission.id);
  const startUpload = useStartCinemaSubmissionUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileProblem, setFileProblem] = useState<CinemaVideoFileProblem | null>(
    null,
  );
  const [isScreenerDialogOpen, setIsScreenerDialogOpen] = useState(false);

  const isEditable = isCinemaSubmissionFilmEditable(submission.status);
  const { video, hasScreenerLink } = submission;
  const hasFile = video.status === "processing" || video.status === "ready";
  // The server answers a new upload with 409 while the file is processing.
  const isProcessing = video.status === "processing";
  const isUploadActive =
    upload !== null && ACTIVE_UPLOAD_PHASES.has(upload.phase);
  const isLocalUploadFinished = upload?.phase === "finished";
  const shouldShowServerState =
    (upload === null ||
      upload.phase === "finished" ||
      upload.phase === "cancelled") &&
    hasServerFilmLine(submission, isLocalUploadFinished);
  const shouldShowFileButton = !isUploadActive && !isProcessing;

  const pickFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const problem = cinemaVideoFileProblem(file);
    setFileProblem(problem);
    if (problem !== null) return;
    startUpload(submission.id, file);
  };

  return (
    <div className={styles.film}>
      <h3 className={styles.noteTitle}>
        {t("cinema:live.submissions.film.heading")}
      </h3>
      {/* The upload running in this tab and the server's state swap through
          Collapse; each keeps its last lines while it folds away. */}
      <Collapse isOpen={upload !== null}>
        <CinemaUploadProgress submissionId={submission.id} />
      </Collapse>
      <Collapse isOpen={shouldShowServerState}>
        <ServerFilmState submission={submission} />
      </Collapse>
      {hasScreenerLink && (
        <p className={styles.filmState}>
          {t("cinema:live.submissions.film.screenerAdded")}
        </p>
      )}
      <Collapse isOpen={isEditable && hasFile}>
        <p className={styles.quietLine}>
          {t("cinema:live.submissions.film.privateNote")}
        </p>
      </Collapse>
      {isEditable && (
        <>
          <div className={styles.actions}>
            {/* On phones the actions stack full width; the button fills its
                fold so it stretches like the screener button beside it. */}
            <Collapse isOpen={shouldShowFileButton}>
              <Button
                variant={hasFile ? "ghost-dark" : "primary"}
                size="sm"
                style={FILL_FOLD_STYLE}
                onClick={() => fileInputRef.current?.click()}
              >
                <FiUpload aria-hidden />{" "}
                {hasFile
                  ? t("cinema:live.submissions.film.replaceCta")
                  : t("cinema:live.submissions.film.uploadCta")}
              </Button>
            </Collapse>
            <Button
              variant="ghost-dark"
              size="sm"
              onClick={() => setIsScreenerDialogOpen(true)}
            >
              {hasScreenerLink
                ? t("cinema:live.submissions.film.changeScreenerCta")
                : t("cinema:live.submissions.film.addScreenerCta")}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className={styles.fileInput}
              tabIndex={-1}
              aria-hidden
              onChange={pickFile}
            />
          </div>
          <FileProblemLine problem={fileProblem} />
        </>
      )}
      {/* AnimatePresence keeps the dialog mounted through its exit. */}
      <AnimatePresence>
        {isScreenerDialogOpen && (
          <SubmissionScreenerDialog
            key="screener-dialog"
            submission={submission}
            onClose={() => setIsScreenerDialogOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
