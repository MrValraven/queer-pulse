import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  CinemaMuxUploadError,
  cinemaMuxUploadFailureCopy,
  uploadCinemaVideo,
} from "./cinemaMuxUpload";

const createAdminCinemaMuxUpload = vi.fn();
vi.mock("./cinemaAdminTitles.api", () => ({
  createAdminCinemaMuxUpload: (...args: unknown[]) =>
    createAdminCinemaMuxUpload(...args) as unknown,
}));

class FakeXhr {
  static last: FakeXhr | null = null;
  upload = {
    onprogress: null as
      | null
      | ((event: {
          lengthComputable: boolean;
          loaded: number;
          total: number;
        }) => void),
  };
  onload: null | (() => void) = null;
  onerror: null | (() => void) = null;
  onabort: null | (() => void) = null;
  ontimeout: null | (() => void) = null;
  status = 0;
  withCredentials = true;
  open = vi.fn();
  setRequestHeader = vi.fn();
  send = vi.fn();
  abort = vi.fn(() => this.onabort?.());
  constructor() {
    FakeXhr.last = this;
  }
}

const file = new File([new Uint8Array(2048)], "film.mp4", {
  type: "video/mp4",
});

function startLiveUpload(onProgress: (percent: number) => void = () => {}) {
  return uploadCinemaVideo({
    titleId: "t1",
    file,
    demoMode: false,
    onProgress,
  });
}

beforeEach(() => {
  vi.stubGlobal("XMLHttpRequest", FakeXhr);
  FakeXhr.last = null;
  createAdminCinemaMuxUpload.mockReset().mockResolvedValue({
    uploadId: "u1",
    uploadUrl: "https://mux.example/put",
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("uploadCinemaVideo", () => {
  it("reports progress and resolves on a 2xx PUT", async () => {
    const progress: number[] = [];
    const handle = startLiveUpload((percent) => progress.push(percent));
    await vi.waitFor(() => expect(FakeXhr.last?.send).toHaveBeenCalled());
    expect(createAdminCinemaMuxUpload).toHaveBeenCalledWith("t1");
    expect(FakeXhr.last?.open).toHaveBeenCalledWith(
      "PUT",
      "https://mux.example/put",
    );
    expect(FakeXhr.last?.withCredentials).toBe(false);
    FakeXhr.last?.upload.onprogress?.({
      lengthComputable: true,
      loaded: 1024,
      total: 2048,
    });
    FakeXhr.last!.status = 200;
    FakeXhr.last?.onload?.();
    await expect(handle.promise).resolves.toBeUndefined();
    expect(progress).toEqual([50, 100]);
  });

  it("names the server's refusal when the upload cannot be minted", async () => {
    const refusal = new ApiError(409, "busy", {
      code: "cinema_upload_already_processing",
    });
    createAdminCinemaMuxUpload.mockRejectedValue(refusal);
    const handle = startLiveUpload();
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(CinemaMuxUploadError);
    expect(error).toMatchObject({ stage: "mint", status: 409, cause: refusal });
    expect(cinemaMuxUploadFailureCopy(error)).toEqual({
      key: "cinema:errors.uploadAlreadyProcessing",
    });
    expect(FakeXhr.last).toBeNull();
  });

  it("reads an aborted PUT as cancelled", async () => {
    const handle = startLiveUpload();
    await vi.waitFor(() => expect(FakeXhr.last?.send).toHaveBeenCalled());
    handle.abort();
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(CinemaMuxUploadError);
    expect((error as CinemaMuxUploadError).isAborted).toBe(true);
    expect(cinemaMuxUploadFailureCopy(error)).toEqual({
      key: "admin:cinema.video.uploadCancelled",
    });
  });

  it("stops before the PUT when aborted while the upload is being minted", async () => {
    let resolveMint: (value: {
      uploadId: string;
      uploadUrl: string;
    }) => void = () => {};
    createAdminCinemaMuxUpload.mockReturnValue(
      new Promise((resolve) => {
        resolveMint = resolve;
      }),
    );
    const handle = startLiveUpload();
    handle.abort();
    resolveMint({ uploadId: "u1", uploadUrl: "https://mux.example/put" });
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect((error as CinemaMuxUploadError).isAborted).toBe(true);
    expect(FakeXhr.last).toBeNull();
  });

  it("names a lost connection when the PUT errors without a status", async () => {
    const handle = startLiveUpload();
    await vi.waitFor(() => expect(FakeXhr.last?.send).toHaveBeenCalled());
    FakeXhr.last?.onerror?.();
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect(cinemaMuxUploadFailureCopy(error)).toEqual({
      key: "shared:apiError.noConnection",
    });
  });

  it("names a stalled film upload when the PUT times out", async () => {
    const handle = startLiveUpload();
    await vi.waitFor(() => expect(FakeXhr.last?.send).toHaveBeenCalled());
    FakeXhr.last?.ontimeout?.();
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect(error).toMatchObject({ stage: "put", status: null });
    expect(cinemaMuxUploadFailureCopy(error)).toEqual({
      key: "cinema:errors.videoUploadTimedOut",
    });
  });

  it("names the status when the PUT is refused", async () => {
    const handle = startLiveUpload();
    await vi.waitFor(() => expect(FakeXhr.last?.send).toHaveBeenCalled());
    FakeXhr.last!.status = 403;
    FakeXhr.last?.onload?.();
    const error = await handle.promise.catch((caught: unknown) => caught);
    expect(error).toMatchObject({ stage: "put", status: 403 });
    expect(cinemaMuxUploadFailureCopy(error)).toEqual({
      key: "shared:apiError.forbidden",
    });
  });

  it("steps 20 percent every 120 ms in demo mode without a request", async () => {
    vi.useFakeTimers();
    const progress: number[] = [];
    const handle = uploadCinemaVideo({
      titleId: "t1",
      file,
      demoMode: true,
      onProgress: (percent) => progress.push(percent),
    });
    await vi.advanceTimersByTimeAsync(120);
    expect(progress).toEqual([20]);
    await vi.runAllTimersAsync();
    await expect(handle.promise).resolves.toBeUndefined();
    expect(progress).toEqual([20, 40, 60, 80, 100]);
    expect(createAdminCinemaMuxUpload).not.toHaveBeenCalled();
  });

  it("cancels a demo upload", async () => {
    vi.useFakeTimers();
    const handle = uploadCinemaVideo({
      titleId: "t1",
      file,
      demoMode: true,
      onProgress: () => {},
    });
    handle.abort();
    await expect(handle.promise).rejects.toMatchObject({ isAborted: true });
  });
});
