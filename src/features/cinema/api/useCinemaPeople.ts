import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaCurator, CinemaFilmmaker } from "./cinema.types";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const PEOPLE_STALE_MS = 60_000;

/** A filmmaker persona with its filmography (GET /cinema/filmmakers/:handle). */
export function useCinemaFilmmaker(
  handle: string | undefined,
): UseQueryResult<CinemaFilmmaker> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.filmmaker(handle ?? ""),
    enabled: Boolean(handle),
    queryFn: ({ signal }): Promise<CinemaFilmmaker> =>
      source.readFilmmaker(handle ?? "", signal),
    staleTime: PEOPLE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}

/** A curator persona with weekly picks and collections (GET /cinema/curators/:handle). */
export function useCinemaCurator(
  handle: string | undefined,
): UseQueryResult<CinemaCurator> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.curator(handle ?? ""),
    enabled: Boolean(handle),
    queryFn: ({ signal }): Promise<CinemaCurator> =>
      source.readCurator(handle ?? "", signal),
    staleTime: PEOPLE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
