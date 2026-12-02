import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CinemaTitleCard } from "../cinema/api/cinema.types";
import { directorsLine } from "../cinema/api/cinema.adapters";
import { formatDurationLabel } from "../cinema/cinemaLabels";
import { cinemaFilmPath } from "../cinema/cinemaPaths";
import { PosterSlot } from "../cinema/CinemaAtoms";
import { FeedActionLink, FeedActions, FeedMetaSegments } from "./FeedCard";
import styles from "./CinemaNewFilmsFeedCard.module.css";

/** The widest a feed poster is drawn, at 2x, for hosts that resize. */
const POSTER_SRC_WIDTH = 220;

/**
 * One new film: the plum-framed poster beside its title, then one line of
 * year, directors and runtime in the feed's body type (DM Sans 15px), and a
 * link to the film page.
 */
export function CinemaNewFilmsSingle({ film }: { film: CinemaTitleCard }) {
  const { t, language } = useTranslation();
  const directorNames = directorsLine(film, language);
  const runtimeLabel = formatDurationLabel(film.durationSeconds, t);

  return (
    <>
      <div className={styles.single}>
        <div className={styles.posterFrame}>
          <div className={styles.poster}>
            {/* Decorative: the title sits right beside it. */}
            <PosterSlot
              src={film.coverImageUrl ?? undefined}
              tint="plum"
              radius={6}
              srcSize={POSTER_SRC_WIDTH}
            />
          </div>
        </div>
        <div className={styles.singleText}>
          <p className={styles.filmTitle}>{film.title}</p>
          <p className={styles.filmMeta}>
            <FeedMetaSegments
              segments={[
                film.year?.toString() ?? "",
                directorNames &&
                  t("feed:cinema.directedBy", { names: directorNames }),
                runtimeLabel ?? "",
              ]}
            />
          </p>
        </div>
      </div>
      <FeedActions
        primary={null}
        link={
          <FeedActionLink to={cinemaFilmPath(film.slug)}>
            {t("feed:cinema.watchCta")}
          </FeedActionLink>
        }
      />
    </>
  );
}
