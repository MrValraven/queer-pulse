import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type {
  LandingFeatureVM,
  LandingMemberOverridesVM,
} from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import {
  isRequiredLandingField,
  landingCopyMaxLength,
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

/** True when the slot's homepage photo is a staff upload, stored or waiting
 *  in the draft: the case "use profile photo" (`photo: null`) undoes. A
 *  stored photo from a response without `photoSource` is a staff upload. */
export function isStaffLandingPhoto(
  overrides: LandingMemberOverridesVM,
): boolean {
  if (overrides.photoSource === "staff") return true;
  return overrides.photoSource == null && overrides.hasLandingPhoto;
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
  return {
    ...feature,
    copy,
    memberOverrides: {
      ...memberOverrides,
      ...draftedPhotoOf(memberOverrides, draft),
      subtitle: text.subtitle.trim() === "" ? null : text.subtitle.trim(),
      photoFraming: draft.photoFraming,
    },
  };
}

/** The photo fields once the drafted photo change lands. A cleared photo
 *  previews as the server will save it: on `photo: null` the server copies
 *  the member's profile photo in, hidden or shown, so the slot stores an
 *  `avatar` copy and `hasLandingPhoto` is true. While the member hides
 *  photos the homepage shows none, so `landingPhotoUrl` is null. Only a
 *  member with no profile photo at all leaves the slot empty. The view model
 *  cannot tell a hidden photo from a hidden member with none
 *  (`profileAvatarUrl` is null for both), so a hidden member previews as
 *  holding a stored copy, the reading the API doc gives for that case. */
function draftedPhotoOf(
  overrides: LandingMemberOverridesVM,
  draft: LandingSlotDraft,
): Pick<
  LandingMemberOverridesVM,
  "hasLandingPhoto" | "landingPhotoUrl" | "photoSource"
> {
  const { photo } = draft;
  if (photo.kind === "replaced") {
    return {
      hasLandingPhoto: true,
      landingPhotoUrl: photo.previewUrl,
      photoSource: "staff",
    };
  }
  if (photo.kind === "cleared") {
    const hasProfilePhotoCopy =
      overrides.isProfilePhotoHidden || overrides.profileAvatarUrl !== null;
    return {
      hasLandingPhoto: hasProfilePhotoCopy,
      landingPhotoUrl: overrides.isProfilePhotoHidden
        ? null
        : overrides.profileAvatarUrl,
      photoSource: hasProfilePhotoCopy ? "avatar" : null,
    };
  }
  return {
    hasLandingPhoto: overrides.hasLandingPhoto,
    landingPhotoUrl: overrides.landingPhotoUrl,
    photoSource: overrides.photoSource ?? null,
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
  // Every capped field the section carries (ENG-715): the member quote and
  // subtitle, the changemaker cause and blurb, the community blurb and the
  // event or story kicker.
  for (const field of ["quote", "subtitle", "cause", "blurb"] as const) {
    const maxLength = landingCopyMaxLength(section, field);
    if (maxLength !== null && text[field].trim().length > maxLength) {
      errors.push({ field, kind: "tooLong", max: maxLength });
    }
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
