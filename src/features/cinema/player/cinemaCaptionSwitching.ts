import type { CinemaCaptionTrackRef } from "../api/cinema.types";
import type { HlsInstance } from "./cinemaHlsLoader";
import {
  cinemaBaseLanguageOf,
  type CinemaPlayableTextTrack,
} from "./cinemaCaptionMatching";
import { readCinemaCaptionPreference } from "./cinemaCaptionPreference";

/** The engine whose captions the menu switches: hls.js when attached, else the video's own text tracks. */
export interface CinemaCaptionTarget {
  hls: HlsInstance | null;
  video: HTMLVideoElement | null;
}

function isCaptionKind(track: TextTrack): boolean {
  return track.kind === "subtitles" || track.kind === "captions";
}

/** jsdom and some embedded browsers have no `textTracks`; read it defensively. */
export function cinemaTextTrackListOf(
  video: HTMLVideoElement | null,
): TextTrackList | null {
  return video?.textTracks ?? null;
}

/** Every text track of the video, as an array (empty when it has none). */
function allTextTracksOf(video: HTMLVideoElement | null): TextTrack[] {
  const textTracks = cinemaTextTrackListOf(video);
  return textTracks ? Array.from(textTracks) : [];
}

export function cinemaPlayableOfHls(
  hls: HlsInstance,
): CinemaPlayableTextTrack[] {
  return hls.subtitleTracks.map((track, index) => ({
    index,
    language: track.lang ?? "",
    label: track.name,
  }));
}

export function cinemaPlayableOfNative(
  video: HTMLVideoElement | null,
): CinemaPlayableTextTrack[] {
  return allTextTracksOf(video).flatMap((track, index) =>
    isCaptionKind(track)
      ? [{ index, language: track.language, label: track.label }]
      : [],
  );
}

/**
 * Shows the track at `index`, or turns every caption track off for null.
 * hls.js: display goes on before the switch, so the `SUBTITLE_TRACK_SWITCH`
 * the setter fires already reads captions as showing.
 */
export function switchCinemaCaptionTrack(
  target: CinemaCaptionTarget,
  index: number | null,
): void {
  if (target.hls) {
    if (index !== null) target.hls.subtitleDisplay = true;
    target.hls.subtitleTrack = index ?? -1;
    return;
  }
  allTextTracksOf(target.video).forEach((track, trackIndex) => {
    if (!isCaptionKind(track)) return;
    track.mode = trackIndex === index ? "showing" : "disabled";
  });
}

/** The engine's own showing track, read back to a session track id. */
export function cinemaShowingTrackIdOf(
  target: CinemaCaptionTarget,
  matched: Map<string, number>,
): string | null {
  let showingIndex = -1;
  if (target.hls) {
    if (target.hls.subtitleDisplay) showingIndex = target.hls.subtitleTrack;
  } else {
    showingIndex = allTextTracksOf(target.video).findIndex(
      (track) => isCaptionKind(track) && track.mode === "showing",
    );
  }
  if (showingIndex < 0) return null;
  for (const [trackId, index] of matched) {
    if (index === showingIndex) return trackId;
  }
  return null;
}

/** Applies the saved language (or "off") and answers which track now shows. */
export function applyCinemaCaptionPreference(
  target: CinemaCaptionTarget,
  sessionTracks: readonly CinemaCaptionTrackRef[],
  matched: Map<string, number>,
): string | null {
  const preference = readCinemaCaptionPreference();
  if (preference === "off") {
    switchCinemaCaptionTrack(target, null);
    return null;
  }
  const preferred = preference
    ? sessionTracks.find(
        (track) =>
          matched.has(track.id) &&
          cinemaBaseLanguageOf(track.language) === preference,
      )
    : undefined;
  if (!preferred) return cinemaShowingTrackIdOf(target, matched);
  switchCinemaCaptionTrack(target, matched.get(preferred.id) ?? null);
  return preferred.id;
}
