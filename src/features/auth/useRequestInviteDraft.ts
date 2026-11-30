import { useCallback, useMemo, useState } from "react";

/** Which way the applicant chose on the "do you know a member?" screen. */
export type RequestInvitePath = "member" | "guest";

/** The three form steps before the code step. */
export type RequestInviteStep = 1 | 2 | 3;

/**
 * What survives a reload of the request page: the path, the step and the
 * typed answers. The guidelines agreement and the 18+ attestation are left
 * out on purpose, so they always start unticked.
 */
export interface RequestInviteDraft {
  path: RequestInvitePath;
  step: RequestInviteStep;
  first: string;
  city: string;
  email: string;
  heardFrom: string;
  socialProfile: string;
  mutual: string;
  why: string;
}

export const REQUEST_INVITE_DRAFT_KEY = "qp.requestInviteDraft.v1";

const DRAFT_TEXT_FIELDS = [
  "first",
  "city",
  "email",
  "heardFrom",
  "socialProfile",
  "mutual",
  "why",
] as const;

function isRequestInvitePath(value: unknown): value is RequestInvitePath {
  return value === "member" || value === "guest";
}

function isRequestInviteStep(value: unknown): value is RequestInviteStep {
  return value === 1 || value === 2 || value === 3;
}

/**
 * Copies only the draft's own fields into a fresh object, so anything else a
 * caller happens to pass (an agreement flag, an age answer) never reaches
 * storage.
 */
function pickDraftFields(source: RequestInviteDraft): RequestInviteDraft {
  return {
    path: source.path,
    step: source.step,
    first: source.first,
    city: source.city,
    email: source.email,
    heardFrom: source.heardFrom,
    socialProfile: source.socialProfile,
    mutual: source.mutual,
    why: source.why,
  };
}

/** A stored value of the right shape, or null for anything else. */
function parseDraft(stored: unknown): RequestInviteDraft | null {
  if (typeof stored !== "object" || stored === null) return null;
  const record = stored as Record<string, unknown>;
  if (!isRequestInvitePath(record.path)) return null;
  if (!isRequestInviteStep(record.step)) return null;
  const hasEveryTextField = DRAFT_TEXT_FIELDS.every(
    (field) => typeof record[field] === "string",
  );
  if (!hasEveryTextField) return null;
  return pickDraftFields(record as unknown as RequestInviteDraft);
}

/**
 * Reads the saved draft straight from sessionStorage. Blocked storage, a
 * malformed value or a value of the wrong shape all read as null.
 */
export function readRequestInviteDraft(): RequestInviteDraft | null {
  try {
    const storedText = window.sessionStorage.getItem(REQUEST_INVITE_DRAFT_KEY);
    if (storedText === null) return null;
    return parseDraft(JSON.parse(storedText));
  } catch {
    return null;
  }
}

function writeRequestInviteDraft(draft: RequestInviteDraft): void {
  try {
    window.sessionStorage.setItem(
      REQUEST_INVITE_DRAFT_KEY,
      JSON.stringify(draft),
    );
  } catch {
    // Storage can be full or blocked; the form keeps working without a draft.
  }
}

function removeRequestInviteDraft(): void {
  try {
    window.sessionStorage.removeItem(REQUEST_INVITE_DRAFT_KEY);
  } catch {
    // Blocked storage holds no draft to remove.
  }
}

/** What `useRequestInviteDraft` hands back. The two actions are plain
 *  function properties, so they can be destructured safely. */
export interface RequestInviteDraftStore {
  draft: RequestInviteDraft | null;
  saveDraft: (next: RequestInviteDraft) => void;
  clearDraft: () => void;
}

/**
 * The request form's draft, kept in sessionStorage so a reload keeps the
 * answers while the tab lives, and a shared device forgets them once the tab
 * closes.
 */
export function useRequestInviteDraft(): RequestInviteDraftStore {
  const [draft, setDraft] = useState<RequestInviteDraft | null>(
    readRequestInviteDraft,
  );

  const saveDraft = useCallback((next: RequestInviteDraft) => {
    const cleanDraft = pickDraftFields(next);
    writeRequestInviteDraft(cleanDraft);
    setDraft(cleanDraft);
  }, []);

  const clearDraft = useCallback(() => {
    removeRequestInviteDraft();
    setDraft(null);
  }, []);

  return useMemo(
    () => ({ draft, saveDraft, clearDraft }),
    [draft, saveDraft, clearDraft],
  );
}
