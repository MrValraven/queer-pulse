import { useEffect, useRef, useState, type RefObject } from "react";
import {
  loadHls,
  type HlsConstructor,
  type HlsInstance,
} from "./cinemaHlsLoader";
import { cinemaVerdictOfHlsError } from "./cinemaPlaybackEngine";
import type {
  CinemaPlaybackEngineKind,
  CinemaPlayerFailure,
} from "./cinemaPlayer.types";

interface AttachedStream {
  instance: HlsInstance | null;
  attachmentKey: string;
  isMediaAttached: boolean;
}

/**
 * Fatal network failures that leave hls.js with no levels: `startLoad()` has
 * nothing to restart there, so the one retry reloads the manifest itself.
 */
function manifestFailureDetailsOf(Hls: HlsConstructor): ReadonlySet<string> {
  return new Set<string>([
    Hls.ErrorDetails.MANIFEST_LOAD_ERROR,
    Hls.ErrorDetails.MANIFEST_LOAD_TIMEOUT,
    Hls.ErrorDetails.MANIFEST_PARSING_ERROR,
  ]);
}

/**
 * Points the `<video>` at the signed HLS stream. Native engines take the URL
 * as `src`; elsewhere hls.js loads on demand, recovers one fatal network and
 * one fatal media error, and reports anything else (a 401 or 403 as
 * `expired`). Every new `hlsUrl` or `reloadKey`, and unmount, tears the
 * attachment down. A null `hlsUrl` (the still mode) attaches nothing.
 * `isAttached` turns true once the video holds the stream (native
 * `loadstart`, hls.js `MEDIA_ATTACHED`): the moment `play()` can succeed.
 * The `<video>` must be mounted when `hlsUrl` turns non-null.
 */
export function useCinemaHlsAttachment(options: {
  videoRef: RefObject<HTMLVideoElement | null>;
  hlsUrl: string | null;
  engine: CinemaPlaybackEngineKind;
  reloadKey: number;
  onFailure: (failure: CinemaPlayerFailure) => void;
}): { hls: HlsInstance | null; isAttached: boolean } {
  const { videoRef, hlsUrl, engine, reloadKey, onFailure } = options;
  const [attached, setAttached] = useState<AttachedStream | null>(null);
  const onFailureRef = useRef(onFailure);
  const attachmentKey = `${engine}|${hlsUrl ?? ""}|${reloadKey}`;

  useEffect(() => {
    onFailureRef.current = onFailure;
  }, [onFailure]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hlsUrl === null || engine === "unsupported") return;

    if (engine === "native") {
      const handleLoadStart = () =>
        setAttached({ instance: null, attachmentKey, isMediaAttached: true });
      video.addEventListener("loadstart", handleLoadStart, { once: true });
      video.src = hlsUrl;
      return () => {
        video.removeEventListener("loadstart", handleLoadStart);
        video.removeAttribute("src");
        video.load();
      };
    }

    let isCancelled = false;
    let hasFailed = false;
    let instance: HlsInstance | null = null;
    const attempts = { network: 0, media: 0 };
    const reportFailure = (failure: CinemaPlayerFailure) => {
      if (hasFailed || isCancelled) return;
      hasFailed = true;
      onFailureRef.current(failure);
    };

    loadHls().then(
      (Hls) => {
        if (isCancelled) return;
        const hls = new Hls({
          enableWorker: true,
          renderTextTracksNatively: true,
        });
        const manifestFailureDetails = manifestFailureDetailsOf(Hls);
        instance = hls;
        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          setAttached((current) =>
            current?.instance === hls
              ? { ...current, isMediaAttached: true }
              : current,
          );
        });
        hls.on(Hls.Events.ERROR, (_event, data) => {
          const verdict = cinemaVerdictOfHlsError(data, attempts);
          if (verdict === "ignore") return;
          if (verdict === "retry-network") {
            attempts.network += 1;
            if (manifestFailureDetails.has(data.details)) {
              hls.loadSource(hlsUrl);
            } else {
              hls.startLoad();
            }
            return;
          }
          if (verdict === "retry-media") {
            attempts.media += 1;
            hls.recoverMediaError();
            return;
          }
          reportFailure(verdict);
        });
        setAttached({ instance: hls, attachmentKey, isMediaAttached: false });
        hls.loadSource(hlsUrl);
        hls.attachMedia(video);
      },
      // The hls.js chunk itself failed to download: a network failure.
      () => reportFailure("network"),
    );

    return () => {
      isCancelled = true;
      if (instance !== null) {
        const destroyedInstance = instance;
        destroyedInstance.destroy();
        setAttached((current) =>
          current?.instance === destroyedInstance ? null : current,
        );
      }
      video.removeAttribute("src");
    };
  }, [videoRef, hlsUrl, engine, reloadKey, attachmentKey]);

  const current =
    attached !== null && attached.attachmentKey === attachmentKey
      ? attached
      : null;
  return {
    hls: current?.instance ?? null,
    isAttached: current?.isMediaAttached ?? false,
  };
}
