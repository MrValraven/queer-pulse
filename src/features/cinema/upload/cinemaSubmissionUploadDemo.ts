import { createDemoUploadTransfer } from "../../../shared/upload/demoUploadTransfer";
import { isUploadTransferAborted } from "../../../shared/upload/uploadTransfer";

/** How the demo upload steps: 10 percent every 150 ms, so it ends in 1.5 s. */
const DEMO_STEP_MS = 150;
const DEMO_STEP_PERCENT = 10;

export interface CinemaSubmissionUploadDemoCallbacks {
  onProgress: (percent: number) => void;
  onFinished: () => void;
}

/**
 * The demo film upload: a timer that walks the percent to 100, then finishes.
 * It imports no uploader and sends no request. Returns the function that
 * stops it (cancel, or a new upload for the same submission).
 */
export function startCinemaSubmissionUploadDemo(
  callbacks: CinemaSubmissionUploadDemoCallbacks,
): () => void {
  const controller = new AbortController();
  const demoTransfer = createDemoUploadTransfer({
    stepPercent: DEMO_STEP_PERCENT,
    stepMs: DEMO_STEP_MS,
  });
  // The demo adapter ignores the url and the body and sends no request.
  const transfer = demoTransfer("", new Blob(), {
    signal: controller.signal,
    onProgress: callbacks.onProgress,
  });
  void transfer.then(callbacks.onFinished).catch((error: unknown) => {
    if (!isUploadTransferAborted(error)) throw error;
  });
  return () => controller.abort();
}
