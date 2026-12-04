import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaHome } from "./cinema.types";
import {
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const HOME_STALE_MS = 60_000;

/**
 * The Cinema hub (GET /cinema/home): cover, weekly picks, new arrivals,
 * collections, shorts, open calls and the member's continue-watching row.
 */
export function useCinemaHome(): UseQueryResult<CinemaHome> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.home(),
    queryFn: ({ signal }): Promise<CinemaHome> => source.readHome(signal),
    staleTime: HOME_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
