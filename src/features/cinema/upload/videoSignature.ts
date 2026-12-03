/**
 * The leading bytes of a chosen film file, checked on the device. The browser
 * types a file from its name alone, so a renamed file of another kind would
 * otherwise pass and fail only after a full upload. The list is generous on
 * purpose: refusing a real film costs more than letting an odd file reach the
 * video service, which still refuses what it cannot read.
 */

/** Enough leading bytes for every check below (the M2TS check reads byte 196). */
export const VIDEO_SIGNATURE_READ_BYTES = 512;

/** What the leading bytes say about a file; "unreadable" when the read failed. */
export type VideoSignatureVerdict = "video" | "not_video" | "unreadable";

/** One MPEG transport stream packet; each packet starts with the sync byte. */
const TRANSPORT_STREAM_PACKET_BYTES = 188;
/** An M2TS packet carries a 4 byte timestamp ahead of each 188 byte packet,
 *  so its sync bytes sit at 4, 196 and on. */
const M2TS_TIMESTAMP_BYTES = 4;
const M2TS_PACKET_BYTES = M2TS_TIMESTAMP_BYTES + TRANSPORT_STREAM_PACKET_BYTES;
const TRANSPORT_STREAM_SYNC_BYTE = 0x47;

/** Box names an ISO BMFF or QuickTime file (mp4, m4v, mov, 3gp, 3g2) can open
 *  with, read at bytes 4 to 7 after the first box's size. */
const ISO_MEDIA_FIRST_BOXES: ReadonlySet<string> = new Set([
  "ftyp",
  "moov",
  "mdat",
  "wide",
  "free",
  "skip",
  "pnot",
]);
const ISO_MEDIA_BOX_NAME_OFFSET = 4;
const ISO_MEDIA_BOX_NAME_LENGTH = 4;

const MATROSKA_MAGIC = [0x1a, 0x45, 0xdf, 0xa3];
const MPEG_PACK_HEADER = [0x00, 0x00, 0x01, 0xba];
const MPEG_SEQUENCE_HEADER = [0x00, 0x00, 0x01, 0xb3];
const MXF_MAGIC = [0x06, 0x0e, 0x2b, 0x34];
const ASF_MAGIC = [0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11];
const AVI_FORM_OFFSET = 8;

/** Whether `expected` sits in `bytes` starting at `offset`. */
function hasBytesAt(
  bytes: Uint8Array,
  offset: number,
  expected: readonly number[],
): boolean {
  if (bytes.length < offset + expected.length) return false;
  return expected.every(
    (expectedByte, byteIndex) => bytes[offset + byteIndex] === expectedByte,
  );
}

/** Whether the ASCII text `expected` sits in `bytes` starting at `offset`. */
function hasAsciiAt(
  bytes: Uint8Array,
  offset: number,
  expected: string,
): boolean {
  const codes = Array.from(expected, (character) => character.charCodeAt(0));
  return hasBytesAt(bytes, offset, codes);
}

function isIsoMediaFile(bytes: Uint8Array): boolean {
  const nameEnd = ISO_MEDIA_BOX_NAME_OFFSET + ISO_MEDIA_BOX_NAME_LENGTH;
  if (bytes.length < nameEnd) return false;
  const boxName = String.fromCharCode(
    ...bytes.subarray(ISO_MEDIA_BOX_NAME_OFFSET, nameEnd),
  );
  return ISO_MEDIA_FIRST_BOXES.has(boxName);
}

/** A transport stream: a sync byte at 0 and, when the file reaches that far,
 *  at the start of the second packet too. */
function isTransportStream(bytes: Uint8Array): boolean {
  if (bytes[0] !== TRANSPORT_STREAM_SYNC_BYTE) return false;
  if (bytes.length <= TRANSPORT_STREAM_PACKET_BYTES) return true;
  return bytes[TRANSPORT_STREAM_PACKET_BYTES] === TRANSPORT_STREAM_SYNC_BYTE;
}

/** An M2TS stream: sync bytes after the first two packets' timestamps. */
function isM2tsStream(bytes: Uint8Array): boolean {
  return (
    bytes[M2TS_TIMESTAMP_BYTES] === TRANSPORT_STREAM_SYNC_BYTE &&
    bytes[M2TS_TIMESTAMP_BYTES + M2TS_PACKET_BYTES] ===
      TRANSPORT_STREAM_SYNC_BYTE
  );
}

/**
 * Whether a file's leading bytes are a known video container: ISO BMFF or
 * QuickTime, Matroska or WebM, AVI, MPEG transport stream or M2TS, MPEG
 * program or elementary stream, MXF, FLV, ASF or WMV, or Ogg. Pure, so it
 * runs on the bytes alone.
 */
export function videoSignatureMatches(bytes: Uint8Array): boolean {
  if (bytes.length === 0) return false;
  return (
    isIsoMediaFile(bytes) ||
    hasBytesAt(bytes, 0, MATROSKA_MAGIC) ||
    (hasAsciiAt(bytes, 0, "RIFF") &&
      hasAsciiAt(bytes, AVI_FORM_OFFSET, "AVI ")) ||
    isTransportStream(bytes) ||
    isM2tsStream(bytes) ||
    hasBytesAt(bytes, 0, MPEG_PACK_HEADER) ||
    hasBytesAt(bytes, 0, MPEG_SEQUENCE_HEADER) ||
    hasBytesAt(bytes, 0, MXF_MAGIC) ||
    hasAsciiAt(bytes, 0, "FLV") ||
    hasBytesAt(bytes, 0, ASF_MAGIC) ||
    hasAsciiAt(bytes, 0, "OggS")
  );
}

/**
 * Reads only the first `VIDEO_SIGNATURE_READ_BYTES` of a file and says whether
 * they are a video container. Never rejects: a failed read is "unreadable",
 * which callers let through so a read glitch never blocks a real film.
 */
export async function readVideoSignature(
  file: Blob,
): Promise<VideoSignatureVerdict> {
  try {
    const buffer = await file
      .slice(0, VIDEO_SIGNATURE_READ_BYTES)
      .arrayBuffer();
    return videoSignatureMatches(new Uint8Array(buffer))
      ? "video"
      : "not_video";
  } catch {
    return "unreadable";
  }
}
