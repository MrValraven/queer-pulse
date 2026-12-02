import { ApiError } from "../../shared/api/client";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import type {
  AdminLandingMemberOverridesDTO,
  LandingErrorCode,
  LandingSection,
  UpdateLandingFeatureBody,
} from "./api/landingFeatures.api";
import {
  isKickerSection,
  LANDING_BLURB_MAX_LENGTH,
  LANDING_CAUSE_MAX_LENGTH,
  LANDING_KICKER_MAX_LENGTH,
  LANDING_QUOTE_MAX_LENGTH,
  LANDING_SUBTITLE_MAX_LENGTH,
  LANDING_TAG_MAX_LENGTH,
  LANDING_TAGS_MAX_COUNT,
} from "./adminLandingCopyFields.utils";

/**
 * The demo registry's copy of the backend landing checks: copy validation,
 * the consent check and the member override rules (contract 1.4). A refusal
 * throws an `ApiError` carrying the same `{ code }` the backend sends, so the
 * demo exercises the named-error path.
 */

export function landingDemoError(
  status: number,
  code: LandingErrorCode,
  message: string,
  extras: Record<string, unknown> = {},
): ApiError {
  return new ApiError(status, message, {
    statusCode: status,
    code,
    message,
    ...extras,
  });
}

/** Mirrors the backend's `assertWithinLength` (ENG-715): a copy field over
 *  its cap answers `LANDING_COPY_TOO_LONG` naming the field and the cap. */
function assertDemoWithinLength(
  field: "quote" | "cause" | "blurb" | "tag",
  value: string,
  maxLength: number,
): void {
  if (value.length <= maxLength) return;
  throw landingDemoError(
    400,
    "LANDING_COPY_TOO_LONG",
    `The ${field} must be ${maxLength} characters or fewer.`,
    { field, maxLength },
  );
}

function trimmedText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function trimmedTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (tag): tag is string => typeof tag === "string" && tag.trim().length > 0,
    )
    .map((tag) => tag.trim());
}

/** Mirrors the backend `validateLandingCopy`: rebuilds the text fields of
 *  `copy` for `section`, refusing what the server refuses. */
export function validateDemoCopy(
  section: LandingSection,
  copy: Record<string, unknown>,
): Record<string, unknown> {
  if (section === "member") {
    const quote = trimmedText(copy.quote);
    if (!quote) {
      throw landingDemoError(
        400,
        "landing_quote_required",
        "Member feature requires a quote.",
      );
    }
    assertDemoWithinLength("quote", quote, LANDING_QUOTE_MAX_LENGTH);
    const subtitle = trimmedText(copy.subtitle);
    if (subtitle.length > LANDING_SUBTITLE_MAX_LENGTH) {
      throw landingDemoError(
        400,
        "landing_subtitle_too_long",
        "The subtitle must be 120 characters or fewer.",
      );
    }
    return subtitle ? { quote, subtitle } : { quote };
  }
  if (section === "changemaker") {
    const cause = trimmedText(copy.cause);
    const blurb = trimmedText(copy.blurb);
    if (!cause || !blurb) {
      throw landingDemoError(
        400,
        "landing_changemaker_copy_required",
        "Changemaker feature requires a cause and a blurb.",
      );
    }
    assertDemoWithinLength("cause", cause, LANDING_CAUSE_MAX_LENGTH);
    assertDemoWithinLength("blurb", blurb, LANDING_BLURB_MAX_LENGTH);
    const tags = trimmedTags(copy.tags);
    if (tags.length > LANDING_TAGS_MAX_COUNT) {
      throw landingDemoError(
        400,
        "LANDING_COPY_TOO_MANY_TAGS",
        `A changemaker slot takes at most ${LANDING_TAGS_MAX_COUNT} tags.`,
        { field: "tags", maxCount: LANDING_TAGS_MAX_COUNT },
      );
    }
    for (const tag of tags) {
      assertDemoWithinLength("tag", tag, LANDING_TAG_MAX_LENGTH);
    }
    return tags.length > 0 ? { cause, blurb, tags } : { cause, blurb };
  }
  const blurb = trimmedText(copy.blurb);
  if (section === "community") {
    assertDemoWithinLength("blurb", blurb, LANDING_BLURB_MAX_LENGTH);
  }
  if (isKickerSection(section) && blurb.length > LANDING_KICKER_MAX_LENGTH) {
    throw landingDemoError(
      400,
      "landing_kicker_too_long",
      "The kicker line must be 80 characters or fewer.",
    );
  }
  return blurb ? { blurb } : {};
}

export function isConsentConfirmed(photo: { consent: unknown }): boolean {
  return photo.consent === true;
}

/** Applies one PATCH body to a member slot's overrides (contract 1.4 steps
 *  4 and 5). In demo the upload key IS the blob URL the editor previews.
 *  While the member hides their photo, `hasLandingPhoto` still reports the
 *  stored photo, but no photo URL or framing is emitted (contract 1.5). */
export function nextMemberOverrides(
  current: AdminLandingMemberOverridesDTO,
  copy: Record<string, unknown>,
  body: UpdateLandingFeatureBody,
): AdminLandingMemberOverridesDTO {
  const subtitle =
    body.copy !== undefined
      ? trimmedText(copy.subtitle) || null
      : current.subtitle;
  let landingPhotoUrl = current.landingPhotoUrl;
  let hasLandingPhoto = current.hasLandingPhoto;
  if (body.photo !== undefined) {
    landingPhotoUrl = body.photo === null ? null : body.photo.imageKey;
    hasLandingPhoto = body.photo !== null;
  }
  let photoFraming: PhotoFraming | null = current.photoFraming;
  if (body.photoFraming !== undefined) {
    photoFraming = body.photoFraming;
  } else if (body.photo !== undefined) {
    photoFraming = null;
  }
  const isPhotoHidden = current.isProfilePhotoHidden;
  const hasRenderedPhoto =
    !isPhotoHidden && (landingPhotoUrl ?? current.profileAvatarUrl) !== null;
  return {
    ...current,
    subtitle,
    hasLandingPhoto,
    landingPhotoUrl: isPhotoHidden ? null : landingPhotoUrl,
    photoFraming: hasRenderedPhoto ? photoFraming : null,
  };
}
