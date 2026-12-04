import {
  UPLOAD_STALL_TIMEOUT_MS,
  UploadTransferError,
  type UploadTransfer,
  type UploadTransferFailure,
} from "./uploadTransfer";

/**
 * The live Upload transfer adapter: a `PUT` through `XMLHttpRequest`, because
 * `fetch` cannot report upload progress. `withCredentials` stays false: the
 * presigned signature authorizes the request, and no cookie or CSRF header
 * may travel to storage. Only the request's `on*` properties and
 * `upload.onprogress` are used, so a plain object double can stand in for
 * `XMLHttpRequest` in tests.
 */
export const transferToPresignedUrl: UploadTransfer = (url, body, options) =>
  new Promise<void>((resolve, reject) => {
    const signal = options?.signal;
    const onProgress = options?.onProgress;
    if (signal?.aborted) {
      reject(new UploadTransferError("aborted"));
      return;
    }
    const request = new XMLHttpRequest();
    let isSettled = false;
    let stallTimer: ReturnType<typeof setTimeout> | null = null;

    const clearStallTimer = () => {
      if (stallTimer !== null) clearTimeout(stallTimer);
      stallTimer = null;
    };
    const settle = (failure: UploadTransferError | null) => {
      if (isSettled) return;
      isSettled = true;
      clearStallTimer();
      signal?.removeEventListener("abort", onAbort);
      if (failure === null) resolve();
      else reject(failure);
    };
    const failAndCancel = (reason: UploadTransferFailure) => {
      if (isSettled) return;
      settle(new UploadTransferError(reason));
      request.abort();
    };
    const restartStallTimer = () => {
      clearStallTimer();
      stallTimer = setTimeout(
        () => failAndCancel("timeout"),
        UPLOAD_STALL_TIMEOUT_MS,
      );
    };
    function onAbort() {
      failAndCancel("aborted");
    }

    try {
      request.open("PUT", url);
      request.withCredentials = false;
      if (options?.contentType !== undefined) {
        request.setRequestHeader("Content-Type", options.contentType);
      }
    } catch {
      // A URL or header the browser refuses: no request ever left.
      settle(new UploadTransferError("network"));
      return;
    }
    request.upload.onprogress = (event) => {
      if (isSettled) return;
      restartStallTimer();
      if (event.lengthComputable && event.total > 0) {
        onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    };
    request.onload = () => {
      if (isSettled) return;
      if (request.status >= 200 && request.status < 300) {
        onProgress?.(100);
        settle(null);
        return;
      }
      settle(new UploadTransferError("rejected", request.status));
    };
    request.onerror = () => settle(new UploadTransferError("network"));
    request.ontimeout = () => settle(new UploadTransferError("timeout"));
    request.onabort = () => settle(new UploadTransferError("aborted"));
    signal?.addEventListener("abort", onAbort);
    restartStallTimer();
    try {
      request.send(body);
    } catch {
      settle(new UploadTransferError("network"));
    }
  });
