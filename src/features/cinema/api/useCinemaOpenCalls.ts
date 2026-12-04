import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaOpenCall } from "./cinema.types";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const OPEN_CALLS_STALE_MS = 60_000;

/** Every open call, open or closed (GET /cinema/open-calls). */
export function useCinemaOpenCalls(): UseQueryResult<CinemaOpenCall[]> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.openCalls(),
    queryFn: ({ signal }): Promise<CinemaOpenCall[]> =>
      source.readOpenCalls(signal),
    staleTime: OPEN_CALLS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * One open call (GET /cinema/open-calls/:slug), for the submit wizard's
 * `?call=` link. Waits for a slug; null means no call is chosen. Both
 * adapters answer an unknown slug with the API's own 404 code.
 */
export function useCinemaOpenCall(
  slug: string | null,
): UseQueryResult<CinemaOpenCall> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.openCall(slug ?? ""),
    enabled: Boolean(slug),
    queryFn: ({ signal }): Promise<CinemaOpenCall> =>
      source.readOpenCall(slug ?? "", signal),
    staleTime: OPEN_CALLS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
