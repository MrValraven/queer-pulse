import type { LandingTextField } from "../homepage/landingEdit/landingEditContext";
import type { LandingSection } from "./api/landingFeatures.api";

/** Longest kicker line a gathering or story slot may carry: it renders in the
 *  small uppercase line above the homepage card title. Mirrors the backend's
 *  `LANDING_KICKER_MAX_LENGTH` in `landing-copy.validator.ts`. */
export const LANDING_KICKER_MAX_LENGTH = 80;

/** Longest homepage-only subtitle a member slot may carry. Mirrors the
 *  backend's `LANDING_SUBTITLE_MAX_LENGTH` in `landing-copy.validator.ts`. */
export const LANDING_SUBTITLE_MAX_LENGTH = 120;

/** Member and changemaker slots feature a person, so their avatar fallback
 *  reads first-and-last initials; communities, gatherings and stories are
 *  titles, which read their leading initials. */
export function isPersonSection(section: LandingSection): boolean {
  return section === "member" || section === "changemaker";
}

/** Gathering and story slots carry one optional field, a short kicker line
 *  stored as `copy.blurb`. */
export function isKickerSection(section: LandingSection): boolean {
  return section === "gathering" || section === "story";
}

/** The four raw text fields every section's `copy` is built from, a superset
 *  so one shape can back a controlled form regardless of which section is
 *  active, rather than a per-section union that would force callers to
 *  narrow before rendering. */
export interface LandingCopyFieldsValue {
  quote: string;
  blurb: string;
  cause: string;
  /** Comma-separated in the UI; split into `string[]` only at submit time. */
  tagsText: string;
}

export function emptyLandingCopyValue(): LandingCopyFieldsValue {
  return { quote: "", blurb: "", cause: "", tagsText: "" };
}

/** Seeds the form from an existing feature's `copy` (edit flow). */
export function landingCopyValueFromCopy(
  copy: Record<string, unknown>,
): LandingCopyFieldsValue {
  return {
    quote: typeof copy.quote === "string" ? copy.quote : "",
    blurb: typeof copy.blurb === "string" ? copy.blurb : "",
    cause: typeof copy.cause === "string" ? copy.cause : "",
    tagsText: Array.isArray(copy.tags)
      ? (copy.tags as unknown[]).join(", ")
      : "",
  };
}

/** Trims and reshapes the form value into the exact `copy` payload the
 *  backend's `validateLandingCopy` expects for `section`. This is the single place
 *  this mapping happens, shared by create (picker) and edit (row editor) so
 *  the two flows stay in step. */
export function buildLandingCopy(
  section: LandingSection,
  value: LandingCopyFieldsValue,
): Record<string, unknown> {
  if (section === "member") return { quote: value.quote.trim() };
  if (section === "community" || isKickerSection(section)) {
    return { blurb: value.blurb.trim() };
  }
  return {
    cause: value.cause.trim(),
    blurb: value.blurb.trim(),
    tags: value.tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  };
}

/** Mirrors the backend's `validateLandingCopy` requiredness client-side:
 *  member `quote` and changemaker `cause`+`blurb` are required, everything
 *  else (community `blurb`, changemaker `tags`) is optional, and a gathering
 *  or story kicker stays within `LANDING_KICKER_MAX_LENGTH`. A create request
 *  is therefore attempted only with copy the server accepts. */
export function isLandingCopyValid(
  section: LandingSection,
  value: LandingCopyFieldsValue,
): boolean {
  if (section === "member") return value.quote.trim().length > 0;
  if (section === "changemaker") {
    return value.cause.trim().length > 0 && value.blurb.trim().length > 0;
  }
  if (isKickerSection(section)) {
    return value.blurb.trim().length <= LANDING_KICKER_MAX_LENGTH;
  }
  return true;
}

/** Whether `field` must hold text for `section`, mirroring the backend:
 *  member `quote` and changemaker `cause` and `blurb`. */
export function isRequiredLandingField(
  section: LandingSection,
  field: LandingTextField,
): boolean {
  if (section === "member") return field === "quote";
  if (section === "changemaker") return field === "cause" || field === "blurb";
  return false;
}
