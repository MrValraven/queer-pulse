import { createContext, useContext } from "react";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import type { LandingDraftApi } from "./landingDraft.types";

/**
 * What the inline editors read beside the homepage's own edit context: the
 * section on screen, the draft store they write through and the slots by id.
 * `featuresById` holds the draft-applied features, so an editor sees the
 * subtitle, photo and framing the preview shows.
 */
export interface LandingEditorStateValue {
  section: LandingSection;
  draft: LandingDraftApi;
  featuresById: Map<string, LandingFeatureVM>;
}

/** Admin-only: the homepage bundle never imports this module. */
export const LandingEditorStateContext =
  createContext<LandingEditorStateValue | null>(null);

export function useLandingEditorState(): LandingEditorStateValue {
  const value = useContext(LandingEditorStateContext);
  if (value === null) {
    throw new Error(
      "useLandingEditorState found no LandingEditProvider above this inline editor",
    );
  }
  return value;
}
