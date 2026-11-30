import { apiPost } from "../../../shared/api/client";
import type { CropRect } from "../../../shared/components/ui/cropGeometry";

/** Image content types the upload endpoints accept. */
export type UploadContentType =
  "image/jpeg" | "image/png" | "image/webp" | "image/gif";

/** Document content types the `message-document` upload kind accepts
 *  (PRD-226): PDFs, spreadsheets, and plain text. Never video or voice;
 *  audio only through the `studio_audio` kind. Mirrors the backend's
 *  `DOCUMENT_UPLOAD_TYPES` (`queerpulse-backend/src/storage/
 *  upload-content-types.ts`). */
export type DocumentContentType =
  | "application/pdf"
  | "text/plain"
  | "text/csv"
  | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/** Which surface an upload belongs to — drives per-kind size/dimension limits. */
export type UploadKind =
  | "avatar"
  | "work-image"
  | "story-cover"
  | "persona-cover"
  | "gathering-photo"
  | "group-avatar"
  | "listing-photo"
  | "listing-cover"
  | "listing-menu"
  | "community-cover"
  | "community-avatar"
  | "event-cover"
  | "message-image"
  | "message-document"
  | "sticker"
  | "studio_audio"
  | "vj_clip"
  | "vj_thumbnail"
  | "vj_preview"
  | "cinema-poster"
  | "cinema-captions";

/** Audio content types, accepted by the `studio_audio` kind only (Studio v1). */
export type StudioAudioUploadContentType = "audio/mpeg" | "audio/mp4";

/** VJ clip content types, accepted by the `vj_clip` kind only (admin VJ library). */
export type VjClipUploadContentType = "video/mp4" | "video/webm" | "image/gif";

/** VJ preview content types, accepted by the `vj_preview` kind only (the browser-recorded clip preview). */
export type VjPreviewUploadContentType = "video/webm" | "video/mp4";

/** Caption file content type, accepted by the `cinema-captions` kind only (Cinema staff captions). */
export type CinemaCaptionsUploadContentType = "text/vtt";

/**
 * ============================================================================
 * BACKEND PRESIGN CONTRACT — implemented by the NestJS team, documented here.
 * ============================================================================
 *
 * `POST /uploads/presign` (generalizes the old per-kind `/uploads/avatar` and
 * `/uploads/work-image` into one endpoint with a `kind` field).
 *
 * Request body — `PresignRequest`:
 *   { kind, contentType, byteSize }
 *   - `byteSize` lets the server reject an over-cap upload BEFORE handing out a
 *     signature (the client mirrors the same caps in `uploadProcessing.ts`).
 *
 * Response — `PresignedUpload` (Variant A, signed PUT — what this client does):
 *   { uploadUrl, key, expiresIn? }
 *   - `uploadUrl`: short-lived (≤5 min) presigned URL to `PUT` the bytes to,
 *     direct-to-storage. No cookies/CSRF — the signature authorizes it.
 *   - `key`: the storage key the object was written under (e.g.
 *     `avatars/<id>.webp`). The bucket is private with no public URL, so this
 *     key — not a fetchable URL — is what we persist, sending it back verbatim
 *     as the value of the domain field (`avatarUrl`, `imageUrl`,
 *     `coverImageUrl`, ...). The backend resolves it to `GET /files/<key>` when
 *     it builds responses that include the image.
 *
 *   (Variant B — S3/GCS POST-policy form-post — would add a `fields` map and
 *   require `useUploadImage` to switch the PUT to a multipart POST that appends
 *   `fields` then `file` last. Not implemented here; add `fields?` below and
 *   branch in the hook if the backend chooses it.)
 *
 * SERVER RESPONSIBILITIES (authoritative — the client only mirrors what it can):
 *   1. Reject `byteSize` over the per-kind cap; verify MAGIC BYTES, not just the
 *      declared `contentType` (a client can lie); short single-use TTL.
 *   2. Virus / malware scan the received object; `GET /files/<key>` must not
 *      serve it until the scan passes (pending state or scan-then-promote).
 *   3. EXIF / metadata strip — SAFETY-CRITICAL. Strip ALL metadata (GPS,
 *      capture time, device IDs, embedded thumbnails) by re-encoding pixels, for
 *      EVERY kind including avatars. This is the authoritative defence against
 *      the geolocation-outing risk; the client-side strip in `uploadProcessing`
 *      is only best-effort defence-in-depth.
 *   4. Resize / re-encode per kind to WebP/AVIF with a JPEG fallback. Targets:
 *      (The client now sends WebP already — `stripMetadata` re-encodes every
 *      non-GIF upload to `image/webp` wherever the browser can encode it, and
 *      `contentType` below is read off the processed blob, so the declared type
 *      is `image/webp` for almost every upload regardless of what the member
 *      picked. A server re-encode must not assume JPEG input.)
 *      avatar ≥1024², but the full-bleed COVER + LISTING heroes need ~2560px on
 *      the long edge — they paint edge-to-edge and a lower cap renders a visibly
 *      soft banner — and `persona-cover` needs ~3200px, since a persona banner
 *      spans the WHOLE viewport with nothing inset around it (~3800 device px
 *      on a 2× display at a wide window). NOTE: avatars are displayed in a
 *      ~430px-tall profile hero, so on a 2×/3× retina screen they need
 *      ~860-1290px — do NOT cap the server avatar resize below ~1024² or the
 *      hero renders soft. (The client already downscales each kind to its
 *      longest-edge cap — 1600px for most, 2560px for cover/listing, 3200px
 *      for the persona banner — so this server step only re-crops/formats;
 *      keep each kind's server target at or above the matching client cap.)
 *   5. Private-by-default bucket; presign grants write to a single key only.
 *
 *   NOTE: `listing-photo` is a new kind (added 2026-07-30) — same presign flow,
 *   EXIF strip, virus scan, and private bucket as the others; cap 7 MB, min
 *   1200×600. Resize target: ~2560px wide WebP/AVIF (full-bleed hero — match
 *   the client cover/listing cap so the banner stays crisp).
 */
export interface PresignRequest {
  kind: UploadKind;
  contentType:
    | UploadContentType
    | DocumentContentType
    | StudioAudioUploadContentType
    | VjClipUploadContentType
    | CinemaCaptionsUploadContentType;
  /** Byte size of the file being uploaded, so the server can reject over-cap early. */
  byteSize: number;
  /** The persona a persona-scoped kind (`studio_audio`) belongs to, so its key
   *  is scoped to the persona. */
  subprofileId?: string;
}

/** Response from `POST /uploads/presign`. */
export interface PresignedUpload {
  /** Short-lived presigned URL to `PUT` the raw bytes to (direct-to-storage). */
  uploadUrl: string;
  /**
   * Storage key the object was (will be) written under. Not a fetchable URL —
   * the bucket is private. We persist this verbatim once the PUT succeeds; the
   * backend resolves it to `GET /files/<key>` when it builds responses.
   */
  key: string;
  /** Seconds until `uploadUrl` expires, if the backend reports it. */
  expiresIn?: number;
}

/**
 * Request a presigned upload for `kind`. `POST /uploads/presign`.
 * The request is sent through `apiPost`, which attaches CSRF + `credentials:
 * "include"` — correct for this first-party authorized call.
 */
export const requestUpload = (
  kind: UploadKind,
  contentType:
    | UploadContentType
    | DocumentContentType
    | StudioAudioUploadContentType
    | VjClipUploadContentType
    | CinemaCaptionsUploadContentType,
  byteSize: number,
  subprofileId?: string,
) =>
  apiPost<PresignedUpload>("/uploads/presign", {
    kind,
    contentType,
    byteSize,
    ...(subprofileId ? { subprofileId } : {}),
  } satisfies PresignRequest);

/**
 * Ask the server to check an upload's stored bytes once its storage `PUT`
 * resolved. `POST /uploads/confirm`, `204` when the object is servable.
 *
 * The presigned PUT goes straight to the bucket, so the server checks the
 * bytes here before the key is attached anywhere (SEC-43). It refuses with
 * a machine `code` that `causeErrorKey` names on its own:
 *  - `UPLOAD_HAS_LOCATION_DATA` (422): a JPEG still carries GPS EXIF;
 *  - `UPLOAD_CONTENT_MISMATCH` (422): the bytes are not the declared type;
 *  - `UPLOAD_NOT_FOUND` (404): nothing was stored under the key;
 *  - `UPLOAD_CHECK_UNAVAILABLE` (503): the check could not run just now;
 *  - `UPLOAD_KEY_NOT_CONFIRMABLE` (400): the key names no member upload;
 *  - `UPLOAD_NOT_YOURS` (403): the caller may not presign this key.
 * Member keys, Studio audio keys (`studioAudioUpload`, any persona owner who
 * passes the Studio presign checks) and VJ keys (`vjUpload`,
 * `vjPreviewUpload`, an Admin or a `vj_operator`) are all confirmable; the
 * server checks MP3 and M4A audio and MP4, WebM, GIF and WebP media by their
 * leading bytes.
 * Live mode only: a demo upload never reaches storage, so a demo caller skips
 * it.
 */
export async function confirmUpload(key: string): Promise<void> {
  await apiPost<void>("/uploads/confirm", { key });
}

/**
 * Persist the reframe crop chosen for an already-uploaded image, keyed by its
 * storage `key`. `POST /uploads/crop`, `204` on success. Best-effort from the
 * caller's point of view: `useUploadImage` calls this after the upload PUT
 * already resolved and never lets a failure here block or reject the upload
 * result — see the retry-once-then-swallow handling there.
 */
export async function saveCrop(key: string, crop: CropRect): Promise<void> {
  await apiPost<void>("/uploads/crop", { key, crop });
}
