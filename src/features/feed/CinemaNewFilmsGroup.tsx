import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { cinemaFilmPath } from "../cinema/cinemaPaths";
import { PosterSlot } from "../cinema/CinemaAtoms";
import type { CinemaNewFilmsFeedPayload } from "./api/feed.api";
import { cinemaNewFilmsPosters } from "./cinemaNewFilmsCard";
import { FeedActionLink, FeedActions } from "./FeedCard";
import styles from "./CinemaNewFilmsFeedCard.module.css";

/** A short day still lays its posters out on at least this many columns, so
 *  two films read as posters and never as banners. */
const MIN_POSTER_COLUMNS = 4;

/** The widest a grouped poster is drawn, at 2x. */
const POSTER_SRC_WIDTH = 140;

/**
 * One Lisbon day of new films: "3 new films on Cinema", a row of up to six
 * plum-framed posters each opening its film, and a link to the Cinema hub.
 * The count is every film of that day the viewer can see, so it can be larger
 * than the row.
 */
export function CinemaNewFilmsGroup({
  payload,
}: {
  payload: CinemaNewFilmsFeedPayload;
}) {
  const { t } = useTranslation();
  const posterFilms = cinemaNewFilmsPosters(payload);
  const rowStyle = {
    "--poster-columns": Math.max(posterFilms.length, MIN_POSTER_COLUMNS),
  } as CSSProperties;

  return (
    <>
      <p className={styles.groupTitle}>
        {t("feed:cinema.groupTitle", { count: payload.filmCount })}
      </p>
      <ul className={styles.posterRow} style={rowStyle}>
        {posterFilms.map((film) => (
          <li key={film.id}>
            <Link to={cinemaFilmPath(film.slug)} className={styles.posterLink}>
              <span className="visuallyHidden">
                {t("feed:cinema.posterLink", { title: film.title })}
              </span>
              <div className={styles.posterFrame}>
                <div className={styles.poster}>
                  <PosterSlot
                    src={film.coverImageUrl ?? undefined}
                    tint="plum"
                    radius={5}
                    srcSize={POSTER_SRC_WIDTH}
                  />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <FeedActions
        primary={null}
        link={
          <FeedActionLink to={routes.cinema}>
            {t("feed:cinema.seeAllCta")}
          </FeedActionLink>
        }
      />
    </>
  );
}
