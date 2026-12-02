import { FiFilm } from "react-icons/fi";
import { Button, ImageSlot } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaTitleDetail } from "../api/cinema.types";
import { initialsOf, listNames, tintForId } from "../cinemaLabels";
import { cinemaFilmPath } from "../cinemaPaths";
import { cinemaShareCardRuntimeMinutes } from "./cinemaShareCardModel";
import styles from "./CinemaShareCard.module.css";

const META_SEPARATOR = " · ";

/** The film a granted reader sees: poster, title, year and runtime, the
 *  directors and a Watch link to the film page. Rendered only from the
 *  reader's own `by-slug` read. */
export function CinemaShareCardFilm({ film }: { film: CinemaTitleDetail }) {
  const { t, language } = useTranslation();
  const runtimeMinutes = cinemaShareCardRuntimeMinutes(film.durationSeconds);
  const meta = [
    film.year === null ? "" : String(film.year),
    runtimeMinutes === null
      ? ""
      : t("cinema:share.runtime", { minutes: runtimeMinutes }),
  ]
    .filter((part) => part !== "")
    .join(META_SEPARATOR);
  const directorNames = film.directors.map((director) => director.name);
  return (
    <div className={styles.body}>
      <span className={styles.poster} aria-hidden="true">
        {film.coverImageUrl ? (
          <ImageSlot
            src={film.coverImageUrl}
            alt=""
            tint={tintForId(film.id)}
            width="100%"
            height="100%"
            radius={0}
            srcSize={160}
          />
        ) : (
          <span className={styles.posterInitials}>
            {initialsOf(film.title) || <FiFilm />}
          </span>
        )}
      </span>
      <span className={styles.text}>
        <span className={styles.eyebrow}>{t("cinema:share.label")}</span>
        <span className={styles.title}>{film.title}</span>
        {meta !== "" && <span className={styles.meta}>{meta}</span>}
        {directorNames.length > 0 && (
          <span className={styles.meta}>
            {t("cinema:share.directedBy", {
              names: listNames(directorNames, language),
            })}
          </span>
        )}
        <Button
          variant="primary"
          size="sm"
          className={styles.cta}
          to={cinemaFilmPath(film.slug)}
        >
          {t("cinema:share.watchCta")}
        </Button>
      </span>
    </div>
  );
}
