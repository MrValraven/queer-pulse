import type { CinemaPersonaFilms } from "./cinema.types";

const NO_PERSONA_FILMS: CinemaPersonaFilms = {
  films: [],
  filmmakerPagePath: null,
};

/**
 * Demo answers of GET /cinema/personas/:subprofileId/films, by persona id. No
 * demo persona is credited on a demo film today, so the map is empty and every
 * demo persona page stays as it is. A persona added here shows its films on its
 * demo page the way a live one does.
 */
export const DEMO_PERSONA_CINEMA_FILMS: Readonly<
  Record<string, CinemaPersonaFilms>
> = {};

/** The demo answer for a persona: its entry, or the empty response. */
export function demoPersonaFilms(subprofileId: string): CinemaPersonaFilms {
  return DEMO_PERSONA_CINEMA_FILMS[subprofileId] ?? NO_PERSONA_FILMS;
}
