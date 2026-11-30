import type { CinemaCaptionTrackRef } from "../api/cinema.types";

/** A text track the stream engine can switch to, at its index in the engine's own list. */
export interface CinemaPlayableTextTrack {
  index: number;
  language: string;
  label: string;
}

/** `pt-BR`, `pt_br` and `PT` all read `pt`. */
export function cinemaBaseLanguageOf(language: string): string {
  return language.trim().toLowerCase().split(/[-_]/)[0] ?? "";
}

function sameLanguage(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

function sameLabel(left: string, right: string): boolean {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

type MatchRule = (
  sessionTrack: CinemaCaptionTrackRef,
  candidate: CinemaPlayableTextTrack,
  playable: readonly CinemaPlayableTextTrack[],
) => boolean;

const MATCH_RULES: readonly MatchRule[] = [
  (sessionTrack, candidate) =>
    sameLanguage(sessionTrack.language, candidate.language) &&
    sameLabel(sessionTrack.label, candidate.label),
  (sessionTrack, candidate) =>
    cinemaBaseLanguageOf(sessionTrack.language) ===
      cinemaBaseLanguageOf(candidate.language) &&
    sameLabel(sessionTrack.label, candidate.label),
  (sessionTrack, candidate, playable) => {
    const baseLanguage = cinemaBaseLanguageOf(sessionTrack.language);
    const sameBase = playable.filter(
      (track) => cinemaBaseLanguageOf(track.language) === baseLanguage,
    );
    return sameBase.length === 1 && sameBase[0]?.index === candidate.index;
  },
];

/**
 * Pairs the session's ready caption tracks with the text tracks the stream
 * actually carries, keyed by session track id to playable index. The rules run
 * strictest first across every session track (language and label, then base
 * language and label, then the only playable track of that base language), and
 * each playable track is used once. Anything else stays unmatched, so the
 * caption menu only offers tracks it can switch to.
 */
export function matchCinemaCaptionTracks(
  sessionTracks: readonly CinemaCaptionTrackRef[],
  playable: readonly CinemaPlayableTextTrack[],
): Map<string, number> {
  const matched = new Map<string, number>();
  const usedIndexes = new Set<number>();
  for (const rule of MATCH_RULES) {
    for (const sessionTrack of sessionTracks) {
      if (matched.has(sessionTrack.id)) continue;
      const hit = playable.find(
        (candidate) =>
          !usedIndexes.has(candidate.index) &&
          rule(sessionTrack, candidate, playable),
      );
      if (hit === undefined) continue;
      matched.set(sessionTrack.id, hit.index);
      usedIndexes.add(hit.index);
    }
  }
  return matched;
}
