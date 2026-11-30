import { useLocalStorage } from "../../../shared/hooks";

/** Verse size steps, as multiples of the reader's base verse size. */
const TEXT_SIZE_STEPS = [0.9, 1, 1.12, 1.25, 1.4] as const;
const DEFAULT_STEP_INDEX = 1;
const STORAGE_KEY = "qp.poemReader.textSizeStep";

function isStepIndex(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value < TEXT_SIZE_STEPS.length
  );
}

/**
 * The reader's verse size, a per-reader comfort setting remembered on this
 * device (storage failures fall back to the default silently). `scale` is a
 * unitless multiplier; set it as `--poem-scale` and multiply the verse size
 * by it in CSS.
 */
export function usePoemTextSize(): {
  scale: number;
  canDecrease: boolean;
  canIncrease: boolean;
  decrease: () => void;
  increase: () => void;
} {
  const [stepIndex, setStepIndex] = useLocalStorage<number>(
    STORAGE_KEY,
    DEFAULT_STEP_INDEX,
    isStepIndex,
  );
  return {
    scale: TEXT_SIZE_STEPS[stepIndex] ?? 1,
    canDecrease: stepIndex > 0,
    canIncrease: stepIndex < TEXT_SIZE_STEPS.length - 1,
    decrease: () => setStepIndex((current) => Math.max(0, current - 1)),
    increase: () =>
      setStepIndex((current) =>
        Math.min(TEXT_SIZE_STEPS.length - 1, current + 1),
      ),
  };
}
