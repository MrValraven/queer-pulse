import { useMutation } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  createCinemaPlaybackSession,
  reportCinemaProgress,
} from "./cinema.api";
import type {
  CinemaPlaybackSession,
  CinemaProgressResult,
} from "./cinema.types";
import { demoNotFound } from "./cinemaQueryKeys";

/**
 * Mint a playback session (POST /cinema/titles/:id/playback) when the member
 * hits play, and again when the signed session expires. Deliberately a
 * mutation, never a query: the response embeds short-TTL signed Mux URLs
 * served with `Cache-Control: no-store`, so it must never be cached or shared.
 * The caller holds the result in component state only and drops it on unmount.
 *
 * Callers settle a mint through the promise `mutateAsync` returns. A mint sent
 * from a mount effect runs into StrictMode's simulated unmount, which detaches
 * this observer from the mutation in flight, so its `data`, `error` and per-call
 * callbacks never arrive; the promise resolves either way.
 *
 * The page renders the failure itself with a cause line, so the global
 * mutation toast is silenced. Demo has no playable asset and throws the same
 * 404 the API answers for a film without one.
 */
export function usePlaybackSession() {
  const { demoMode } = useDemoMode();
  return useMutation<CinemaPlaybackSession, Error, string>({
    mutationFn: async (titleId: string) => {
      if (demoMode) throw demoNotFound("cinema_title_no_playable_asset");
      return createCinemaPlaybackSession(titleId);
    },
    meta: { silentError: true },
  });
}

/**
 * Persist the member's watch position (PUT /cinema/titles/:id/progress).
 * Called periodically while playing and on pause/ended. Best-effort: a failed
 * report must never interrupt playback, so callers fire-and-forget and the
 * global mutation toast is silenced. Demo resolves with no request.
 *
 * `onSettled` is a hook-level option, so it still runs when the page has
 * unmounted before the request finished.
 */
export function useReportProgress(titleId: string, onSettled?: () => void) {
  const { demoMode } = useDemoMode();
  return useMutation<CinemaProgressResult, Error, number>({
    mutationFn: async (positionSeconds: number) => {
      if (demoMode) return { positionSeconds, viewCounted: false };
      return reportCinemaProgress(titleId, positionSeconds);
    },
    onSettled,
    meta: { silentError: true },
  });
}
