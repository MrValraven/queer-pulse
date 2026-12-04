import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaMadeHere } from "./cinema.types";
import {
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const MADE_HERE_STALE_MS = 60_000;

/** The Made here shelves (GET /cinema/made-here). */
export function useCinemaMadeHere(): UseQueryResult<CinemaMadeHere> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.madeHere(),
    queryFn: ({ signal }): Promise<CinemaMadeHere> =>
      source.readMadeHere(signal),
    staleTime: MADE_HERE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
