import type { CauseErrorCopy } from "../../../shared/api/causeErrorKey";
import {
  SHARED_CAUSE_KEY,
  causeErrorKeyForStatus,
} from "../../../shared/api/causeErrorKey";
import { createCinemaSubmissionVideoUpload } from "../api/cinema.api";
import {
  CINEMA_ERROR_MESSAGE_KEY,
  cinemaErrorMessageKeyOf,
} from "../cinemaErrors.data";
import { hasQuickExitStarted } from "../../../shared/hooks/useUnsavedChangesGuard";
import { startCinemaSubmissionUploadDemo } from "./cinemaSubmissionUploadDemo";
import { cinemaVideoFileProblem } from "./cinemaUploadFile";

/**
 * The filmmaker's film file uploads, one per submission, held at module level
 * so an upload keeps going while the member moves between pages. The bytes go
 * straight to the video provider in chunks through `@mux/upchunk`: each chunk
 * is retried up to ten times, the upload waits while the device is offline
 * and carries on from the last whole chunk when it is back online.
 *
 * The one-time upload URL lives only inside `runLiveUpload`, which hands it to
 * the uploader: it never reaches this store's state, React state, the query
 * cache, a log line or Sentry.
 */

export type CinemaSubmissionUploadPhase =
  "preparing" | "uploading" | "paused" | "finished" | "failed" | "cancelled";

/** What the page shows for one submission's upload. Never the upload URL. */
export interface CinemaSubmissionUploadState {
  submissionId: string;
  fileName: string;
  byteSize: number;
  phase: CinemaSubmissionUploadPhase;
  percent: number;
  failure: CauseErrorCopy | null;
}

export type CinemaSubmissionUploadSettledPhase = "finished" | "failed";

export interface StartCinemaSubmissionUploadOptions {
  submissionId: string;
  file: File;
  isDemoMode: boolean;
  /** Called once when the upload finishes or fails (never on cancel). */
  onSettled?: (phase: CinemaSubmissionUploadSettledPhase) => void;
}

interface CinemaSubmissionUploadEntry {
  state: CinemaSubmissionUploadState;
  file: File;
  isDemoMode: boolean;
  onSettled?: (phase: CinemaSubmissionUploadSettledPhase) => void;
  /** Stops the bytes in flight: the uploader's abort, or the demo timer. */
  stop: () => void;
}

/** Chunk retries per chunk, and the seconds between them. upchunk does not
 *  reset a chunk's attempt count across offline spells, so the ten attempts
 *  are shared by every spell that interrupts that one chunk. */
const UPLOAD_ATTEMPTS = 10;
const UPLOAD_SECONDS_BEFORE_ATTEMPT = 5;
/**
 * The responses a chunk is sent again after: upchunk's own temporary codes
 * (408, 502, 503, 504), plus 0 (the request never got an answer, so a dropped
 * connection retries instead of ending the upload at once), 429 and 500,
 * which the provider's storage also asks clients to retry.
 */
const UPLOAD_RETRY_CODES = [0, 408, 429, 500, 502, 503, 504];

const VIDEO_UPLOAD_FAILED_KEY = "cinema:errors.videoUploadFailed";

const ACTIVE_PHASES: ReadonlySet<CinemaSubmissionUploadPhase> = new Set([
  "preparing",
  "uploading",
  "paused",
]);

const entries = new Map<string, CinemaSubmissionUploadEntry>();
const listeners = new Set<() => void>();
let finishedIdsSnapshot: ReadonlySet<string> = new Set();
let isLeaveGuardAttached = false;

/**
 * Asks the browser to confirm closing or reloading the tab while a film file
 * still has bytes to send, since the upload lives in this tab. It is held by
 * the store, so it guards every page the member moves to while the upload
 * runs. Quick Exit always leaves at once: the guard stands down once it
 * started.
 */
function promptBeforeUnload(event: BeforeUnloadEvent): void {
  if (hasQuickExitStarted()) return;
  if (!hasActiveCinemaSubmissionUpload()) return;
  event.preventDefault();
  // Older browsers show the prompt only when returnValue is set.
  event.returnValue = "";
}

/** One beforeunload listener while any upload is active, none otherwise. */
function syncLeaveGuard(): void {
  if (typeof window === "undefined") return;
  const shouldGuard = hasActiveCinemaSubmissionUpload();
  if (shouldGuard && !isLeaveGuardAttached) {
    window.addEventListener("beforeunload", promptBeforeUnload);
    isLeaveGuardAttached = true;
  } else if (!shouldGuard && isLeaveGuardAttached) {
    window.removeEventListener("beforeunload", promptBeforeUnload);
    isLeaveGuardAttached = false;
  }
}

function notify(): void {
  syncLeaveGuard();
  const finishedIds = [...entries.values()]
    .filter((entry) => entry.state.phase === "finished")
    .map((entry) => entry.state.submissionId);
  const hasFinishedIdsChanged =
    finishedIds.length !== finishedIdsSnapshot.size ||
    finishedIds.some((id) => !finishedIdsSnapshot.has(id));
  if (hasFinishedIdsChanged) finishedIdsSnapshot = new Set(finishedIds);
  for (const listener of listeners) listener();
}

/** True while `entry` is still the submission's upload and nobody cancelled
 *  it, so late events from an aborted or replaced upload change nothing. */
function isCurrent(entry: CinemaSubmissionUploadEntry): boolean {
  return (
    entries.get(entry.state.submissionId) === entry &&
    entry.state.phase !== "cancelled"
  );
}

function update(
  entry: CinemaSubmissionUploadEntry,
  changes: Partial<CinemaSubmissionUploadState>,
): void {
  if (!isCurrent(entry)) return;
  entry.state = { ...entry.state, ...changes };
  notify();
}

function settle(
  entry: CinemaSubmissionUploadEntry,
  phase: CinemaSubmissionUploadSettledPhase,
  failure: CauseErrorCopy | null,
): void {
  if (!isCurrent(entry)) return;
  if (!ACTIVE_PHASES.has(entry.state.phase)) return;
  update(
    entry,
    phase === "finished"
      ? { phase, percent: 100, failure: null }
      : { phase, failure },
  );
  entry.onSettled?.(phase);
}

/** The HTTP status in an upchunk `error` event's detail, when it has one. */
function statusOfUploadError(detail: unknown): number | null {
  if (!detail || typeof detail !== "object" || !("response" in detail))
    return null;
  const response = (detail as { response?: unknown }).response;
  if (!response || typeof response !== "object") return null;
  const statusCode = (response as { statusCode?: unknown }).statusCode;
  return typeof statusCode === "number" && statusCode > 0 ? statusCode : null;
}

/** The line that names why the uploader gave up on the file. */
function uploadErrorCopy(detail: unknown): CauseErrorCopy {
  if (isOffline()) return { key: SHARED_CAUSE_KEY.noConnection };
  const status = statusOfUploadError(detail);
  if (status !== null) return causeErrorKeyForStatus(status);
  return { key: VIDEO_UPLOAD_FAILED_KEY };
}

function isOffline(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

/**
 * Mints the one-time upload URL, then hands it with the file to upchunk. Every
 * failure lands in the entry's state, so the returned promise never rejects.
 */
async function runLiveUpload(
  entry: CinemaSubmissionUploadEntry,
): Promise<void> {
  const { submissionId } = entry.state;
  let uploadUrl: string;
  try {
    ({ uploadUrl } = await createCinemaSubmissionVideoUpload(submissionId, {
      byteSize: entry.file.size,
      contentType: entry.file.type,
    }));
  } catch (error) {
    settle(entry, "failed", cinemaErrorMessageKeyOf(error));
    return;
  }
  if (!isCurrent(entry)) return;
  // Loaded on the first upload only, so the uploader stays out of every page
  // chunk. A refused chunk load is a lost connection or a stale deploy.
  const upChunkModule = await import("@mux/upchunk").catch(() => null);
  if (upChunkModule === null) {
    settle(
      entry,
      "failed",
      isOffline()
        ? { key: SHARED_CAUSE_KEY.noConnection }
        : { key: VIDEO_UPLOAD_FAILED_KEY },
    );
    return;
  }
  if (!isCurrent(entry)) return;
  const upload = upChunkModule.createUpload({
    endpoint: uploadUrl,
    file: entry.file,
    attempts: UPLOAD_ATTEMPTS,
    delayBeforeAttempt: UPLOAD_SECONDS_BEFORE_ATTEMPT,
    dynamicChunkSize: false,
    retryCodes: UPLOAD_RETRY_CODES,
    // A browser that cannot stream a very large file falls back to reading
    // each chunk into memory, so a 20 GB file still uploads.
    useLargeFileWorkaround: true,
  });
  entry.stop = () => upload.abort();
  upload.on("progress", (event) => {
    const percent = Number(event.detail);
    if (!Number.isFinite(percent)) return;
    if (entry.state.phase !== "uploading" && entry.state.phase !== "paused")
      return;
    update(entry, { percent: Math.min(100, Math.max(0, Math.round(percent))) });
  });
  upload.on("offline", () => {
    if (entry.state.phase === "uploading") update(entry, { phase: "paused" });
  });
  upload.on("online", () => {
    if (entry.state.phase === "paused") update(entry, { phase: "uploading" });
  });
  upload.on("success", () => settle(entry, "finished", null));
  upload.on("error", (event) =>
    settle(entry, "failed", uploadErrorCopy(event.detail)),
  );
  // upchunk waits on its own when the device starts offline.
  update(entry, { phase: isOffline() ? "paused" : "uploading" });
}

/**
 * Starts the film file upload of one submission. A new start for the same
 * submission stops the one before it. Live mints the upload URL, then sends
 * the file in chunks; demo walks the percent on a timer with no request.
 */
export function startCinemaSubmissionUpload(
  options: StartCinemaSubmissionUploadOptions,
): void {
  const { submissionId, file, onSettled } = options;
  const isDemoMode = options.isDemoMode;
  const previous = entries.get(submissionId);
  if (previous) {
    entries.delete(submissionId);
    previous.stop();
  }
  const entry: CinemaSubmissionUploadEntry = {
    state: {
      submissionId,
      fileName: file.name,
      byteSize: file.size,
      phase: "preparing",
      percent: 0,
      failure: null,
    },
    file,
    isDemoMode,
    onSettled,
    stop: () => undefined,
  };
  entries.set(submissionId, entry);
  notify();
  const fileProblem = cinemaVideoFileProblem(file);
  if (fileProblem !== null) {
    settle(entry, "failed", { key: CINEMA_ERROR_MESSAGE_KEY[fileProblem] });
    return;
  }
  if (isDemoMode) {
    update(entry, { phase: "uploading" });
    entry.stop = startCinemaSubmissionUploadDemo({
      onProgress: (percent) => update(entry, { percent }),
      onFinished: () => settle(entry, "finished", null),
    });
    return;
  }
  void runLiveUpload(entry);
}

/** Starts the submission's upload again with the file it holds and a fresh
 *  upload URL. Does nothing when this tab never started one. */
export function retryCinemaSubmissionUpload(submissionId: string): void {
  const entry = entries.get(submissionId);
  if (!entry) return;
  startCinemaSubmissionUpload({
    submissionId,
    file: entry.file,
    isDemoMode: entry.isDemoMode,
    onSettled: entry.onSettled,
  });
}

/** Stops the submission's upload; the server keeps waiting for a file. */
export function cancelCinemaSubmissionUpload(submissionId: string): void {
  const entry = entries.get(submissionId);
  if (!entry || !ACTIVE_PHASES.has(entry.state.phase)) return;
  entry.stop();
  update(entry, { phase: "cancelled" });
}

export function readCinemaSubmissionUpload(
  submissionId: string,
): CinemaSubmissionUploadState | null {
  return entries.get(submissionId)?.state ?? null;
}

export function subscribeCinemaSubmissionUploads(
  listener: () => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True while any upload still has bytes to send (or is about to). */
export function hasActiveCinemaSubmissionUpload(): boolean {
  for (const entry of entries.values()) {
    if (ACTIVE_PHASES.has(entry.state.phase)) return true;
  }
  return false;
}

/** The submissions whose file this tab finished sending. A stable set between
 *  changes, so `useSyncExternalStore` can read it directly. */
export function finishedCinemaSubmissionUploadIds(): ReadonlySet<string> {
  return finishedIdsSnapshot;
}

/**
 * Aborts the bytes in flight and forgets every upload. The entries leave the
 * store before each stop, so a late event from an aborted upload changes
 * nothing. One upload that fails to stop does not keep the others running.
 */
function stopAndForgetEveryUpload(): void {
  const forgottenEntries = [...entries.values()];
  entries.clear();
  finishedIdsSnapshot = new Set();
  for (const entry of forgottenEntries) {
    try {
      entry.stop();
    } catch {
      // The upload is already out of the store, so it can change nothing.
    }
  }
}

/**
 * Sign-out cleanup: stops every live upload, forgets the files and their
 * progress, removes the tab close prompt and tells the pages. The next person
 * on a shared device inherits no upload and no "Leave site?" prompt. Never
 * throws, so the rest of the sign-out wipe always runs.
 */
export function clearCinemaSubmissionUploads(): void {
  stopAndForgetEveryUpload();
  try {
    syncLeaveGuard();
  } catch {
    // A window that refuses the listener change has no prompt left to show.
  }
  for (const listener of [...listeners]) {
    try {
      listener();
    } catch {
      // One page's listener failing must not stop the others hearing it.
    }
  }
}

/** Stops and forgets every upload. Tests only. */
export function resetCinemaSubmissionUploadsForTests(): void {
  stopAndForgetEveryUpload();
  listeners.clear();
  syncLeaveGuard();
}
