import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { UpdateLandingFeatureBody } from "../api/landingFeatures.api";
import { buildLandingCopy } from "../adminLandingCopyFields.utils";
import { portraitFramingForSave } from "../../members/memberPhotoFraming";
import {
  baselineDraftOf,
  cleanLandingTags,
  hasLandingTextChanged,
  isSameLandingFraming,
} from "./landingDraft.selectors";
import type { LandingSlotDraft } from "./landingDraft.types";

/** The PATCH body for one slot, or null when the draft changes nothing. `copy`
 *  carries text fields only; the server owns every photo field. */
export function buildLandingFeaturePatch(
  feature: LandingFeatureVM,
  draft: LandingSlotDraft,
): UpdateLandingFeatureBody | null {
  const baseline = baselineDraftOf(feature);
  const body: UpdateLandingFeatureBody = {};
  if (hasLandingTextChanged(baseline.text, draft.text)) {
    const { text } = draft;
    const copy = buildLandingCopy(feature.section, {
      quote: text.quote,
      blurb: text.blurb,
      cause: text.cause,
      tagsText: cleanLandingTags(text.tags).join(", "),
    });
    if (feature.section === "changemaker") {
      copy.tags = cleanLandingTags(text.tags);
    }
    const subtitle = text.subtitle.trim();
    if (feature.section === "member" && subtitle !== "") {
      copy.subtitle = subtitle;
    }
    body.copy = copy;
  }
  if (draft.photo.kind === "replaced") {
    body.photo = { imageKey: draft.photo.imageKey, consent: true };
  } else if (draft.photo.kind === "cleared") {
    body.photo = null;
  }
  if (!isSameLandingFraming(baseline.photoFraming, draft.photoFraming)) {
    body.photoFraming = draft.photoFraming
      ? portraitFramingForSave(draft.photoFraming)
      : null;
  }
  return Object.keys(body).length > 0 ? body : null;
}
