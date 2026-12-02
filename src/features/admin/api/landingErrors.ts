import { ApiError } from "../../../shared/api/client";
import {
  apiErrorCode,
  causeErrorKey,
  UPLOAD_NOT_YOURS_CODE,
  type CauseErrorCopy,
} from "../../../shared/api/causeErrorKey";
import type { TFunction } from "../../../shared/i18n/types";
import {
  LANDING_HIDDEN_REASONS,
  type LandingErrorCode,
} from "./landingFeatures.api";

const landingErrorKey = (code: LandingErrorCode): string =>
  `admin:landing.errors.${code}`;

/** Every landing reason code, plus the upload interceptor's own code, mapped
 *  to the catalog line that names it. */
export const LANDING_ERROR_KEY_BY_CODE: Readonly<Record<string, string>> = {
  landing_quote_required: landingErrorKey("landing_quote_required"),
  landing_changemaker_copy_required: landingErrorKey(
    "landing_changemaker_copy_required",
  ),
  landing_kicker_too_long: landingErrorKey("landing_kicker_too_long"),
  landing_subtitle_too_long: landingErrorKey("landing_subtitle_too_long"),
  // `copyLimitErrorCopy` reads these first and names the field and the cap;
  // these lines are for a body that carries no cap.
  LANDING_COPY_TOO_LONG: landingErrorKey("LANDING_COPY_TOO_LONG"),
  LANDING_COPY_TOO_MANY_TAGS: landingErrorKey("LANDING_COPY_TOO_MANY_TAGS"),
  landing_photo_consent_required: landingErrorKey(
    "landing_photo_consent_required",
  ),
  landing_photo_not_yours: landingErrorKey("landing_photo_not_yours"),
  landing_photo_upload_missing: landingErrorKey("landing_photo_upload_missing"),
  landing_override_member_only: landingErrorKey("landing_override_member_only"),
  landing_feature_not_found: landingErrorKey("landing_feature_not_found"),
  landing_target_ineligible: landingErrorKey("landing_target_ineligible"),
  landing_target_already_featured: landingErrorKey(
    "landing_target_already_featured",
  ),
  landing_order_mismatch: landingErrorKey("landing_order_mismatch"),
  [UPLOAD_NOT_YOURS_CODE]: landingErrorKey("landing_photo_not_yours"),
} satisfies Record<LandingErrorCode | typeof UPLOAD_NOT_YOURS_CODE, string>;

const INELIGIBLE_CODE: LandingErrorCode = "landing_target_ineligible";
const INELIGIBLE_REASONS: ReadonlySet<string> = new Set(LANDING_HIDDEN_REASONS);

function hiddenReasonOf(error: ApiError): string {
  const body = error.data;
  if (typeof body !== "object" || body === null) return "unknown";
  const reason = (body as { hiddenReason?: unknown }).hiddenReason;
  return typeof reason === "string" && INELIGIBLE_REASONS.has(reason)
    ? reason
    : "unknown";
}

/** The copy fields `LANDING_COPY_TOO_LONG` names, each with its own line so
 *  the sentence agrees with the field in every language. */
const COPY_LIMIT_FIELDS: ReadonlySet<string> = new Set([
  "quote",
  "cause",
  "blurb",
  "tag",
]);

function numberIn(body: Record<string, unknown>, key: string): number | null {
  const value = body[key];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** The line for a copy cap refusal (ENG-715), with the cap the backend sent,
 *  or null for any other error. */
function copyLimitErrorCopy(error: ApiError): CauseErrorCopy | null {
  const code = apiErrorCode(error);
  const body =
    typeof error.data === "object" && error.data !== null
      ? (error.data as Record<string, unknown>)
      : {};
  if (code === "LANDING_COPY_TOO_LONG") {
    const field = typeof body.field === "string" ? body.field : "";
    const maxLength = numberIn(body, "maxLength");
    if (maxLength === null) return null;
    return {
      key: `admin:landing.errors.copyTooLong.${
        COPY_LIMIT_FIELDS.has(field) ? field : "unknown"
      }`,
      values: { maxLength },
    };
  }
  if (code === "LANDING_COPY_TOO_MANY_TAGS") {
    const maxCount = numberIn(body, "maxCount");
    if (maxCount === null) return null;
    return { key: "admin:landing.errors.tooManyTags", values: { maxCount } };
  }
  return null;
}

/**
 * The catalog line naming why a landing write failed. A reason code the
 * backend sent wins; anything else falls back to the shared cause lines
 * (`causeErrorKey`), so a lost connection or a server fault still says what
 * happened. Resolve it with `resolveLandingErrorText`.
 */
export function landingErrorCopy(error: unknown): CauseErrorCopy {
  if (error instanceof ApiError) {
    const copyLimit = copyLimitErrorCopy(error);
    if (copyLimit) return copyLimit;
  }
  if (error instanceof ApiError && apiErrorCode(error) === INELIGIBLE_CODE) {
    return {
      key: landingErrorKey(INELIGIBLE_CODE),
      values: {
        reasonKey: `admin:landing.errors.ineligibleReason.${hiddenReasonOf(error)}`,
      },
    };
  }
  return causeErrorKey(error, LANDING_ERROR_KEY_BY_CODE);
}

/** `landingErrorCopy` resolved to display text, including the nested reason
 *  line of an ineligible target. */
export function resolveLandingErrorText(
  error: unknown,
  translate: TFunction,
): string {
  const copy = landingErrorCopy(error);
  const reasonKey = copy.values?.reasonKey;
  return translate(copy.key, {
    ...copy.values,
    reason: typeof reasonKey === "string" ? translate(reasonKey) : undefined,
  });
}
