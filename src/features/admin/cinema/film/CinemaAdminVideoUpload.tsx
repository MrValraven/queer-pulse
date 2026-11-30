import { useId, useRef, type CSSProperties } from "react";
import { FiUpload, FiX } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { RollingNumber } from "../../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../../shared/i18n/format";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { formatCinemaTimecode } from "../../../cinema/player/cinemaPlayerTime";
import { AdminPanel } from "../../ui";
import {
  useCinemaAdminVideoUpload,
  type CinemaVideoUploadState,
} from "../hooks/useCinemaAdminVideoUpload";
import css from "./CinemaAdminFilmParts.module.css";

const CANCELLED_KEY = "admin:cinema.video.uploadCancelled";

/** Where the film's video stands at Mux, as one line. */
function ingestLineOf(
  t: ReturnType<typeof useTranslation>["t"],
  title: AdminCinemaTitle,
): string {
  switch (title.status) {
    case "processing":
      return t("admin:cinema.video.processing");
    case "failed":
      // Mux usually names why; without its reason the line says so.
      return title.errorMessage === null
        ? t("admin:cinema.video.failedNoReason")
        : t("admin:cinema.video.failed", { reason: title.errorMessage });
    case "ready":
      return t("admin:cinema.video.ready", {
        duration: formatCinemaTimecode(title.durationSeconds ?? 0),
      });
    default:
      return t("admin:cinema.video.awaiting");
  }
}

/** The film's video: its ingest state, the upload or replacement of the file
 *  with live progress, and the reason an upload stopped. Uploading waits
 *  while Mux still processes a video, as the server refuses it then. */
export function CinemaAdminVideoUpload({ title }: { title: AdminCinemaTitle }) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ingestLineId = useId();
  const replacementLineId = useId();
  const { state, start, cancel } = useCinemaAdminVideoUpload(title.id);
  const isMuxBusy =
    title.status === "processing" || title.hasPendingReplacement;
  const isSending = state.phase === "uploading" || state.phase === "finishing";
  const isBlocked = isMuxBusy || isSending;
  const ctaKey =
    title.status === "ready"
      ? "admin:cinema.video.replaceCta"
      : "admin:cinema.video.uploadCta";

  return (
    <AdminPanel title={t("admin:cinema.video.heading")}>
      <p id={ingestLineId} className={css.ingestLine} role="status">
        {ingestLineOf(t, title)}
      </p>
      <Collapse isOpen={title.hasPendingReplacement}>
        <p id={replacementLineId} className={css.fieldHint}>
          {t("admin:cinema.video.replacementProcessing")}
        </p>
      </Collapse>
      <UploadProgress state={state} onCancel={cancel} />
      <input
        ref={fileInputRef}
        className={css.fileInput}
        type="file"
        accept="video/*"
        tabIndex={-1}
        aria-hidden
        data-video-file
        onChange={(event) => {
          const [file] = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (file && !isBlocked) start(file);
        }}
      />
      <div className={css.footerActions}>
        <Button
          variant="primary"
          size="sm"
          aria-disabled={isBlocked || undefined}
          aria-describedby={
            title.hasPendingReplacement
              ? replacementLineId
              : isMuxBusy
                ? ingestLineId
                : undefined
          }
          onClick={() => {
            if (!isBlocked) fileInputRef.current?.click();
          }}
        >
          <FiUpload aria-hidden /> {t(ctaKey)}
        </Button>
      </div>
    </AdminPanel>
  );
}

/** The bytes on their way to Mux, the hand-off after, or why it stopped. */
function UploadProgress({
  state,
  onCancel,
}: {
  state: CinemaVideoUploadState;
  onCancel: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const percent = state.phase === "uploading" ? state.percent : 0;
  const failure = state.phase === "failed" ? state.failure : null;
  const failureLine =
    failure === null
      ? null
      : failure.key === CANCELLED_KEY
        ? t(CANCELLED_KEY)
        : `${t("admin:cinema.video.uploadFailed")}. ${t(failure.key, failure.values)}`;
  const fillStyle = {
    "--upload-progress": percent / 100,
  } as CSSProperties;

  return (
    <>
      <Collapse isOpen={state.phase === "uploading"}>
        <div className={css.progress}>
          <div
            className={css.progressTrack}
            role="progressbar"
            aria-label={t("admin:cinema.video.progressLabel")}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span className={css.progressFill} style={fillStyle} />
          </div>
          <div className={css.progressRow}>
            <span className={css.fieldHint}>
              <Translation
                i18nKey="admin:cinema.video.uploading"
                values={{
                  percent: fmt.number(percent / 100, { style: "percent" }),
                }}
                slots={{
                  percent: (
                    <RollingNumber
                      value={fmt.number(percent / 100, { style: "percent" })}
                      numericValue={percent}
                    />
                  ),
                }}
              />
            </span>
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <FiX aria-hidden /> {t("admin:cinema.video.cancelCta")}
            </Button>
          </div>
        </div>
      </Collapse>
      <Collapse isOpen={state.phase === "finishing"}>
        <p className={css.fieldHint} role="status">
          {t("admin:cinema.video.finishing")}
        </p>
      </Collapse>
      <Collapse isOpen={failureLine !== null}>
        <p className={css.error} role="alert">
          {failureLine}
        </p>
      </Collapse>
    </>
  );
}
