import { beforeEach, describe, expect, it, vi } from "vitest";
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

describe("uploadCinemaCaptionFile", () => {
  beforeEach(() => {
    requestUpload.mockReset();
    vi.unstubAllGlobals();
  });

  it("presigns the cinema-captions kind and PUTs the bytes without cookies", async () => {
    requestUpload.mockResolvedValue({
      uploadUrl: "https://bucket.example/put",
      key: "cinema-captions/abc.vtt",
    });
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    const file = vttFile("WEBVTT\n");
    await expect(uploadCinemaCaptionFile(file, false)).resolves.toBe(
      "cinema-captions/abc.vtt",
    );
    expect(requestUpload).toHaveBeenCalledWith(
      "cinema-captions",
      "text/vtt",
      file.size,
    );
    expect(fetchMock).toHaveBeenCalledWith("https://bucket.example/put", {
      method: "PUT",
      headers: { "Content-Type": "text/vtt" },
      body: file,
      credentials: "omit",
    });
  });

  it("throws the storage status when the PUT is refused", async () => {
    requestUpload.mockResolvedValue({
      uploadUrl: "https://b.example/p",
      key: "k",
    });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 403 }),
    );
    await expect(
      uploadCinemaCaptionFile(vttFile("WEBVTT\n"), false),
    ).rejects.toMatchObject({ status: 403 });
  });

  it("returns a demo key after 300 ms without a request", async () => {
    vi.useFakeTimers();
    const pending = uploadCinemaCaptionFile(vttFile("WEBVTT\n"), true);
    await vi.advanceTimersByTimeAsync(300);
    await expect(pending).resolves.toMatch(/^demo-captions\/.+\.vtt$/);
    expect(requestUpload).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
