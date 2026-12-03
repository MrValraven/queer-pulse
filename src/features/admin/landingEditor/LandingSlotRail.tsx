import { useId, useRef } from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { AnimatePresence, m } from "motion/react";
import { FiHome } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import {
  ConfirmDialog,
  LoadErrorState,
  SkeletonBlock,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import { AdminEmptyState } from "../ui";
import { LandingAddSlotPopover } from "./LandingAddSlotPopover";
import { LandingSlotRailRow } from "./LandingSlotRailRow";
import { useLandingRailReorder } from "./useLandingRailReorder";
import { useLandingRailSlotActions } from "./useLandingRailSlotActions";
import styles from "./LandingSlotRail.module.css";

const SKELETON_ROW_COUNT = 3;
const NO_FEATURE_IDS: ReadonlySet<string> = new Set();
const STATE_FADE_SECONDS = 0.16;

export interface LandingSlotRailProps {
  section: LandingSection;
  /** The draft-applied slots (`useLandingDraft().effectiveFeatures`). */
  features: LandingFeatureVM[];
  activeFeatureId: string | null;
  dirtyFeatureIds: readonly string[];
  failedFeatureIds: readonly string[];
  /** Slots whose draft has an error that blocks the save. */
  blockedFeatureIds: ReadonlySet<string>;
  /** Blocked slots whose errors are all a field over its length cap. */
  tooLongFeatureIds?: ReadonlySet<string>;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onSelect: (featureId: string) => void;
  onRemoved: (featureId: string) => void;
  onAdded: (featureId: string) => void;
  onDiscardSlot: (featureId: string) => void;
}

/**
 * The editor's homepage slots for one section: select, reorder, switch Live,
 * remove or add. Loading, error, empty and list cross-fade. Under 1000px of
 * workspace the list becomes a strip of compact chips above the preview.
 */
export function LandingSlotRail({
  section,
  features,
  activeFeatureId,
  dirtyFeatureIds,
  failedFeatureIds,
  blockedFeatureIds,
  tooLongFeatureIds = NO_FEATURE_IDS,
  isLoading,
  isError,
  onRetry,
  onSelect,
  onRemoved,
  onAdded,
  onDiscardSlot,
}: LandingSlotRailProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const headingId = useId();
  const railRef = useRef<HTMLElement>(null);
  const reorder = useLandingRailReorder(section, features);
  const slotActions = useLandingRailSlotActions(
    section,
    reorder.orderedFeatures,
    dirtyFeatureIds,
    railRef,
    onRemoved,
  );
  const featureCount = reorder.orderedFeatures.length;
  const bodyState = isLoading
    ? "loading"
    : isError
      ? "error"
      : featureCount === 0
        ? "empty"
        : "list";

  let body;
  if (bodyState === "loading") {
    body = (
      <div className={styles.skeletons} aria-hidden>
        {Array.from({ length: SKELETON_ROW_COUNT }, (_unused, index) => (
          <SkeletonBlock key={index} className={styles.skeleton} />
        ))}
      </div>
    );
  } else if (bodyState === "error") {
    body = (
      <LoadErrorState
        compact
        onRetry={onRetry}
        title={t("admin:landing.list.loadError.title")}
        description={t("admin:landing.list.loadError.body")}
      />
    );
  } else if (bodyState === "empty") {
    body = (
      <AdminEmptyState
        icon={FiHome}
        title={t(`admin:landing.list.empty.${section}.title`)}
        body={t(`admin:landing.list.empty.${section}.body`)}
        action={
          <LandingAddSlotPopover
            section={section}
            onAdded={onAdded}
            triggerVariant="primary"
            align="start"
            alignEdgeRef={railRef}
          />
        }
      />
    );
  } else {
    body = (
      <DndContext {...reorder.dndContextProps}>
        <SortableContext
          items={reorder.orderedIds}
          strategy={verticalListSortingStrategy}
        >
          <ol
            className={styles.list}
            aria-label={t("admin:landing.rail.stripAria")}
          >
            <AnimatePresence initial={false}>
              {reorder.orderedFeatures.map((feature, index) => (
                <LandingSlotRailRow
                  key={feature.id}
                  feature={feature}
                  isFirst={index === 0}
                  isLast={index === featureCount - 1}
                  isSelected={feature.id === activeFeatureId}
                  isLive={slotActions.isLiveOf(feature)}
                  isDirty={dirtyFeatureIds.includes(feature.id)}
                  hasSaveFailed={failedFeatureIds.includes(feature.id)}
                  isBlocked={blockedFeatureIds.has(feature.id)}
                  isBlockedByLength={tooLongFeatureIds.has(feature.id)}
                  onSelect={() => onSelect(feature.id)}
                  onLiveChange={(isLive) =>
                    slotActions.changeLive(feature, isLive)
                  }
                  onMove={(direction) => reorder.moveBy(feature.id, direction)}
                  onDiscard={() => onDiscardSlot(feature.id)}
                  onRemove={() => slotActions.requestRemove(feature.id)}
                />
              ))}
            </AnimatePresence>
          </ol>
        </SortableContext>
      </DndContext>
    );
  }

  return (
    <section ref={railRef} className={styles.rail} aria-labelledby={headingId}>
      <div className={styles.head}>
        <h2 id={headingId} className={styles.heading}>
          {t("admin:landing.rail.heading")}
        </h2>
        <LandingAddSlotPopover
          section={section}
          onAdded={onAdded}
          alignEdgeRef={railRef}
        />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={bodyState}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : STATE_FADE_SECONDS }}
        >
          {body}
        </m.div>
      </AnimatePresence>
      <ConfirmDialog
        open={slotActions.isRemoveOpen}
        onClose={slotActions.cancelRemove}
        onConfirm={slotActions.confirmRemove}
        title={slotActions.removeDialogCopy.title}
        description={slotActions.removeDialogCopy.description}
        tone="destructive"
        confirmLabel={t("admin:landing.remove.confirm")}
        loading={slotActions.isRemoving}
      />
    </section>
  );
}
