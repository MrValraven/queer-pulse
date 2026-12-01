import { useLandingEdit } from "./landingEditContext";
import type { LandingPortraitEditorProps } from "./landingEditContext";

interface EditablePortraitProps {
  featureId?: string;
  children: LandingPortraitEditorProps["children"];
}

export function EditablePortrait({
  featureId,
  children,
}: EditablePortraitProps) {
  const landingEdit = useLandingEdit();
  if (!landingEdit || !featureId) return <>{children(undefined)}</>;
  const { PortraitEditor } = landingEdit;
  return <PortraitEditor featureId={featureId}>{children}</PortraitEditor>;
}
