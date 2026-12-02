import type { CSSProperties } from "react";
import { FiRefreshCw, FiX } from "react-icons/fi";
import { Button, Collapse } from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  cancelCinemaSubmissionUpload,
  retryCinemaSubmissionUpload,
  type CinemaSubmissionUploadPhase,
  type CinemaSubmissionUploadState,
} from "./cinemaSubmissionUploads";
import { useCinemaSubmissionUpload } from "./useCinemaSubmissionUpload";
import styles from "./CinemaUploadProgress.module.css";

/** The line under the bar for each phase, in display order. */
const PHASE_LINE_KEY: Record<CinemaSubmissionUploadPhase, string> = {
  preparing: "cinema:live.upload.preparing",
  uploading: "cinema:live.upload.uploading",
  paused: "cinema:live.upload.paused",
  finished: "cinema:live.upload.finished",
  failed: "cinema:live.upload.failed",
  cancelled: "cinema:live.upload.cancelled",
};
const PHASES = Object.keys(PHASE_LINE_KEY) as CinemaSubmissionUploadPhase[];
const ACTIVE_PHASES: ReadonlySet<CinemaSubmissionUploadPhase> = new Set([
  "preparing",
  "uploading",
  "paused",
]);

/**
 * The film file upload of one submission in this tab: the bar with its
 * percent, the line that says where it stands (and why it stopped), and the
 * Retry or Cancel action. Shows nothing when this tab started no upload; the
 * empty live region stays mounted from the first render, so screen readers
 * announce the first phase line ("preparing") too.
 */
export function CinemaUploadProgress({
  submissionId,
}: {
  submissionId: string;
}) {
  const upload = useCinemaSubmissionUpload(submissionId);
  return (
    <div className={upload === null ? undefined : styles.upload}>
      {upload === null ? null : <UploadBar percent={upload.percent} />}
      <div role="status">
        {upload === null ? null : <UploadLines upload={upload} />}
      </div>
      {upload === null ? null : <UploadActions upload={upload} />}
    </div>
  );
}

function UploadBar({ percent }: { percent: number }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const percentText = fmt.number(percent / 100, { style: "percent" });
  const fillStyle = { "--upload-progress": percent / 100 } as CSSProperties;
  return (
    <div className={styles.barRow}>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={t("cinema:live.upload.progressLabel")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span className={styles.fill} style={fillStyle} />
      </div>
      <span className={styles.percent} aria-hidden>
        <RollingNumber value={percentText} numericValue={percent} />
      </span>
    </div>
  );
}

/** The phase line, swapped through Collapse, and why a failed upload stopped. */
function UploadLines({ upload }: { upload: CinemaSubmissionUploadState }) {
  const { t } = useTranslation();
  const { phase, failure } = upload;
  return (
    <>
      {PHASES.map((linePhase) => (
        <Collapse key={linePhase} isOpen={phase === linePhase}>
          <p
            className={
              linePhase === "failed" ? styles.failedLine : styles.phaseLine
            }
          >
            {t(PHASE_LINE_KEY[linePhase])}
          </p>
        </Collapse>
      ))}
      <Collapse isOpen={phase === "failed" && failure !== null}>
        <p className={styles.failureLine}>
          {failure ? t(failure.key, failure.values) : null}
        </p>
      </Collapse>
    </>
  );
}

function UploadActions({ upload }: { upload: CinemaSubmissionUploadState }) {
  const { t } = useTranslation();
  const { submissionId, phase } = upload;
  return (
    <>
      <Collapse isOpen={phase === "failed"}>
        <div className={styles.actions}>
          <Button
            variant="primary"
            size="sm"
            onClick={() => retryCinemaSubmissionUpload(submissionId)}
          >
            <FiRefreshCw aria-hidden /> {t("cinema:live.upload.retryCta")}
          </Button>
        </div>
      </Collapse>
      <Collapse isOpen={ACTIVE_PHASES.has(phase)}>
        <div className={styles.actions}>
          <Button
            variant="ghost-dark"
            size="sm"
            onClick={() => cancelCinemaSubmissionUpload(submissionId)}
          >
            <FiX aria-hidden /> {t("cinema:live.upload.cancelCta")}
          </Button>
        </div>
      </Collapse>
    </>
  );
}
