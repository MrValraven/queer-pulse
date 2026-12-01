import { useLandingEdit } from "./landingEditContext";

export type LandingSlotProps =
  | Record<string, never>
  | {
      "data-landing-slot": string;
      "data-landing-slot-active"?: "true";
      onClickCapture: () => void;
    };

const NO_SLOT_PROPS: LandingSlotProps = {};

export function useLandingSlotProps(featureId?: string): LandingSlotProps {
  const landingEdit = useLandingEdit();
  if (!landingEdit || !featureId) return NO_SLOT_PROPS;
  const { activeFeatureId, selectFeature } = landingEdit;
  const isActive = activeFeatureId === featureId;
  return {
    "data-landing-slot": featureId,
    "data-landing-slot-active": isActive ? "true" : undefined,
    onClickCapture: () => selectFeature(featureId),
  };
}
