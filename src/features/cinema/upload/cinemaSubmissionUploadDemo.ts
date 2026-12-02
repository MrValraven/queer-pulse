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
  let percent = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const step = () => {
    percent = Math.min(100, percent + DEMO_STEP_PERCENT);
    callbacks.onProgress(percent);
    if (percent === 100) {
      timer = null;
      callbacks.onFinished();
      return;
    }
    timer = setTimeout(step, DEMO_STEP_MS);
  };
  timer = setTimeout(step, DEMO_STEP_MS);
  return () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
  };
}
