import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type KeyboardEventHandler,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useAnchoredPopover } from "../../../shared/components/ui/useAnchoredPopover";
import { useDismissCalendarOnEscape } from "../../../shared/components/ui/useDismissCalendarOnEscape";
import { useOutsideDismiss } from "../../../shared/hooks/useOutsideDismiss";
import styles from "./LandingPopover.module.css";

/** Panel width when the caller gives none, in px. */
const DEFAULT_POPOVER_WIDTH = 288;
/** Entrance and exit slide, in px. Reduced motion fades only. */
const POPOVER_SLIDE_PX = 4;
const POPOVER_FADE_SECONDS = 0.14;
/** How long a width change takes, so a step that needs more room grows. */
const POPOVER_RESIZE_SECONDS = 0.22;
const POPOVER_RESIZE_EASE = [0.22, 1, 0.36, 1] as const;
/** Room kept between a start-aligned panel and the viewport edge, in px. */
const VIEWPORT_MARGIN = 12;
const TABBABLE_SELECTOR =
  'input, button, select, textarea, a[href], [tabindex]:not([tabindex="-1"])';

/** The panel's elements that Tab can reach, in document order. */
function tabbablesIn(panel: HTMLElement | null): HTMLElement[] {
  if (panel === null) return [];
  return Array.from(
    panel.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR),
  ).filter(
    (element) =>
      !element.hasAttribute("disabled") &&
      element.tabIndex !== -1 &&
      element.closest("[inert]") === null,
  );
}

export interface LandingPopoverProps {
  anchorRef: RefObject<HTMLElement | null>;
  isOpen: boolean;
  onClose: () => void;
  /** Id of the element that names the panel. */
  labelledBy: string;
  children: ReactNode;
  width?: number;
  /** `menu` lets `LandingMenu` carry its own role on the panel. */
  role?: "dialog" | "menu";
  /** Keyboard handler for the panel, used by the menu's roving focus. */
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
  /** `end` (default) lines the panel's right edge up with the anchor's;
   *  `start` lines up the left edges, so a panel opened from a sidebar
   *  grows away from whatever sits to its left. Both stay on screen. */
  align?: "start" | "end";
  /** For `start` alignment: the element whose left edge the panel lines up
   *  with; the anchor when omitted. */
  startEdgeRef?: RefObject<HTMLElement | null>;
}

/** The anchor's left edge in the viewport, kept current through resizes and
 *  scrolls (any scrolling ancestor) while `isNeeded`; null until measured. */
function useAnchorLeft(
  anchorRef: RefObject<HTMLElement | null>,
  isNeeded: boolean,
): number | null {
  const [anchorLeft, setAnchorLeft] = useState<number | null>(null);
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!isNeeded || !anchor) return;
    const measure = () => setAnchorLeft(anchor.getBoundingClientRect().left);
    const frameId = window.requestAnimationFrame(measure);
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    observer?.observe(anchor);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [anchorRef, isNeeded]);
  return anchorLeft;
}

/** The shared placement pinned by its left edge to the anchor's left edge,
 *  clamped once so the whole panel stays on screen. Pinning the left edge
 *  lets a width change grow the panel to the right. */
function startAlignedStyle(
  style: CSSProperties,
  anchorLeft: number,
  panelWidth: number,
): CSSProperties {
  const largestLeft = window.innerWidth - panelWidth - VIEWPORT_MARGIN;
  const left = Math.max(Math.min(anchorLeft, largestLeft), VIEWPORT_MARGIN);
  return { ...style, right: "auto", left };
}

type PopoverPanelProps = Omit<LandingPopoverProps, "isOpen">;

function PopoverPanel({
  anchorRef,
  onClose,
  labelledBy,
  children,
  width = DEFAULT_POPOVER_WIDTH,
  role = "dialog",
  onKeyDown,
  align = "end",
  startEdgeRef,
}: PopoverPanelProps) {
  const { reducedMotion } = useMotionPrefs();
  const panelRef = useRef<HTMLDivElement>(null);
  const placement = useAnchoredPopover(anchorRef, panelRef, true);
  const isStartAligned = align === "start";
  const anchorLeft = useAnchorLeft(startEdgeRef ?? anchorRef, isStartAligned);
  // A panel on its way out hears no key and no press, so a second close never
  // fires and Escape reaches whatever is underneath.
  const isPresent = useIsPresent();
  // Escape and Tab past either end hand focus back to the anchor; an outside
  // press leaves focus where the press went.
  const closeToAnchor = () => {
    anchorRef.current?.focus();
    onClose();
  };
  useDismissCalendarOnEscape(isPresent, anchorRef, closeToAnchor);
  useOutsideDismiss(isPresent, anchorRef, onClose, {
    additionalInsideRef: panelRef,
  });
  const isPlaced =
    placement !== null && (!isStartAligned || anchorLeft !== null);
  const placedStyle =
    placement !== null && isStartAligned && anchorLeft !== null
      ? startAlignedStyle(placement.style, anchorLeft, width)
      : placement?.style;
  // Hidden until placed, and a hidden panel refuses focus or scrolls the page
  // to its unplaced spot, so the first control takes focus once it is placed.
  useEffect(() => {
    if (!isPlaced || !isPresent) return;
    tabbablesIn(panelRef.current)[0]?.focus();
  }, [isPlaced, isPresent]);
  // The panel sits at the end of the body, so Tab past its last control and
  // Shift+Tab before its first close it and return to the anchor. A menu
  // owns its Tab key.
  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (role !== "dialog" || event.key !== "Tab") return;
    const tabbables = tabbablesIn(panelRef.current);
    const edge = event.shiftKey ? tabbables[0] : tabbables.at(-1);
    if (tabbables.length > 0 && document.activeElement !== edge) return;
    event.preventDefault();
    closeToAnchor();
  };
  const slideOffset = reducedMotion ? 0 : POPOVER_SLIDE_PX;
  const motionTransition = {
    duration: reducedMotion ? 0 : POPOVER_FADE_SECONDS,
    width: {
      duration: reducedMotion ? 0 : POPOVER_RESIZE_SECONDS,
      ease: POPOVER_RESIZE_EASE,
    },
  };

  return (
    <m.div
      ref={panelRef}
      role={role}
      aria-labelledby={labelledBy}
      tabIndex={-1}
      className={styles.panel}
      style={{
        ...placedStyle,
        // Hidden through pointer-events until the first measurement lands.
        pointerEvents: isPlaced ? undefined : "none",
      }}
      initial={{ opacity: 0, y: slideOffset, width }}
      animate={{ opacity: isPlaced ? 1 : 0, y: 0, width }}
      exit={{ opacity: 0, y: slideOffset }}
      transition={motionTransition}
      onKeyDown={onPanelKeyDown}
    >
      {children}
    </m.div>
  );
}

/**
 * A small floating panel for the landing editor: portalled to `document.body`,
 * placed against `anchorRef`, closed by Escape, Tab past either end or a press
 * outside. Only Escape and Tab hand focus back to the anchor. Menus and
 * the tags and add-slot editors share it.
 */
export function LandingPopover({ isOpen, ...panelProps }: LandingPopoverProps) {
  return createPortal(
    <AnimatePresence>
      {isOpen && <PopoverPanel key="landing-popover" {...panelProps} />}
    </AnimatePresence>,
    document.body,
  );
}
