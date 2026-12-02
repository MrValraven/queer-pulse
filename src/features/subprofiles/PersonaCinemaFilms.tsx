import { Link } from "react-router-dom";
import { ImageSlot } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CinemaFilmographyEntry } from "../cinema/api/cinema.types";
import { CREDIT_ROLE_LABEL_KEYS, listNames } from "../cinema/cinemaLabels";
import { cinemaFilmPath } from "../cinema/cinemaPaths";
import styles from "./PersonaCinemaFilms.module.css";

/** A persona's Cinema films as tiles above the section's hand-entered items.
 *  Each tile opens the film in Cinema. */
export function PersonaCinemaFilms({
  films,
  isInteractive = true,
}: {
  films: CinemaFilmographyEntry[];
  /** False in the editor preview: tiles show and do not navigate away from
   *  unsaved edits. */
  isInteractive?: boolean;
}) {
  const { t, language } = useTranslation();
  if (films.length === 0) return null;
  return (
    <ul className={styles.grid} aria-label={t("subprofiles:cinema.filmsAria")}>
      {films.map((entry) => {
        const roles = listNames(
          entry.roles.map((role) => t(CREDIT_ROLE_LABEL_KEYS[role])),
          language,
        );
        const meta =
          entry.title.year === null
            ? roles
            : t("subprofiles:cinema.filmMeta", {
                year: String(entry.title.year),
                roles,
              });
        const body = (
          <>
            <span className={styles.poster}>
              <ImageSlot
                src={entry.title.coverImageUrl ?? undefined}
                tint="plum"
                width="100%"
                height="100%"
                radius={8}
                placeholder=""
              />
            </span>
            <span className={styles.title}>{entry.title.title}</span>
            <span className={styles.meta}>{meta}</span>
          </>
        );
        return (
          <li key={entry.title.id}>
            {isInteractive ? (
              <Link
                to={cinemaFilmPath(entry.title.slug)}
                className={styles.card}
              >
                {body}
              </Link>
            ) : (
              <span className={styles.card}>{body}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
