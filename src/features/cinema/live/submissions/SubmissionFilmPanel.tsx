import { AnimatePresence } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { FiUpload } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaSubmissionMine } from "../../api/cinema.types";
import {
  isCinemaSubmissionFilmEditable,
  isCinemaSubmissionWithoutFilm,
} from "../../cinemaSubmissionFilm";
import { CinemaUploadProgress } from "../../upload/CinemaUploadProgress";
import type { CinemaVideoFileProblem } from "../../upload/cinemaUploadFile";
import {
  useCinemaSubmissionUpload,
  useStartCinemaSubmissionUpload,
} from "../../upload/useCinemaSubmissionUpload";
import { useCheckedVideoPick } from "../../upload/useCheckedVideoPick";
import { CINEMA_ERROR_MESSAGE_KEY } from "../../cinemaErrors.data";
import styles from "../cinemaLiveLists.module.css";
import { SubmissionScreenerDialog } from "./SubmissionScreenerDialog";
import { ServerFilmState } from "./SubmissionServerFilmState";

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
  const submissionId = submission.id;
  // The type, the leading bytes and the size are checked on the device before
  // an upload starts; a refusal shows in FileProblemLine below.
  const { problem: fileProblem, pickFile } = useCheckedVideoPick(
    useCallback(
      (file: File) => startUpload(submissionId, file),
      [startUpload, submissionId],
    ),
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
