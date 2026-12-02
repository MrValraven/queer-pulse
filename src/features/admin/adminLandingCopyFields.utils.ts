import type { LandingTextField } from "../homepage/landingEdit/landingEditContext";
import type { LandingSection } from "./api/landingFeatures.api";

/** Longest kicker line a gathering or story slot may carry: it renders in the
 *  small uppercase line above the homepage card title. Mirrors the backend's
 *  `LANDING_KICKER_MAX_LENGTH` in `landing-copy.validator.ts`. */
export const LANDING_KICKER_MAX_LENGTH = 80;

/** Longest homepage-only subtitle a member slot may carry. Mirrors the
 *  backend's `LANDING_SUBTITLE_MAX_LENGTH` in `landing-copy.validator.ts`. */
export const LANDING_SUBTITLE_MAX_LENGTH = 120;

/** Longest member quote (ENG-715). Mirrors the backend's
 *  `LANDING_QUOTE_MAX_LENGTH` in `landing-copy.validator.ts`. */
export const LANDING_QUOTE_MAX_LENGTH = 280;

/** Longest changemaker cause line. Mirrors `LANDING_CAUSE_MAX_LENGTH`. */
export const LANDING_CAUSE_MAX_LENGTH = 120;

/** Longest changemaker or community blurb. Mirrors `LANDING_BLURB_MAX_LENGTH`. */
export const LANDING_BLURB_MAX_LENGTH = 280;

/** Most tags a changemaker slot carries, and the longest one. Mirror
 *  `LANDING_TAGS_MAX_COUNT` and `LANDING_TAG_MAX_LENGTH`. */
export const LANDING_TAGS_MAX_COUNT = 5;
export const LANDING_TAG_MAX_LENGTH = 40;

/** The cap the backend holds `field` to in `section`, or null when it has
 *  none there: the member quote and subtitle, the changemaker cause and
 *  blurb, the community blurb, and the event or story kicker (`blurb`). */
export function landingCopyMaxLength(
  section: LandingSection,
  field: LandingTextField,
): number | null {
  if (section === "member") {
    if (field === "quote") return LANDING_QUOTE_MAX_LENGTH;
    if (field === "subtitle") return LANDING_SUBTITLE_MAX_LENGTH;
    return null;
  }
  if (section === "changemaker") {
    if (field === "cause") return LANDING_CAUSE_MAX_LENGTH;
    if (field === "blurb") return LANDING_BLURB_MAX_LENGTH;
    return null;
  }
  if (field !== "blurb") return null;
  return isKickerSection(section)
    ? LANDING_KICKER_MAX_LENGTH
    : LANDING_BLURB_MAX_LENGTH;
}

/** What is wrong with a changemaker's tags, or null when the backend takes
 *  them: more than `LANDING_TAGS_MAX_COUNT`, or one over
 *  `LANDING_TAG_MAX_LENGTH`. */
export function landingTagsProblem(
  tags: readonly string[],
): "tooMany" | "tooLong" | null {
  if (tags.length > LANDING_TAGS_MAX_COUNT) return "tooMany";
  return tags.some((tag) => tag.length > LANDING_TAG_MAX_LENGTH)
    ? "tooLong"
    : null;
}

/** The catalog line naming a tags problem, with the cap it breaks, or null
 *  when the tags are fine. */
export function landingTagsProblemCopy(
  tags: readonly string[],
): { key: string; values: { max: number } } | null {
  const problem = landingTagsProblem(tags);
  if (problem === "tooMany") {
    return {
      key: "admin:landing.tags.error.tooMany",
      values: { max: LANDING_TAGS_MAX_COUNT },
    };
  }
  if (problem === "tooLong") {
    return {
      key: "admin:landing.tags.error.tooLong",
      values: { max: LANDING_TAG_MAX_LENGTH },
    };
  }
  return null;
}

function isWithinLandingCap(
  section: LandingSection,
  field: LandingTextField,
  text: string,
): boolean {
  const maxLength = landingCopyMaxLength(section, field);
  return maxLength === null || text.trim().length <= maxLength;
}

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
 *  or story kicker stays within `LANDING_KICKER_MAX_LENGTH`. Every text field
 *  also stays within its cap (`landingCopyMaxLength`) and a changemaker's
 *  tags within theirs. A create request is therefore attempted only with
 *  copy the server accepts. */
export function isLandingCopyValid(
  section: LandingSection,
  value: LandingCopyFieldsValue,
): boolean {
  const isWithinCaps = (["quote", "cause", "blurb"] as const).every((field) =>
    isWithinLandingCap(section, field, value[field]),
  );
  if (!isWithinCaps) return false;
  if (section === "member") return value.quote.trim().length > 0;
  if (section === "changemaker") {
    const tags = buildLandingCopy(section, value).tags as string[];
    return (
      value.cause.trim().length > 0 &&
      value.blurb.trim().length > 0 &&
      landingTagsProblem(tags) === null
    );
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
