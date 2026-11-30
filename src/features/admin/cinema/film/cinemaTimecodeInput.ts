import {
  CINEMA_LIMITS,
  type CinemaContentNote,
  type CinemaSubmissionContentNote,
} from "../../../cinema/api/cinema.types";
import { formatCinemaTimecode } from "../../../cinema/player/cinemaPlayerTime";

// The content notes editor's pure rules: timecode fields typed as `m:ss` or
// `h:mm:ss`, one draft per note, the checks the server runs, and the body
// the editor sends.

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;
const MINUTES_SECONDS = /^(\d+):([0-5]\d)$/;
const HOURS_MINUTES_SECONDS = /^(\d+):([0-5]\d):([0-5]\d)$/;

/** `12:04` reads 724, `1:02:05` reads 3725. Anything else, an empty field
 *  included, reads null. */
export function parseCinemaTimecode(input: string): number | null {
  const trimmed = input.trim();
  const short = MINUTES_SECONDS.exec(trimmed);
  if (short) {
    return Number(short[1]) * SECONDS_PER_MINUTE + Number(short[2]);
  }
  const long = HOURS_MINUTES_SECONDS.exec(trimmed);
  if (long) {
    return (
      Number(long[1]) * SECONDS_PER_HOUR +
      Number(long[2]) * SECONDS_PER_MINUTE +
      Number(long[3])
    );
  }
  return null;
}

/** One content note as staff type it. `key` keeps a row's identity while
 *  the list reorders; saved notes use their id. */
export interface CinemaContentNoteDraft {
  key: string;
  topic: string;
  detail: string;
  start: string;
  end: string;
}

export interface CinemaContentNoteDraftErrors {
  topic?: string;
  start?: string;
  end?: string;
}

export function contentNoteDraftsOf(
  notes: readonly CinemaContentNote[],
): CinemaContentNoteDraft[] {
  return [...notes]
    .sort((first, second) => first.position - second.position)
    .map((note) => ({
      key: note.id,
      topic: note.topic,
      detail: note.detail ?? "",
      start:
        note.startSeconds === null
          ? ""
          : formatCinemaTimecode(note.startSeconds),
      end:
        note.endSeconds === null ? "" : formatCinemaTimecode(note.endSeconds),
    }));
}

export function emptyContentNoteDraft(key: string): CinemaContentNoteDraft {
  return { key, topic: "", detail: "", start: "", end: "" };
}

/** A typed time: empty means the whole film, else it must parse. */
function timeOf(input: string): { seconds: number | null; isValid: boolean } {
  if (input.trim() === "") return { seconds: null, isValid: true };
  const seconds = parseCinemaTimecode(input);
  return { seconds, isValid: seconds !== null };
}

/** The contract checks for one note: a topic, readable times, and an end at
 *  or after the start. Lengths are capped by the inputs themselves. */
export function contentNoteDraftErrorsOf(
  draft: CinemaContentNoteDraft,
): CinemaContentNoteDraftErrors {
  const errors: CinemaContentNoteDraftErrors = {};
  if (draft.topic.trim() === "") {
    errors.topic = "admin:cinema.notes.topicRequired";
  }
  const start = timeOf(draft.start);
  const end = timeOf(draft.end);
  if (!start.isValid) errors.start = "admin:cinema.notes.timeInvalid";
  if (!end.isValid) {
    errors.end = "admin:cinema.notes.timeInvalid";
  } else if (
    start.seconds !== null &&
    end.seconds !== null &&
    end.seconds < start.seconds
  ) {
    errors.end = "admin:cinema.notes.endBeforeStart";
  }
  return errors;
}

export function hasContentNoteErrors(
  errors: CinemaContentNoteDraftErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

/** The full list in order, as `PUT /content-notes` takes it. */
export function contentNotesBodyOf(
  drafts: readonly CinemaContentNoteDraft[],
): CinemaSubmissionContentNote[] {
  return drafts.map((draft) => ({
    topic: draft.topic.trim().slice(0, CINEMA_LIMITS.contentNoteTopicMax),
    detail:
      draft.detail.trim() === ""
        ? null
        : draft.detail.trim().slice(0, CINEMA_LIMITS.contentNoteDetailMax),
    startSeconds: timeOf(draft.start).seconds,
    endSeconds: timeOf(draft.end).seconds,
  }));
}

/** True when the drafts would save something other than `notes`. */
export function areContentNoteDraftsChanged(
  drafts: readonly CinemaContentNoteDraft[],
  notes: readonly CinemaContentNote[],
): boolean {
  const saved = contentNoteDraftsOf(notes);
  if (saved.length !== drafts.length) return true;
  return drafts.some((draft, index) => {
    const savedDraft = saved[index];
    return (
      savedDraft === undefined ||
      savedDraft.key !== draft.key ||
      savedDraft.topic !== draft.topic ||
      savedDraft.detail !== draft.detail ||
      savedDraft.start !== draft.start ||
      savedDraft.end !== draft.end
    );
  });
}
