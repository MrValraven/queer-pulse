import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaSubmissionMine } from "../../api/cinema.types";
import { cinemaVideoFailureMessageKey } from "../../cinemaSubmissionFilm";
import { formatDurationLabel } from "../../cinemaLabels";
import styles from "../cinemaLiveLists.module.css";

/** The film file failure line when the server names no reason. */
const VIDEO_UPLOAD_FAILED_KEY = "cinema:errors.videoUploadFailed";

/** What the server says about the film file of this submission. The panel
 *  folds it in and out with `hasServerFilmLine`, so it keeps its line while it
 *  folds away. */
export function ServerFilmState({
  submission,
}: {
  submission: CinemaSubmissionMine;
}) {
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
