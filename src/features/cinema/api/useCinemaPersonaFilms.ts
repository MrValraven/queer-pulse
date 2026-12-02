import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaPersonaFilms } from "./cinema.api";
import type { CinemaPersonaFilms } from "./cinema.types";
import { demoPersonaFilms } from "./cinemaPersonaFilms.data";
import {
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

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
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.personaFilms(demoMode, subprofileId),
    queryFn: ({ signal }): Promise<CinemaPersonaFilms> =>
      demoMode
        ? Promise.resolve(demoPersonaFilms(subprofileId))
        : getCinemaPersonaFilms(subprofileId, signal),
    enabled: options.isEnabled,
    staleTime: PERSONA_FILMS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
