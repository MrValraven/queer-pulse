import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import {
  isRequiredLandingField,
  isKickerSection,
  LANDING_KICKER_MAX_LENGTH,
  LANDING_SUBTITLE_MAX_LENGTH,
} from "../adminLandingCopyFields.utils";
import { isSamePhotoFraming } from "../../marketing/photoFramingGeometry";
import type {
  LandingDraftFieldError,
  LandingDraftState,
  LandingDraftText,
  LandingSlotDraft,
} from "./landingDraft.types";

function textOf(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** Tags as the save would send them: trimmed, blanks dropped. */
export function cleanLandingTags(tags: string[]): string[] {
  return tags.map((tag) => tag.trim()).filter(Boolean);
}

/** The slot as the server holds it: the starting point every edit is measured from. */
export function baselineDraftOf(feature: LandingFeatureVM): LandingSlotDraft {
  const { copy, memberOverrides } = feature;
  return {
    text: {
      quote: textOf(copy.quote),
      cause: textOf(copy.cause),
      blurb: textOf(copy.blurb),
      subtitle: memberOverrides?.subtitle ?? "",
      tags: Array.isArray(copy.tags)
        ? (copy.tags as unknown[]).filter(
            (tag): tag is string => typeof tag === "string",
          )
        : [],
    },
    photo: { kind: "saved" },
    photoFraming: memberOverrides?.photoFraming ?? null,
  };
}

export function isSameLandingFraming(
  first: PhotoFraming | null,
  second: PhotoFraming | null,
): boolean {
  if (first === null || second === null) return first === second;
  return isSamePhotoFraming(first, second);
}

export function isSameLandingTags(first: string[], second: string[]): boolean {
  const cleanFirst = cleanLandingTags(first);
  const cleanSecond = cleanLandingTags(second);
  return (
    cleanFirst.length === cleanSecond.length &&
    cleanFirst.every((tag, index) => tag === cleanSecond[index])
  );
}

/** True when any text field differs (trimmed) or the cleaned tags differ in
 *  content or order. */
export function hasLandingTextChanged(
  baseline: LandingDraftText,
  draft: LandingDraftText,
): boolean {
  return (
    baseline.quote.trim() !== draft.quote.trim() ||
    baseline.cause.trim() !== draft.cause.trim() ||
    baseline.blurb.trim() !== draft.blurb.trim() ||
    baseline.subtitle.trim() !== draft.subtitle.trim() ||
    !isSameLandingTags(baseline.tags, draft.tags)
  );
}

/** Compares field by field, because jsonb reorders the keys of a serialized copy. */
export function isSlotDraftDirty(
  baseline: LandingSlotDraft,
  draft: LandingSlotDraft,
): boolean {
  return (
    hasLandingTextChanged(baseline.text, draft.text) ||
    draft.photo.kind !== "saved" ||
    !isSameLandingFraming(baseline.photoFraming, draft.photoFraming)
  );
}

function applyDraftToFeature(
  feature: LandingFeatureVM,
  draft: LandingSlotDraft,
): LandingFeatureVM {
  const { text } = draft;
  const copy: Record<string, unknown> = { ...feature.copy };
  if (feature.section === "member") copy.quote = text.quote;
  else copy.blurb = text.blurb;
  if (feature.section === "changemaker") {
    copy.cause = text.cause;
    copy.tags = cleanLandingTags(text.tags);
  }
  const { memberOverrides } = feature;
  if (feature.section !== "member" || !memberOverrides) {
    return { ...feature, copy };
  }
  const { photo } = draft;
  const hasPhotoChange = photo.kind !== "saved";
  return {
    ...feature,
    copy,
    memberOverrides: {
      ...memberOverrides,
      subtitle: text.subtitle.trim() === "" ? null : text.subtitle.trim(),
      photoFraming: draft.photoFraming,
      hasLandingPhoto: hasPhotoChange
        ? photo.kind === "replaced"
        : memberOverrides.hasLandingPhoto,
      landingPhotoUrl: hasPhotoChange
        ? photo.kind === "replaced"
          ? photo.previewUrl
          : null
        : memberOverrides.landingPhotoUrl,
    },
  };
}

/** The features with every pending draft laid over them: what the preview renders. */
export function applyLandingDrafts(
  features: LandingFeatureVM[],
  drafts: LandingDraftState,
): LandingFeatureVM[] {
  return features.map((feature) => {
    const draft = drafts[feature.id];
    return draft ? applyDraftToFeature(feature, draft) : feature;
  });
}

function errorsForDraft(
  section: LandingSection,
  text: LandingDraftText,
): LandingDraftFieldError[] {
  const errors: LandingDraftFieldError[] = [];
  for (const field of ["quote", "cause", "blurb"] as const) {
    if (isRequiredLandingField(section, field) && text[field].trim() === "") {
      errors.push({ field, kind: "required" });
    }
  }
  if (
    section === "member" &&
    text.subtitle.trim().length > LANDING_SUBTITLE_MAX_LENGTH
  ) {
    errors.push({
      field: "subtitle",
      kind: "tooLong",
      max: LANDING_SUBTITLE_MAX_LENGTH,
    });
  }
  if (
    isKickerSection(section) &&
    text.blurb.trim().length > LANDING_KICKER_MAX_LENGTH
  ) {
    errors.push({
      field: "blurb",
      kind: "tooLong",
      max: LANDING_KICKER_MAX_LENGTH,
    });
  }
  return errors;
}

/** Field errors for every drafted slot, keyed by feature id; clean slots are absent. */
export function landingDraftErrors(
  section: LandingSection,
  features: LandingFeatureVM[],
  drafts: LandingDraftState,
): Record<string, LandingDraftFieldError[]> {
  const errorsByFeatureId: Record<string, LandingDraftFieldError[]> = {};
  for (const feature of features) {
    const draft = drafts[feature.id];
    if (!draft) continue;
    const errors = errorsForDraft(section, draft.text);
    if (errors.length > 0) errorsByFeatureId[feature.id] = errors;
  }
  return errorsByFeatureId;
}
