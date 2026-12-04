import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createDemoUploadTransfer } from "./demoUploadTransfer";
import {
  UPLOAD_STALL_TIMEOUT_MS,
  UploadTransferError,
  isUploadTransferAborted,
  isUploadTransferTimedOut,
  type UploadTransferFailure,
} from "./uploadTransfer";
import { transferToPresignedUrl } from "./xhrUploadTransfer";

type ProgressSample = Pick<
  ProgressEvent,
  "lengthComputable" | "loaded" | "total"
>;

/** Stands in for XMLHttpRequest with only the members the adapter uses. */
class FakeXhr {
  static last: FakeXhr | null = null;
  status = 0;
  withCredentials = true;
  upload: { onprogress: ((event: ProgressSample) => void) | null } = {
    onprogress: null,
  };
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onabort: (() => void) | null = null;
  ontimeout: (() => void) | null = null;
  open = vi.fn();
  setRequestHeader = vi.fn();
  send = vi.fn();
  abort = vi.fn(() => this.onabort?.());
  constructor() {
    FakeXhr.last = this;
  }
  fireProgress(loaded: number, total: number, isLengthComputable = true) {
    this.upload.onprogress?.({
      lengthComputable: isLengthComputable,
      loaded,
      total,
    });
  }
  answer(status: number) {
    this.status = status;
    this.onload?.();
  }
  failWithNetworkError() {
    this.onerror?.();
  }
}

class ForbiddenXhr {
  constructor() {
    throw new Error("The demo transfer constructed an XMLHttpRequest");
  }
}

const uploadUrl = "https://bucket.example/presigned-put";
const body = new Blob(["film bytes"], { type: "video/mp4" });

function currentXhr(): FakeXhr {
  const request = FakeXhr.last;
  if (request === null) throw new Error("No XMLHttpRequest was constructed");
  return request;
}

function observeSettlement(promise: Promise<void>) {
  const outcome: { isSettled: boolean; error: unknown } = {
    isSettled: false,
    error: null,
  };
  void promise.then(
    () => {
      outcome.isSettled = true;
    },
    (error: unknown) => {
      outcome.isSettled = true;
      outcome.error = error;
    },
  );
  return outcome;
}

async function expectTransferFailure(
  promise: Promise<void>,
  reason: UploadTransferFailure,
  status: number | null = null,
): Promise<unknown> {
  const error = await promise.then(
    () => null,
    (caught: unknown) => caught,
  );
  expect(error).toBeInstanceOf(UploadTransferError);
  expect(error).toMatchObject({ reason, status });
  return error;
}

beforeEach(() => {
  FakeXhr.last = null;
  vi.stubGlobal("XMLHttpRequest", FakeXhr);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("transferToPresignedUrl", () => {
  it("PUTs the body without cookies and sets the given Content-Type", async () => {
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      contentType: "video/mp4",
    });
    const request = currentXhr();
    expect(request.open).toHaveBeenCalledWith("PUT", uploadUrl);
    expect(request.withCredentials).toBe(false);
    expect(request.send).toHaveBeenCalledWith(body);
    expect(request.setRequestHeader).toHaveBeenCalledWith(
      "Content-Type",
      "video/mp4",
    );
    request.answer(200);
    await expect(transfer).resolves.toBeUndefined();
  });

  it("sets no header when no content type is given", async () => {
    const transfer = transferToPresignedUrl(uploadUrl, body);
    const request = currentXhr();
    expect(request.setRequestHeader).not.toHaveBeenCalled();
    request.answer(204);
    await expect(transfer).resolves.toBeUndefined();
  });

  it("reports rounded whole percents, then one 100 before resolving", async () => {
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    const progressAtResolve = transfer.then(() => [...progress]);
    const request = currentXhr();
    request.fireProgress(75, 300);
    request.fireProgress(150, 300);
    request.fireProgress(200, 300);
    request.answer(200);
    await expect(progressAtResolve).resolves.toEqual([25, 50, 67, 100]);
    expect(progress).toEqual([25, 50, 67, 100]);
  });

  it("reports nothing for a zero total or an uncomputable length", async () => {
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    const request = currentXhr();
    request.fireProgress(0, 0);
    request.fireProgress(512, 1024, false);
    expect(progress).toEqual([]);
    request.answer(200);
    await transfer;
    expect(progress).toEqual([100]);
  });

  it("rejects an answer outside 2xx as rejected with its status", async () => {
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    currentXhr().answer(403);
    await expectTransferFailure(transfer, "rejected", 403);
    expect(progress).toEqual([]);
  });

  it("rejects a withheld status 0 answer as rejected with status 0", async () => {
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    currentXhr().answer(0);
    await expectTransferFailure(transfer, "rejected", 0);
    expect(progress).toEqual([]);
  });

  it("rejects a network error as network with a null status", async () => {
    const transfer = transferToPresignedUrl(uploadUrl, body);
    currentXhr().failWithNetworkError();
    await expectTransferFailure(transfer, "network", null);
  });

  it("rejects an already aborted signal before any request opens", async () => {
    const controller = new AbortController();
    controller.abort();
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      signal: controller.signal,
    });
    await expectTransferFailure(transfer, "aborted");
    expect(FakeXhr.last).toBeNull();
  });

  it("cancels the request and drops the listener when aborted mid-transfer", async () => {
    const controller = new AbortController();
    const addListener = vi.spyOn(controller.signal, "addEventListener");
    const removeListener = vi.spyOn(controller.signal, "removeEventListener");
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      signal: controller.signal,
      onProgress: (percent) => progress.push(percent),
    });
    const request = currentXhr();
    request.fireProgress(1, 4);
    controller.abort();
    const error = await expectTransferFailure(transfer, "aborted");
    expect(isUploadTransferAborted(error)).toBe(true);
    expect(request.abort).toHaveBeenCalledTimes(1);
    const addedListener = addListener.mock.calls[0]?.[1];
    expect(removeListener).toHaveBeenCalledWith("abort", addedListener);
    request.fireProgress(3, 4);
    request.answer(200);
    expect(progress).toEqual([25]);
  });

  it("times out after a stall with no progress and cancels the request", async () => {
    vi.useFakeTimers();
    const transfer = transferToPresignedUrl(uploadUrl, body);
    const outcome = observeSettlement(transfer);
    const request = currentXhr();
    await vi.advanceTimersByTimeAsync(UPLOAD_STALL_TIMEOUT_MS);
    expect(outcome.isSettled).toBe(true);
    await expectTransferFailure(transfer, "timeout");
    expect(request.abort).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("restarts the stall clock on every progress event", async () => {
    vi.useFakeTimers();
    const transfer = transferToPresignedUrl(uploadUrl, body);
    const outcome = observeSettlement(transfer);
    const request = currentXhr();
    await vi.advanceTimersByTimeAsync(UPLOAD_STALL_TIMEOUT_MS - 1);
    request.fireProgress(1, 2);
    await vi.advanceTimersByTimeAsync(UPLOAD_STALL_TIMEOUT_MS - 1);
    expect(outcome.isSettled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome.isSettled).toBe(true);
    await expectTransferFailure(transfer, "timeout");
  });

  it("rejects the native timeout as timeout", async () => {
    const transfer = transferToPresignedUrl(uploadUrl, body);
    currentXhr().ontimeout?.();
    await expectTransferFailure(transfer, "timeout");
  });

  it("leaves no pending timer once the transfer succeeds", async () => {
    vi.useFakeTimers();
    const transfer = transferToPresignedUrl(uploadUrl, body);
    expect(vi.getTimerCount()).toBe(1);
    currentXhr().answer(200);
    await expect(transfer).resolves.toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("settles once, so a network error after the answer changes nothing", async () => {
    const progress: number[] = [];
    const transfer = transferToPresignedUrl(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    const request = currentXhr();
    request.answer(201);
    request.failWithNetworkError();
    await expect(transfer).resolves.toBeUndefined();
    expect(progress).toEqual([100]);
  });
});

describe("createDemoUploadTransfer", () => {
  beforeEach(() => {
    vi.stubGlobal("XMLHttpRequest", ForbiddenXhr);
    vi.useFakeTimers();
  });

  it("walks the default pace to 100 and resolves without a request", async () => {
    const progress: number[] = [];
    const transfer = createDemoUploadTransfer()(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    const outcome = observeSettlement(transfer);
    await vi.advanceTimersByTimeAsync(120);
    expect(progress).toEqual([20]);
    await vi.advanceTimersByTimeAsync(480);
    expect(progress).toEqual([20, 40, 60, 80, 100]);
    expect(outcome).toEqual({ isSettled: true, error: null });
    await expect(transfer).resolves.toBeUndefined();
  });

  it("follows a custom pace step by step", async () => {
    const progress: number[] = [];
    const transferAtCustomPace = createDemoUploadTransfer({
      stepPercent: 10,
      stepMs: 150,
    });
    const transfer = transferAtCustomPace(uploadUrl, body, {
      onProgress: (percent) => progress.push(percent),
    });
    const outcome = observeSettlement(transfer);
    await vi.advanceTimersByTimeAsync(750);
    expect(progress).toEqual([10, 20, 30, 40, 50]);
    await vi.advanceTimersByTimeAsync(749);
    expect(outcome.isSettled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toEqual({ isSettled: true, error: null });
    expect(progress).toHaveLength(10);
    expect(progress.at(-1)).toBe(100);
  });

  it("rejects as aborted mid-walk and reports nothing more", async () => {
    const controller = new AbortController();
    const progress: number[] = [];
    const transfer = createDemoUploadTransfer()(uploadUrl, body, {
      signal: controller.signal,
      onProgress: (percent) => progress.push(percent),
    });
    await vi.advanceTimersByTimeAsync(240);
    controller.abort();
    const error = await expectTransferFailure(transfer, "aborted");
    expect(isUploadTransferAborted(error)).toBe(true);
    await vi.advanceTimersByTimeAsync(1000);
    expect(progress).toEqual([20, 40]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("rejects an already aborted signal at once", async () => {
    const controller = new AbortController();
    controller.abort();
    const progress: number[] = [];
    const transfer = createDemoUploadTransfer()(uploadUrl, body, {
      signal: controller.signal,
      onProgress: (percent) => progress.push(percent),
    });
    await expectTransferFailure(transfer, "aborted");
    expect(vi.getTimerCount()).toBe(0);
    expect(progress).toEqual([]);
  });
});

describe("isUploadTransferTimedOut", () => {
  it("reads a stalled transfer and a feature error that keeps one as its cause", () => {
    const stall = new UploadTransferError("timeout");
    expect(isUploadTransferTimedOut(stall)).toBe(true);
    expect(
      isUploadTransferTimedOut(new Error("feature failure", { cause: stall })),
    ).toBe(true);
  });

  it("refuses every other failure", () => {
    expect(isUploadTransferTimedOut(new UploadTransferError("network"))).toBe(
      false,
    );
    expect(
      isUploadTransferTimedOut(new UploadTransferError("rejected", 403)),
    ).toBe(false);
    expect(
      isUploadTransferTimedOut(
        new Error("feature failure", {
          cause: new UploadTransferError("aborted"),
        }),
      ),
    ).toBe(false);
    expect(isUploadTransferTimedOut(new TypeError("Failed to fetch"))).toBe(
      false,
    );
    expect(isUploadTransferTimedOut(null)).toBe(false);
  });
});
