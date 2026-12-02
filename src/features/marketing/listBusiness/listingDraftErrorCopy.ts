import { ApiError } from "../../../shared/api/client";
import {
  apiErrorCode,
  causeErrorKey,
  type CauseErrorCopy,
} from "../../../shared/api/causeErrorKey";

/**
 * The machine codes the listing-draft routes refuse with
 * (queerpulse-backend `listing-drafts/listing-drafts.constants.ts`):
 *  - `LISTING_DRAFT_LIMIT_REACHED` (409): a NEW draft when the member already
 *    keeps the most drafts allowed; the body carries `maxDrafts`.
 *  - `LISTING_DRAFT_PAYLOAD_TOO_LARGE` (400): a save past the size cap; the
 *    body carries `maxBytes`.
 *  - `LISTING_DRAFT_NOT_FOUND` (404): a draft that was sent or deleted.
 */
export const LISTING_DRAFT_REFUSAL_CODE = {
  limitReached: "LISTING_DRAFT_LIMIT_REACHED",
  payloadTooLarge: "LISTING_DRAFT_PAYLOAD_TOO_LARGE",
  notFound: "LISTING_DRAFT_NOT_FOUND",
} as const;

/** A whole-number extra on the refusal body, or null when it is missing. */
function numberExtra(error: unknown, field: string): number | null {
  if (!(error instanceof ApiError)) return null;
  const body = error.data;
  if (typeof body !== "object" || body === null) return null;
  const value = (body as Record<string, unknown>)[field];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/**
 * The cause line for a failed listing-draft call (save, open, delete). Each
 * draft refusal reads its own line; every other failure falls through to the
 * shared lines in `causeErrorKey` (offline, signed out, restricted, rate
 * limited, server fault).
 */
export function listingDraftCause(error: unknown): CauseErrorCopy {
  const code = apiErrorCode(error);
  if (code === LISTING_DRAFT_REFUSAL_CODE.limitReached) {
    const maxDrafts = numberExtra(error, "maxDrafts");
    if (maxDrafts !== null) {
      return {
        key: "marketing:listBusiness.saveLater.cause.limitReached",
        values: { maxDrafts },
      };
    }
  }
  if (code === LISTING_DRAFT_REFUSAL_CODE.payloadTooLarge) {
    return { key: "marketing:listBusiness.saveLater.cause.tooLarge" };
  }
  if (code === LISTING_DRAFT_REFUSAL_CODE.notFound) {
    return { key: "marketing:listBusiness.drafts.gone" };
  }
  return causeErrorKey(error);
}
