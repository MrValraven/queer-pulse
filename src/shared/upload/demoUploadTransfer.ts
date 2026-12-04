import { UploadTransferError, type UploadTransfer } from "./uploadTransfer";

/** How a demo transfer walks its progress: `stepPercent` more every
 *  `stepMs`, ending on 100. */
export interface DemoUploadPace {
  stepPercent: number;
  stepMs: number;
}

/** 20 percent every 120 ms, so a demo transfer ends in 600 ms. */
export const DEFAULT_DEMO_UPLOAD_PACE: DemoUploadPace = {
  stepPercent: 20,
  stepMs: 120,
};

/**
 * The demo Upload transfer adapter: a timer that walks the percent to 100 and
 * then resolves. It ignores `url` and `body` and never touches the network.
 * The first step lands one `stepMs` after the call. An abort clears the timer
 * and rejects as `aborted`, like the live adapter.
 */
export function createDemoUploadTransfer(
  pace: DemoUploadPace = DEFAULT_DEMO_UPLOAD_PACE,
): UploadTransfer {
  return (_url, _body, options) =>
    new Promise<void>((resolve, reject) => {
      const signal = options?.signal;
      if (signal?.aborted) {
        reject(new UploadTransferError("aborted"));
        return;
      }
      let percent = 0;
      let timer: ReturnType<typeof setTimeout> | null = null;
      const onAbort = () => {
        if (timer !== null) clearTimeout(timer);
        timer = null;
        reject(new UploadTransferError("aborted"));
      };
      // A step of at least 1 percent, so every pace reaches 100.
      const stepPercent = Math.max(1, pace.stepPercent);
      const step = () => {
        percent = Math.min(100, percent + stepPercent);
        options?.onProgress?.(percent);
        if (percent === 100) {
          timer = null;
          signal?.removeEventListener("abort", onAbort);
          resolve();
          return;
        }
        timer = setTimeout(step, pace.stepMs);
      };
      signal?.addEventListener("abort", onAbort, { once: true });
      timer = setTimeout(step, pace.stepMs);
    });
}
