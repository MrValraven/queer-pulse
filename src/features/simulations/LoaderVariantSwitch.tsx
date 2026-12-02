import { Button } from "../../shared/components/ui";
import { SCREEN_LOADER_VARIANTS } from "../../shared/components/feedback/screenLoaders/loaderVariant";
import type { ScreenLoaderVariant } from "../../shared/components/feedback/screenLoaders/screenLoaderTypes";
import styles from "./LoaderVariantSwitch.module.css";

/** Dev-tool labels on a dev-only page, so plain English. */
const VARIANT_LABELS: Record<ScreenLoaderVariant, string> = {
  current: "Current",
  skeleton: "Skeleton",
  bar: "Progress bar",
  wordmark: "Wordmark",
  mark: "Mark",
};

interface LoaderVariantSwitchProps {
  selectedVariant: ScreenLoaderVariant;
  onSelectVariant: (variant: ScreenLoaderVariant) => void;
  /** This preview's URL without `hold`, loaded as a fresh document. */
  playThroughHref: string;
}

/**
 * TEMPORARY design comparison (2026-12-02): the pill FirstLoadPreview shows
 * in hold mode to flip between the full-screen loader options, plus a way to
 * play the real session and chunk sequence through to the feed with the
 * chosen one. Delete with the hold mode once one option is picked.
 */
export function LoaderVariantSwitch({
  selectedVariant,
  onSelectVariant,
  playThroughHref,
}: LoaderVariantSwitchProps) {
  return (
    <div className={styles.switch}>
      <div
        className={styles.options}
        role="group"
        aria-label="Loading screen option"
      >
        {SCREEN_LOADER_VARIANTS.map((variant) => {
          const isSelected = variant === selectedVariant;
          return (
            <Button
              key={variant}
              size="sm"
              variant={isSelected ? "primary" : "quiet"}
              aria-pressed={isSelected}
              onClick={() => onSelectVariant(variant)}
            >
              {VARIANT_LABELS[variant]}
            </Button>
          );
        })}
      </div>
      <Button size="sm" variant="jade" href={playThroughHref}>
        Play through to feed
      </Button>
    </div>
  );
}
