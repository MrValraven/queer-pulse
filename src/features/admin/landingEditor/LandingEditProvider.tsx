import { useMemo, type ReactNode } from "react";
import {
  LandingEditContext,
  type LandingEditContextValue,
} from "../../homepage/landingEdit/landingEditContext";
import type { LandingSection } from "../api/landingFeatures.api";
import type { LandingDraftApi } from "./landingDraft.types";
import {
  LandingEditorStateContext,
  type LandingEditorStateValue,
} from "./landingEditorState";
import { LandingPortraitEditor } from "./LandingPortraitEditor";
import { LandingTagsEditor } from "./LandingTagsEditor";
import { LandingTextEditor } from "./LandingTextEditor";

export interface LandingEditProviderProps {
  section: LandingSection;
  draft: LandingDraftApi;
  activeFeatureId: string | null;
  /** Keep it stable (a state setter or a memoized callback): the edit
   *  context, and every editable line under it, follows its identity. */
  onSelectFeature: (featureId: string) => void;
  children: ReactNode;
}

/**
 * Turns the homepage components under it into the inline editor. It hands
 * the homepage's edit context the three editors (module-level components, so
 * their identities never change and an edit in progress never remounts) and
 * gives those editors the draft store and the draft-applied slots by id.
 */
export function LandingEditProvider({
  section,
  draft,
  activeFeatureId,
  onSelectFeature,
  children,
}: LandingEditProviderProps) {
  const { effectiveFeatures } = draft;
  const featuresById = useMemo(
    () => new Map(effectiveFeatures.map((feature) => [feature.id, feature])),
    [effectiveFeatures],
  );
  const editorState = useMemo<LandingEditorStateValue>(
    () => ({ section, draft, featuresById }),
    [section, draft, featuresById],
  );
  const editContext = useMemo<LandingEditContextValue>(
    () => ({
      activeFeatureId,
      selectFeature: onSelectFeature,
      TextEditor: LandingTextEditor,
      PortraitEditor: LandingPortraitEditor,
      TagsEditor: LandingTagsEditor,
    }),
    [activeFeatureId, onSelectFeature],
  );

  return (
    <LandingEditorStateContext.Provider value={editorState}>
      <LandingEditContext.Provider value={editContext}>
        {children}
      </LandingEditContext.Provider>
    </LandingEditorStateContext.Provider>
  );
}
