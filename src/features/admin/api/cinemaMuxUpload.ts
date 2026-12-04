import type { CauseErrorCopy } from "../../../shared/api/causeErrorKey";
import {
  SHARED_CAUSE_KEY,
  causeErrorKeyForStatus,
} from "../../../shared/api/causeErrorKey";
import { createDemoUploadTransfer } from "../../../shared/upload/demoUploadTransfer";
import { UploadTransferError } from "../../../shared/upload/uploadTransfer";
import { transferToPresignedUrl } from "../../../shared/upload/xhrUploadTransfer";
import { cinemaErrorMessageKeyOf } from "../../cinema/cinemaErrors.data";
import { createAdminCinemaMuxUpload } from "./cinemaAdminTitles.api";

/** Where a film upload stopped: asking the server for the one-time Mux URL, or
 *  the PUT of the bytes to that URL. */
export type CinemaMuxUploadStage = "mint" | "put";

export class CinemaMuxUploadError extends Error {
  readonly stage: CinemaMuxUploadStage;
  readonly status: number | null;
  readonly isAborted: boolean;
  constructor(
    stage: CinemaMuxUploadStage,
    status: number | null,
    isAborted = false,
    /** The refusal behind a failed mint, so its `cinema_*` code survives for
     *  `cinemaMuxUploadFailureCopy`, or the stalled transfer behind a PUT
     *  that timed out. */
    cause?: unknown,
  ) {
    super(
      isAborted ? "Upload cancelled" : `Film upload failed at ${stage}`,
      cause === undefined ? undefined : { cause },
    );
    this.name = "CinemaMuxUploadError";
    this.stage = stage;
    this.status = status;
    this.isAborted = isAborted;
  }
}

export interface CinemaMuxUploadHandle {
  /** Resolves once Mux has every byte; the title stays `awaiting_upload`
   *  until the refresh or the webhook sees the asset. */
  promise: Promise<void>;
  abort: () => void;
}

export interface CinemaMuxUploadOptions {
  titleId: string;
  file: File;
  demoMode: boolean;
  onProgress: (percent: number) => void;
}

function statusOf(error: unknown): number | null {
  if (error && typeof error === "object" && "status" in error) {
    const status = (error as { status?: unknown }).status;
    return typeof status === "number" ? status : null;
  }
  return null;
}

/** The `put` stage error for a stopped transfer: an abort is cancelled, a
 *  Mux refusal keeps its status, a lost connection has no status, and a
 *  stalled transfer keeps the transfer error on `cause`. Any other error
 *  passes through as it came. */
function putStageErrorOf(error: unknown): unknown {
  if (!(error instanceof UploadTransferError)) return error;
  if (error.reason === "aborted")
    return new CinemaMuxUploadError("put", null, true);
  if (error.reason === "rejected")
    return new CinemaMuxUploadError("put", error.status);
  if (error.reason === "timeout")
    return new CinemaMuxUploadError("put", null, false, error);
  return new CinemaMuxUploadError("put", null);
}

function demoUpload(options: CinemaMuxUploadOptions): CinemaMuxUploadHandle {
  const controller = new AbortController();
  const demoTransfer = createDemoUploadTransfer();
  // The demo adapter ignores the url and the body and sends no request.
  const transfer = demoTransfer("", options.file, {
    signal: controller.signal,
    onProgress: options.onProgress,
  });
  const promise = transfer.catch((error: unknown) => {
    throw putStageErrorOf(error);
  });
  return { promise, abort: () => controller.abort() };
}

/**
 * Mints the one-time Mux upload URL for the title, then PUTs the file to it
 * with progress through the shared Upload transfer (`transferToPresignedUrl`,
 * with no `Content-Type`, as Mux takes none). The PUT goes straight to Mux,
 * so it carries no cookies. A refused mint is a `mint` stage error carrying
 * the `ApiError` on `cause`; an abort at any point rejects as cancelled. Demo
 * mode never touches the network: it steps 20 percent every 120 ms, then
 * resolves.
 */
export function uploadCinemaVideo(
  options: CinemaMuxUploadOptions,
): CinemaMuxUploadHandle {
  if (options.demoMode) return demoUpload(options);
  const controller = new AbortController();
  const signal = controller.signal;
  const promise = (async () => {
    let uploadUrl: string;
    try {
      ({ uploadUrl } = await createAdminCinemaMuxUpload(options.titleId));
    } catch (error) {
      throw new CinemaMuxUploadError("mint", statusOf(error), false, error);
    }
    if (signal.aborted) throw new CinemaMuxUploadError("put", null, true);
    try {
      await transferToPresignedUrl(uploadUrl, options.file, {
        signal,
        onProgress: options.onProgress,
      });
    } catch (error) {
      throw putStageErrorOf(error);
    }
  })();
  return { promise, abort: () => controller.abort() };
}

/** Whether a failed film PUT stalled past the transfer's timeout. */
function isTimedOutPut(error: CinemaMuxUploadError): boolean {
  return (
    error.stage === "put" &&
    error.cause instanceof UploadTransferError &&
    error.cause.reason === "timeout"
  );
}

/** The catalog line that names why a film upload failed. A PUT that stalled
 *  gets the film-upload line that says no part of the file reached the video
 *  provider for a minute, matching the member submit flow. */
export function cinemaMuxUploadFailureCopy(error: unknown): CauseErrorCopy {
  if (error instanceof CinemaMuxUploadError) {
    if (error.isAborted) return { key: "admin:cinema.video.uploadCancelled" };
    if (error.stage === "mint") return cinemaErrorMessageKeyOf(error.cause);
    if (isTimedOutPut(error))
      return { key: "cinema:errors.videoUploadTimedOut" };
    if (error.status !== null) return causeErrorKeyForStatus(error.status);
    return { key: SHARED_CAUSE_KEY.noConnection };
  }
  return cinemaErrorMessageKeyOf(error);
}
