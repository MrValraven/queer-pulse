import type {
  LandingDraftAction,
  LandingDraftState,
  LandingSlotDraft,
} from "./landingDraft.types";

export const EMPTY_LANDING_DRAFTS: LandingDraftState = {};

/** A subtitle equal to the profile tagline, or empty, is no override at all. */
function normalizedSubtitle(
  value: string,
  profileTagline: string | null,
): string {
  const trimmedValue = value.trim();
  if (trimmedValue === "") return "";
  if (trimmedValue === (profileTagline ?? "").trim()) return "";
  return value;
}

function withSlot(
  state: LandingDraftState,
  featureId: string,
  slot: LandingSlotDraft,
): LandingDraftState {
  return { ...state, [featureId]: slot };
}

/** Pure: `useLandingDraft` owns blob URL revocation. */
export function landingDraftReducer(
  state: LandingDraftState,
  action: LandingDraftAction,
): LandingDraftState {
  if (action.type === "discardAll") return EMPTY_LANDING_DRAFTS;
  if (action.type === "setSlot") {
    return withSlot(state, action.featureId, action.slot);
  }
  if (action.type === "discardSlot") {
    if (!(action.featureId in state)) return state;
    const { [action.featureId]: _removed, ...rest } = state;
    return rest;
  }
  const current = state[action.featureId] ?? action.baseline;
  switch (action.type) {
    case "setText": {
      const value =
        action.field === "subtitle"
          ? normalizedSubtitle(action.value, action.profileTagline)
          : action.value;
      return withSlot(state, action.featureId, {
        ...current,
        text: { ...current.text, [action.field]: value },
      });
    }
    case "setTags":
      return withSlot(state, action.featureId, {
        ...current,
        text: { ...current.text, tags: action.tags },
      });
    case "setFraming":
      return withSlot(state, action.featureId, {
        ...current,
        photoFraming: action.framing,
      });
    case "replacePhoto":
      return withSlot(state, action.featureId, {
        ...current,
        photo: {
          kind: "replaced",
          imageKey: action.imageKey,
          previewUrl: action.previewUrl,
        },
        photoFraming: null,
      });
    case "clearPhoto":
      return withSlot(
        state,
        action.featureId,
        action.hasStoredPhoto
          ? { ...current, photo: { kind: "cleared" }, photoFraming: null }
          : {
              ...current,
              photo: { kind: "saved" },
              photoFraming: action.baseline.photoFraming,
            },
      );
    case "useProfileSubtitle":
      return withSlot(state, action.featureId, {
        ...current,
        text: { ...current.text, subtitle: "" },
      });
  }
}
