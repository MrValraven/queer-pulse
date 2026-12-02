import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CinemaFilmographyEntry } from "../cinema/api/cinema.types";
import { PersonaCinemaFilms } from "./PersonaCinemaFilms";
import { PERSONA_CINEMA_SECTION_ID } from "./personaCinema";

/** The Films section a persona page adds after the kind's own sections when
 *  the persona has Cinema films and no filmography section to host them. */
export function PersonaCinemaSection({
  films,
  isInteractive = true,
}: {
  films: CinemaFilmographyEntry[];
  isInteractive?: boolean;
}) {
  const { t } = useTranslation();
  if (films.length === 0) return null;
  return (
    <section
      className="pp-sec"
      data-section={PERSONA_CINEMA_SECTION_ID}
      data-preview-anchor={`section:${PERSONA_CINEMA_SECTION_ID}`}
      aria-labelledby={`pp-sec-${PERSONA_CINEMA_SECTION_ID}`}
    >
      <header>
        <h2 id={`pp-sec-${PERSONA_CINEMA_SECTION_ID}`}>
          {t("subprofiles:section.cinemaFilms")}
        </h2>
      </header>
      <PersonaCinemaFilms films={films} isInteractive={isInteractive} />
    </section>
  );
}
