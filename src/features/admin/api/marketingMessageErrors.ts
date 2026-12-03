import {
  apiErrorCode,
  causeErrorKey,
  type CauseErrorCopy,
} from "../../../shared/api/causeErrorKey";
import { ApiError } from "../../../shared/api/client";
import type { TFunction } from "../../../shared/i18n/types";
import type { MarketingMessageErrorCode } from "./marketingMessages.api";

const errorCatalogKey = (code: MarketingMessageErrorCode): string =>
  `admin:marketingMessages.errors.${code}`;

/** Every marketing-message reason code mapped to the catalog line that names
 *  it. Anything else (a lost connection, a server fault, a refused role)
 *  falls back to the shared cause lines in `causeErrorKey`. */
export const MARKETING_MESSAGE_ERROR_KEY_BY_CODE = {
  marketing_message_title_required: errorCatalogKey(
    "marketing_message_title_required",
  ),
  marketing_message_title_too_long: errorCatalogKey(
    "marketing_message_title_too_long",
  ),
  marketing_message_note_too_long: errorCatalogKey(
    "marketing_message_note_too_long",
  ),
  marketing_message_text_required: errorCatalogKey(
    "marketing_message_text_required",
  ),
  marketing_message_text_too_long: errorCatalogKey(
    "marketing_message_text_too_long",
  ),
  marketing_message_not_found: errorCatalogKey("marketing_message_not_found"),
  marketing_message_order_mismatch: errorCatalogKey(
    "marketing_message_order_mismatch",
  ),
} satisfies Record<MarketingMessageErrorCode, string>;

/** The editor fields a refusal can point at. */
export type MarketingMessageErrorField =
  "title" | "usageNote" | "bodyEn" | "bodyPt";

const FIELD_BY_CODE: Partial<
  Record<MarketingMessageErrorCode, MarketingMessageErrorField>
> = {
  marketing_message_title_required: "title",
  marketing_message_title_too_long: "title",
  marketing_message_note_too_long: "usageNote",
};

const BODY_FIELDS: ReadonlySet<string> = new Set(["bodyEn", "bodyPt"]);

/**
 * The field a failed write points at, or `null` when it belongs above the
 * editor's actions. A text-too-long refusal names its body through the
 * response's `field`; the title and note codes point at their own field.
 */
export function marketingMessageErrorField(
  error: unknown,
): MarketingMessageErrorField | null {
  if (!(error instanceof ApiError)) return null;
  const body = error.data;
  if (typeof body === "object" && body !== null) {
    const field = (body as { field?: unknown }).field;
    if (typeof field === "string" && BODY_FIELDS.has(field)) {
      return field as MarketingMessageErrorField;
    }
  }
  const code = apiErrorCode(error);
  if (code === null) return null;
  return FIELD_BY_CODE[code as MarketingMessageErrorCode] ?? null;
}

/** The catalog line naming why a marketing-message write or read failed. */
export function marketingMessageErrorKey(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, MARKETING_MESSAGE_ERROR_KEY_BY_CODE);
}

/** {@link marketingMessageErrorKey} resolved to display text. */
export function marketingMessageErrorCopy(
  error: unknown,
  translate: TFunction,
): string {
  const copy = marketingMessageErrorKey(error);
  return translate(copy.key, copy.values);
}
