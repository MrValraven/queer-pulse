import type { KeyboardEvent, MouseEvent } from "react";
import { Link } from "react-router-dom";
import { FiBookmark } from "react-icons/fi";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { FilmCardView } from "../api/cinema.adapters";
import { PosterSlot } from "../CinemaAtoms";
import styles from "../CinemaBrowsePage.module.css";
import { useFilmSave } from "./film/useFilmSave";

/** One film in a live listing: the browse card with real data, a duration chip,
 * the member's progress and a watchlist control. */
export function LiveFilmCard(props: { view: FilmCardView }) {
  const { view } = props;
  const { t } = useTranslation();
  const { isSaved, toggleSave } = useFilmSave(view.saveInput);

  function handleSaveClick(event: MouseEvent<HTMLSpanElement>) {
    event.preventDefault();
    event.stopPropagation();
    toggleSave();
  }

  function handleSaveKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
    toggleSave();
  }

  const isInProgress =
    !view.isFinished &&
    view.progressPercent !== null &&
    view.progressPercent > 0;

  return (
    <Link to={view.filmHref} className={styles.fc}>
      <div className={styles.fcPoster}>
        <PosterSlot src={view.coverUrl} tint={view.tint} radius={14} />
        {view.durationLabel !== null && (
          <span className={`${styles.fcBadge} ${styles.duration}`}>
            {view.durationLabel}
          </span>
        )}
        <span
          role="button"
          tabIndex={0}
          className={styles.fcSaves}
          aria-pressed={isSaved}
          aria-label={t(
            isSaved
              ? "cinema:film.watchlist.remove"
              : "cinema:film.watchlist.add",
          )}
          onClick={handleSaveClick}
          onKeyDown={handleSaveKeyDown}
        >
          <FiBookmark aria-hidden fill={isSaved ? "currentColor" : "none"} />
        </span>
      </div>
      <div className={styles.fcEb}>{view.eyebrow}</div>
      <div className={styles.fcTitle}>{view.title}</div>
      {view.metaLine !== "" && (
        <div className={styles.fcMeta}>{view.metaLine}</div>
      )}
      {view.captionTags.length > 0 && (
        <div className={styles.fcTags}>
          {view.captionTags.map((tag) => (
            <span key={tag} className={styles.fcTag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      {view.isFinished && (
        <div className={styles.fcCurator}>{t("cinema:live.finished")}</div>
      )}
      {isInProgress && (
        <div className={styles.fcCurator}>
          {t("cinema:live.resumeAt", { percent: view.progressPercent ?? 0 })}
        </div>
      )}
    </Link>
  );
}
