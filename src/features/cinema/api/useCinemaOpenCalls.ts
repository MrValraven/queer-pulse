import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaOpenCall, getCinemaOpenCalls } from "./cinema.api";
import type { CinemaOpenCall } from "./cinema.types";
import { DEMO_CINEMA_OPEN_CALLS } from "./cinemaDemo.data";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

const OPEN_CALLS_STALE_MS = 60_000;

/** Every open call, open or closed (GET /cinema/open-calls). */
export function useCinemaOpenCalls(): UseQueryResult<CinemaOpenCall[]> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.openCalls(demoMode),
    queryFn: ({ signal }): Promise<CinemaOpenCall[]> =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_OPEN_CALLS)
        : getCinemaOpenCalls(signal),
    staleTime: OPEN_CALLS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * One open call (GET /cinema/open-calls/:slug), for the submit wizard's
 * `?call=` link. Waits for a slug; null means no call is chosen. Demo answers
 * an unknown slug with the API's own 404 code.
 */
export function useCinemaOpenCall(
  slug: string | null,
): UseQueryResult<CinemaOpenCall> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.openCall(demoMode, slug ?? ""),
    enabled: Boolean(slug),
    queryFn: ({ signal }): Promise<CinemaOpenCall> => {
      const callSlug = slug ?? "";
      if (!demoMode) return getCinemaOpenCall(callSlug, signal);
      const openCall = DEMO_CINEMA_OPEN_CALLS.find(
        (call) => call.slug === callSlug,
      );
      return openCall
        ? Promise.resolve(openCall)
        : Promise.reject(demoNotFound("cinema_open_call_not_found"));
    },
    staleTime: OPEN_CALLS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
