import { CINEMA_LIMITS } from "../cinema/api/cinema.types";
import type { CinemaNewFilmsFeedPayload } from "./api/feed.api";

/** Which layout a `cinema_new_films` item takes: one film's full card, or one
 *  grouped card for the day. */
export type CinemaNewFilmsLayout = "single" | "group";

/**
 * Picks the layout for a "New on Cinema" item. No payload, or a payload whose
 * films all dropped, renders nothing. One film, or a day of one film, renders
 * as the single card, so a group that dropped to one visible film reads as
 * that film. Two or more render grouped.
 */
export function cinemaNewFilmsLayout(
  payload: CinemaNewFilmsFeedPayload | undefined,
): CinemaNewFilmsLayout | null {
  if (!payload || payload.films.length === 0) return null;
  if (payload.films.length === 1 || payload.filmCount === 1) return "single";
  return "group";
}

/** The posters a grouped card shows, capped at the payload limit. */
export function cinemaNewFilmsPosters(payload: CinemaNewFilmsFeedPayload) {
  return payload.films.slice(0, CINEMA_LIMITS.feedNewFilmsMax);
}
