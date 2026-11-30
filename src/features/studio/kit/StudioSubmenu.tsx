import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { STUDIO_EXIT, STUDIO_FADE, STUDIO_SPRING } from "../studioMotion";
import type { StudioMenuChoose } from "./StudioMenuEntry";
import { StudioMenuItems } from "./StudioMenuList";
import {
  isSamePosition,
  measureViewportInsets,
  placeStudioSubmenu,
  unplacedMenuStyle,
  type StudioMenuPosition,
} from "./studioMenuPlacement";
import { runFadeOnFrameLoop } from "./studioMenuMotion";
import type { StudioMenuSubmenu } from "./studioMenuTypes";
import { ownMenuItems, useStudioMenuKeys } from "./useStudioMenuKeys";
import {
  submenuArrowKeys,
  submenuFlyoutId,
  type StudioSubmenuState,
} from "./useStudioSubmenu";
import styles from "./StudioMenu.module.css";

/** Places the flyout beside its row from layout offsets, which the panel's
 *  entrance scale leaves alone, and keeps it there as it changes size. The
 *  flyout sits inside the panel, so the result is from the panel's padding
 *  edge. */
function useFlyoutPosition(
  flyoutRef: RefObject<HTMLDivElement | null>,
  rowsRef: RefObject<Map<string, HTMLElement>>,
  itemId: string,
  panelRef: RefObject<HTMLDivElement | null>,
  listRef: RefObject<HTMLDivElement | null>,
  panelPosition: StudioMenuPosition | null,
): StudioMenuPosition | null {
  const [position, setPosition] = useState<StudioMenuPosition | null>(null);
  const panelTop = panelPosition?.top ?? null;
  const panelLeft = panelPosition?.left ?? null;
  useLayoutEffect(() => {
    const flyout = flyoutRef.current;
    const panel = panelRef.current;
    const list = listRef.current;
    const row = rowsRef.current.get(itemId);
    if (!flyout || !panel || !list || !row || panelTop === null) return;
    if (panelLeft === null) return;
    const isRtl = getComputedStyle(panel).direction === "rtl";
    const insets = measureViewportInsets();
    const place = () => {
      // The row's offset parent is the list (positioned for popLayout),
      // whose own offset parent is the panel.
      const rowTop =
        panelTop +
        panel.clientTop +
        list.offsetTop +
        row.offsetTop -
        list.scrollTop;
      const padding = parseFloat(getComputedStyle(flyout).paddingTop) || 0;
      const next = placeStudioSubmenu({
        row: { top: rowTop, bottom: rowTop + row.offsetHeight },
        parent: { left: panelLeft, right: panelLeft + panel.offsetWidth },
        menuWidth: flyout.offsetWidth,
        menuHeight:
          flyout.scrollHeight + flyout.offsetHeight - flyout.clientHeight,
        rowInset: flyout.clientTop + padding,
        isRtl,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        insets,
      });
      const local = {
        ...next,
        top: next.top - panelTop - panel.clientTop,
        left: next.left - panelLeft - panel.clientLeft,
      };
      setPosition((previous) =>
        isSamePosition(previous, local) ? previous : local,
      );
    };
    place();
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    resizeObserver?.observe(flyout);
    return () => resizeObserver?.disconnect();
  }, [flyoutRef, rowsRef, itemId, panelRef, listRef, panelTop, panelLeft]);
  return position;
}

interface FlyoutProps {
  menuId: string;
  item: StudioMenuSubmenu;
  submenu: StudioSubmenuState;
  panelRef: RefObject<HTMLDivElement | null>;
  listRef: RefObject<HTMLDivElement | null>;
  panelPosition: StudioMenuPosition | null;
  onChoose: StudioMenuChoose;
  /** Tab from the flyout: the whole menu closes, as Tab does in it. */
  onTab: () => void;
}

/** A computer's submenu: a menu of its own beside the parent panel, named
 *  after its row. Its keys are the panel's (arrows, Home, End, letters),
 *  and the back arrow or Escape closes it onto its row. */
export function StudioSubmenuFlyout({
  menuId,
  item,
  submenu,
  panelRef,
  listRef,
  panelPosition,
  onChoose,
  onTab,
}: FlyoutProps) {
  const { reducedMotion } = useMotionPrefs();
  const isPresent = useIsPresent();
  const flyoutRef = useRef<HTMLDivElement | null>(null);
  const { rowsRef, shouldFocusFirst } = submenu;
  const position = useFlyoutPosition(
    flyoutRef,
    rowsRef,
    item.id,
    panelRef,
    listRef,
    panelPosition,
  );
  useStudioMenuKeys(flyoutRef, {
    onEscape: () => submenu.close(true),
    onTab,
    // Focus moving back into the parent list closes the flyout; leaving
    // the menu altogether is the panel's to handle.
    onFocusLeave: (next) => {
      if (panelRef.current?.contains(next)) submenu.close(false);
    },
  });
  const isPlaced = position !== null;
  useEffect(() => {
    if (!isPresent || !isPlaced || !shouldFocusFirst) return;
    const flyout = flyoutRef.current;
    if (flyout) ownMenuItems(flyout)[0]?.focus({ preventScroll: true });
  }, [isPresent, isPlaced, shouldFocusFirst, flyoutRef]);

  const fade = reducedMotion ? { duration: 0.12 } : STUDIO_FADE;
  return (
    <m.div
      ref={flyoutRef}
      id={submenuFlyoutId(menuId, item.id)}
      role="menu"
      aria-label={item.label}
      className={`${styles.surface} ${styles.submenu}`}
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
      // The flyout's fades end on their last value, with no frame back at
      // the start one.
      onUpdate={runFadeOnFrameLoop}
      onKeyDown={(event) => {
        if (event.key !== submenuArrowKeys(event.currentTarget).back) return;
        event.preventDefault();
        submenu.close(true);
      }}
      onPointerEnter={submenu.onFlyoutPointerEnter}
      onPointerLeave={submenu.onFlyoutPointerLeave}
    >
      <StudioMenuItems
        items={item.items}
        menuId={menuId}
        submenu={null}
        onChoose={onChoose}
      />
    </m.div>
  );
}
