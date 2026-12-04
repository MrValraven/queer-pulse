/**
 * The Upload transfer port: send one body to one presigned URL with progress
 * and cancellation. Every presigned PUT in the app goes through an adapter of
 * this shape (`transferToPresignedUrl` live, `createDemoUploadTransfer` in
 * demo mode). Each feature keeps its own presign, confirm, retry policy and
 * error copy, and turns an `UploadTransferError` into its own error.
 */

/** Why a transfer stopped:
 *  - `rejected`: storage answered outside 2xx (`status` holds the code; 0 is
 *    an answer the browser withheld).
 *  - `network`: no answer at all (offline, DNS, CORS, a dropped connection).
 *  - `timeout`: no byte moved and no answer came for `UPLOAD_STALL_TIMEOUT_MS`.
 *  - `aborted`: the caller's signal aborted. */
export type UploadTransferFailure =
  "rejected" | "network" | "timeout" | "aborted";

/** How long a transfer may sit with no upload progress and no answer before
 *  it fails as `timeout`. The clock restarts on every progress event, so a
 *  long transfer that keeps moving (a film of many GB) never trips it; it
 *  also covers the wait for storage's answer after the last byte. */
export const UPLOAD_STALL_TIMEOUT_MS = 60_000;

export class UploadTransferError extends Error {
  readonly reason: UploadTransferFailure;
  /** Storage's HTTP status for a `rejected` transfer, else null. */
  readonly status: number | null;
  constructor(reason: UploadTransferFailure, status: number | null = null) {
    super(
      reason === "rejected"
        ? `Upload transfer rejected with status ${String(status)}`
        : `Upload transfer ${reason}`,
    );
    this.name = "UploadTransferError";
    this.reason = reason;
    this.status = status;
  }
}

export interface UploadTransferOptions {
  /** Aborting it stops the transfer at once: the promise rejects as
   *  `aborted` and the request is cancelled. An already aborted signal
   *  rejects before any request opens. */
  signal?: AbortSignal;
  /** Whole percents, 0 to 100. Reported for each progress event whose total
   *  is known and above zero (the last byte sent can already read 100), then
   *  once more as 100 when storage accepts the body, before the promise
   *  resolves. Nothing is reported for a transfer that fails. */
  onProgress?: (percent: number) => void;
  /** Sent as the `Content-Type` header when given; no header when absent
   *  (a Mux direct upload takes none). */
  contentType?: string;
}

/**
 * One transfer of `body` to `url`. Resolves once storage accepts the body
 * (2xx). Rejects with an `UploadTransferError` naming the reason; it settles
 * exactly once, and nothing (progress included) is reported after it
 * settles. The request never carries cookies.
 */
export type UploadTransfer = (
  url: string,
  body: Blob,
  options?: UploadTransferOptions,
) => Promise<void>;

/** Whether `error` is a transfer the caller's signal aborted. */
export function isUploadTransferAborted(error: unknown): boolean {
  return error instanceof UploadTransferError && error.reason === "aborted";
}

/** How many `cause` links `isUploadTransferTimedOut` follows. */
const CAUSE_CHAIN_LIMIT = 4;

/**
 * Whether `error` is a transfer that hit the stall timeout (a stalled Cinema
 * caption PUT rejects with it directly), or a feature error that keeps one
 * as its `cause` (a VJ `VjUploadFailure`). Error copy reads it to name the
 * timeout.
 */
export function isUploadTransferTimedOut(error: unknown): boolean {
  let current: unknown = error;
  for (let depth = 0; depth <= CAUSE_CHAIN_LIMIT; depth += 1) {
    if (current instanceof UploadTransferError) {
      return current.reason === "timeout";
    }
    if (!(current instanceof Error)) return false;
    current = current.cause;
  }
  return false;
}
