import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { m } from "motion/react";
import { FiMenu, FiMoreHorizontal } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { Avatar, IconButton } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  initialsFromName,
  leadingInitials,
} from "../../../shared/lib/initials";
import { isPersonSection } from "../adminLandingCopyFields.utils";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import { AdminToggle } from "../ui";
import { LandingMenu } from "./LandingMenu";
import { LandingSlotRailRowChips } from "./LandingSlotRailRowMeta";
import { railAvatarOf, railSnippetOf } from "./useLandingRailReorder";
import {
  RAIL_SELECT_ATTRIBUTE,
  railRowMenuItems,
} from "./useLandingRailSlotActions";
import styles from "./LandingSlotRail.module.css";

/** Mirrors --ease and --dur-base from styles/tokens/effects.css. */
const SORTABLE_TRANSITION = {
  duration: 250,
  easing: "cubic-bezier(.22,.68,.16,1)",
};
const PRESENCE_SECONDS = 0.24;
const PRESENCE_EASE = [0.22, 1, 0.36, 1] as const;

export interface LandingSlotRailRowProps {
  feature: LandingFeatureVM;
  isFirst: boolean;
  isLast: boolean;
  isSelected: boolean;
  /** The Live state to show, which may run ahead of the server. */
  isLive: boolean;
  isDirty: boolean;
  hasSaveFailed: boolean;
  isBlocked: boolean;
  isBlockedByLength: boolean;
  onSelect: () => void;
  onLiveChange: (isLive: boolean) => void;
  onMove: (direction: -1 | 1) => void;
  onDiscard: () => void;
  onRemove: () => void;
}

/**
 * One slot in the rail, on one line: drag handle, photo, name with its state
 * chips over a copy line, the Live switch and an overflow menu (move, discard
 * changes, remove) that shows on hover, focus or selection. The whole row
 * selects the slot; the controls sit above that press area.
 */
export function LandingSlotRailRow({
  feature,
  isFirst,
  isLast,
  isSelected,
  isLive,
  isDirty,
  hasSaveFailed,
  isBlocked,
  isBlockedByLength,
  onSelect,
  onLiveChange,
  onMove,
  onDiscard,
  onRemove,
}: LandingSlotRailRowProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const presenceSeconds = reducedMotion ? 0 : PRESENCE_SECONDS;
  // Destructured: the hook's result also carries refs, which render must not read.
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: feature.id,
    transition: reducedMotion ? null : SORTABLE_TRANSITION,
  });
  const name = feature.target?.name ?? t("admin:landing.list.unknownTarget");
  const initials = isPersonSection(feature.section)
    ? initialsFromName(name)
    : leadingInitials(name);
  const snippet = railSnippetOf(feature);
  const menuItems = railRowMenuItems(t, {
    isFirst,
    isLast,
    isDirty,
    onMove,
    onDiscard,
    onRemove,
  });
  const rowClassName = [
    styles.row,
    isSelected && styles.rowSelected,
    !isLive && styles.rowHidden,
    isDragging && styles.rowDragging,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li
      ref={setNodeRef}
      className={[styles.item, isDragging && styles.itemDragging]
        .filter(Boolean)
        .join(" ")}
      // Translate only: the sortable scale would stretch the row.
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      <m.div
        className={styles.itemReveal}
        // Clips only while it moves, so focus rings show at rest.
        initial={{ height: 0, opacity: 0, overflow: "hidden" }}
        animate={{ height: "auto", opacity: 1, overflow: "visible" }}
        exit={{
          height: 0,
          opacity: 0,
          overflow: "hidden",
          transition: { duration: presenceSeconds, ease: PRESENCE_EASE },
        }}
        transition={{
          duration: presenceSeconds,
          ease: PRESENCE_EASE,
          overflow: { duration: 0, delay: presenceSeconds },
        }}
      >
        <div className={rowClassName}>
          <IconButton
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={t("admin:landing.rail.dragHandleAria", { name })}
            size="sm"
            className={styles.handle}
          >
            <FiMenu aria-hidden />
          </IconButton>
          <button
            type="button"
            className={styles.select}
            aria-label={t("admin:landing.rail.selectAria", { name })}
            aria-current={isSelected ? "true" : undefined}
            {...{ [RAIL_SELECT_ATTRIBUTE]: feature.id }}
            onClick={onSelect}
          >
            <span className={styles.avatar}>
              <Avatar
                initials={initials}
                src={railAvatarOf(feature)}
                size={36}
              />
            </span>
            <span className={styles.text}>
              <span className={styles.nameLine}>
                <span className={styles.name}>{name}</span>
                <LandingSlotRailRowChips
                  feature={feature}
                  isDirty={isDirty}
                  hasSaveFailed={hasSaveFailed}
                  isBlocked={isBlocked}
                  isBlockedByLength={isBlockedByLength}
                />
              </span>
              <span className={styles.snippet}>
                {snippet ?? t("admin:landing.list.previewEmpty")}
              </span>
            </span>
          </button>
          <span className={styles.live}>
            <AdminToggle
              checked={isLive}
              onChange={onLiveChange}
              label={t("admin:landing.list.activeToggleAria", { name })}
            />
          </span>
          <div className={styles.menu}>
            <LandingMenu
              triggerLabel={null}
              triggerAriaLabel={t("admin:landing.rail.moreAria", { name })}
              triggerIcon={FiMoreHorizontal}
              triggerVariant="icon"
              items={menuItems}
            />
          </div>
        </div>
      </m.div>
    </li>
  );
}
