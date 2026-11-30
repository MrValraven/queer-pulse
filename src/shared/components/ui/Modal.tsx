import {
  useId,
  useRef,
  type ReactNode,
  type RefObject,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import { PresenceContext } from "motion/react";
import { useTranslation } from "../../i18n/useTranslation";
import { useDismiss, useScrimDismiss } from "./useDismiss";
import { useInertWhileCovered } from "./modalStack";
import { useFocusHandBack, useModalExit } from "./useModalExit";
import { IsInsideModalContext } from "./modalBodyContext";
import { useDialogTheme } from "./dialogThemeContext";
import styles from "./Modal.module.css";

interface ModalProps {
  title: ReactNode;
  onClose: () => void;
  eyebrow?: ReactNode;
  sub?: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
  /** Near-full-viewport editing surface (tables, multi-section editors). The
   *  head and footer stay pinned and only the body scrolls; on mobile it is the
   *  same bottom sheet every other <Modal> becomes. */
  full?: boolean;
  className?: string;
  /** Extra class on the scrolling body, for an editor that lays its body out
   *  itself (a pinned side rail beside its own scrolling column, say) and so
   *  needs the body's padding and overflow changed. Off by default, so every
   *  other dialog keeps the shared body exactly as it is. */
  bodyClassName?: string;
  /** Extra class on the head's sub line, for an editor that hides or restyles
   *  it at some sizes (a sub that repeats the body's own hints on a phone,
   *  say). Off by default, so every other dialog keeps the shared sub. */
  subClassName?: string;
  children: ReactNode;
  /** Overrides the default "focus the first focusable element" rule on open
   *  (see `useDismiss`'s own doc), for the rare dialog where a SPECIFIC
   *  footer action, not the head's close button, must be where focus lands. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** For a phone sheet whose body needs every row above the on-screen
   *  keyboard (a search with its results list under it): while the keyboard
   *  is up (`data-keyboard-open`, see useVisualViewportKeyboard) the sub line
   *  leaves the layout, the head and footer tighten, and the sheet grows
   *  towards the top of the visible viewport. The sub stays readable to
   *  assistive tech, and the title, close button and footer stay put. Off by
   *  default, so every other dialog keeps its layout with the keyboard up. */
  shouldCollapseSubWithKeyboard?: boolean;
  /** For a Studio dialog that can open from the app-wide player (the
   *  playlist picker, say): puts `data-studio-player` on the scrim, so
   *  Sentry drops the clicks made in it (see dropStudioPlayBreadcrumb). The
   *  dialog portals to <body>, out of the bar's own marker, so it needs this
   *  one. Off by default, so every other dialog keeps its breadcrumbs. */
  isStudioPlayerSurface?: boolean;
}

/**
 * Centered dialog with a head (eyebrow + title + close), scrolling body, and
 * optional footer. The canonical modal for confirmations, settings, and forms.
 */
export function Modal({
  title,
  onClose,
  eyebrow,
  sub,
  footer,
  wide = false,
  full = false,
  className,
  bodyClassName,
  subClassName,
  children,
  initialFocusRef,
  shouldCollapseSubWithKeyboard = false,
  isStudioPlayerSurface = false,
}: ModalProps) {
  const { t } = useTranslation();
  // Plays the exit when an AnimatePresence parent removes this dialog; a
  // no-op everywhere else (see useModalExit).
  const exit = useModalExit(onClose);
  const dialogRef = useDismiss(exit.close, initialFocusRef);
  useFocusHandBack(exit, dialogRef);
  // A dialog opened on top makes this one inert until it closes (see
  // useInertWhileCovered), so assistive tech reaches only the top dialog.
  const scrimRef = useRef<HTMLDivElement>(null);
  useInertWhileCovered(scrimRef, exit.isClosing);
  const scrimProps = useScrimDismiss(exit.close);
  const titleId = useId();
  const dialogTheme = useDialogTheme();
  // Portal to <body> so the fixed scrim is anchored to the viewport, never to a
  // transformed/contained ancestor. A `transform`, `filter`, `contain: paint`
  // or `content-visibility: auto` on any ancestor establishes a containing
  // block that would confine this `position: fixed` scrim to that ancestor's
  // box instead of the viewport (e.g. FeedPage's `.greetingRow`, which keeps a
  // resting transform from its `feedEnter` fill-mode animation). Rendering
  // through <body> escapes all of them. React events still bubble via the React
  // tree, so onClose et al. work unchanged.
  //
  // The provider cuts the presence context. Motion elements inside the dialog
  // (a tab underline with a layoutId, say) register with the dialog's exit
  // through usePresence, which never unregisters on unmount, so one that
  // unmounted while the dialog was open would hold the exit open forever and
  // leave the invisible dialog holding the scroll lock. With the context cut,
  // the dialog's own exit is the only thing its removal waits on. See
  // RouteTransition.tsx for the same fix.
  return createPortal(
    <PresenceContext.Provider value={null}>
      <div
        ref={scrimRef}
        className={[styles.scrim, exit.isClosing && styles.scrimClosing]
          .filter(Boolean)
          .join(" ")}
        role="presentation"
        data-studio-player={isStudioPlayerSurface ? "" : undefined}
        {...scrimProps}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          inert={exit.isClosing}
          onAnimationEnd={exit.handleExitAnimationEnd}
          className={[
            styles.modal,
            wide && styles.modalWide,
            full && styles.modalFull,
            shouldCollapseSubWithKeyboard && styles.modalCollapsesWithKeyboard,
            exit.isClosing && styles.modalClosing,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          data-theme={dialogTheme}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className={styles.modalHead}>
            <div className={styles.modalHeadTx}>
              {eyebrow && <div className={styles.modalEyebrow}>{eyebrow}</div>}
              <h3 id={titleId} className={styles.modalTitle}>
                {title}
              </h3>
              {sub && (
                <p
                  className={[styles.modalSub, subClassName]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {sub}
                </p>
              )}
            </div>
            <button
              type="button"
              className={styles.modalX}
              onClick={exit.close}
              aria-label={t("shared:modal.close")}
            >
              <FiX />
            </button>
          </div>
          <div
            className={[styles.modalBody, bodyClassName]
              .filter(Boolean)
              .join(" ")}
          >
            <IsInsideModalContext.Provider value={true}>
              {children}
            </IsInsideModalContext.Provider>
          </div>
          {footer && <div className={styles.modalFoot}>{footer}</div>}
        </div>
      </div>
    </PresenceContext.Provider>,
    document.body,
  );
}

interface ModalSheetProps {
  onClose: () => void;
  /** Switches the sheet to the plum success surface (removes padding + close chrome handling stays). */
  success?: boolean;
  wide?: boolean;
  /** Accessible label for the dialog when there's no in-body heading. */
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Bottom-sheet content modal (rises from the bottom on mobile, centers on
 * desktop). Used for richer post/submit forms whose own markup provides the
 * eyebrow/title/sub header. Pair with `<SuccessPanel>` for the done state.
 */
export function ModalSheet({
  onClose,
  success = false,
  wide = false,
  ariaLabel,
  className,
  children,
}: ModalSheetProps) {
  const { t } = useTranslation();
  const exit = useModalExit(onClose);
  const dialogRef = useDismiss(exit.close);
  useFocusHandBack(exit, dialogRef);
  const overlayRef = useRef<HTMLDivElement>(null);
  useInertWhileCovered(overlayRef, exit.isClosing);
  const scrimProps = useScrimDismiss(exit.close);
  const dialogTheme = useDialogTheme();
  // Drag-to-dismiss for the mobile sheet. Touch-only (mouse is ignored so the
  // desktop centered dialog is untouched); a downward drag past the threshold
  // closes, anything shorter springs back. The transform is written directly to
  // the sheet element to stay off the React render path during the drag.
  const dragStartYRef = useRef<number | null>(null);

  const handleGrabberPointerDown = (event: ReactPointerEvent) => {
    if (event.pointerType === "mouse") return;
    dragStartYRef.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handleGrabberPointerMove = (event: ReactPointerEvent) => {
    const sheet = dialogRef.current;
    if (dragStartYRef.current === null || !sheet) return;
    const dragDistance = Math.max(0, event.clientY - dragStartYRef.current);
    sheet.style.transition = "none";
    sheet.style.transform = `translateY(${dragDistance}px)`;
  };
  const handleGrabberPointerEnd = (event: ReactPointerEvent) => {
    const sheet = dialogRef.current;
    if (dragStartYRef.current === null || !sheet) return;
    const dragDistance = event.clientY - dragStartYRef.current;
    dragStartYRef.current = null;
    if (dragDistance > 120) {
      // The exit slides on from where the finger let go (see sheetOut).
      sheet.style.setProperty("--sheet-drag-offset", `${dragDistance}px`);
      exit.close();
      return;
    }
    // Under threshold: spring back to rest instead of snapping instantly.
    // (Reduced-motion collapses this transition via the global base.css rule.)
    sheet.style.transition = "transform var(--dur-base, 0.24s) var(--ease)";
    sheet.style.transform = "translateY(0)";
    const clearInlineDragStyles = () => {
      sheet.style.transition = "";
      sheet.style.transform = "";
      sheet.removeEventListener("transitionend", clearInlineDragStyles);
    };
    sheet.addEventListener("transitionend", clearInlineDragStyles);
  };

  // Portal to <body> for the same reason as <Modal> above: the fixed overlay
  // must anchor to the viewport, not to any transformed/contained ancestor.
  // Cut the presence context, as in <Modal> above.
  return createPortal(
    <PresenceContext.Provider value={null}>
      <div
        ref={overlayRef}
        className={[styles.overlay, exit.isClosing && styles.scrimClosing]
          .filter(Boolean)
          .join(" ")}
        role="presentation"
        {...scrimProps}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          inert={exit.isClosing}
          onAnimationEnd={exit.handleExitAnimationEnd}
          className={[
            styles.sheet,
            wide && styles.sheetWide,
            success && styles.sheetSuccess,
            exit.isClosing && styles.sheetClosing,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          data-theme={dialogTheme}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          {!success && (
            <>
              <div
                className={styles.grabber}
                aria-hidden
                onPointerDown={handleGrabberPointerDown}
                onPointerMove={handleGrabberPointerMove}
                onPointerUp={handleGrabberPointerEnd}
                onPointerCancel={handleGrabberPointerEnd}
              />
              <button
                type="button"
                className={styles.close}
                onClick={exit.close}
                aria-label={t("shared:modal.close")}
              >
                <FiX />
              </button>
            </>
          )}
          {/* Reset for a sheet opened from inside a <Modal>: its success sheet
            is plum, so the SuccessPanel in it keeps the plum styling. */}
          <IsInsideModalContext.Provider value={false}>
            {children}
          </IsInsideModalContext.Provider>
        </div>
      </div>
    </PresenceContext.Provider>,
    document.body,
  );
}

interface SideSheetProps {
  title: ReactNode;
  onClose: () => void;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

/**
 * Wide bottom sheet for a settings surface with several grouped sub-sections
 * (too long/structured for a centered <Modal>). Reuses <Modal>'s
 * focus-trap/scroll-lock/Escape/body-portal mechanics via useDismiss.
 */
export function SideSheet({
  title,
  onClose,
  footer,
  className,
  children,
}: SideSheetProps) {
  const { t } = useTranslation();
  const exit = useModalExit(onClose);
  const dialogRef = useDismiss(exit.close);
  useFocusHandBack(exit, dialogRef);
  const scrimRef = useRef<HTMLDivElement>(null);
  useInertWhileCovered(scrimRef, exit.isClosing);
  const scrimProps = useScrimDismiss(exit.close);
  const titleId = useId();
  const dialogTheme = useDialogTheme();
  // Cut the presence context, as in <Modal> above.
  return createPortal(
    <PresenceContext.Provider value={null}>
      <div
        ref={scrimRef}
        className={[styles.sideScrim, exit.isClosing && styles.scrimClosing]
          .filter(Boolean)
          .join(" ")}
        role="presentation"
        {...scrimProps}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          inert={exit.isClosing}
          onAnimationEnd={exit.handleExitAnimationEnd}
          className={[
            styles.sideSheet,
            exit.isClosing && styles.sheetClosing,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          data-theme={dialogTheme}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className={styles.sideSheetHead}>
            <h2 id={titleId} className={styles.sideSheetTitle}>
              {title}
            </h2>
            <button
              type="button"
              className={styles.modalX}
              onClick={exit.close}
              aria-label={t("shared:modal.close")}
            >
              <FiX />
            </button>
          </div>
          <div className={styles.sideSheetBody}>{children}</div>
          {footer && <div className={styles.modalFoot}>{footer}</div>}
        </div>
      </div>
    </PresenceContext.Provider>,
    document.body,
  );
}
