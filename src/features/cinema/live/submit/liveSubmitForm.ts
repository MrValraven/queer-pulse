import { useCallback, useMemo, useState } from "react";
import type {
  CinemaCaptionAvailability,
  CinemaFilmDelivery,
  CinemaFormat,
  CinemaSubmissionContentNote,
  CreateCinemaSubmissionBody,
} from "../../api/cinema.types";
import { CINEMA_LIMITS } from "../../api/cinema.types";
import type { Language, TFunction } from "../../../../shared/i18n/types";
import { countryName, languageName } from "../../cinemaLabels";
import type { ContentNoteFields } from "../../CinemaSubmitWidgets";
import {
  cinemaVideoFileProblem,
  cinemaVideoFileProblemWithSignature,
  type CinemaVideoFileProblem,
} from "../../upload/cinemaUploadFile";
import { useStartCinemaSubmissionUpload } from "../../upload/useCinemaSubmissionUpload";
import {
  readVideoSignature,
  type VideoSignatureVerdict,
} from "../../upload/videoSignature";
import {
  LIVE_COUNTRY_OTHER,
  LIVE_LANGUAGE_OTHER,
  MAX_CAPTION_LANGUAGES,
  MAX_CONTENT_NOTES,
} from "./liveSubmit.data";

/** What the chosen film file's leading bytes said: "checking" while they are
 *  read, null when no file is chosen. */
export type LiveFilmFileSignature = VideoSignatureVerdict | "checking" | null;

/**
 * The live wizard's answers. Held in memory only: the screener link and the
 * notes for our team are never written to storage, logs or a query key. The
 * chosen film file stays in memory too: it is handed to the uploader once the
 * submission exists and is never stored or logged.
 */
export interface LiveSubmitDraft {
  personaId: string | null;
  title: string;
  originalTitle: string;
  directorName: string;
  year: string;
  runtimeMinutes: string;
  country: string;
  language: string;
  format: CinemaFormat | "";
  synopsis: string;
  statement: string;
  contentNotes: ContentNoteFields[];
  posterKey: string | null;
  filmDelivery: CinemaFilmDelivery;
  filmFile: File | null;
  filmFileSignature: LiveFilmFileSignature;
  screenerUrl: string;
  notesForTeam: string;
  captionAvailability: CinemaCaptionAvailability;
  captionLanguages: string[];
  rightsConfirmed: boolean;
}

const EMPTY_NOTE: ContentNoteFields = { topic: "", detail: "", timecode: "" };

export const EMPTY_LIVE_SUBMIT_DRAFT: LiveSubmitDraft = {
  personaId: null,
  title: "",
  originalTitle: "",
  directorName: "",
  year: "",
  runtimeMinutes: "",
  country: "PT",
  language: "pt",
  format: "",
  synopsis: "",
  statement: "",
  contentNotes: [EMPTY_NOTE],
  posterKey: null,
  filmDelivery: "upload",
  filmFile: null,
  filmFileSignature: null,
  screenerUrl: "",
  notesForTeam: "",
  captionAvailability: "have",
  captionLanguages: [],
  rightsConfirmed: false,
};

/** A fresh empty draft, with its own note row, so a reset never shares state. */
function freshDraft(): LiveSubmitDraft {
  return { ...EMPTY_LIVE_SUBMIT_DRAFT, contentNotes: [{ ...EMPTY_NOTE }] };
}

/** Clips a note's text to the contract limits as it is typed, so a note can
 * never carry more than the API accepts. */
function clipNotePatch(
  patch: Partial<ContentNoteFields>,
): Partial<ContentNoteFields> {
  const clipped = { ...patch };
  if (clipped.topic !== undefined)
    clipped.topic = clipped.topic.slice(0, CINEMA_LIMITS.contentNoteTopicMax);
  if (clipped.detail !== undefined)
    clipped.detail = clipped.detail.slice(
      0,
      CINEMA_LIMITS.contentNoteDetailMax,
    );
  return clipped;
}

/** Draft fields `set` may change; the film file and its verdict change
 *  together through `chooseFilmFile`. */
type LiveSubmitSettableKey = Exclude<
  keyof LiveSubmitDraft,
  "filmFile" | "filmFileSignature"
>;

export interface LiveSubmitForm {
  draft: LiveSubmitDraft;
  set: <K extends LiveSubmitSettableKey>(
    key: K,
    value: LiveSubmitDraft[K],
  ) => void;
  /** Holds the chosen film file and reads its leading bytes on the device. */
  chooseFilmFile: (file: File | null) => void;
  toggleCaptionLanguage: (code: string) => void;
  setNote: (index: number, patch: Partial<ContentNoteFields>) => void;
  addNote: () => void;
  removeNote: (index: number) => void;
  reset: () => void;
}

/** The wizard's draft state and its updaters. */
export function useLiveSubmitForm(): LiveSubmitForm {
  const [draft, setDraft] = useState<LiveSubmitDraft>(freshDraft);

  const set = useCallback(
    <K extends LiveSubmitSettableKey>(key: K, value: LiveSubmitDraft[K]) =>
      setDraft((current) => ({ ...current, [key]: value })),
    [],
  );
  const chooseFilmFile = useCallback((file: File | null) => {
    setDraft((current) => ({
      ...current,
      filmFile: file,
      filmFileSignature: file === null ? null : "checking",
    }));
    if (file === null) return;
    void readVideoSignature(file).then((signature) =>
      // A verdict for a file the member has since swapped or cleared is dropped.
      setDraft((current) =>
        current.filmFile === file
          ? { ...current, filmFileSignature: signature }
          : current,
      ),
    );
  }, []);
  const toggleCaptionLanguage = useCallback((code: string) => {
    setDraft((current) => {
      const isSelected = current.captionLanguages.includes(code);
      if (isSelected) {
        return {
          ...current,
          captionLanguages: current.captionLanguages.filter(
            (selected) => selected !== code,
          ),
        };
      }
      if (current.captionLanguages.length >= MAX_CAPTION_LANGUAGES)
        return current;
      return {
        ...current,
        captionLanguages: [...current.captionLanguages, code],
      };
    });
  }, []);
  const setNote = useCallback(
    (index: number, patch: Partial<ContentNoteFields>) =>
      setDraft((current) => ({
        ...current,
        contentNotes: current.contentNotes.map((note, noteIndex) =>
          noteIndex === index ? { ...note, ...clipNotePatch(patch) } : note,
        ),
      })),
    [],
  );
  const addNote = useCallback(
    () =>
      setDraft((current) =>
        current.contentNotes.length >= MAX_CONTENT_NOTES
          ? current
          : {
              ...current,
              contentNotes: [...current.contentNotes, { ...EMPTY_NOTE }],
            },
      ),
    [],
  );
  const removeNote = useCallback(
    (index: number) =>
      setDraft((current) =>
        current.contentNotes.length <= 1
          ? current
          : {
              ...current,
              contentNotes: current.contentNotes.filter(
                (_note, noteIndex) => noteIndex !== index,
              ),
            },
      ),
    [],
  );
  const reset = useCallback(() => setDraft(freshDraft()), []);

  return useMemo(
    () => ({
      draft,
      set,
      chooseFilmFile,
      toggleCaptionLanguage,
      setNote,
      addNote,
      removeNote,
      reset,
    }),
    [
      draft,
      set,
      chooseFilmFile,
      toggleCaptionLanguage,
      setNote,
      addNote,
      removeNote,
      reset,
    ],
  );
}

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;
const TIMECODE_PART = /^\d{2}$/;
const TIMECODE_LEAD = /^\d{1,3}$/;
/** A hyphen between the two timecodes, spaces optional. */
const RANGE_SEPARATOR = /\s*-\s*/;

/** "12:04" or "1:02:05" to seconds; null when it is not a timecode. */
function parseTimecode(input: string): number | null {
  const parts = input.split(":");
  if (parts.length < 2 || parts.length > 3) return null;
  const [lead, ...rest] = parts;
  if (lead === undefined || !TIMECODE_LEAD.test(lead)) return null;
  if (!rest.every((part) => TIMECODE_PART.test(part))) return null;
  const numbers = rest.map(Number);
  if (numbers.some((value) => value >= SECONDS_PER_MINUTE)) return null;
  const leadNumber = Number(lead);
  if (numbers.length === 1) {
    return leadNumber * SECONDS_PER_MINUTE + (numbers[0] ?? 0);
  }
  return (
    leadNumber * SECONDS_PER_HOUR +
    (numbers[0] ?? 0) * SECONDS_PER_MINUTE +
    (numbers[1] ?? 0)
  );
}

/**
 * A content note's timecode field. "" is no timecode (null); "12:04" and
 * "1:02:05" are a start; "12:04-13:10" (spaces optional) is a range. An end
 * before its start, letters, or a minutes or seconds part of 60 or more is
 * "invalid".
 */
export function parseTimecodeRange(
  input: string,
): { startSeconds: number; endSeconds: number | null } | null | "invalid" {
  const trimmed = input.trim();
  if (trimmed === "") return null;
  const bounds = trimmed.split(RANGE_SEPARATOR);
  if (bounds.length > 2) return "invalid";
  const startSeconds = parseTimecode(bounds[0] ?? "");
  if (startSeconds === null) return "invalid";
  if (bounds.length === 1) return { startSeconds, endSeconds: null };
  const endSeconds = parseTimecode(bounds[1] ?? "");
  if (endSeconds === null || endSeconds < startSeconds) return "invalid";
  return { startSeconds, endSeconds };
}

const WHOLE_NUMBER = /^\d+$/;
/** Every blocker key is this prefix plus the name of the field at fault. */
export const LIVE_SUBMIT_BLOCKER_PREFIX = "cinema:live.submit.blocker.";

function isWithin(text: string, min: number, max: number): boolean {
  const length = text.trim().length;
  return length >= min && length <= max;
}

/** An https link with a dotted host, the shape the API accepts. Shared with
 *  the screener dialog on My submissions, so both check the same rule. */
export function isHttpsScreener(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length > CINEMA_LIMITS.submissionScreenerUrlMax) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" && url.hostname.includes(".");
  } catch {
    return false;
  }
}

function isRuntimeValid(runtime: string): boolean {
  const trimmed = runtime.trim();
  if (!WHOLE_NUMBER.test(trimmed)) return false;
  const minutes = Number(trimmed);
  return (
    minutes >= CINEMA_LIMITS.submissionRuntimeMin &&
    minutes <= CINEMA_LIMITS.submissionRuntimeMax
  );
}

function isYearValid(year: string, now: Date): boolean {
  const trimmed = year.trim();
  if (trimmed === "") return true;
  if (!WHOLE_NUMBER.test(trimmed)) return false;
  const value = Number(trimmed);
  return (
    value >= CINEMA_LIMITS.yearMin &&
    value <= now.getFullYear() + CINEMA_LIMITS.yearMaxAheadOfCurrent
  );
}

/** The first note that cannot be sent and which of its fields is at fault,
 * or null when every note is sendable. */
export function firstBlockedNote(
  notes: ContentNoteFields[],
): { index: number; field: "noteTopic" | "noteTimecode" } | null {
  for (const [index, note] of notes.entries()) {
    const hasDetail = note.detail.trim() !== "";
    const hasTimecode = note.timecode.trim() !== "";
    const hasTopic = note.topic.trim() !== "";
    const isTooLong =
      note.topic.trim().length > CINEMA_LIMITS.contentNoteTopicMax ||
      note.detail.trim().length > CINEMA_LIMITS.contentNoteDetailMax;
    if (((hasDetail || hasTimecode) && !hasTopic) || isTooLong)
      return { index, field: "noteTopic" };
    if (parseTimecodeRange(note.timecode) === "invalid")
      return { index, field: "noteTimecode" };
  }
  return null;
}

function filmStepBlocker(draft: LiveSubmitDraft, now: Date): string | null {
  // A film is always credited to one of the member's film or video personas.
  if (draft.personaId === null) return "persona";
  if (!isWithin(draft.title, 1, CINEMA_LIMITS.submissionTitleMax))
    return "title";
  if (!isWithin(draft.directorName, 1, CINEMA_LIMITS.submissionDirectorNameMax))
    return "directorName";
  if (draft.format === "") return "format";
  if (!isRuntimeValid(draft.runtimeMinutes)) return "runtime";
  if (!isYearValid(draft.year, now)) return "year";
  if (!isWithin(draft.synopsis, 1, CINEMA_LIMITS.submissionSynopsisMax))
    return "synopsis";
  const deliveryBlocker = filmDeliveryBlocker(draft);
  if (deliveryBlocker !== null) return deliveryBlocker;
  return firstBlockedNote(draft.contentNotes)?.field ?? null;
}

/** The blocker naming each device refusal of a chosen film file. */
const FILM_FILE_PROBLEM_BLOCKERS: Record<CinemaVideoFileProblem, string> = {
  cinema_video_wrong_type: "filmFileType",
  cinema_video_not_a_video: "filmFileNotVideo",
  cinema_video_too_large: "filmFileSize",
};

/**
 * What stops a chosen film file, in the order the member fixes it: no file,
 * a type that is not video, bytes still being read, bytes that are no video,
 * a file over 20 GB. Bytes that could not be read pass (the video service
 * still refuses a bad file), so a read glitch never blocks a real film.
 */
export function liveFilmFileBlocker(draft: LiveSubmitDraft): string | null {
  if (draft.filmFile === null) return "filmFile";
  const signature = draft.filmFileSignature;
  const typeProblem = cinemaVideoFileProblem(draft.filmFile);
  if (typeProblem === "cinema_video_wrong_type")
    return FILM_FILE_PROBLEM_BLOCKERS[typeProblem];
  // No verdict yet: the file waits until its bytes are read.
  if (signature === null || signature === "checking") return "filmFileChecking";
  const problem = cinemaVideoFileProblemWithSignature(
    draft.filmFile,
    signature,
  );
  return problem === null ? null : FILM_FILE_PROBLEM_BLOCKERS[problem];
}

/** What stops the film's delivery: an upload needs a video file within the
 * limits, a link needs an https screener. */
function filmDeliveryBlocker(draft: LiveSubmitDraft): string | null {
  if (draft.filmDelivery === "link")
    return isHttpsScreener(draft.screenerUrl) ? null : "screener";
  return liveFilmFileBlocker(draft);
}

/**
 * The catalog key naming what stops `step` from moving on, or null when it can.
 * Step 0 is the film, 1 the captions, 2 the rights; review has no blocker of
 * its own.
 */
export function liveSubmitBlockerKey(
  step: number,
  draft: LiveSubmitDraft,
  now: Date,
): string | null {
  let blocker: string | null = null;
  if (step === 0) blocker = filmStepBlocker(draft, now);
  if (
    step === 1 &&
    draft.captionLanguages.length > CINEMA_LIMITS.submissionCaptionLanguagesMax
  )
    blocker = "captionLanguages";
  if (step === 2 && !draft.rightsConfirmed) blocker = "rights";
  return blocker === null ? null : `${LIVE_SUBMIT_BLOCKER_PREFIX}${blocker}`;
}

/** A trimmed optional string, or null when it is empty. */
function optionalText(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function toContentNotes(
  notes: ContentNoteFields[],
): CinemaSubmissionContentNote[] {
  return notes
    .filter((note) => note.topic.trim() !== "")
    .map((note) => {
      const range = parseTimecodeRange(note.timecode);
      const isRange = range !== null && range !== "invalid";
      return {
        topic: note.topic.trim(),
        detail: optionalText(note.detail),
        startSeconds: isRange ? range.startSeconds : null,
        endSeconds: isRange ? range.endSeconds : null,
      };
    });
}

/**
 * The POST body the contract expects. Strings are trimmed, empty optionals are
 * null, the "somewhere else" country and "another language" answers are null,
 * and caption languages go only with captions the filmmaker has. Call it once
 * every step passes `liveSubmitBlockerKey`.
 */
export function toCreateSubmissionBody(
  draft: LiveSubmitDraft,
  context: { termsVersion: string; openCallId: string | null },
): CreateCinemaSubmissionBody {
  if (draft.format === "") {
    throw new Error("toCreateSubmissionBody needs a format; check blockers");
  }
  const year = draft.year.trim();
  return {
    personaId: draft.personaId,
    openCallId: context.openCallId,
    title: draft.title.trim(),
    originalTitle: optionalText(draft.originalTitle),
    directorName: draft.directorName.trim(),
    year: year === "" ? null : Number(year),
    runtimeMinutes: Number(draft.runtimeMinutes.trim()),
    country: draft.country === LIVE_COUNTRY_OTHER ? null : draft.country,
    language: draft.language === LIVE_LANGUAGE_OTHER ? null : draft.language,
    format: draft.format,
    synopsis: draft.synopsis.trim(),
    statement: optionalText(draft.statement),
    contentNotes: toContentNotes(draft.contentNotes),
    captionAvailability: draft.captionAvailability,
    captionLanguages:
      draft.captionAvailability === "have" ? draft.captionLanguages : [],
    posterKey: draft.posterKey,
    filmDelivery: draft.filmDelivery,
    screenerUrl:
      draft.filmDelivery === "link" ? draft.screenerUrl.trim() : null,
    notes: optionalText(draft.notesForTeam),
    rightsConfirmed: true,
    termsVersion: context.termsVersion,
  };
}

/**
 * Starts the chosen film file's upload once the submission exists, and keeps
 * the id of the submission whose upload the done step shows. A link
 * submission starts nothing and shows no progress.
 */
export function useLiveFilmUpload(): {
  submissionId: string | null;
  begin: (submissionId: string, draft: LiveSubmitDraft) => void;
} {
  const startUpload = useStartCinemaSubmissionUpload();
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const begin = useCallback(
    (createdId: string, draft: LiveSubmitDraft) => {
      const { filmDelivery, filmFile } = draft;
      const hasFile = filmDelivery === "upload" && filmFile !== null;
      if (hasFile) startUpload(createdId, filmFile);
      setSubmissionId(hasFile ? createdId : null);
    },
    [startUpload],
  );
  return { submissionId, begin };
}

/** A country answer's name: "somewhere else" from the catalog, a code from
 * `countryName` in the member's language. */
export function liveCountryLabel(
  code: string,
  language: Language,
  t: TFunction,
): string {
  return code === LIVE_COUNTRY_OTHER
    ? t("cinema:live.submit.country.other")
    : countryName(code, language);
}

/** A language answer's name: "another language" from the catalog, a code from
 * `languageName` in the member's language. */
export function liveLanguageLabel(
  code: string,
  language: Language,
  t: TFunction,
): string {
  return code === LIVE_LANGUAGE_OTHER
    ? t("cinema:live.submit.language.other")
    : languageName(code, language);
}
