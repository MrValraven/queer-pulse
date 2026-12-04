import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  UPLOAD_STALL_TIMEOUT_MS,
  UploadTransferError,
  isUploadTransferTimedOut,
} from "../../../shared/upload/uploadTransfer";
import {
  readCinemaCaptionFileProblem,
  uploadCinemaCaptionFile,
} from "./cinemaCaptionUpload";

const requestUpload = vi.fn();
vi.mock("../../members/api/uploads.api", () => ({
  requestUpload: (...args: unknown[]) => requestUpload(...args) as unknown,
}));

const vttFile = (content: string, name = "en.vtt", type = "text/vtt") =>
  new File([content], name, { type });

describe("readCinemaCaptionFileProblem", () => {
  it("accepts a WEBVTT file with a BOM", async () => {
    await expect(
      readCinemaCaptionFileProblem(vttFile("﻿WEBVTT\n\n")),
    ).resolves.toBeNull();
  });

  it("accepts a WEBVTT file without a BOM", async () => {
    await expect(
      readCinemaCaptionFileProblem(
        vttFile("WEBVTT\n\n00:00.000 --> 00:01.000\nHi"),
      ),
    ).resolves.toBeNull();
  });

  it("accepts a .vtt name with an empty type", async () => {
    await expect(
      readCinemaCaptionFileProblem(vttFile("WEBVTT\n", "pt.vtt", "")),
    ).resolves.toBeNull();
  });

  it("refuses a file that does not start with WEBVTT", async () => {
    await expect(
      readCinemaCaptionFileProblem(
        vttFile("1\n00:00:00,000 --> 00:00:01,000\n"),
      ),
    ).resolves.toBe("notWebvtt");
  });

  it("refuses a file over 2 MB", async () => {
    const file = vttFile("WEBVTT\n");
    Object.defineProperty(file, "size", { value: 2097153 });
    await expect(readCinemaCaptionFileProblem(file)).resolves.toBe("tooLarge");
  });

  it("accepts a file of exactly 2 MB", async () => {
    const file = vttFile("WEBVTT\n");
    Object.defineProperty(file, "size", { value: 2097152 });
    await expect(readCinemaCaptionFileProblem(file)).resolves.toBeNull();
  });

  it("refuses an SRT file", async () => {
    await expect(
      readCinemaCaptionFileProblem(
        vttFile("WEBVTT\n", "en.srt", "application/x-subrip"),
      ),
    ).resolves.toBe("wrongType");
  });

  it("refuses an untyped file that is not named .vtt", async () => {
    await expect(
      readCinemaCaptionFileProblem(vttFile("WEBVTT\n", "en.txt", "")),
    ).resolves.toBe("wrongType");
  });
});

type FakePutOutcome = { status: number } | "network" | "stall";

/** A stand-in XMLHttpRequest whose PUT answers with `outcome`; every request
 *  it builds is kept in `requests`. */
function fakeXhrClass(outcome: FakePutOutcome) {
  const requests: FakeXhr[] = [];
  class FakeXhr {
    status = 0;
    withCredentials = true;
    upload: { onprogress: ((event: ProgressEvent) => void) | null } = {
      onprogress: null,
    };
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    onabort: (() => void) | null = null;
    ontimeout: (() => void) | null = null;
    open = vi.fn();
    setRequestHeader = vi.fn();
    abort = vi.fn();
    send = vi.fn(() => {
      if (outcome === "stall") return;
      queueMicrotask(() => {
        if (outcome === "network") {
          this.onerror?.();
          return;
        }
        this.status = outcome.status;
        this.onload?.();
      });
    });
    constructor() {
      requests.push(this);
    }
  }
  return { FakeXhr, requests };
}

function presignAnswers(): void {
  requestUpload.mockResolvedValue({
    uploadUrl: "https://bucket.example/put",
    key: "cinema-captions/abc.vtt",
  });
}

function captionFailureOf(work: Promise<string>): Promise<unknown> {
  return work.then(
    () => null,
    (reason: unknown) => reason,
  );
}

describe("uploadCinemaCaptionFile", () => {
  beforeEach(() => {
    requestUpload.mockReset();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("presigns the cinema-captions kind and PUTs the bytes without cookies", async () => {
    presignAnswers();
    const { FakeXhr, requests } = fakeXhrClass({ status: 200 });
    vi.stubGlobal("XMLHttpRequest", FakeXhr);
    const file = vttFile("WEBVTT\n");
    await expect(uploadCinemaCaptionFile(file, false)).resolves.toBe(
      "cinema-captions/abc.vtt",
    );
    expect(requestUpload).toHaveBeenCalledWith(
      "cinema-captions",
      "text/vtt",
      file.size,
    );
    expect(requests).toHaveLength(1);
    const [request] = requests;
    expect(request?.open).toHaveBeenCalledWith(
      "PUT",
      "https://bucket.example/put",
    );
    expect(request?.setRequestHeader).toHaveBeenCalledWith(
      "Content-Type",
      "text/vtt",
    );
    expect(request?.send).toHaveBeenCalledWith(file);
    expect(request?.withCredentials).toBe(false);
  });

  it("throws the storage status when the PUT is refused", async () => {
    presignAnswers();
    vi.stubGlobal("XMLHttpRequest", fakeXhrClass({ status: 403 }).FakeXhr);
    const error = await captionFailureOf(
      uploadCinemaCaptionFile(vttFile("WEBVTT\n"), false),
    );
    expect(error).toBeInstanceOf(Error);
    expect(error).toMatchObject({
      message: "Caption file upload failed",
      status: 403,
    });
    expect(isUploadTransferTimedOut(error)).toBe(false);
  });

  it("rejects a PUT with no answer as a network transfer failure", async () => {
    presignAnswers();
    vi.stubGlobal("XMLHttpRequest", fakeXhrClass("network").FakeXhr);
    const error = await captionFailureOf(
      uploadCinemaCaptionFile(vttFile("WEBVTT\n"), false),
    );
    expect(error).toBeInstanceOf(UploadTransferError);
    expect(error).toMatchObject({ reason: "network", status: null });
  });

  it("fails a PUT that stalls for the transfer's stall timeout as a timeout", async () => {
    vi.useFakeTimers();
    presignAnswers();
    vi.stubGlobal("XMLHttpRequest", fakeXhrClass("stall").FakeXhr);
    const pending = captionFailureOf(
      uploadCinemaCaptionFile(vttFile("WEBVTT\n"), false),
    );
    await vi.advanceTimersByTimeAsync(UPLOAD_STALL_TIMEOUT_MS);
    const error = await pending;
    expect(error).toBeInstanceOf(UploadTransferError);
    expect(error).toMatchObject({ reason: "timeout" });
    expect(isUploadTransferTimedOut(error)).toBe(true);
  });

  it("returns a demo key after 300 ms without a request", async () => {
    vi.useFakeTimers();
    const { FakeXhr, requests } = fakeXhrClass({ status: 200 });
    vi.stubGlobal("XMLHttpRequest", FakeXhr);
    const pending = uploadCinemaCaptionFile(vttFile("WEBVTT\n"), true);
    await vi.advanceTimersByTimeAsync(300);
    await expect(pending).resolves.toMatch(/^demo-captions\/.+\.vtt$/);
    expect(requestUpload).not.toHaveBeenCalled();
    expect(requests).toHaveLength(0);
  });
});
