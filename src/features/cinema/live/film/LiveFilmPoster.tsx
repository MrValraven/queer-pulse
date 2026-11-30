import { Link } from "react-router-dom";
import { FiPlay } from "react-icons/fi";
import {
  ImageSlot,
  type ImageSlotTint,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { FilmDetailView } from "../../api/cinema.adapters";
import { initialsOf, tintForId } from "../../cinemaLabels";
import styles from "../../FilmPage.module.css";

const POSTER_RADIUS = 18; // matches --radius-18, the poster frame's corner

const TINT_CLASS: Record<ImageSlotTint, string | undefined> = {
  default: undefined,
  plum: undefined,
  coral: styles.coral,
  jade: styles.jade,
};

/** The live film poster: the cover with a play button that opens the watch
 *  page. No trailer caption and no tip jar. */
export function LiveFilmPoster(props: {
  view: FilmDetailView;
  coverUrl: string | null;
}) {
  const { view, coverUrl } = props;
  const { t } = useTranslation();
  const tint = tintForId(view.id);
  return (
    <div className={styles.posterCol}>
      <div className={styles.poster}>
        {coverUrl ? (
          <ImageSlot
            src={coverUrl}
            tint={tint}
            width="100%"
            height="100%"
            radius={POSTER_RADIUS}
            placeholder={t("cinema:slot.filmPoster")}
            style={{ position: "absolute", inset: 0 }}
            loading="eager"
            fetchPriority="high"
          />
        ) : (
          <div
            className={[styles.posterInitials, TINT_CLASS[tint]]
              .filter(Boolean)
              .join(" ")}
            aria-hidden
          >
            {initialsOf(view.title)}
          </div>
        )}
        <Link
          to={view.watchHref}
          className={styles.playFab}
          aria-label={t(
            view.isResumable ? "cinema:live.resumeCta" : "cinema:live.playCta",
          )}
        >
          <span className={styles.playCircle}>
            <FiPlay aria-hidden fill="currentColor" />
          </span>
        </Link>
      </div>
    </div>
  );
}
