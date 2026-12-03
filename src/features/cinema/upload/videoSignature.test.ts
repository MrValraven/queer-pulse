import { describe, expect, it } from "vitest";
import {
  readVideoSignature,
  VIDEO_SIGNATURE_READ_BYTES,
  videoSignatureMatches,
} from "./videoSignature";

/** A buffer of `length` zero bytes with each `[offset, bytes]` written in. */
function bytesWith(
  length: number,
  ...parts: [offset: number, bytes: readonly number[] | string][]
): Uint8Array {
  const buffer = new Uint8Array(length);
  for (const [offset, bytes] of parts) {
    const values =
      typeof bytes === "string"
        ? Array.from(bytes, (character) => character.charCodeAt(0))
        : bytes;
    buffer.set(values, offset);
  }
  return buffer;
}

const TRANSPORT_STREAM_SYNC_BYTE = 0x47;

describe("videoSignatureMatches", () => {
  it.each([
    ["MP4 (ftyp)", bytesWith(32, [0, [0, 0, 0, 0x18]], [4, "ftypisom"])],
    ["QuickTime MOV (ftyp qt)", bytesWith(32, [4, "ftypqt  "])],
    ["QuickTime MOV (moov first)", bytesWith(32, [4, "moov"])],
    ["QuickTime MOV (mdat first)", bytesWith(32, [4, "mdat"])],
    ["QuickTime MOV (wide first)", bytesWith(32, [4, "wide"])],
    ["QuickTime MOV (free first)", bytesWith(32, [4, "free"])],
    ["QuickTime MOV (skip first)", bytesWith(32, [4, "skip"])],
    ["QuickTime MOV (pnot first)", bytesWith(32, [4, "pnot"])],
    ["3GP", bytesWith(32, [4, "ftyp3gp5"])],
    ["Matroska or WebM", bytesWith(32, [0, [0x1a, 0x45, 0xdf, 0xa3]])],
    ["AVI", bytesWith(32, [0, "RIFF"], [8, "AVI "])],
    [
      "MPEG transport stream",
      bytesWith(
        VIDEO_SIGNATURE_READ_BYTES,
        [0, [TRANSPORT_STREAM_SYNC_BYTE]],
        [188, [TRANSPORT_STREAM_SYNC_BYTE]],
      ),
    ],
    [
      "a transport stream shorter than one packet",
      bytesWith(100, [0, [TRANSPORT_STREAM_SYNC_BYTE]]),
    ],
    [
      "M2TS",
      bytesWith(
        VIDEO_SIGNATURE_READ_BYTES,
        [4, [TRANSPORT_STREAM_SYNC_BYTE]],
        [196, [TRANSPORT_STREAM_SYNC_BYTE]],
      ),
    ],
    ["MPEG program stream", bytesWith(32, [0, [0x00, 0x00, 0x01, 0xba]])],
    ["MPEG elementary stream", bytesWith(32, [0, [0x00, 0x00, 0x01, 0xb3]])],
    ["MXF", bytesWith(32, [0, [0x06, 0x0e, 0x2b, 0x34]])],
    ["FLV", bytesWith(32, [0, "FLV"], [3, [0x01]])],
    [
      "ASF or WMV",
      bytesWith(32, [0, [0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11]]),
    ],
    ["Ogg", bytesWith(32, [0, "OggS"])],
  ])("accepts %s", (_format, bytes) => {
    expect(videoSignatureMatches(bytes)).toBe(true);
  });

  it.each([
    ["a Windows executable", bytesWith(64, [0, "MZ"], [2, [0x90, 0x00]])],
    ["a PDF", bytesWith(64, [0, "%PDF-1.7"])],
    [
      "a PNG",
      bytesWith(64, [0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]]),
    ],
    ["a ZIP", bytesWith(64, [0, [0x50, 0x4b, 0x03, 0x04]])],
    [
      "plain text",
      new TextEncoder().encode("hello, this is a text file renamed .mp4\n"),
    ],
    [
      "a transport stream sync byte with no second packet",
      bytesWith(
        VIDEO_SIGNATURE_READ_BYTES,
        [0, [TRANSPORT_STREAM_SYNC_BYTE]],
        [188, [0x00]],
      ),
    ],
    ["RIFF audio (WAVE)", bytesWith(32, [0, "RIFF"], [8, "WAVE"])],
    ["an empty buffer", new Uint8Array(0)],
  ])("refuses %s", (_format, bytes) => {
    expect(videoSignatureMatches(bytes)).toBe(false);
  });
});

/** A Blob stand-in whose leading slice reads as `bytes`, or throws. */
function blobReading(bytes: Uint8Array | Error): {
  blob: Blob;
  sliceEnds: number[];
} {
  const sliceEnds: number[] = [];
  const blob = {
    slice: (_start: number, end: number) => {
      sliceEnds.push(end);
      return {
        arrayBuffer: () =>
          bytes instanceof Error
            ? Promise.reject(bytes)
            : Promise.resolve(bytes.slice().buffer),
      };
    },
  } as unknown as Blob;
  return { blob, sliceEnds };
}

describe("readVideoSignature", () => {
  it("reads only the leading bytes", async () => {
    const { blob, sliceEnds } = blobReading(bytesWith(32, [4, "ftypisom"]));
    expect(await readVideoSignature(blob)).toBe("video");
    expect(sliceEnds).toEqual([VIDEO_SIGNATURE_READ_BYTES]);
  });

  it("says not_video for bytes of another kind", async () => {
    const { blob } = blobReading(bytesWith(64, [0, "MZ"]));
    expect(await readVideoSignature(blob)).toBe("not_video");
  });

  it("says unreadable when the read fails", async () => {
    const { blob } = blobReading(new Error("NotReadableError"));
    expect(await readVideoSignature(blob)).toBe("unreadable");
  });
});
