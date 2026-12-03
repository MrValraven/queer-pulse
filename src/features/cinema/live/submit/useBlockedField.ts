import { useEffect, useRef } from "react";
import type { ContentNoteFields } from "../../CinemaSubmitWidgets";
import { firstBlockedNote, LIVE_SUBMIT_BLOCKER_PREFIX } from "./liveSubmitForm";

/** The fields a blocker can name, as they appear after the blocker prefix. */
export type LiveSubmitBlockedField =
  | "persona"
  | "title"
  | "directorName"
  | "format"
  | "runtime"
  | "year"
  | "synopsis"
  | "filmFile"
  | "filmFileType"
  | "filmFileChecking"
  | "filmFileNotVideo"
  | "filmFileSize"
  | "screener"
  | "noteTopic"
  | "noteTimecode"
  | "captionLanguages"
  | "rights";

/** The DOM id of each blocked field's control, or of the wrapper around a
 * group (format cards, content notes, caption chips, the rights line). */
export const LIVE_SUBMIT_FIELD_IDS: Record<LiveSubmitBlockedField, string> = {
  persona: "live-submit-persona",
  title: "live-submit-title",
  directorName: "live-submit-director-name",
  format: "live-submit-format",
  runtime: "live-submit-runtime",
  year: "live-submit-year",
  synopsis: "live-submit-synopsis",
  filmFile: "live-submit-film-file",
  filmFileType: "live-submit-film-file",
  filmFileChecking: "live-submit-film-file",
  filmFileNotVideo: "live-submit-film-file",
  filmFileSize: "live-submit-film-file",
  screener: "live-submit-screener",
  noteTopic: "live-submit-notes",
  noteTimecode: "live-submit-notes",
  captionLanguages: "live-submit-caption-languages",
  rights: "live-submit-rights",
};

/** The shown blocker key when it names one of `fields`, else undefined; the
 * field passes it to its `FormField` error. */
export function fieldErrorKey(
  blockerKey: string | null,
  ...fields: LiveSubmitBlockedField[]
): string | undefined {
  if (blockerKey === null) return undefined;
  return fields.some(
    (field) => blockerKey === `${LIVE_SUBMIT_BLOCKER_PREFIX}${field}`,
  )
    ? blockerKey
    : undefined;
}

function blockedFieldOf(blockerKey: string): LiveSubmitBlockedField | null {
  const field = blockerKey.slice(LIVE_SUBMIT_BLOCKER_PREFIX.length);
  return field in LIVE_SUBMIT_FIELD_IDS
    ? (field as LiveSubmitBlockedField)
    : null;
}

/** Each content-note row holds topic, detail and timecode inputs, in order. */
const NOTE_INPUTS_PER_ROW = 3;
const NOTE_TIMECODE_OFFSET = 2;

/** The one note input at fault, inside the notes wrapper. */
function blockedNoteInput(
  container: HTMLElement,
  notes: ContentNoteFields[],
): HTMLInputElement | null {
  const blockedNote = firstBlockedNote(notes);
  if (!blockedNote) return null;
  const offset =
    blockedNote.field === "noteTimecode" ? NOTE_TIMECODE_OFFSET : 0;
  const inputs = container.querySelectorAll("input");
  return inputs[blockedNote.index * NOTE_INPUTS_PER_ROW + offset] ?? null;
}

interface BlockedTargets {
  /** Where focus lands. */
  focus: HTMLElement | null;
  /** An element inside a group that should carry `aria-invalid` itself; the
   * `FormField` already marks plain inputs and group wrappers. */
  invalid: HTMLElement | null;
}

function blockedTargets(
  blockerKey: string | null,
  notes: ContentNoteFields[],
): BlockedTargets {
  const none = { focus: null, invalid: null };
  const field = blockerKey ? blockedFieldOf(blockerKey) : null;
  if (!field) return none;
  const element = document.getElementById(LIVE_SUBMIT_FIELD_IDS[field]);
  if (!element) return none;
  if (field === "noteTopic" || field === "noteTimecode") {
    const input = blockedNoteInput(element, notes);
    return { focus: input, invalid: input };
  }
  if (field === "format") {
    return {
      focus: element.querySelector<HTMLElement>('[role="radio"]'),
      invalid: element.querySelector<HTMLElement>('[role="radiogroup"]'),
    };
  }
  if (field === "captionLanguages" || field === "rights") {
    return { focus: element.querySelector("button"), invalid: null };
  }
  return { focus: element, invalid: null };
}

/**
 * Points the member at the field a blocker names. Each new `focusRequest`
 * (a blocked Next or Submit) moves focus to the first invalid control once the
 * step has rendered. While the blocker shows, a radio group or a single note
 * input carries `aria-invalid`, removed as soon as the blocker clears.
 */
export function useBlockedField(
  blockerKey: string | null,
  notes: ContentNoteFields[],
  focusRequest: number,
): void {
  const handledRequestRef = useRef(0);

  useEffect(() => {
    if (focusRequest === handledRequestRef.current) return;
    handledRequestRef.current = focusRequest;
    blockedTargets(blockerKey, notes).focus?.focus();
  }, [focusRequest, blockerKey, notes]);

  useEffect(() => {
    const { invalid } = blockedTargets(blockerKey, notes);
    if (!invalid) return;
    invalid.setAttribute("aria-invalid", "true");
    return () => invalid.removeAttribute("aria-invalid");
  }, [blockerKey, notes]);
}
