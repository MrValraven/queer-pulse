import { useCallback, useEffect, useRef, useState } from "react";
import type { CinemaPlaybackSession } from "../../../cinema/api/cinema.types";

/** Where the player starts and whether the content gate was already passed. */
export interface CinemaAdminPlaybackStart {
  positionSeconds: number;
  isGatePassed: boolean;
}

const FIRST_START: CinemaAdminPlaybackStart = {
  positionSeconds: 0,
  isGatePassed: false,
};

/**
 * The session half of the staff player dialogs (film preview and submission
 * playback): mints a session on mount, mints a fresh one when the player
 * reports the signed session expired, and mints again on "Start again" from
 * where the last session left off.
 *
 * Every mint takes the next request number and only the newest one applies,
 * so a slower earlier mint (the player reporting expiry twice, a retry beside
 * an expiry) never replaces a fresher session. Nothing applies once the
 * dialog unmounts: closing it voids every mint still in flight, and the first
 * StrictMode mount is voided the same way, so the remount's mint is the one
 * the skeleton waits on (ENG-709).
 *
 * `mintSession` is the promise form of the mint (`mutateAsync`): under
 * StrictMode the mutation observer is dropped between the double mount and
 * its `onSuccess` never fires. A refused mint shows through the mutation's
 * `error`, so the rejection needs no handling here.
 */
export function useCinemaAdminSessionMint(
  mintSession: (variables: void) => Promise<CinemaPlaybackSession>,
) {
  const [session, setSession] = useState<CinemaPlaybackSession | null>(null);
  const [start, setStart] = useState<CinemaAdminPlaybackStart>(FIRST_START);
  // The start the next mint uses, so "Start again" resumes where an expired
  // session left off.
  const nextStartRef = useRef<CinemaAdminPlaybackStart>(FIRST_START);
  const latestRequestNumberRef = useRef(0);
  const isMountedRef = useRef(false);

  const requestSession = useCallback(
    (nextStart: CinemaAdminPlaybackStart) => {
      nextStartRef.current = nextStart;
      latestRequestNumberRef.current += 1;
      const requestNumber = latestRequestNumberRef.current;
      void mintSession().then(
        (freshSession) => {
          const isLatestRequest =
            requestNumber === latestRequestNumberRef.current;
          if (!isMountedRef.current || !isLatestRequest) return;
          setStart(nextStart);
          setSession(freshSession);
        },
        () => undefined,
      );
    },
    [mintSession],
  );

  useEffect(() => {
    isMountedRef.current = true;
    requestSession(FIRST_START);
    return () => {
      isMountedRef.current = false;
      // Voids the mint still in flight.
      latestRequestNumberRef.current += 1;
    };
  }, [requestSession]);

  const remintAfterExpiry = useCallback(
    (positionSeconds: number) =>
      requestSession({ positionSeconds, isGatePassed: true }),
    [requestSession],
  );
  const retry = useCallback(
    () => requestSession(nextStartRef.current),
    [requestSession],
  );

  return { session, start, remintAfterExpiry, retry };
}
