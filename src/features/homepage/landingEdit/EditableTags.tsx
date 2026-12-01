import type { ReactNode } from "react";
import { useLandingEdit } from "./landingEditContext";

interface EditableTagsProps {
  featureId?: string;
  children: ReactNode;
}

export function EditableTags({ featureId, children }: EditableTagsProps) {
  const landingEdit = useLandingEdit();
  if (!landingEdit || !featureId) return <>{children}</>;
  const { TagsEditor } = landingEdit;
  return <TagsEditor featureId={featureId}>{children}</TagsEditor>;
}
