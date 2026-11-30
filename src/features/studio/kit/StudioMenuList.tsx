import {
  useLayoutEffect,
  useRef,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { STUDIO_EXIT, STUDIO_FADE } from "../studioMotion";
import {
  StudioMenuBackEntry,
  StudioMenuEntry,
  StudioSubmenuEntry,
  type StudioMenuChoose,
} from "./StudioMenuEntry";
import {
  isStudioMenuSeparator,
  isStudioMenuSubmenu,
  type StudioMenuItem,
  type StudioMenuSubmenu,
} from "./studioMenuTypes";
import { runFadeOnFrameLoop } from "./studioMenuMotion";
import { ownMenuItems } from "./useStudioMenuKeys";
import { submenuFlyoutId, type StudioSubmenuState } from "./useStudioSubmenu";
import styles from "./StudioMenu.module.css";

/** One list of rows. A submenu row shows only where `submenu` is given:
 *  submenus go one level deep. */
export function StudioMenuItems({
  items,
  menuId,
  submenu,
  onChoose,
}: {
  items: StudioMenuItem[];
  menuId: string;
  submenu: StudioSubmenuState | null;
  onChoose: StudioMenuChoose;
}) {
  return items.map((item) => {
    if (isStudioMenuSeparator(item))
      return (
        <div key={item.id} role="separator" className={styles.separator} />
      );
    if (isStudioMenuSubmenu(item))
      return submenu ? (
        <StudioSubmenuEntry
          key={item.id}
          item={item}
          submenu={submenu}
          flyoutId={submenuFlyoutId(menuId, item.id)}
        />
      ) : null;
    return <StudioMenuEntry key={item.id} item={item} onChoose={onChoose} />;
  });
}

/** How far a drill-down list slides as it swaps, in px. */
const LEVEL_SHIFT = 16;

/** The outgoing list's fade, in seconds: quicker than the incoming one. */
const LEVEL_LEAVE_DURATION = 0.09;
/** How long the incoming list waits before it fades in, in seconds. */
const LEVEL_ENTER_DELAY = 0.05;

/** `direction` already carries the reading direction (StudioMenuList). */
const levelShift = (direction: number) => direction * LEVEL_SHIFT;

/** Marks a list that has more rows below its fold, so its bottom edge
 *  fades as a cue to scroll; the cue goes once the end is in view. */
function markScrollCue(list: HTMLElement) {
  const isClipped = list.scrollTop + list.clientHeight < list.scrollHeight - 1;
  if (isClipped) list.dataset.scrollable = "true";
  else delete list.dataset.scrollable;
}

/** One list the drill-down shows: the parent's rows, or a submenu's under
 *  its Back row. It slides in from the side it is going towards and tells
 *  the panel once it is in the DOM, so the panel re-places itself and moves
 *  focus before the first paint. The outgoing list lifts out of the flow
 *  (popLayout) and fades over the incoming one, so both run together. */
function StudioMenuLevel({
  ref,
  direction,
  back,
  onShown,
  children,
}: {
  /** AnimatePresence's popLayout measures the outgoing list through it. */
  ref?: Ref<HTMLDivElement>;
  /** +1 for a submenu coming in, -1 for the parent coming back, negated
   *  on a right-to-left page. */
  direction: number;
  back?: { label: string; accessibleLabel: string; onBack: () => void };
  onShown: () => void;
  children: ReactNode;
}) {
  const { reducedMotion } = useMotionPrefs();
  // The list on its way out takes no more presses.
  const isPresent = useIsPresent();
  const onShownRef = useRef(onShown);
  useLayoutEffect(() => {
    onShownRef.current = onShown;
  });
  useLayoutEffect(() => {
    onShownRef.current();
  }, []);
  // Staggered so the two lists' words barely cross: the outgoing one is
  // nearly gone before the incoming one shows. Reduced motion is a plain
  // quick crossfade.
  const quickFade = { duration: 0.12 };
  const enterTransition = reducedMotion
    ? quickFade
    : {
        duration: STUDIO_FADE.duration - LEVEL_ENTER_DELAY,
        ease: STUDIO_FADE.ease,
        delay: LEVEL_ENTER_DELAY,
      };
  const leaveTransition = reducedMotion
    ? quickFade
    : { duration: LEVEL_LEAVE_DURATION, ease: STUDIO_EXIT.ease };
  return (
    <m.div
      ref={ref}
      // The panel sizes itself to the list still in place (listContentHeight);
      // the list on its way out is hidden from screen readers and from
      // focus and the keys (ownMenuItems skips inert rows).
      data-level-present={isPresent || undefined}
      aria-hidden={!isPresent || undefined}
      inert={!isPresent || undefined}
      style={{ pointerEvents: isPresent ? undefined : "none" }}
      custom={direction}
      variants={{
        enter: (shift: number) => ({
          opacity: 0,
          x: reducedMotion ? 0 : levelShift(shift),
        }),
        shown: { opacity: 1, x: 0, transition: enterTransition },
        leave: (shift: number) => ({
          opacity: 0,
          x: reducedMotion ? 0 : levelShift(-shift),
          transition: leaveTransition,
        }),
      }}
      initial="enter"
      animate="shown"
      exit="leave"
      // The outgoing list ends at opacity 0 and the incoming one at 1, with
      // no frame between the fade's end and its last value.
      onUpdate={runFadeOnFrameLoop}
    >
      {back && (
        <>
          <StudioMenuBackEntry
            label={back.label}
            accessibleLabel={back.accessibleLabel}
            onBack={back.onBack}
          />
          <div role="separator" className={styles.separator} />
        </>
      )}
      {children}
    </m.div>
  );
}

/** The panel's scrolling list. On a phone an open submenu swaps the rows
 *  for its own under a Back row; once the new list is in, the panel fits
 *  it (`onSwap`) and focus moves to the submenu's first item or back to
 *  its row. A scroll closes a flyout, which would part from its row, and
 *  so does keyboard focus moving to another row. */
export function StudioMenuList({
  listRef,
  panelRef,
  menuId,
  items,
  submenu,
  drillItem,
  onChoose,
  onSwap,
}: {
  listRef: RefObject<HTMLDivElement | null>;
  panelRef: RefObject<HTMLDivElement | null>;
  menuId: string;
  items: StudioMenuItem[];
  submenu: StudioSubmenuState;
  drillItem: StudioMenuSubmenu | null;
  onChoose: StudioMenuChoose;
  onSwap: () => void;
}) {
  const { t } = useTranslation();
  // Back's name holds its visible text, the submenu's name (WCAG 2.5.3).
  const backNameOf = (label: string) => `${t("studio:shell.back")}, ${label}`;
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    markScrollCue(list);
    // The panel's placement changes the list's height: the cue follows.
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => markScrollCue(list));
    resizeObserver?.observe(list);
    return () => resizeObserver?.disconnect();
  }, [listRef]);
  const onLevelShown = () => {
    const list = listRef.current;
    // A submenu always opens at its top, Back in view.
    if (list && drillItem) list.scrollTop = 0;
    onSwap();
    if (list) markScrollCue(list);
    const pending = submenu.takePendingFocus();
    const panel = panelRef.current;
    if (!pending || !panel) return;
    const levelItems = ownMenuItems(panel);
    const target =
      pending.kind === "row"
        ? submenu.rowsRef.current.get(pending.id)
        : (levelItems[1] ?? levelItems[0]);
    target?.focus({ preventScroll: true });
    // Back on the parent list: its row comes into view, wherever the list
    // was scrolled.
    if (pending.kind === "row" && target && "scrollIntoView" in target)
      target.scrollIntoView({ block: "nearest" });
  };
  const direction = (drillItem ? 1 : -1) * (submenu.isRtl ? -1 : 1);
  return (
    <div
      ref={listRef}
      className={styles.list}
      onScroll={(event) => {
        markScrollCue(event.currentTarget);
        if (submenu.mode === "flyout" && submenu.openId) submenu.close(false);
      }}
      // Keyboard focus moving to another parent row closes the flyout.
      onFocus={(event) => {
        const openId = submenu.openId;
        if (submenu.mode !== "flyout" || openId === null) return;
        if (event.target !== submenu.rowsRef.current.get(openId))
          submenu.close(false);
      }}
    >
      <AnimatePresence
        mode="popLayout"
        initial={false}
        custom={direction}
        onExitComplete={() => {
          if (listRef.current) markScrollCue(listRef.current);
        }}
      >
        <StudioMenuLevel
          key={`${drillItem?.id ?? "root"}-${submenu.swapCount}`}
          direction={direction}
          back={
            drillItem
              ? {
                  label: drillItem.label,
                  accessibleLabel: backNameOf(drillItem.label),
                  onBack: () => submenu.close(true),
                }
              : undefined
          }
          onShown={onLevelShown}
        >
          <StudioMenuItems
            items={drillItem ? drillItem.items : items}
            menuId={menuId}
            submenu={drillItem ? null : submenu}
            onChoose={onChoose}
          />
        </StudioMenuLevel>
      </AnimatePresence>
      {submenu.mode === "drill" && (
        <StudioMenuSizer items={items} backNameOf={backNameOf} />
      )}
    </div>
  );
}

const ignoreChoice: StudioMenuChoose = () => undefined;
const ignoreBack = () => undefined;

/** Every submenu's rows, laid out at no height and hidden from everyone,
 *  so the panel is as wide from the start as the widest list a drill-down
 *  can swap in, and the width never changes at a swap. */
function StudioMenuSizer({
  items,
  backNameOf,
}: {
  items: StudioMenuItem[];
  backNameOf: (label: string) => string;
}) {
  const submenus = items.filter(isStudioMenuSubmenu);
  if (submenus.length === 0) return null;
  return (
    <div className={styles.sizer} aria-hidden="true" inert>
      {submenus.map((submenuItem) => (
        <div key={submenuItem.id}>
          <StudioMenuBackEntry
            label={submenuItem.label}
            accessibleLabel={backNameOf(submenuItem.label)}
            onBack={ignoreBack}
          />
          <StudioMenuItems
            items={submenuItem.items}
            menuId=""
            submenu={null}
            onChoose={ignoreChoice}
          />
        </div>
      ))}
    </div>
  );
}
