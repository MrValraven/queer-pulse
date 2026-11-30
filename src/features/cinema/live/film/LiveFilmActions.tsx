import {
  FiAlertTriangle,
  FiBookmark,
  FiFlag,
  FiPlay,
  FiShare2,
} from "react-icons/fi";
import { Button } from "../../../../shared/components/ui";
import { useToast } from "../../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { FilmDetailView } from "../../api/cinema.adapters";
import styles from "../../FilmPage.module.css";
import liveStyles from "./LiveFilm.module.css";
import { useFilmSave } from "./useFilmSave";

/** The watch button, the save and share icon buttons, "Report film" and, when
 *  the film is flagged, the photosensitivity line. */
export function LiveFilmActions(props: {
  view: FilmDetailView;
  onReport: () => void;
}) {
  const { view, onReport } = props;
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { isSaved, toggleSave } = useFilmSave(view.saveInput);

  const watchLabel = view.isResumable
    ? t("cinema:live.resumeCta")
    : view.durationLabel === null
      ? t("cinema:live.playCta")
      : t("cinema:live.film.watchCta", { duration: view.durationLabel });
  const saveLabel = t(
    isSaved ? "cinema:film.watchlist.remove" : "cinema:film.watchlist.add",
  );

  const copyLink = () => {
    const showCopyError = () =>
      showToast(t("cinema:film.share.copyErrorToast"), "error");
    if (!navigator.clipboard) {
      showCopyError();
      return;
    }
    navigator.clipboard
      .writeText(window.location.href)
      .then(
        () => showToast(t("cinema:film.share.copiedToast"), "success"),
        showCopyError,
      );
  };

  return (
    <div className={styles.watchBlock}>
      <div className={styles.wbActions}>
        <Button size="lg" to={view.watchHref}>
          <FiPlay aria-hidden /> {watchLabel}
        </Button>
        <button
          type="button"
          className={[styles.iconBtn, isSaved && styles.iconBtnOn]
            .filter(Boolean)
            .join(" ")}
          title={saveLabel}
          aria-label={saveLabel}
          aria-pressed={isSaved}
          onClick={toggleSave}
        >
          <FiBookmark aria-hidden fill={isSaved ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          className={styles.iconBtn}
          title={t("cinema:film.share.title")}
          aria-label={t("cinema:film.share.ariaLabel")}
          onClick={copyLink}
        >
          <FiShare2 aria-hidden />
        </button>
      </div>
      <div className={liveStyles.actionsFoot}>
        <Button variant="ghost" size="sm" onClick={onReport}>
          <FiFlag aria-hidden /> {t("cinema:live.film.reportCta")}
        </Button>
        {view.hasPhotosensitivityWarning && (
          <p role="note" className={liveStyles.photosensitivity}>
            <FiAlertTriangle
              aria-hidden
              className={liveStyles.photosensitivityIcon}
            />
            {t("cinema:live.film.photosensitivity")}
          </p>
        )}
      </div>
    </div>
  );
}
