import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaPersonaFilms } from "./cinema.types";
import {
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const PERSONA_FILMS_STALE_MS = 60_000;

/**
 * A persona's Cinema films and its filmmaker page path
 * (GET /cinema/personas/:subprofileId/films). The caller sets `isEnabled`
 * from the viewer's Cinema grant, so a viewer without one makes no request.
 */
export function useCinemaPersonaFilms(
  subprofileId: string,
  options: { isEnabled: boolean },
): UseQueryResult<CinemaPersonaFilms> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.personaFilms(subprofileId),
    queryFn: ({ signal }): Promise<CinemaPersonaFilms> =>
      source.readPersonaFilms(subprofileId, signal),
    enabled: options.isEnabled,
    staleTime: PERSONA_FILMS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
