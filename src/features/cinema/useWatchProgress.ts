import { useCallback, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { cinemaQueryKeys } from "./api/cinemaQueryKeys";
import { useReportProgress } from "./api/useCinemaPlayback";

/** Persist the watch position at most this often while playing. */
export const PROGRESS_INTERVAL_SECONDS = 15;

/**
 * Owns the watch-position bookkeeping for the live player: the periodic report
 * while playing, the flush on pause/ended, and a flush when the member leaves
 * mid-playback. It is wired to `CinemaPlayer`: `onTimeUpdate` to
 * `reportPosition`, `onPause` and `onEnded` to `flush(position)`, and
 * `onResumeApplied` to `seedPosition`.
 *
 * Why the leave-flush exists: `onTimeUpdate` only persists every
 * PROGRESS_INTERVAL_SECONDS, so unmounting the route (or hiding or closing the
 * tab) while the film played would drop up to 15 seconds, and "Resume" would
 * then restart earlier than where the member actually stopped.
 *
 * `navigator.sendBeacon` is deliberately not used: the progress PUT goes
 * through the shared API client for its CSRF header and cookie session, while
 * a beacon is a header-less POST. The flush is therefore an ordinary request
 * fired from `pagehide` and `visibilitychange`, which covers route changes and
 * backgrounding; a hard tab kill can still lose the very last report.
 *
 * On unmount it also invalidates the home, made-here and title queries, after
 * the last report settles, so continue watching and resume labels refresh.
 */
export function useProgressReporter(titleId: string | null) {
  const queryClient = useQueryClient();
  const { demoMode } = useDemoMode();
  /** Whole seconds already persisted. Doubles as the double-flush guard. */
  const lastReportedRef = useRef(0);
  /** Mirror of the player's clock, read on unmount. */
  const latestPositionRef = useRef(0);
  const isUnmountedRef = useRef(false);
  /** Progress requests sent and not yet settled. */
  const inFlightCountRef = useRef(0);

  const refreshWatchedQueries = useCallback(() => {
    void queryClient.invalidateQueries({
      queryKey: cinemaQueryKeys.home(demoMode),
    });
    void queryClient.invalidateQueries({
      queryKey: cinemaQueryKeys.madeHere(demoMode),
    });
    void queryClient.invalidateQueries({
      queryKey: cinemaQueryKeys.titlePrefix,
    });
  }, [demoMode, queryClient]);

  const refreshWatchedQueriesRef = useRef(refreshWatchedQueries);
  useEffect(() => {
    refreshWatchedQueriesRef.current = refreshWatchedQueries;
  });

  // After the page is gone, the refresh waits for the last in-flight report
  // to settle, so the refetch never reads a stale position.
  const handleReportSettled = useCallback(() => {
    inFlightCountRef.current = Math.max(0, inFlightCountRef.current - 1);
    if (isUnmountedRef.current && inFlightCountRef.current === 0) {
      refreshWatchedQueriesRef.current();
    }
  }, []);

  const reportProgress = useReportProgress(titleId ?? "", handleReportSettled);
  const sendProgress = reportProgress.mutate;

  /** Sends `positionSeconds` when it is new and above 0; true when a request left. */
  const saveProgress = useCallback(
    (positionSeconds: number): boolean => {
      const wholeSeconds = Math.floor(positionSeconds);
      if (!titleId || wholeSeconds <= 0) return false;
      // Nothing new to store: a pause landing on the second just reported, or
      // an unmount arriving right after a `pagehide` flush.
      if (wholeSeconds === lastReportedRef.current) return false;
      lastReportedRef.current = wholeSeconds;
      inFlightCountRef.current += 1;
      sendProgress(wholeSeconds);
      return true;
    },
    [sendProgress, titleId],
  );

  // Latest-ref mirror, so the leave-flush effect below subscribes once. A
  // dependency on `saveProgress` would resubscribe on each identity change and
  // fire its cleanup flush mid-playback.
  const saveProgressRef = useRef(saveProgress);
  useEffect(() => {
    saveProgressRef.current = saveProgress;
  });

  useEffect(() => {
    isUnmountedRef.current = false;
    const flushLatestPosition = () =>
      saveProgressRef.current(latestPositionRef.current);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") flushLatestPosition();
    };
    // `pagehide` covers tab close, navigation away and bfcache;
    // `visibilitychange` covers a mobile tab discarded while backgrounded.
    window.addEventListener("pagehide", flushLatestPosition);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("pagehide", flushLatestPosition);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      isUnmountedRef.current = true;
      flushLatestPosition();
      // With a request in flight the refresh runs when the last one settles.
      if (inFlightCountRef.current === 0) refreshWatchedQueriesRef.current();
    };
  }, []);

  /** Records the player's clock and sends once PROGRESS_INTERVAL_SECONDS passed. */
  const reportPosition = useCallback(
    (positionSeconds: number) => {
      latestPositionRef.current = positionSeconds;
      const wholeSeconds = Math.floor(positionSeconds);
      if (wholeSeconds - lastReportedRef.current >= PROGRESS_INTERVAL_SECONDS) {
        saveProgress(wholeSeconds);
      }
    },
    [saveProgress],
  );

  /** Seeds both counters after the resume seek, so the jump is never reported back. */
  const seedPosition = useCallback((positionSeconds: number) => {
    latestPositionRef.current = positionSeconds;
    lastReportedRef.current = Math.floor(positionSeconds);
  }, []);

  /** Sends the latest position now, recording `positionSeconds` first when given. */
  const flush = useCallback(
    (positionSeconds?: number) => {
      if (positionSeconds !== undefined) {
        latestPositionRef.current = positionSeconds;
      }
      saveProgress(latestPositionRef.current);
    },
    [saveProgress],
  );

  return { reportPosition, seedPosition, flush };
}
