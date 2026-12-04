import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { SHARED_CAUSE_KEY } from "../../../shared/api/causeErrorKey";
import { markQuickExiting } from "../../../shared/hooks/useUnsavedChangesGuard";
import {
  cancelCinemaSubmissionUpload,
  clearCinemaSubmissionUploads,
  finishedCinemaSubmissionUploadIds,
  hasActiveCinemaSubmissionUpload,
  readCinemaSubmissionUpload,
  resetCinemaSubmissionUploadsForTests,
  retryCinemaSubmissionUpload,
  startCinemaSubmissionUpload,
  subscribeCinemaSubmissionUploads,
} from "./cinemaSubmissionUploads";

type UploadListener = (event: { detail?: unknown }) => void;

const mocks = vi.hoisted(() => {
  class FakeUpload {
    private readonly listenersByEvent = new Map<string, UploadListener[]>();
    on = (eventName: string, listener: UploadListener) => {
      const listeners = this.listenersByEvent.get(eventName) ?? [];
      listeners.push(listener);
      this.listenersByEvent.set(eventName, listeners);
    };
    emit(eventName: string, detail?: unknown) {
      for (const listener of this.listenersByEvent.get(eventName) ?? [])
        listener({ detail });
    }
    abort = vi.fn();
    pause = vi.fn();
    resume = vi.fn();
  }
  const uploads: FakeUpload[] = [];
  return {
    uploads,
    createUpload: vi.fn(() => {
      const upload = new FakeUpload();
      uploads.push(upload);
      return upload;
    }),
    createCinemaSubmissionVideoUpload: vi.fn(),
  };
});

vi.mock("@mux/upchunk", () => ({ createUpload: mocks.createUpload }));
vi.mock("../api/cinema.api", () => ({
  createCinemaSubmissionVideoUpload: mocks.createCinemaSubmissionVideoUpload,
}));

const { createUpload, createCinemaSubmissionVideoUpload } = mocks;

const bigFile = new File([new Uint8Array(4096)], "film.mp4", {
  type: "video/mp4",
});
const smallFile = new File([new Uint8Array(64)], "short.mp4", {
  type: "video/mp4",
});

function lastUpload() {
  const upload = mocks.uploads.at(-1);
  if (!upload) throw new Error("no upload was created");
  return upload;
}

function apiError(status: number, code: string) {
  return new ApiError(status, "refused", { code });
}

function mintRejects(error: unknown) {
  createCinemaSubmissionVideoUpload.mockRejectedValueOnce(error);
}

async function startLive(submissionId: string, file: File = bigFile) {
  const uploadsBefore = mocks.uploads.length;
  startCinemaSubmissionUpload({ submissionId, file, isDemoMode: false });
  await vi.waitFor(() =>
    expect(mocks.uploads.length).toBeGreaterThan(uploadsBefore),
  );
  return lastUpload();
}

function beforeUnloadIsPrevented(): boolean {
  const event = new Event("beforeunload", { cancelable: true });
  window.dispatchEvent(event);
  return event.defaultPrevented;
}

beforeEach(() => {
  resetCinemaSubmissionUploadsForTests();
  mocks.uploads.length = 0;
  createUpload.mockClear();
  createCinemaSubmissionVideoUpload.mockReset().mockResolvedValue({
    uploadId: "u1",
    uploadUrl: "https://upload.example/u1",
  });
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  // A page restored from the back/forward cache clears the Quick Exit flag.
  window.dispatchEvent(
    Object.assign(new Event("pageshow"), { persisted: true }),
  );
});

describe("cinema submission uploads (live)", () => {
  it("keeps progress through an offline spell and mints once", async () => {
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("progress", 42.4);
    fakeUpload.emit("offline");
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "paused",
      percent: 42,
    });
    fakeUpload.emit("online");
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "uploading",
      percent: 42,
    });
    expect(createCinemaSubmissionVideoUpload).toHaveBeenCalledTimes(1);
    expect(createCinemaSubmissionVideoUpload).toHaveBeenCalledWith("s1", {
      byteSize: bigFile.size,
      contentType: "video/mp4",
    });
  });

  it("asks the uploader for ten attempts per chunk", async () => {
    await startLive("s1");
    expect(createUpload).toHaveBeenCalledWith(
      expect.objectContaining({
        attempts: 10,
        delayBeforeAttempt: 5,
        dynamicChunkSize: false,
        endpoint: "https://upload.example/u1",
        file: bigFile,
      }),
    );
  });

  it("never keeps the upload URL in its state", async () => {
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("progress", 10);
    expect(JSON.stringify(readCinemaSubmissionUpload("s1"))).not.toContain(
      "upload.example",
    );
  });

  it("finishes at 100 and lists the submission as finished", async () => {
    const onSettled = vi.fn();
    startCinemaSubmissionUpload({
      submissionId: "s1",
      file: bigFile,
      isDemoMode: false,
      onSettled,
    });
    await vi.waitFor(() => expect(createUpload).toHaveBeenCalled());
    lastUpload().emit("success");
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "finished",
      percent: 100,
    });
    expect(finishedCinemaSubmissionUploadIds().has("s1")).toBe(true);
    expect(onSettled).toHaveBeenCalledWith("finished");
  });

  it("names a refused mint by its cinema code", async () => {
    mintRejects(apiError(422, "cinema_video_too_large"));
    const onSettled = vi.fn();
    startCinemaSubmissionUpload({
      submissionId: "s2",
      file: bigFile,
      isDemoMode: false,
      onSettled,
    });
    await vi.waitFor(() =>
      expect(readCinemaSubmissionUpload("s2")?.phase).toBe("failed"),
    );
    expect(readCinemaSubmissionUpload("s2")?.failure).toEqual({
      key: "cinema:errors.videoTooLarge",
    });
    expect(onSettled).toHaveBeenCalledWith("failed");
    expect(createUpload).not.toHaveBeenCalled();
  });

  it("names a lost connection after the last attempt", async () => {
    const fakeUpload = await startLive("s1");
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    fakeUpload.emit("error", { message: "stopped", attempts: 10 });
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "failed",
      failure: { key: SHARED_CAUSE_KEY.noConnection },
    });
  });

  it("names the provider's status when it refuses a chunk", async () => {
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("error", { response: { statusCode: 413 } });
    expect(readCinemaSubmissionUpload("s1")?.failure?.key).toBe(
      SHARED_CAUSE_KEY.tooLarge,
    );
  });

  it("names a stopped upload when nothing else explains it", async () => {
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("error", { message: "Unable to read file" });
    expect(readCinemaSubmissionUpload("s1")?.failure).toEqual({
      key: "cinema:errors.videoUploadFailed",
    });
  });

  it("retries with a fresh upload URL", async () => {
    const firstUpload = await startLive("s1");
    firstUpload.emit("progress", 60);
    firstUpload.emit("error", { response: { statusCode: 500 } });
    retryCinemaSubmissionUpload("s1");
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "preparing",
      percent: 0,
      failure: null,
    });
    await vi.waitFor(() => expect(mocks.uploads).toHaveLength(2));
    expect(createCinemaSubmissionVideoUpload).toHaveBeenCalledTimes(2);
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("uploading");
  });

  it("cancels the upload and ignores its late events", async () => {
    const fakeUpload = await startLive("s1");
    cancelCinemaSubmissionUpload("s1");
    expect(fakeUpload.abort).toHaveBeenCalledTimes(1);
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("cancelled");
    fakeUpload.emit("online");
    fakeUpload.emit("success");
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("cancelled");
  });

  it("a new start stops the one before it", async () => {
    const firstUpload = await startLive("s1");
    await startLive("s1", smallFile);
    expect(firstUpload.abort).toHaveBeenCalledTimes(1);
    firstUpload.emit("success");
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "uploading",
      fileName: "short.mp4",
    });
  });

  it("prompts before leaving while bytes are in flight", async () => {
    expect(beforeUnloadIsPrevented()).toBe(false);
    const fakeUpload = await startLive("s1");
    expect(hasActiveCinemaSubmissionUpload()).toBe(true);
    expect(beforeUnloadIsPrevented()).toBe(true);
    fakeUpload.emit("success");
    expect(beforeUnloadIsPrevented()).toBe(false);
  });

  it("holds one listener while active and removes it when nothing is", async () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const beforeUnloadCalls = (spy: typeof addSpy) =>
      spy.mock.calls.filter(([eventName]) => eventName === "beforeunload")
        .length;
    await startLive("s1");
    await startLive("s2");
    expect(beforeUnloadCalls(addSpy)).toBe(1);
    cancelCinemaSubmissionUpload("s1");
    expect(beforeUnloadCalls(removeSpy)).toBe(0);
    cancelCinemaSubmissionUpload("s2");
    expect(beforeUnloadCalls(removeSpy)).toBe(1);
  });

  it("prompts once per tab close with two uploads running", async () => {
    await startLive("s1");
    await startLive("s2");
    const preventDefault = vi.fn();
    const event = new Event("beforeunload", { cancelable: true });
    Object.defineProperty(event, "preventDefault", { value: preventDefault });
    window.dispatchEvent(event);
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it("lets Quick Exit leave while bytes are in flight", async () => {
    await startLive("s1");
    expect(beforeUnloadIsPrevented()).toBe(true);
    markQuickExiting();
    expect(beforeUnloadIsPrevented()).toBe(false);
  });
});

describe("cinema submission uploads (stall timeout)", () => {
  it("aborts and names a timeout when nothing moves for a minute", async () => {
    vi.useFakeTimers();
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("progress", 10);
    await vi.advanceTimersByTimeAsync(59_999);
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("uploading");
    expect(fakeUpload.abort).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(fakeUpload.abort).toHaveBeenCalledTimes(1);
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "failed",
      failure: { key: "cinema:errors.videoUploadTimedOut" },
    });
  });

  it("keeps a moving upload going past a minute", async () => {
    vi.useFakeTimers();
    const fakeUpload = await startLive("s1");
    for (let step = 1; step <= 6; step += 1) {
      fakeUpload.emit("progress", step * 10);
      await vi.advanceTimersByTimeAsync(45_000);
    }
    fakeUpload.emit("chunkSuccess");
    await vi.advanceTimersByTimeAsync(45_000);
    fakeUpload.emit("attempt");
    await vi.advanceTimersByTimeAsync(45_000);
    expect(fakeUpload.abort).not.toHaveBeenCalled();
    expect(readCinemaSubmissionUpload("s1")).toMatchObject({
      phase: "uploading",
      percent: 60,
    });
  });

  it("holds the stall clock while offline and starts it again online", async () => {
    vi.useFakeTimers();
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("offline");
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("paused");
    expect(fakeUpload.abort).not.toHaveBeenCalled();
    fakeUpload.emit("online");
    await vi.advanceTimersByTimeAsync(60_000);
    expect(readCinemaSubmissionUpload("s1")?.failure).toEqual({
      key: "cinema:errors.videoUploadTimedOut",
    });
  });

  it("stops the stall clock once the upload settles or is cancelled", async () => {
    vi.useFakeTimers();
    const finishedUpload = await startLive("s1");
    finishedUpload.emit("success");
    const cancelledUpload = await startLive("s2");
    cancelCinemaSubmissionUpload("s2");
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(readCinemaSubmissionUpload("s1")?.phase).toBe("finished");
    expect(readCinemaSubmissionUpload("s2")?.phase).toBe("cancelled");
    expect(finishedUpload.abort).not.toHaveBeenCalled();
    expect(cancelledUpload.abort).toHaveBeenCalledTimes(1);
  });
});

describe("cinema submission uploads (sign-out clear)", () => {
  it("aborts an active upload and ignores its late events", async () => {
    const fakeUpload = await startLive("s1");
    fakeUpload.emit("progress", 30);
    clearCinemaSubmissionUploads();
    expect(fakeUpload.abort).toHaveBeenCalledTimes(1);
    fakeUpload.emit("success");
    expect(readCinemaSubmissionUpload("s1")).toBeNull();
  });

  it("empties the store and the finished list", async () => {
    const finishedUpload = await startLive("s1");
    finishedUpload.emit("success");
    await startLive("s2");
    expect(finishedCinemaSubmissionUploadIds().has("s1")).toBe(true);
    clearCinemaSubmissionUploads();
    expect(readCinemaSubmissionUpload("s1")).toBeNull();
    expect(readCinemaSubmissionUpload("s2")).toBeNull();
    expect(hasActiveCinemaSubmissionUpload()).toBe(false);
    expect(finishedCinemaSubmissionUploadIds().size).toBe(0);
  });

  it("leaves no beforeunload prompt behind", async () => {
    const removeSpy = vi.spyOn(window, "removeEventListener");
    await startLive("s1");
    expect(beforeUnloadIsPrevented()).toBe(true);
    clearCinemaSubmissionUploads();
    expect(beforeUnloadIsPrevented()).toBe(false);
    expect(
      removeSpy.mock.calls.filter(
        ([eventName]) => eventName === "beforeunload",
      ),
    ).toHaveLength(1);
  });

  it("tells the pages and keeps going when one upload fails to stop", async () => {
    const firstUpload = await startLive("s1");
    const secondUpload = await startLive("s2");
    firstUpload.abort.mockImplementation(() => {
      throw new Error("abort refused");
    });
    const listener = vi.fn();
    const unsubscribe = subscribeCinemaSubmissionUploads(listener);
    expect(() => clearCinemaSubmissionUploads()).not.toThrow();
    expect(secondUpload.abort).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalled();
    expect(hasActiveCinemaSubmissionUpload()).toBe(false);
    unsubscribe();
  });

  it("does nothing harmful with no upload in the store", () => {
    expect(() => clearCinemaSubmissionUploads()).not.toThrow();
    expect(beforeUnloadIsPrevented()).toBe(false);
  });
});

describe("cinema submission uploads (demo)", () => {
  it("uploads in demo without a request or the uploader", async () => {
    vi.useFakeTimers();
    startCinemaSubmissionUpload({
      submissionId: "d1",
      file: smallFile,
      isDemoMode: true,
    });
    await vi.advanceTimersByTimeAsync(750);
    expect(readCinemaSubmissionUpload("d1")).toMatchObject({
      phase: "uploading",
      percent: 50,
    });
    await vi.advanceTimersByTimeAsync(750);
    expect(readCinemaSubmissionUpload("d1")?.phase).toBe("finished");
    expect(createUpload).not.toHaveBeenCalled();
    expect(createCinemaSubmissionVideoUpload).not.toHaveBeenCalled();
  });
});
