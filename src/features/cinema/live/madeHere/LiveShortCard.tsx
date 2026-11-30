import type { KeyboardEvent, MouseEvent } from "react";
import { Link } from "react-router-dom";
import { FiBookmark } from "react-icons/fi";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { ShortCardView } from "../../api/cinemaListings.adapters";
import { PosterSlot } from "../../CinemaAtoms";
import styles from "../../CinemaShortsPage.module.css";
import { useFilmSave } from "../film/useFilmSave";

const MAX_MOODS_SHOWN = 3;

/** One short in a live shelf or catalogue: the Made here card with real data.
 *  It shows the runtime, a caption badge, the watchlist bookmark, the eyebrow,
 *  the title, who made it and its moods, laid out like the Browse card. */
export function LiveShortCard(props: { view: ShortCardView }) {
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

  return (
    <Link to={view.filmHref} className={styles.shortCard}>
      <div className={styles.scPoster}>
        <PosterSlot src={view.coverUrl} tint={view.tint} radius={14} />
        {view.runtimeLabel !== null && (
          <span className={styles.scDuration}>{view.runtimeLabel}</span>
        )}
        {view.captionBadge !== null && (
          <span className={styles.scCc}>
            <span>{view.captionBadge}</span>
          </span>
        )}
        <span
          role="button"
          tabIndex={0}
          className={`${styles.scSave} ${isSaved ? styles.saved : ""}`}
          aria-pressed={isSaved}
          aria-label={t(
            isSaved
              ? "cinema:film.watchlist.remove"
              : "cinema:film.watchlist.add",
          )}
          onClick={handleSaveClick}
          onKeyDown={handleSaveKeyDown}
        >
          <FiBookmark aria-hidden />
        </span>
      </div>
      <div className={styles.scEb}>{view.eyebrow}</div>
      <div className={styles.scTitle}>{view.title}</div>
      {view.makerLine !== "" && (
        <div className={styles.scMaker}>{view.makerLine}</div>
      )}
      {view.moodLabels.length > 0 && (
        <div className={styles.scMoods}>
          {view.moodLabels.slice(0, MAX_MOODS_SHOWN).map((moodLabel) => (
            <span key={moodLabel} className={styles.mood}>
              {moodLabel}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
