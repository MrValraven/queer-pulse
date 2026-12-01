import type { ReactNode } from "react";
import { useLandingEdit } from "./landingEditContext";
import type { LandingTextField } from "./landingEditContext";

interface EditableTextProps {
  featureId?: string;
  field: LandingTextField;
  children: ReactNode;
}

export function EditableText({
  featureId,
  field,
  children,
}: EditableTextProps) {
  const landingEdit = useLandingEdit();
  if (!landingEdit || !featureId) return <>{children}</>;
  const { TextEditor } = landingEdit;
  return (
    <TextEditor featureId={featureId} field={field}>
      {children}
    </TextEditor>
  );
}
