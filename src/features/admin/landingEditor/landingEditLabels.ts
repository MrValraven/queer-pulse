import type { LandingTextField } from "../../homepage/landingEdit/landingEditContext";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import {
  isKickerSection,
  landingCopyMaxLength,
} from "../adminLandingCopyFields.utils";
import type { LandingDraftFieldError } from "./landingDraft.types";

/** The field as the editor names it: an event or story `blurb` is the kicker line. */
type LandingLabelField = LandingTextField | "kicker";

function labelFieldOf(
  section: LandingSection,
  field: LandingTextField,
): LandingLabelField {
  return field === "blurb" && isKickerSection(section) ? "kicker" : field;
}

const EDIT_ARIA_KEY: Record<LandingLabelField, string> = {
  quote: "admin:landing.inline.editAria.quote",
  subtitle: "admin:landing.inline.editAria.subtitle",
  blurb: "admin:landing.inline.editAria.blurb",
  cause: "admin:landing.inline.editAria.cause",
  kicker: "admin:landing.inline.editAria.kicker",
};

/** Read when the slot has no name yet (a pending row), in place of `{name}`. */
const FIELD_LABEL_KEY: Record<LandingLabelField, string> = {
  quote: "admin:landing.editor.quoteLabel",
  subtitle: "admin:landing.inline.placeholder.subtitle",
  blurb: "admin:landing.editor.blurbLabel",
  cause: "admin:landing.editor.causeLabel",
  kicker: "admin:landing.editor.kickerLabel",
};

const PLACEHOLDER_KEY: Record<LandingLabelField, string> = {
  quote: "admin:landing.inline.placeholder.quote",
  subtitle: "admin:landing.inline.placeholder.subtitle",
  blurb: "admin:landing.inline.placeholder.blurb",
  cause: "admin:landing.inline.placeholder.cause",
  kicker: "admin:landing.inline.placeholder.kicker",
};

const REQUIRED_KEY: Partial<Record<LandingLabelField, string>> = {
  quote: "admin:landing.inline.required.quote",
  cause: "admin:landing.inline.required.cause",
  blurb: "admin:landing.inline.required.blurb",
};

const TOO_LONG_KEY: Partial<Record<LandingLabelField, string>> = {
  subtitle: "admin:landing.inline.tooLong.subtitle",
  kicker: "admin:landing.inline.tooLong.kicker",
  quote: "admin:landing.inline.tooLong.quote",
  cause: "admin:landing.inline.tooLong.cause",
  blurb: "admin:landing.inline.tooLong.blurb",
};

/** The slot's display name, or null while its target is still loading. */
export function slotNameOf(feature: LandingFeatureVM | undefined) {
  return feature?.target?.name ?? null;
}

/** The translation key and values that name the edit button for screen readers. */
export function textEditAriaLabel(
  section: LandingSection,
  field: LandingTextField,
  name: string | null,
): { key: string; values?: { name: string } } {
  const labelField = labelFieldOf(section, field);
  return name === null
    ? { key: FIELD_LABEL_KEY[labelField] }
    : { key: EDIT_ARIA_KEY[labelField], values: { name } };
}

export function textPlaceholderKey(
  section: LandingSection,
  field: LandingTextField,
): string {
  return PLACEHOLDER_KEY[labelFieldOf(section, field)];
}

/** The character limit the save checks, or null for a field without one.
 *  The same caps the backend holds the copy to (ENG-715). */
export function textFieldMaxLength(
  section: LandingSection,
  field: LandingTextField,
): number | null {
  return landingCopyMaxLength(section, field);
}

/** Plain Enter keeps the change on one-line fields; quotes and blurbs take new lines. */
export function isSingleLineField(
  section: LandingSection,
  field: LandingTextField,
): boolean {
  const labelField = labelFieldOf(section, field);
  return (
    labelField === "kicker" ||
    labelField === "subtitle" ||
    labelField === "cause"
  );
}

/** The key and values of the line that names a draft error on this field. */
export function textFieldErrorCopy(
  section: LandingSection,
  error: LandingDraftFieldError,
): { key: string; values?: { max: number } } | null {
  const labelField = labelFieldOf(section, error.field);
  if (error.kind === "required") {
    const key = REQUIRED_KEY[labelField];
    return key ? { key } : null;
  }
  const key = TOO_LONG_KEY[labelField];
  const max = error.max ?? textFieldMaxLength(section, error.field);
  return key && max !== null ? { key, values: { max } } : null;
}
