import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { mediaMax } from "../../../shared/theme/breakpoints";
import type { StudioMenuPointSource } from "./studioMenuPlacement";

/** A flyout beside the panel, or the panel's own list swapped in place. */
export type StudioSubmenuMode = "flyout" | "drill";

/** How long the pointer rests on a submenu row before its flyout opens. */
const HOVER_OPEN_MS = 140;
/** How long a flyout waits after the pointer leaves it or its row, so a
 *  diagonal move across a neighbouring row still reaches it. */
const LEAVE_GRACE_MS = 320;

/** The Studio phone layout (the hero's compact cut, 640px, or a phone on
 *  its side) and a touch screen with no mouse: the list swaps in place. */
const DRILL_DOWN_QUERY = `${mediaMax("md")}, (max-height: 500px), (hover: none) and (pointer: coarse)`;

/** A finger menu (a long press, `StudioMenuPointSource` "touch") always
 *  drills down; any other menu follows the layout. */
export function useStudioSubmenuMode(
  pointSource: StudioMenuPointSource | null,
): StudioSubmenuMode {
  const isTouchLayout = useMediaQuery(DRILL_DOWN_QUERY);
  return pointSource === "touch" || isTouchLayout ? "drill" : "flyout";
}

/** The flyout's id, which its row names in `aria-controls`. */
export const submenuFlyoutId = (menuId: string, itemId: string) =>
  `${menuId}-${itemId}`;

/** The arrow that goes into a submenu and the one that comes back out,
 *  mirrored for a right-to-left page. */
export function submenuArrowKeys(element: Element): {
  forward: string;
  back: string;
} {
  const isRtl = getComputedStyle(element).direction === "rtl";
  return isRtl
    ? { forward: "ArrowLeft", back: "ArrowRight" }
    : { forward: "ArrowRight", back: "ArrowLeft" };
}

interface OpenSubmenu {
  id: string;
  /** Opened from the keyboard: its first item takes focus. */
  shouldFocusFirst: boolean;
  /** The mode it opened in: a flip to the other mode closes it. */
  mode: StudioSubmenuMode;
}

/** Where focus goes once a drill-down list has swapped in: the submenu's
 *  first item, or back to the row that opened it. */
export type StudioSubmenuPendingFocus =
  { kind: "first" } | { kind: "row"; id: string };

const isHoverPointer = (event: PointerEvent<HTMLElement>) =>
  event.pointerType !== "touch";

/** Which submenu is open in one StudioMenu panel, and the row and flyout
 *  handlers that open and close it: a short rest opens a flyout, leaving
 *  closes it after a grace period, a click, Enter, Space or the forward
 *  arrow opens it at once. */
export function useStudioSubmenu(mode: StudioSubmenuMode) {
  const [openSubmenu, setOpenSubmenu] = useState<OpenSubmenu | null>(null);
  const openSubmenuRef = useRef(openSubmenu);
  useEffect(() => {
    openSubmenuRef.current = openSubmenu;
  });
  const rowsRef = useRef(new Map<string, HTMLElement>());
  const pendingFocusRef = useRef<StudioSubmenuPendingFocus | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  // Read off the row at each open and close, so a drill-down slides the
  // way the page reads.
  const [isRtl, setIsRtl] = useState(false);
  const readDirection = (id: string) => {
    const row = rowsRef.current.get(id);
    if (row) setIsRtl(getComputedStyle(row).direction === "rtl");
  };

  // The layout flipped between flyout and drill-down while a submenu was
  // open (a resize or a rotation): it closes, and focus goes back to its
  // row once the parent list shows.
  const [modeFlipReturn, setModeFlipReturn] = useState<{ id: string } | null>(
    null,
  );
  // Counts the drill-down's list swaps. It keys each list, so a returning
  // list always mounts afresh and its focus and placement effects run again.
  const [swapCount, setSwapCount] = useState(0);
  const countSwap = () => setSwapCount((count) => count + 1);
  if (openSubmenu !== null && openSubmenu.mode !== mode) {
    setOpenSubmenu(null);
    setModeFlipReturn({ id: openSubmenu.id });
    // Out of a drill-down, the parent list swaps back in.
    if (openSubmenu.mode === "drill") countSwap();
  }
  useEffect(() => {
    if (modeFlipReturn)
      rowsRef.current.get(modeFlipReturn.id)?.focus({ preventScroll: true });
  }, [modeFlipReturn]);

  const clearTimer = (timerRef: { current: number | null }) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };
  const clearTimers = useCallback(() => {
    clearTimer(openTimerRef);
    clearTimer(closeTimerRef);
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const open = (id: string, shouldFocusFirst: boolean) => {
    clearTimers();
    if (mode === "drill") {
      pendingFocusRef.current = { kind: "first" };
      countSwap();
    }
    readDirection(id);
    openSubmenuRef.current = { id, shouldFocusFirst, mode };
    setOpenSubmenu({ id, shouldFocusFirst, mode });
  };
  const close = (shouldFocusRow: boolean) => {
    clearTimers();
    const current = openSubmenuRef.current;
    if (!current) return;
    readDirection(current.id);
    openSubmenuRef.current = null;
    setOpenSubmenu(null);
    if (mode === "drill") {
      pendingFocusRef.current = { kind: "row", id: current.id };
      countSwap();
      return;
    }
    // A flyout closing under the pointer while it holds focus hands focus
    // to its row, so the keyboard never lands on the body. The open row
    // names its flyout in aria-controls.
    const row = rowsRef.current.get(current.id);
    const flyoutId = row?.getAttribute("aria-controls");
    const flyout = flyoutId ? document.getElementById(flyoutId) : null;
    const isFocusInside = flyout?.contains(document.activeElement) ?? false;
    if (shouldFocusRow || isFocusInside) row?.focus({ preventScroll: true });
  };
  const scheduleClose = () => {
    clearTimer(closeTimerRef);
    closeTimerRef.current = window.setTimeout(
      () => close(false),
      LEAVE_GRACE_MS,
    );
  };

  // A row registers once as it mounts (the entry keeps the callback stable);
  // the latest row to mount is the one in place, and a row leaving (a list
  // fading out) never drops it.
  const registerRow = useCallback((id: string, node: HTMLElement | null) => {
    if (!node) return;
    rowsRef.current.set(id, node);
    return () => {
      if (rowsRef.current.get(id) === node) rowsRef.current.delete(id);
    };
  }, []);

  const rowProps = (id: string) => ({
    onClick: (event: MouseEvent<HTMLElement>) => {
      // A click from Enter or Space carries no press count.
      open(id, event.detail === 0);
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== submenuArrowKeys(event.currentTarget).forward) return;
      event.preventDefault();
      open(id, true);
    },
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (mode !== "flyout" || !isHoverPointer(event)) return;
      clearTimer(closeTimerRef);
      if (openSubmenuRef.current?.id === id) return;
      clearTimer(openTimerRef);
      openTimerRef.current = window.setTimeout(
        () => open(id, false),
        HOVER_OPEN_MS,
      );
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      if (mode !== "flyout" || !isHoverPointer(event)) return;
      clearTimer(openTimerRef);
      if (openSubmenuRef.current?.id === id) scheduleClose();
    },
  });

  // The pointer reaching the flyout keeps it open; leaving it starts the
  // same grace period as leaving its row.
  const onFlyoutPointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (isHoverPointer(event)) clearTimer(closeTimerRef);
  };
  const onFlyoutPointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (isHoverPointer(event)) scheduleClose();
  };

  /** The drill-down's pending focus, read once by the list that swapped in. */
  const takePendingFocus = () => {
    const pending = pendingFocusRef.current;
    pendingFocusRef.current = null;
    return pending;
  };

  const current = openSubmenu?.mode === mode ? openSubmenu : null;
  return {
    mode,
    openId: current?.id ?? null,
    shouldFocusFirst: current?.shouldFocusFirst ?? false,
    isRtl,
    swapCount,
    open,
    close,
    registerRow,
    rowProps,
    onFlyoutPointerEnter,
    onFlyoutPointerLeave,
    rowsRef,
    takePendingFocus,
  };
}

export type StudioSubmenuState = ReturnType<typeof useStudioSubmenu>;
