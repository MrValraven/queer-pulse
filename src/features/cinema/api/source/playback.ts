import {
  createCinemaPlaybackSession,
  reportCinemaProgress,
} from "../cinema.api";
import { demoNotFound } from "../cinemaQueryKeys";
import type { CinemaPlaybackPort, CinemaSourceEnv } from "../cinemaSource";

/** Live: mints a signed playback session and stores the watch position. */
export function httpCinemaPlayback(_env: CinemaSourceEnv): CinemaPlaybackPort {
  return {
    createPlaybackSession: (titleId) => createCinemaPlaybackSession(titleId),
    reportProgress: (titleId, positionSeconds) =>
      reportCinemaProgress(titleId, positionSeconds),
  };
}

/**
 * Demo: no film has a playable asset, so a session rejects with the 404 the
 * API answers for a film without one. A progress report resolves with no
 * request and never counts a view.
 */
export function demoCinemaPlayback(_env: CinemaSourceEnv): CinemaPlaybackPort {
  return {
    createPlaybackSession: () =>
      Promise.reject(demoNotFound("cinema_title_no_playable_asset")),
    reportProgress: (_titleId, positionSeconds) =>
      Promise.resolve({ positionSeconds, viewCounted: false }),
  };
}
