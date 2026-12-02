import { CINEMA_FILMMAKER_PERSONA_KIND } from "../cinema/api/cinema.types";
import type { CinemaFilmographyEntry } from "../cinema/api/cinema.types";
import { useCinemaAccess } from "../cinema/api/useCinemaAccess";
import { useCinemaPersonaFilms } from "../cinema/api/useCinemaPersonaFilms";
import type { SubprofileKind, SubprofileSection } from "./api/subprofiles.api";

/** `data-section` and anchor of the Films section a persona page adds for a
 *  persona with Cinema films but no filmography section of its own. */
export const PERSONA_CINEMA_SECTION_ID = "cinema-films";

/** The persona section that hosts a persona's Cinema films, by kind: the
 *  filmography of a filmmaker. Every other kind gets the synthetic Films
 *  section after its own sections. */
export function cinemaHostSectionFor(
  kind: SubprofileKind,
): SubprofileSection | null {
  return kind === CINEMA_FILMMAKER_PERSONA_KIND ? "filmography" : null;
}

export interface PersonaCinemaContent {
  films: CinemaFilmographyEntry[];
  /** The persona's Cinema filmmaker page, once the server names one. */
  filmmakerPagePath: string | null;
}

const NO_CINEMA_CONTENT: PersonaCinemaContent = {
  films: [],
  filmmakerPagePath: null,
};

/**
 * The persona's Cinema films, in the server's order, for a viewer with a
 * Cinema grant, on the live page and in the editor preview alike. Nothing at
 * all, and no request, for a viewer without a grant. The sections and the hero
 * link share the one cached read.
 */
export function usePersonaCinema(persona: {
  id: string;
}): PersonaCinemaContent {
  const { hasAccess } = useCinemaAccess();
  const { data } = useCinemaPersonaFilms(persona.id, { isEnabled: hasAccess });
  if (!hasAccess || !data) return NO_CINEMA_CONTENT;
  return data;
}
