import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import type { CinemaCaptionTrackRef } from "../api/cinema.types";
import { loadHls, type HlsInstance } from "./cinemaHlsLoader";
import {
  cinemaBaseLanguageOf,
  matchCinemaCaptionTracks,
  type CinemaPlayableTextTrack,
} from "./cinemaCaptionMatching";
import { writeCinemaCaptionPreference } from "./cinemaCaptionPreference";
import {
  applyCinemaCaptionPreference,
  cinemaPlayableOfHls,
  cinemaPlayableOfNative,
  cinemaShowingTrackIdOf,
  cinemaTextTrackListOf,
  switchCinemaCaptionTrack,
  type CinemaCaptionTarget,
} from "./cinemaCaptionSwitching";
import type { CinemaCaptionOption } from "./cinemaPlayer.types";

/**
 * The caption menu's model: the session's ready tracks that the stream
 * actually carries (hls.js subtitle tracks, or the native text tracks), in
 * session order. The first time any track matches, the viewer's saved
 * language applies; every pick is saved for the next film. `activeTrackId`
 * follows the engine's own switches, so the menu shows what renders.
 */
export function useCinemaCaptionTracks(options: {
  videoRef: RefObject<HTMLVideoElement | null>;
  hls: HlsInstance | null;
  sessionTracks: readonly CinemaCaptionTrackRef[];
}): {
  options: CinemaCaptionOption[];
  activeTrackId: string | null;
  select: (trackId: string | null) => void;
} {
  const { videoRef, hls, sessionTracks } = options;
  const [playable, setPlayable] = useState<CinemaPlayableTextTrack[]>([]);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const sessionTracksRef = useRef(sessionTracks);
  const hasAppliedPreferenceRef = useRef(false);
  // Content key: a caller passing a fresh but equal array each render must
  // not resubscribe, while tracks that arrive late rerun the match below.
  const sessionTracksKey = sessionTracks
    .map((track) => `${track.id}|${track.language}|${track.label}`)
    .join("\n");

  useEffect(() => {
    sessionTracksRef.current = sessionTracks;
  }, [sessionTracks]);

  useEffect(() => {
    const target: CinemaCaptionTarget = { hls, video: videoRef.current };
    const readPlayable = () =>
      hls ? cinemaPlayableOfHls(hls) : cinemaPlayableOfNative(target.video);
    const matchedOf = (nextPlayable: CinemaPlayableTextTrack[]) =>
      matchCinemaCaptionTracks(sessionTracksRef.current, nextPlayable);
    let isCancelled = false;
    let unsubscribe = () => {};

    const handleTracksChanged = () => {
      if (isCancelled) return;
      const nextPlayable = readPlayable();
      const nextMatched = matchedOf(nextPlayable);
      setPlayable(nextPlayable);
      if (nextMatched.size === 0) {
        hasAppliedPreferenceRef.current = false;
        setActiveTrackId(null);
        return;
      }
      if (hasAppliedPreferenceRef.current) return;
      hasAppliedPreferenceRef.current = true;
      // hls.js picks its own default track right after this event fires, so
      // the saved language applies once that synchronous switch is done.
      queueMicrotask(() => {
        if (isCancelled) return;
        setActiveTrackId(
          applyCinemaCaptionPreference(
            target,
            sessionTracksRef.current,
            matchedOf(readPlayable()),
          ),
        );
      });
    };
    const handleTrackSwitched = () => {
      if (isCancelled) return;
      setActiveTrackId(
        cinemaShowingTrackIdOf(target, matchedOf(readPlayable())),
      );
    };

    if (hls) {
      loadHls().then(
        (Hls) => {
          if (isCancelled) return;
          hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED, handleTracksChanged);
          hls.on(Hls.Events.SUBTITLE_TRACK_SWITCH, handleTrackSwitched);
          unsubscribe = () => {
            hls.off(Hls.Events.SUBTITLE_TRACKS_UPDATED, handleTracksChanged);
            hls.off(Hls.Events.SUBTITLE_TRACK_SWITCH, handleTrackSwitched);
          };
          handleTracksChanged();
        },
        // An hls instance exists only after the loader resolved, so this never runs.
        () => undefined,
      );
    } else {
      const textTracks = cinemaTextTrackListOf(target.video);
      if (textTracks) {
        textTracks.addEventListener("addtrack", handleTracksChanged);
        textTracks.addEventListener("removetrack", handleTracksChanged);
        textTracks.addEventListener("change", handleTrackSwitched);
        unsubscribe = () => {
          textTracks.removeEventListener("addtrack", handleTracksChanged);
          textTracks.removeEventListener("removetrack", handleTracksChanged);
          textTracks.removeEventListener("change", handleTrackSwitched);
        };
        queueMicrotask(handleTracksChanged);
      }
    }

    return () => {
      isCancelled = true;
      hasAppliedPreferenceRef.current = false;
      unsubscribe();
    };
  }, [hls, videoRef, sessionTracksKey]);

  const matched = useMemo(
    () => matchCinemaCaptionTracks(sessionTracks, playable),
    [sessionTracks, playable],
  );

  const captionOptions = useMemo<CinemaCaptionOption[]>(
    () =>
      sessionTracks
        .filter((track) => matched.has(track.id))
        .map((track) => ({
          trackId: track.id,
          language: track.language,
          label: track.label,
          isClosedCaptions: track.isClosedCaptions,
        })),
    [sessionTracks, matched],
  );

  const select = useCallback(
    (trackId: string | null) => {
      const target: CinemaCaptionTarget = { hls, video: videoRef.current };
      if (trackId === null) {
        switchCinemaCaptionTrack(target, null);
        writeCinemaCaptionPreference("off");
        setActiveTrackId(null);
        return;
      }
      const track = sessionTracks.find((candidate) => candidate.id === trackId);
      const index = matched.get(trackId);
      if (!track || index === undefined) return;
      switchCinemaCaptionTrack(target, index);
      writeCinemaCaptionPreference(cinemaBaseLanguageOf(track.language));
      setActiveTrackId(trackId);
    },
    [hls, videoRef, sessionTracks, matched],
  );

  return {
    options: captionOptions,
    activeTrackId: matched.size === 0 ? null : activeTrackId,
    select,
  };
}
