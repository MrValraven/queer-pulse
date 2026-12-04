import { UploadTransferError } from "../../../shared/upload/uploadTransfer";
import { transferToPresignedUrl } from "../../../shared/upload/xhrUploadTransfer";
import { CINEMA_LIMITS } from "../../cinema/api/cinema.types";
import { requestUpload } from "../../members/api/uploads.api";
import type { CinemaCaptionsUploadContentType } from "../../members/api/uploads.api";

/** The one content type the `cinema-captions` upload kind accepts. */
export const CINEMA_CAPTION_FILE_TYPE: CinemaCaptionsUploadContentType =
  "text/vtt";

export type CinemaCaptionFileProblem = "wrongType" | "tooLarge" | "notWebvtt";

const WEBVTT_SIGNATURE = "WEBVTT";
const UTF8_BOM = [0xef, 0xbb, 0xbf];
const DEMO_DELAY_MS = 300;

function hasVttName(file: File): boolean {
  return file.name.toLowerCase().endsWith(".vtt");
}

/** Reads the first bytes of a Blob. Jsdom's `Blob.arrayBuffer` can be absent,
 *  so this falls back to a FileReader. */
function readHead(file: File, byteCount: number): Promise<Uint8Array> {
  const head = file.slice(0, byteCount);
  if (typeof head.arrayBuffer === "function") {
    return head.arrayBuffer().then((buffer) => new Uint8Array(buffer));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.onerror = () =>
      reject(reader.error ?? new Error("Caption file could not be read"));
    reader.readAsArrayBuffer(head);
  });
}

/**
 * What is wrong with a caption file before it is uploaded, or null. The type
 * is `text/vtt`, or a `.vtt` name with an empty type (browsers often leave a
 * `.vtt` untyped); the size is at most `captionsMaxBytes`; the first six bytes
 * after an optional UTF-8 BOM read `WEBVTT`.
 */
export async function readCinemaCaptionFileProblem(
  file: File,
): Promise<CinemaCaptionFileProblem | null> {
  const hasAcceptedType =
    file.type === CINEMA_CAPTION_FILE_TYPE ||
    (file.type === "" && hasVttName(file));
  if (!hasAcceptedType) return "wrongType";
  if (file.size > CINEMA_LIMITS.captionsMaxBytes) return "tooLarge";
  const head = await readHead(file, UTF8_BOM.length + WEBVTT_SIGNATURE.length);
  const hasBom = UTF8_BOM.every((byte, index) => head[index] === byte);
  const signatureBytes = hasBom ? head.slice(UTF8_BOM.length) : head;
  const signature = String.fromCharCode(
    ...signatureBytes.slice(0, WEBVTT_SIGNATURE.length),
  );
  return signature === WEBVTT_SIGNATURE ? null : "notWebvtt";
}

/**
 * The caption PUT's failure as the console reads it. A storage refusal is an
 * Error with a numeric `status` (`cinemaFailureCopyOf` names it by status).
 * A lost connection or a stall rejects with the `UploadTransferError` itself,
 * so `isUploadTransferTimedOut` can name a stall.
 */
function captionPutErrorOf(error: unknown): unknown {
  if (!(error instanceof UploadTransferError)) return error;
  if (error.reason !== "rejected") return error;
  return Object.assign(
    new Error("Caption file upload failed", { cause: error }),
    { status: error.status ?? 0 },
  );
}

/**
 * Stores the caption file and resolves with its storage key. Live presigns
 * `cinema-captions` and PUTs the bytes through the shared Upload transfer
 * (`transferToPresignedUrl`: no cookies go to storage, and a PUT that stalls
 * for `UPLOAD_STALL_TIMEOUT_MS` fails as `timeout`). There is no
 * `confirmUpload` call: the track endpoint checks the `WEBVTT` header itself.
 * Demo mode returns a made-up key after 300 ms.
 */
export async function uploadCinemaCaptionFile(
  file: File,
  demoMode: boolean,
): Promise<string> {
  if (demoMode) {
    await new Promise<void>((resolve) => setTimeout(resolve, DEMO_DELAY_MS));
    return `demo-captions/${crypto.randomUUID()}.vtt`;
  }
  const { uploadUrl, key } = await requestUpload(
    "cinema-captions",
    CINEMA_CAPTION_FILE_TYPE,
    file.size,
  );
  try {
    await transferToPresignedUrl(uploadUrl, file, {
      contentType: CINEMA_CAPTION_FILE_TYPE,
    });
  } catch (error) {
    throw captionPutErrorOf(error);
  }
  return key;
}
