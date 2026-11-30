import type { CauseErrorCopy } from "../../../shared/api/causeErrorKey";
import {
  SHARED_CAUSE_KEY,
  causeErrorKeyForStatus,
} from "../../../shared/api/causeErrorKey";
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
     *  `cinemaMuxUploadFailureCopy`. */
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

const DEMO_STEP_MS = 120;
const DEMO_STEP_PERCENT = 20;

function statusOf(error: unknown): number | null {
  if (error && typeof error === "object" && "status" in error) {
    const status = (error as { status?: unknown }).status;
    return typeof status === "number" ? status : null;
  }
  return null;
}

function demoUpload(options: CinemaMuxUploadOptions): CinemaMuxUploadHandle {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let rejectUpload: ((reason: unknown) => void) | null = null;
  const promise = new Promise<void>((resolve, reject) => {
    rejectUpload = reject;
    let percent = 0;
    const step = () => {
      percent = Math.min(100, percent + DEMO_STEP_PERCENT);
      options.onProgress(percent);
      if (percent === 100) {
        resolve();
        return;
      }
      timer = setTimeout(step, DEMO_STEP_MS);
    };
    timer = setTimeout(step, DEMO_STEP_MS);
  });
  return {
    promise,
    abort: () => {
      if (timer) clearTimeout(timer);
      rejectUpload?.(new CinemaMuxUploadError("put", null, true));
    },
  };
}

/**
 * Mints the one-time Mux upload URL for the title, then PUTs the file to it
 * with progress. XMLHttpRequest, because fetch cannot report upload progress.
 * The PUT goes straight to Mux, so it carries no cookies. A refused mint is a
 * `mint` stage error carrying the `ApiError` on `cause`; an abort at any point
 * rejects as cancelled. Demo mode never touches the network: it steps 20
 * percent every 120 ms, then resolves.
 */
export function uploadCinemaVideo(
  options: CinemaMuxUploadOptions,
): CinemaMuxUploadHandle {
  if (options.demoMode) return demoUpload(options);
  let request: XMLHttpRequest | null = null;
  let isAborted = false;
  const promise = (async () => {
    let uploadUrl: string;
    try {
      ({ uploadUrl } = await createAdminCinemaMuxUpload(options.titleId));
    } catch (error) {
      throw new CinemaMuxUploadError("mint", statusOf(error), false, error);
    }
    if (isAborted) throw new CinemaMuxUploadError("put", null, true);
    await new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      request = xhr;
      xhr.open("PUT", uploadUrl);
      xhr.withCredentials = false;
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable)
          options.onProgress(Math.round((event.loaded / event.total) * 100));
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          options.onProgress(100);
          resolve();
        } else {
          reject(new CinemaMuxUploadError("put", xhr.status));
        }
      };
      xhr.onerror = () => reject(new CinemaMuxUploadError("put", null));
      xhr.onabort = () => reject(new CinemaMuxUploadError("put", null, true));
      xhr.send(options.file);
    });
  })();
  return {
    promise,
    abort: () => {
      isAborted = true;
      request?.abort();
    },
  };
}

/** The catalog line that names why a film upload failed. */
export function cinemaMuxUploadFailureCopy(error: unknown): CauseErrorCopy {
  if (error instanceof CinemaMuxUploadError) {
    if (error.isAborted) return { key: "admin:cinema.video.uploadCancelled" };
    if (error.stage === "mint") return cinemaErrorMessageKeyOf(error.cause);
    if (error.status !== null) return causeErrorKeyForStatus(error.status);
    return { key: SHARED_CAUSE_KEY.noConnection };
  }
  return cinemaErrorMessageKeyOf(error);
}
