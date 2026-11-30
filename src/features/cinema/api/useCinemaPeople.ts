import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaCurator, getCinemaFilmmaker } from "./cinema.api";
import type { CinemaCurator, CinemaFilmmaker } from "./cinema.types";
import { demoCurator, demoFilmmaker } from "./cinemaDemo.data";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

const PEOPLE_STALE_MS = 60_000;

/** A filmmaker persona with its filmography (GET /cinema/filmmakers/:handle). */
export function useCinemaFilmmaker(
  handle: string | undefined,
): UseQueryResult<CinemaFilmmaker> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.filmmaker(demoMode, handle ?? ""),
    enabled: Boolean(handle),
    queryFn: ({ signal }): Promise<CinemaFilmmaker> => {
      const personaHandle = handle ?? "";
      if (!demoMode) return getCinemaFilmmaker(personaHandle, signal);
      const filmmaker = demoFilmmaker(personaHandle);
      return filmmaker
        ? Promise.resolve(filmmaker)
        : Promise.reject(demoNotFound("cinema_filmmaker_not_found"));
    },
    staleTime: PEOPLE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}

/** A curator persona with weekly picks and collections (GET /cinema/curators/:handle). */
export function useCinemaCurator(
  handle: string | undefined,
): UseQueryResult<CinemaCurator> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.curator(demoMode, handle ?? ""),
    enabled: Boolean(handle),
    queryFn: ({ signal }): Promise<CinemaCurator> => {
      const personaHandle = handle ?? "";
      if (!demoMode) return getCinemaCurator(personaHandle, signal);
      const curator = demoCurator(personaHandle);
      return curator
        ? Promise.resolve(curator)
        : Promise.reject(demoNotFound("cinema_curator_not_found"));
    },
    staleTime: PEOPLE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
