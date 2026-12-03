import { useId, useRef, useState, type RefObject } from "react";
import { AnimatePresence, m } from "motion/react";
import { FiPlus } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { Button, type ButtonVariant } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type {
  AdminEligibleEntityDTO,
  LandingSection,
} from "../api/landingFeatures.api";
import { LandingAddSlotCopyStep } from "./LandingAddSlotCopyStep";
import { LandingAddSlotSearch } from "./LandingAddSlotSearch";
import { LandingPopover } from "./LandingPopover";
import { RAIL_ADD_TRIGGER_ATTRIBUTE } from "./useLandingRailSlotActions";
import styles from "./LandingAddSlotPopover.module.css";

/** The rail's own width, so the search reads as part of the rail. */
const SEARCH_STEP_WIDTH = 320;
/** Room for the copy fields; the panel grows over the preview. */
const COPY_STEP_WIDTH = 480;
const STEP_FADE_SECONDS = 0.16;
const STEP_VARIANTS = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const TABBABLE_SELECTOR = "input, textarea, button:not(:disabled)";

export interface LandingAddSlotPopoverProps {
  section: LandingSection;
  onAdded: (featureId: string) => void;
  /** `soft` in the rail head; the empty state's call to action is primary. */
  triggerVariant?: ButtonVariant;
  /** `end` over the rail from its head; `start` from the empty state. */
  align?: "start" | "end";
  /** The rail, whose left edge the panel starts from. When given, the panel
   *  is start-aligned to it and grows to the right for the copy step. */
  alignEdgeRef?: RefObject<HTMLElement | null>;
}

/**
 * The rail's add button and its popover: search who the section can feature
 * (`LandingAddSlotSearch`), pick one, write the copy the homepage needs
 * (`LandingAddSlotCopyStep`), then add. The two steps cross-fade, and the
 * step that fades in takes focus.
 */
export function LandingAddSlotPopover({
  section,
  onAdded,
  triggerVariant = "soft",
  align = "end",
  alignEdgeRef,
}: LandingAddSlotPopoverProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [picked, setPicked] = useState<AdminEligibleEntityDTO | null>(null);
  // Set by a step change, so the step that fades in takes focus; the first
  // open leaves focus to the popover itself.
  const shouldFocusStepRef = useRef(false);
  const addLabel = t(`admin:landing.rail.addCta.${section}`);

  function toggleOpen() {
    if (!isOpen) {
      setSearchInput("");
      setPicked(null);
    }
    setIsOpen(!isOpen);
  }

  function changeStep(option: AdminEligibleEntityDTO | null) {
    shouldFocusStepRef.current = true;
    setPicked(option);
  }

  function handleAdded(featureId: string) {
    triggerRef.current?.focus();
    setIsOpen(false);
    onAdded(featureId);
  }

  function focusStep(definition: unknown) {
    if (definition !== "visible" || !shouldFocusStepRef.current) return;
    shouldFocusStepRef.current = false;
    stepRef.current?.querySelector<HTMLElement>(TABBABLE_SELECTOR)?.focus();
  }

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant={triggerVariant}
        size="sm"
        aria-haspopup="dialog"
        {...{ [RAIL_ADD_TRIGGER_ATTRIBUTE]: "" }}
        aria-expanded={isOpen}
        onClick={toggleOpen}
      >
        <FiPlus aria-hidden />
        {addLabel}
      </Button>
      <LandingPopover
        anchorRef={triggerRef}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        labelledBy={headingId}
        width={picked === null ? SEARCH_STEP_WIDTH : COPY_STEP_WIDTH}
        align={alignEdgeRef === undefined ? align : "start"}
        startEdgeRef={alignEdgeRef}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={picked === null ? "search" : `copy-${picked.targetId}`}
            ref={stepRef}
            variants={STEP_VARIANTS}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: reducedMotion ? 0 : STEP_FADE_SECONDS }}
            onAnimationComplete={focusStep}
          >
            {picked === null ? (
              <>
                <p id={headingId} className={styles.title}>
                  {addLabel}
                </p>
                <LandingAddSlotSearch
                  section={section}
                  searchInput={searchInput}
                  onSearchInputChange={setSearchInput}
                  onPick={changeStep}
                />
              </>
            ) : (
              <LandingAddSlotCopyStep
                section={section}
                option={picked}
                headingId={headingId}
                onBack={() => changeStep(null)}
                onAdded={handleAdded}
              />
            )}
          </m.div>
        </AnimatePresence>
      </LandingPopover>
    </>
  );
}
