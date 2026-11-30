import type { CinemaContentNote } from "../api/cinema.types";

function twoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

/** `75` reads `1:15`, `3725` reads `1:02:05`; zero, negatives and non-numbers read `0:00`. */
export function formatCinemaTimecode(seconds: number): string {
  const wholeSeconds = Number.isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;
  const hours = Math.floor(wholeSeconds / 3600);
  const minutes = Math.floor((wholeSeconds % 3600) / 60);
  const remainingSeconds = wholeSeconds % 60;
  if (hours > 0) {
    return `${hours}:${twoDigits(minutes)}:${twoDigits(remainingSeconds)}`;
  }
  return `${minutes}:${twoDigits(remainingSeconds)}`;
}

/** A content note's timecodes, or null when the note has no start time. */
export function cinemaNoteRangeOf(
  note: Pick<CinemaContentNote, "startSeconds" | "endSeconds">,
): { start: string; end: string | null } | null {
  if (note.startSeconds === null) return null;
  return {
    start: formatCinemaTimecode(note.startSeconds),
    end:
      note.endSeconds === null ? null : formatCinemaTimecode(note.endSeconds),
  };
}
