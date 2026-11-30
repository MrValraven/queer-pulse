import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useOutsideDismiss } from "../../../shared/hooks/useOutsideDismiss";
import { STUDIO_EXIT, STUDIO_FADE, STUDIO_SPRING } from "../studioMotion";
import type { StudioMenuChoose } from "./StudioMenuEntry";
import { StudioMenuList } from "./StudioMenuList";
import { runFadeOnFrameLoop } from "./studioMenuMotion";
import {
  isSamePosition,
  measureViewportInsets,
  placeStudioMenu,
  pointRect,
  unplacedMenuStyle,
  type StudioMenuPlacement,
  type StudioMenuPointSource,
  type StudioMenuPosition,
} from "./studioMenuPlacement";
import { StudioSubmenuFlyout } from "./StudioSubmenu";
import {
  isStudioMenuSubmenu,
  type StudioMenuItem,
  type StudioMenuSubmenu,
} from "./studioMenuTypes";
import { ownMenuItems, useStudioMenuKeys } from "./useStudioMenuKeys";
import {
  submenuArrowKeys,
  useStudioSubmenu,
  useStudioSubmenuMode,
} from "./useStudioSubmenu";
import styles from "./StudioMenu.module.css";

export type {
  StudioMenuAction,
  StudioMenuItem,
  StudioMenuSeparator,
  StudioMenuSubmenu,
} from "./studioMenuTypes";

/** Viewport coordinates, and how they were asked for (useStudioContextMenu
 *  sets `source`; a finger menu opens above and beside the finger). */
type StudioMenuAnchorPoint = {
  x: number;
  y: number;
  source?: StudioMenuPointSource;
};

export interface StudioMenuProps {
  /** The opener, usually an `IconButton`. Null for a context menu, which
   *  opens at `anchorPoint`. */
  trigger: ReactElement | null;
  /** The menu's accessible name. */
  label: string;
  items: StudioMenuItem[];
  /** Viewport coordinates for a context menu. */
  anchorPoint?: StudioMenuAnchorPoint | null;
  /** Controlled open state. Left out, the trigger toggles it; a menu with no
   *  trigger is open while `anchorPoint` is set. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  placement?: StudioMenuPlacement;
  /** Where focus goes when the menu closes, and so where a dialog opened
   *  from an item hands it back. A context menu passes its row; left out,
   *  it is the trigger, or whatever had focus when the menu opened. */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

interface TriggerProps {
  ref?: Ref<HTMLElement>;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  "aria-haspopup"?: "menu";
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

interface PanelProps {
  id: string;
  label: string;
  items: StudioMenuItem[];
  placement: StudioMenuPlacement;
  anchorPoint: StudioMenuAnchorPoint | null;
  triggerRef: RefObject<HTMLElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  restoreFocusRef: RefObject<HTMLElement | null>;
  focusEdgeRef: RefObject<"first" | "last">;
  /** Opened by a press (mouse, pen or finger): the first item takes focus
   *  without its ring, until a key is pressed inside the menu. */
  isPointerOpened: boolean;
  onClose: (shouldReturnFocus: boolean) => void;
}

/** A scroll that moved the context menu's row away from its point: the
 *  page itself, or a container holding the row. A shelf, the lyrics or a
 *  chat scrolling somewhere else leaves the menu open. */
function isScrollOfAnchor(target: EventTarget | null, anchor: Element | null) {
  if (
    target === document ||
    target === document.scrollingElement ||
    target === document.documentElement ||
    target === document.body
  )
    return true;
  return (
    target instanceof Element && anchor !== null && target.contains(anchor)
  );
}

/** Whether the trigger still shows at its centre: a top bar sliding over it
 *  or a scroll out of the viewport hides it. The panel itself counts as
 *  showing it, since a clamped panel on a small screen may sit over its
 *  trigger. Without elementFromPoint (jsdom) it always shows. */
function isTriggerVisible(trigger: HTMLElement, panel: HTMLElement) {
  if (typeof document.elementFromPoint !== "function") return true;
  const triggerBounds = trigger.getBoundingClientRect();
  const hitNode = document.elementFromPoint(
    triggerBounds.left + triggerBounds.width / 2,
    triggerBounds.top + triggerBounds.height / 2,
  );
  if (!hitNode) return false;
  return trigger.contains(hitNode) || panel.contains(hitNode);
}

/** The list's natural height: its padding and the level still in place.
 *  An outgoing level lifted out by popLayout overflows the list for a
 *  moment, so the list's scroll height would count it. */
function listContentHeight(list: HTMLElement): number {
  const level = list.querySelector<HTMLElement>(
    ":scope > [data-level-present]",
  );
  if (!level) return list.scrollHeight;
  const style = getComputedStyle(list);
  const padding =
    (parseFloat(style.paddingTop) || 0) +
    (parseFloat(style.paddingBottom) || 0);
  return level.offsetHeight + padding;
}

/** A placement asked for by a list swap. */
type SwapPlacement = { isAnimated: boolean };

/** Glides the panel from its old box to the new list's over STUDIO_FADE.
 *  A Web Animation leaves no inline style behind, so the panel's own style
 *  (and motion's scale on the same node) stays untouched. */
function animatePanelResize(
  panel: HTMLElement,
  from: { top: number; height: number },
  to: { top: number; height: number },
): Animation | null {
  if (typeof panel.animate !== "function") return null;
  if (from.top === to.top && from.height === to.height) return null;
  return panel.animate(
    [
      { top: `${from.top}px`, height: `${from.height}px` },
      { top: `${to.top}px`, height: `${to.height}px` },
    ],
    {
      duration: STUDIO_FADE.duration * 1000,
      easing: `cubic-bezier(${STUDIO_FADE.ease.join(", ")})`,
    },
  );
}

/** Places the panel against its trigger or point, then follows a resize and
 *  a change in its own size. A trigger menu follows a scroll until its
 *  trigger is covered or scrolled away, then closes; a context menu closes
 *  on a scroll that carries its row away. `replace` places it again at
 *  once, for a drill-down list that just swapped in: from then on the
 *  panel keeps its side and its width, and with `isAnimated` its height
 *  and top glide to the new list's. */
function useMenuPosition(
  panelRef: RefObject<HTMLDivElement | null>,
  listRef: RefObject<HTMLDivElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
  anchorPoint: StudioMenuAnchorPoint | null,
  placement: StudioMenuPlacement,
  onScrollAway: () => void,
  returnFocusRef?: RefObject<HTMLElement | null>,
): {
  position: StudioMenuPosition | null;
  replace: (isAnimated: boolean) => void;
} {
  const [position, setPosition] = useState<StudioMenuPosition | null>(null);
  const placeRef = useRef<((swap: SwapPlacement | null) => void) | null>(null);
  const replace = useCallback(
    (isAnimated: boolean) => placeRef.current?.({ isAnimated }),
    [],
  );
  const onScrollAwayRef = useRef(onScrollAway);
  useEffect(() => {
    onScrollAwayRef.current = onScrollAway;
  });
  const pointX = anchorPoint?.x ?? null;
  const pointY = anchorPoint?.y ?? null;
  const pointSource = anchorPoint ? (anchorPoint.source ?? "mouse") : null;
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const point =
      pointX !== null && pointY !== null ? { x: pointX, y: pointY } : null;
    const isPoint = point !== null;
    const isRtl = getComputedStyle(panel).direction === "rtl";
    let insets = measureViewportInsets();
    // The row a context menu belongs to: the caller's focus target, else
    // what lies under the point (the panel takes no pointer until it is
    // placed, so it is not hit).
    const pointAnchor = point
      ? (returnFocusRef?.current ??
        document.elementFromPoint?.(point.x, point.y) ??
        null)
      : null;
    // What the last pass placed, and whether a swap has locked the side and
    // the width (so a list swap never jumps across the trigger or narrows).
    let placed: StudioMenuPosition | null = null;
    let shownHeight = 0;
    let isLocked = false;
    let lockedWidth = 0;
    let glide: Animation | null = null;
    const place = (swap: SwapPlacement | null) => {
      const anchor = point
        ? pointRect(point)
        : triggerRef.current?.getBoundingClientRect();
      if (!anchor) return;
      if (swap) isLocked = true;
      if (isLocked && lockedWidth > 0)
        panel.style.minInlineSize = `${lockedWidth}px`;
      // The natural height, whatever max-height the last pass set; offset
      // sizes ignore the entrance scale. The list scrolls inside the
      // panel, so its scroll height is the content's.
      const borders = panel.offsetHeight - panel.clientHeight;
      const list = listRef.current;
      const contentHeight = list ? listContentHeight(list) : panel.scrollHeight;
      const menuWidth = panel.offsetWidth;
      lockedWidth = Math.max(lockedWidth, menuWidth);
      const next = placeStudioMenu({
        anchor,
        menuWidth,
        menuHeight: contentHeight + borders,
        placement,
        pointSource: isPoint ? (pointSource ?? "mouse") : null,
        isRtl,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        insets,
        lockedIsFlippedUp: isLocked ? (placed?.isFlippedUp ?? null) : null,
      });
      const nextShownHeight = Math.min(contentHeight + borders, next.maxHeight);
      if (swap?.isAnimated && placed && shownHeight > 0) {
        // A second swap mid-glide starts from where the panel stands now.
        const isGliding = glide?.playState === "running";
        const from = isGliding
          ? {
              top: parseFloat(getComputedStyle(panel).top) || placed.top,
              // Layout height, which the entrance scale leaves alone.
              height: panel.offsetHeight,
            }
          : { top: placed.top, height: shownHeight };
        glide?.cancel();
        glide = animatePanelResize(panel, from, {
          top: next.top,
          height: nextShownHeight,
        });
      }
      placed = next;
      shownHeight = nextShownHeight;
      setPosition((previous) =>
        isSamePosition(previous, next) ? previous : next,
      );
    };
    const onResize = () => {
      insets = measureViewportInsets();
      // A new viewport may be narrower than the width the panel held.
      lockedWidth = 0;
      panel.style.minInlineSize = "";
      place(null);
    };
    // Capture: the trigger may sit in a scrolling column. The panel's own
    // scroll (a long menu on a short screen) is neither.
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && panel.contains(event.target)) return;
      if (!isPoint) {
        const trigger = triggerRef.current;
        if (trigger && !isTriggerVisible(trigger, panel))
          onScrollAwayRef.current();
        else place(null);
      } else if (isScrollOfAnchor(event.target, pointAnchor))
        onScrollAwayRef.current();
    };
    place(null);
    placeRef.current = place;
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => place(null));
    resizeObserver?.observe(panel);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      placeRef.current = null;
      glide?.cancel();
      panel.style.minInlineSize = "";
      resizeObserver?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [
    panelRef,
    listRef,
    triggerRef,
    returnFocusRef,
    pointX,
    pointY,
    pointSource,
    placement,
  ]);
  return { position, replace };
}

function StudioMenuPanel({
  id,
  label,
  items,
  placement,
  anchorPoint,
  triggerRef,
  panelRef,
  returnFocusRef,
  restoreFocusRef,
  focusEdgeRef,
  isPointerOpened,
  onClose,
}: PanelProps) {
  const { reducedMotion } = useMotionPrefs();
  const isPresent = useIsPresent();
  const [hasUsedKeys, setHasUsedKeys] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const submenuMode = useStudioSubmenuMode(
    anchorPoint ? (anchorPoint.source ?? "mouse") : null,
  );
  const submenu = useStudioSubmenu(submenuMode);
  const openItem =
    items.find(
      (item): item is StudioMenuSubmenu =>
        isStudioMenuSubmenu(item) && item.id === submenu.openId,
    ) ?? null;
  const drillItem = submenu.mode === "drill" ? openItem : null;
  const flyoutItem = submenu.mode === "flyout" ? openItem : null;
  const { position, replace } = useMenuPosition(
    panelRef,
    listRef,
    triggerRef,
    anchorPoint,
    placement,
    () => onClose(false),
    returnFocusRef,
  );
  useStudioMenuKeys(panelRef, {
    // A first Escape closes an open submenu onto its row, a second the menu.
    onEscape: () => {
      if (openItem) submenu.close(true);
      else onClose(true);
    },
    onTab: () => onClose(true),
    onFocusLeave: (next) => {
      if (next !== triggerRef.current) onClose(false);
    },
  });
  // Focus goes back on close to the caller's target, else the trigger, else
  // whatever had focus when a context menu opened. Then the first (or, opened with
  // ArrowUp, the last) item takes focus, from a press or a key alike, with
  // or without reduced motion. It waits for the first placement, so the
  // panel stands where it shows before focus lands in it (unplacedMenuStyle
  // keeps it clipped away until then and leaves its items focusable).
  const isPlaced = position !== null;
  useEffect(() => {
    if (!isPresent || !isPlaced) return;
    const active = document.activeElement;
    restoreFocusRef.current =
      returnFocusRef?.current ??
      triggerRef.current ??
      (active instanceof HTMLElement && active !== document.body
        ? active
        : null);
    const panel = panelRef.current;
    const menuItems = panel ? ownMenuItems(panel) : [];
    const target =
      focusEdgeRef.current === "last"
        ? menuItems[menuItems.length - 1]
        : menuItems[0];
    target?.focus({ preventScroll: true });
  }, [
    isPresent,
    isPlaced,
    panelRef,
    triggerRef,
    returnFocusRef,
    restoreFocusRef,
    focusEdgeRef,
  ]);

  // Focus is back on the opener before the action runs, so a dialog the
  // action opens hands focus back to it on close. Nothing waits between
  // the two: a share sheet needs the press that chose it.
  const onChoose: StudioMenuChoose = (chosen, isLink) => {
    onClose(!isLink);
    chosen.onSelect();
  };
  const fade = reducedMotion ? { duration: 0.12 } : STUDIO_FADE;
  return (
    <m.div
      ref={panelRef}
      id={id}
      role="menu"
      aria-label={drillItem ? drillItem.label : label}
      className={`${styles.surface} ${styles.menu}`}
      data-align={position?.isAlignedStart ? "start" : undefined}
      data-placement={position?.isFlippedUp ? "up" : undefined}
      data-opened-by={isPointerOpened && !hasUsedKeys ? "pointer" : undefined}
      // Any key inside the menu brings the focus ring back, so an arrow
      // press after a tap shows where focus is.
      onKeyDown={(event) => {
        setHasUsedKeys(true);
        if (!drillItem) return;
        if (event.key !== submenuArrowKeys(event.currentTarget).back) return;
        event.preventDefault();
        submenu.close(true);
      }}
      style={{
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        maxHeight: position?.maxHeight,
        transformOrigin: position?.transformOrigin,
        ...unplacedMenuStyle(isPlaced, isPresent),
      }}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={{
        opacity: 1,
        scale: 1,
        transition: reducedMotion ? fade : { ...STUDIO_SPRING, opacity: fade },
      }}
      exit={{
        opacity: 0,
        scale: reducedMotion ? 1 : 0.96,
        transition: reducedMotion ? fade : STUDIO_EXIT,
      }}
      // The panel's fades end on their last value, with no frame back at
      // the start one.
      onUpdate={runFadeOnFrameLoop}
    >
      <StudioMenuList
        listRef={listRef}
        panelRef={panelRef}
        menuId={id}
        items={items}
        submenu={submenu}
        drillItem={drillItem}
        onChoose={onChoose}
        onSwap={() => replace(!reducedMotion)}
      />
      <AnimatePresence>
        {flyoutItem && (
          <StudioSubmenuFlyout
            key={flyoutItem.id}
            menuId={id}
            item={flyoutItem}
            submenu={submenu}
            panelRef={panelRef}
            listRef={listRef}
            panelPosition={position}
            onChoose={onChoose}
            onTab={() => onClose(true)}
          />
        )}
      </AnimatePresence>
    </m.div>
  );
}

/** Studio's one menu: a trigger menu (pass `trigger`) or a context menu
 *  (pass `anchorPoint`, trigger null). It portals to the body, springs open
 *  from the corner nearest its anchor and keeps inside the viewport above
 *  the player bar and the tab bar. Arrows, Home, End and type-ahead move
 *  focus; Escape, Tab, a press outside and focus leaving close it, and
 *  Escape hands focus back. */
export function StudioMenu({
  trigger,
  label,
  items,
  anchorPoint = null,
  isOpen,
  onOpenChange,
  placement = "bottom-end",
  returnFocusRef,
}: StudioMenuProps) {
  const menuId = useId();
  const [isOpenInternal, setIsOpenInternal] = useState(false);
  const isControlled = isOpen !== undefined;
  const isMenuOpen =
    isOpen ?? (trigger === null ? anchorPoint !== null : isOpenInternal);
  const triggerRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const focusEdgeRef = useRef<"first" | "last">("first");
  const [isTriggerPressOpen, setIsTriggerPressOpen] = useState(false);
  // A press opens without the first item's focus ring; Enter, Space, an
  // arrow on the trigger or the keyboard's context-menu key keep it.
  const isPointerOpened = trigger
    ? isTriggerPressOpen
    : anchorPoint !== null && anchorPoint.source !== "keyboard";

  const setMenuOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setIsOpenInternal(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );
  // Escape, focus leaving and an outside press can all land on one close:
  // only the first one counts.
  const isMenuOpenRef = useRef(isMenuOpen);
  useEffect(() => {
    isMenuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);
  const close = useCallback(
    (shouldReturnFocus: boolean) => {
      if (!isMenuOpenRef.current) return;
      isMenuOpenRef.current = false;
      setMenuOpen(false);
      const target = restoreFocusRef.current;
      if (shouldReturnFocus && target?.isConnected)
        target.focus({ preventScroll: true });
    },
    [setMenuOpen],
  );
  useOutsideDismiss(isMenuOpen, panelRef, () => close(false), {
    additionalInsideRef: triggerRef,
  });
  // The trigger's own ref (a caller that holds one) still gets the node.
  const ownRef = (trigger?.props as TriggerProps | undefined)?.ref;
  const setTriggerNode = useCallback(
    (node: HTMLElement | null) => {
      triggerRef.current = node;
      assignRef(ownRef, node);
    },
    [ownRef],
  );

  let triggerElement: ReactNode = null;
  if (trigger) {
    const typedTrigger = trigger as ReactElement<TriggerProps>;
    const { onClick, onKeyDown } = typedTrigger.props;
    // eslint-disable-next-line react-hooks/refs -- the handlers read the refs only once the trigger is pressed, after render
    triggerElement = cloneElement(typedTrigger, {
      ref: setTriggerNode,
      "aria-haspopup": "menu",
      "aria-expanded": isMenuOpen,
      "aria-controls": isMenuOpen ? menuId : undefined,
      onClick: (event: MouseEvent<HTMLElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        focusEdgeRef.current = "first";
        if (isMenuOpen) close(true);
        else {
          // A click from Enter or Space carries no press count.
          setIsTriggerPressOpen(event.detail > 0);
          setMenuOpen(true);
        }
      },
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        onKeyDown?.(event);
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        focusEdgeRef.current = event.key === "ArrowUp" ? "last" : "first";
        setIsTriggerPressOpen(false);
        setMenuOpen(true);
      },
    });
  }

  return (
    <>
      {triggerElement}
      {createPortal(
        <AnimatePresence>
          {isMenuOpen && (
            <StudioMenuPanel
              key="menu"
              id={menuId}
              label={label}
              items={items}
              placement={placement}
              anchorPoint={anchorPoint}
              triggerRef={triggerRef}
              panelRef={panelRef}
              returnFocusRef={returnFocusRef}
              restoreFocusRef={restoreFocusRef}
              focusEdgeRef={focusEdgeRef}
              isPointerOpened={isPointerOpened}
              onClose={close}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
