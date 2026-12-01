import { AnimatePresence, m } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import { AdminChip, type AdminTone } from "../ui";
import styles from "./LandingSlotRail.module.css";

const CHIP_FADE_SECONDS = 0.16;
const CHIP_ENTER_SCALE = 0.92;

export interface LandingSlotRailRowChipsProps {
  feature: LandingFeatureVM;
  isDirty: boolean;
  hasSaveFailed: boolean;
  /** A draft error blocks the save until a field is filled in or shortened. */
  isBlocked: boolean;
  /** Every blocking error is a field over its length cap. */
  isBlockedByLength: boolean;
}

/** The one save state that matters most: blocked, then failed, then dirty. */
function saveChipKeyOf({
  isDirty,
  hasSaveFailed,
  isBlocked,
  isBlockedByLength,
}: Omit<LandingSlotRailRowChipsProps, "feature">) {
  if (isBlocked && isBlockedByLength) return "admin:landing.rail.needsShorten";
  if (isBlocked) return "admin:landing.rail.needsFix";
  if (hasSaveFailed) return "admin:landing.rail.saveFailed";
  if (isDirty) return "admin:landing.rail.unsaved";
  return null;
}

/** A state chip: the text chip in the rail, a labelled coloured dot in the
 *  narrow strip, where the name needs the room. */
function RailStateChip({
  tone,
  label,
  isDotted = false,
}: {
  tone: AdminTone;
  label: string;
  isDotted?: boolean;
}) {
  return (
    <>
      <AdminChip tone={tone} dot={isDotted} title={label}>
        {label}
      </AdminChip>
      <span
        className={styles.chipDot}
        data-tone={tone}
        role="img"
        aria-label={label}
        title={label}
      />
    </>
  );
}

/**
 * The small chips after a rail row's name: the save state (one at a time,
 * the most urgent first) and the reason an ineligible slot stays off the
 * live page. They fade in and out, and give way to the name when space runs
 * short.
 */
export function LandingSlotRailRowChips({
  feature,
  ...saveState
}: LandingSlotRailRowChipsProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const saveChipKey = saveChipKeyOf(saveState);
  const chipScale = reducedMotion ? 1 : CHIP_ENTER_SCALE;
  const chipFade = {
    initial: { opacity: 0, scale: chipScale },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: chipScale },
    transition: { duration: reducedMotion ? 0 : CHIP_FADE_SECONDS },
  };

  return (
    <AnimatePresence initial={false}>
      {saveChipKey && (
        <m.span key={saveChipKey} className={styles.chip} {...chipFade}>
          <RailStateChip
            tone={
              saveChipKey === "admin:landing.rail.unsaved" ? "amber" : "danger"
            }
            label={t(saveChipKey)}
          />
        </m.span>
      )}
      {!feature.eligible && feature.hiddenLabel && (
        <m.span key="ineligible" className={styles.chip} {...chipFade}>
          <RailStateChip tone="warn" label={feature.hiddenLabel} isDotted />
        </m.span>
      )}
    </AnimatePresence>
  );
}
