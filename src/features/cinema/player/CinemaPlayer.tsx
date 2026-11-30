import { useEffect, useRef, useState } from "react";
import { Collapse } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { hasNativeHlsSupport } from "../hlsSupport";
import {
  cinemaFailureOfMediaError,
  cinemaPlaybackEngineOf,
} from "./cinemaPlaybackEngine";
import type {
  CinemaPlaybackEngineKind,
  CinemaPlayerFailure,
  CinemaPlayerProps,
} from "./cinemaPlayer.types";
import { CinemaPlayerCaptionMenu } from "./CinemaPlayerCaptionMenu";
import { CinemaPlayerContentGate } from "./CinemaPlayerContentGate";
import { CinemaPlayerFailurePanel } from "./CinemaPlayerFailurePanel";
import { useCinemaCaptionTracks } from "./useCinemaCaptionTracks";
import { useCinemaHlsAttachment } from "./useCinemaHlsAttachment";
import { useCinemaPlayerResume } from "./useCinemaPlayerResume";
import styles from "./CinemaPlayer.module.css";

export type { CinemaPlayerProps } from "./cinemaPlayer.types";

/** Native HLS first, then hls.js over Media Source Extensions (or the managed
 *  variant newer Safari ships), else nothing this browser can play. */
function probeCinemaPlaybackEngine(): CinemaPlaybackEngineKind {
  const isMseSupported =
    typeof window !== "undefined" &&
    ("MediaSource" in window || "ManagedMediaSource" in window);
  return cinemaPlaybackEngineOf({
    hasNativeHls: hasNativeHlsSupport(),
    isMseSupported,
  });
}

/** A failure on screen, pinned to the attachment (stream plus retry) that raised it. */
interface ShownFailure {
  kind: CinemaPlayerFailure;
  attachmentKey: string;
}

/** Where a retry picks the film back up, pinned to the session it belongs to. */
interface RetryStart {
  hlsUrl: string;
  positionSeconds: number;
}

/** How long the player waits for the caller's fresh session after `expired`. */
const CINEMA_SESSION_REFRESH_TIMEOUT_MS = 20_000;

/** An `expired` the player is waiting out, pinned to the session that ran out. */
interface PendingRefresh {
  hlsUrl: string;
  positionSeconds: number;
  attempt: number;
  hasTimedOut: boolean;
}

/**
 * Asks the caller for a fresh session and waits for one with a new hlsUrl.
 * When none arrives within the timeout (a failed mint, or the same URL coming
 * back) it stops waiting and reports `expired`, so the panel can offer Retry,
 * which asks again from the same position.
 */
function useCinemaSessionRefresh(options: {
  hlsUrl: string;
  onSessionExpired: (positionSeconds: number) => void;
  onFailure?: (failure: CinemaPlayerFailure) => void;
}) {
  const { hlsUrl, onSessionExpired, onFailure } = options;
  const [pending, setPending] = useState<PendingRefresh | null>(null);
  const latestRef = useRef({ onSessionExpired, onFailure });
  const isPendingHere = pending !== null && pending.hlsUrl === hlsUrl;
  const isWaiting = isPendingHere && !pending.hasTimedOut;
  const attempt = pending?.attempt ?? 0;

  useEffect(() => {
    latestRef.current = { onSessionExpired, onFailure };
  });

  useEffect(() => {
    if (!isWaiting) return;
    const timer = setTimeout(() => {
      setPending((current) => current && { ...current, hasTimedOut: true });
      latestRef.current.onFailure?.("expired");
    }, CINEMA_SESSION_REFRESH_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [isWaiting, attempt]);

  const requestFreshSession = (positionSeconds: number) => {
    setPending((current) => ({
      hlsUrl,
      positionSeconds,
      attempt: (current?.attempt ?? 0) + 1,
      hasTimedOut: false,
    }));
    latestRef.current.onSessionExpired(positionSeconds);
  };

  return {
    isWaiting,
    hasTimedOut: isPendingHere && pending.hasTimedOut,
    requestFreshSession,
    retry: () => {
      if (pending) requestFreshSession(pending.positionSeconds);
    },
  };
}

/**
 * The Cinema film player, shared by the member watch page and the console
 * preview. It probes the playback engine once per mount, holds the stream
 * back behind the content-note gate, plays as soon as the stream is attached,
 * asks the caller for a fresh session when the signed one runs out and names
 * every other failure in its own panel.
 */
export function CinemaPlayer(props: CinemaPlayerProps) {
  const {
    session,
    title,
    contentNotes,
    hasPhotosensitivityWarning,
    isGatePassed = false,
    isStill = false,
  } = props;
  const { t } = useTranslation();
  const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);
  const videoRef = props.videoRef ?? fallbackVideoRef;
  const [engine] = useState(probeCinemaPlaybackEngine);
  const [hasStarted, setHasStarted] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [shownFailure, setShownFailure] = useState<ShownFailure | null>(null);
  const [retryStart, setRetryStart] = useState<RetryStart | null>(null);
  const latestPropsRef = useRef(props);

  const attachmentKey = `${session.hlsUrl}|${reloadKey}`;
  const hasGateContent = contentNotes.length > 0 || hasPhotosensitivityWarning;
  const isUnsupported = !isStill && engine === "unsupported";
  const isGateShown =
    !isUnsupported && !isGatePassed && !hasStarted && hasGateContent;
  const refresh = useCinemaSessionRefresh({
    hlsUrl: session.hlsUrl,
    onSessionExpired: props.onSessionExpired,
    onFailure: props.onFailure,
  });
  const isResuming = refresh.isWaiting;
  let failure: CinemaPlayerFailure | null = null;
  if (isUnsupported) failure = "unsupported";
  else if (refresh.hasTimedOut) failure = "expired";
  else if (shownFailure?.attachmentKey === attachmentKey)
    failure = shownFailure.kind;
  const isStreamWanted =
    !isStill && !isUnsupported && !isGateShown && !isResuming && !failure;
  const intendedStartSeconds =
    retryStart?.hlsUrl === session.hlsUrl
      ? retryStart.positionSeconds
      : (props.startPositionSeconds ?? session.resumePositionSeconds);
  useEffect(() => {
    latestPropsRef.current = props;
  });

  // The attachment hook keeps the latest copy of this handler, so it always
  // reads this render's session and attachment.
  const handleFailure = (nextFailure: CinemaPlayerFailure) => {
    // The video's position, or where it was meant to start when nothing played yet.
    const currentTime = videoRef.current?.currentTime ?? 0;
    const positionSeconds =
      currentTime > 0 ? currentTime : intendedStartSeconds;
    if (nextFailure === "expired") {
      refresh.requestFreshSession(positionSeconds);
      return;
    }
    setRetryStart({ hlsUrl: session.hlsUrl, positionSeconds });
    setShownFailure({ kind: nextFailure, attachmentKey });
    props.onFailure?.(nextFailure);
  };

  const { hls, isAttached } = useCinemaHlsAttachment({
    videoRef,
    hlsUrl: isStreamWanted ? session.hlsUrl : null,
    engine,
    reloadKey,
    onFailure: handleFailure,
  });
  const captions = useCinemaCaptionTracks({
    videoRef,
    hls,
    sessionTracks: session.captionTracks,
  });
  useCinemaPlayerResume({
    videoRef,
    sessionKey: attachmentKey,
    startPositionSeconds: intendedStartSeconds,
    onResumeApplied: props.onResumeApplied,
  });

  useEffect(() => {
    if (isUnsupported) latestPropsRef.current.onFailure?.("unsupported");
  }, [isUnsupported]);

  // play() waits for the attachment: a play() before the stream is attached
  // rejects with AbortError once the source loads. A refused autoplay
  // (NotAllowedError) leaves the native controls ready, with no failure.
  useEffect(() => {
    const video = videoRef.current;
    if (!isAttached || !video) return;
    video.play().catch(() => undefined);
  }, [isAttached, videoRef]);

  const handleStart = () => {
    setHasStarted(true);
    videoRef.current?.focus();
    props.onGatePassed?.();
  };

  const handleRetry = () => {
    if (failure === "expired") {
      refresh.retry();
      return;
    }
    setShownFailure(null);
    setReloadKey((previousKey) => previousKey + 1);
  };

  const handleVideoError = () => {
    if (engine !== "native" || !isStreamWanted) return;
    const errorCode = videoRef.current?.error?.code ?? null;
    handleFailure(cinemaFailureOfMediaError(errorCode, session, Date.now()));
  };

  return (
    <section
      className={styles.player}
      aria-label={t("cinema:player.regionLabel", { title })}
    >
      <div className={styles.stage}>
        {isStill ? (
          <img className={styles.media} src={session.posterUrl} alt="" />
        ) : (
          // eslint-disable-next-line jsx-a11y/media-has-caption -- the captions arrive as HLS text tracks inside the stream, switched through the caption menu.
          <video
            ref={videoRef}
            className={styles.media}
            controls
            playsInline
            preload="metadata"
            poster={session.posterUrl}
            aria-label={title}
            onTimeUpdate={(event) =>
              props.onTimeUpdate?.(event.currentTarget.currentTime)
            }
            onPause={(event) =>
              props.onPause?.(event.currentTarget.currentTime)
            }
            onEnded={(event) =>
              props.onEnded?.(event.currentTarget.currentTime)
            }
            onError={handleVideoError}
          />
        )}
        <Collapse isOpen={isGateShown} className={styles.layer}>
          <CinemaPlayerContentGate
            notes={contentNotes}
            hasPhotosensitivityWarning={hasPhotosensitivityWarning}
            isPreview={session.isPreview}
            onStart={handleStart}
            onLeave={props.onLeaveGate}
          />
        </Collapse>
        <Collapse isOpen={failure !== null} className={styles.layer}>
          {failure && (
            <CinemaPlayerFailurePanel failure={failure} onRetry={handleRetry} />
          )}
        </Collapse>
      </div>
      <div className={styles.toolbar}>
        <div className={styles.status} role="status">
          <Collapse isOpen={isResuming}>
            <p className={styles.statusLine}>{t("cinema:player.resuming")}</p>
          </Collapse>
        </div>
        {!isStill && (
          <CinemaPlayerCaptionMenu
            options={captions.options}
            activeTrackId={captions.activeTrackId}
            onSelect={captions.select}
          />
        )}
      </div>
    </section>
  );
}
