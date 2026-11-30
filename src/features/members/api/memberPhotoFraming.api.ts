import { ApiError, apiPatch } from "../../../shared/api/client";
import type { PhotoFraming } from "../../../shared/contracts/contracts";

export interface UpdateMemberPhotoFramingDto {
  /** The photo the member framed, compared on the server against the stored
   *  avatar so a save for a replaced photo is refused. Never stored. */
  avatarUrl: string;
  framing: PhotoFraming;
}

export interface MemberPhotoFramingResponse {
  photoFraming: PhotoFraming;
}

function isFiniteNumber(value: unknown): boolean {
  return typeof value === "number" && Number.isFinite(value);
}

/** Throws unless `photoFraming` carries three finite numbers, so a malformed
 *  200 never reaches the session store. */
function validateMemberPhotoFramingResponse(
  data: unknown,
): MemberPhotoFramingResponse {
  const photoFraming = (
    data as {
      photoFraming?: Partial<Record<keyof PhotoFraming, unknown>>;
    } | null
  )?.photoFraming;
  if (
    !photoFraming ||
    !isFiniteNumber(photoFraming.focusX) ||
    !isFiniteNumber(photoFraming.focusY) ||
    !isFiniteNumber(photoFraming.zoom)
  ) {
    throw new Error(
      "The photo-framing response had no photoFraming with three finite numbers.",
    );
  }
  return data as MemberPhotoFramingResponse;
}

/** `PATCH /profiles/me/photo-framing`. The signed-in member repositions their
 *  own photo; answers the stored, normalized framing. */
export const updateMemberPhotoFraming = (
  body: UpdateMemberPhotoFramingDto,
): Promise<MemberPhotoFramingResponse> =>
  apiPatch<MemberPhotoFramingResponse>(
    "/profiles/me/photo-framing",
    body,
    undefined,
    validateMemberPhotoFramingResponse,
  );

/** The cause a failed reposition save is named after. */
export type MemberPhotoFramingErrorReason =
  | "noPhoto"
  | "photoChanged"
  | "notYours"
  | "notFound"
  | "invalid"
  | "signedOut"
  | "rateLimited"
  | "offline"
  | "unreachable"
  | "server"
  | "refused";

export interface MemberPhotoFramingError {
  reason: MemberPhotoFramingErrorReason;
  /** The HTTP status, or null when no response arrived. */
  status: number | null;
}

/** Catalog key of the copy naming each reason. */
export const MEMBER_PHOTO_FRAMING_ERROR_KEYS: Record<
  MemberPhotoFramingErrorReason,
  string
> = {
  noPhoto: "members:directory.preview.reposition.error.noPhoto",
  photoChanged: "members:directory.preview.reposition.error.photoChanged",
  notYours: "members:directory.preview.reposition.error.notYours",
  notFound: "members:directory.preview.reposition.error.notFound",
  invalid: "members:directory.preview.reposition.error.invalid",
  signedOut: "members:directory.preview.reposition.error.signedOut",
  rateLimited: "members:directory.preview.reposition.error.rateLimited",
  offline: "members:directory.preview.reposition.error.offline",
  unreachable: "members:directory.preview.reposition.error.unreachable",
  server: "members:directory.preview.reposition.error.server",
  refused: "members:directory.preview.reposition.error.refused",
};

function reasonForStatus(error: ApiError): MemberPhotoFramingErrorReason {
  const errorCode = (error.data as { code?: unknown } | null)?.code;
  switch (error.status) {
    case 401:
      return "signedOut";
    case 403:
      return errorCode === "UPLOAD_NOT_YOURS" ? "notYours" : "refused";
    case 404:
      return "notFound";
    case 408:
      return "unreachable";
    case 429:
      return "rateLimited";
    case 409:
      if (errorCode === "PHOTO_FRAMING_NO_PHOTO") return "noPhoto";
      if (errorCode === "PHOTO_FRAMING_PHOTO_CHANGED") return "photoChanged";
      return "refused";
    case 400:
      return "invalid";
    case 422:
      // The client's response validator rejected a malformed 200: the server
      // did save, so this is a server fault and not a refused request.
      return "server";
    default:
      return error.status >= 500 ? "server" : "refused";
  }
}

/** Names the cause of a failed reposition save: offline first, then a missing
 *  response, then the HTTP status and the backend's `code`. */
export function memberPhotoFramingErrorOf(
  error: unknown,
  options?: { isOffline?: boolean },
): MemberPhotoFramingError {
  const isOffline =
    options?.isOffline ??
    (typeof navigator !== "undefined" && navigator.onLine === false);
  const status = error instanceof ApiError ? error.status : null;
  if (isOffline) return { reason: "offline", status };
  if (!(error instanceof ApiError)) return { reason: "unreachable", status };
  return { reason: reasonForStatus(error), status };
}
