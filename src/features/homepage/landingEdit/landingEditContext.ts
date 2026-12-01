import { createContext, useContext } from "react";
import type { ComponentType, ReactNode, Ref } from "react";

export type LandingTextField = "quote" | "subtitle" | "blurb" | "cause";

export interface LandingTextEditorProps {
  featureId: string;
  field: LandingTextField;
  children: ReactNode;
}

export interface LandingPortraitEditorProps {
  featureId: string;
  /** Renders the existing portrait; attach `imageRef` to its <img>. */
  children: (imageRef: Ref<HTMLImageElement> | undefined) => ReactNode;
}

export interface LandingTagsEditorProps {
  featureId: string;
  children: ReactNode;
}

export interface LandingEditContextValue {
  activeFeatureId: string | null;
  selectFeature: (featureId: string) => void;
  TextEditor: ComponentType<LandingTextEditorProps>;
  PortraitEditor: ComponentType<LandingPortraitEditorProps>;
  TagsEditor: ComponentType<LandingTagsEditorProps>;
}

export const LandingEditContext = createContext<LandingEditContextValue | null>(
  null,
);

export function useLandingEdit(): LandingEditContextValue | null {
  return useContext(LandingEditContext);
}
