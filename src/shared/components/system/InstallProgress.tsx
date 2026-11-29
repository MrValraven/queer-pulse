import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type RefObject,
} from "react";
import { AnimatePresence, m } from "motion/react";
import { FiCheck, FiClock, FiLoader } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { detectPlatform, useInstallProgress } from "../../hooks";
import { useTranslation } from "../../i18n/useTranslation";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import {
  INSTALL_PROGRESS_COPY,
  INSTALL_PROGRESS_ICON_SRC,
  type InstallProgressPhase,
} from "./InstallProgress.data";
import {
  focusMainLandmark,
  focusOpenerOrMainLandmark,
  isFocusUnclaimed,
  useIsKeyboardInteractionRef,
  type ScreenFocusRecord,
} from "./installProgressFocus";
import { useInstallFinishedNotice } from "./useInstallFinishedNotice";
import styles from "./InstallProgress.module.css";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Opacity-only, so the swap reads the same with reduced motion, only instant. */
function useCrossfade() {
  const { reducedMotion } = useMotionPrefs();
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: reducedMotion ? 0 : 0.2, ease: EASE_OUT },
  };
}

/**
 * The live height of the screen's content, so the frame around it can ease
 * between the installing and finished layouts. "auto" until first measured.
 */
function useMeasuredHeight() {
  const measuredRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | "auto">("auto");
  useLayoutEffect(() => {
    const measured = measuredRef.current;
    if (!measured || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() =>
      setMeasuredHeight(measured.offsetHeight),
    );
    observer.observe(measured);
    return () => observer.disconnect();
  }, []);
  return { measuredRef, measuredHeight };
}

/** The mark on the icon's corner once the run ends: a jade check when the
 *  browser confirmed the install, a plum clock while it is still settling. */
function InstallProgressBadge({ phase }: { phase: InstallProgressPhase }) {
  if (phase === "installing") return null;
  const isInstalled = phase === "installed";
  return (
    <span
      className={[
        styles.badge,
        isInstalled ? styles.badgeInstalled : styles.badgeUnconfirmed,
      ].join(" ")}
    >
      {isInstalled ? <FiCheck aria-hidden /> : <FiClock aria-hidden />}
    </span>
  );
}

interface InstallProgressScreenProps {
  phase: InstallProgressPhase;
  isDesktop: boolean;
  /** `isKeyboardMinimize` says the member closed it from the keyboard. */
  onMinimize: (isKeyboardMinimize: boolean) => void;
  onDone: () => void;
  /** Filled on open with the opener and the dialog element. */
  focusRecordRef: RefObject<ScreenFocusRecord | null>;
}

/**
 * The expanded screen. While installing, every way out of the dialog
 * (Escape, the scrim, the close button, "Keep browsing") minimizes it to the
 * chip: a web page cannot cancel an install the browser has accepted. Once
 * finished, the same exits close it for good.
 */
function InstallProgressScreen({
  phase,
  isDesktop,
  onMinimize,
  onDone,
  focusRecordRef,
}: InstallProgressScreenProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const crossfade = useCrossfade();
  // One button for the whole screen, so focus stays on it while its label
  // and action change from "Keep browsing" to "Done".
  const footerButtonRef = useRef<HTMLButtonElement>(null);
  const { measuredRef, measuredHeight } = useMeasuredHeight();
  const isKeyboardInteractionRef = useIsKeyboardInteractionRef();
  const isInstalling = phase === "installing";

  // A layout effect runs before the dialog moves focus inside, so this still
  // sees the element that opened it.
  useLayoutEffect(() => {
    focusRecordRef.current = {
      opener: document.activeElement,
      dialog: footerButtonRef.current?.closest('[role="dialog"]') ?? null,
    };
  }, [focusRecordRef]);

  // Escape, the scrim and the close button all arrive here without an event;
  // the latest input tells a key press from a tap.
  function closeFromDialog() {
    if (isInstalling) onMinimize(isKeyboardInteractionRef.current);
    else onDone();
  }

  // A click with no pointer count came from Enter or Space.
  function handleFooterClick(event: ReactMouseEvent<HTMLButtonElement>) {
    if (isInstalling) onMinimize(event.detail === 0);
    else onDone();
  }
  const copy = INSTALL_PROGRESS_COPY[phase];
  const title = t(copy.titleKey);

  const footer = (
    <Button
      ref={footerButtonRef}
      onClick={handleFooterClick}
      className={styles.footerButton}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span key={isInstalling ? "keep-browsing" : "done"} {...crossfade}>
          {t(
            isInstalling
              ? "system:installProgress.keepBrowsing"
              : "system:installProgress.done",
          )}
        </m.span>
      </AnimatePresence>
    </Button>
  );

  return (
    <Modal
      title={
        <AnimatePresence mode="wait" initial={false}>
          <m.span key={phase} className={styles.title} {...crossfade}>
            {title}
          </m.span>
        </AnimatePresence>
      }
      onClose={closeFromDialog}
      initialFocusRef={footerButtonRef}
      footer={footer}
    >
      {/* Eases the sheet to the finished layout's height. */}
      <m.div
        className={styles.heightFrame}
        initial={false}
        animate={{ height: measuredHeight }}
        transition={{ duration: reducedMotion ? 0 : 0.28, ease: EASE_OUT }}
      >
        <div
          ref={measuredRef}
          className={styles.status}
          role="status"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={phase} className={styles.content} {...crossfade}>
              {/* The finished title is in the head too; repeating it here is
                  what makes the live region say the install is done. */}
              {!isInstalling && <span className="visuallyHidden">{title}</span>}
              <span className={styles.iconFrame}>
                <img
                  className={styles.appIcon}
                  src={INSTALL_PROGRESS_ICON_SRC}
                  alt=""
                  width={64}
                  height={64}
                />
                <InstallProgressBadge phase={phase} />
              </span>
              <p className={styles.body}>
                {t(isDesktop ? copy.bodyDesktopKey : copy.bodyKey)}
              </p>
              {isInstalling && (
                <span className={styles.track} aria-hidden>
                  <span className={styles.indicator} />
                </span>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </m.div>
    </Modal>
  );
}

interface InstallProgressChipProps {
  chipRef: RefObject<HTMLButtonElement | null>;
  onExpand: () => void;
}

/** The minimized run: a small pill above the bottom chrome that reopens the screen. */
function InstallProgressChip({ chipRef, onExpand }: InstallProgressChipProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const hintId = useId();
  return (
    <>
      <m.button
        ref={chipRef}
        type="button"
        className={styles.chip}
        aria-haspopup="dialog"
        aria-describedby={hintId}
        onClick={onExpand}
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        // The delay covers the phone sheet's exit (--dur-base), so the chip
        // rises once the sheet has cleared the screen; the desktop dialog's
        // shorter exit (--dur-fast) has already finished by then.
        transition={{ duration: 0.24, ease: EASE_OUT, delay: 0.25 }}
        exit={
          reducedMotion
            ? undefined
            : {
                opacity: 0,
                y: 12,
                transition: { duration: 0.2, ease: EASE_OUT },
              }
        }
      >
        <FiLoader aria-hidden className={styles.spinner} />
        <span>{t("system:installProgress.installing.title")}</span>
      </m.button>
      {/* Outside the button, so it describes the chip without joining its name. */}
      <span id={hintId} className="visuallyHidden">
        {t("system:installProgress.chipHint")}
      </span>
    </>
  );
}

/**
 * The wait between accepting the browser's install dialog and the app being
 * ready. Mounted once at the app root, so it outlives every route change. The
 * run itself is tracked in installProgressStore.ts; this renders it: the
 * expanded screen, the chip it minimizes to, and the notices once it ends.
 */
export function InstallProgress() {
  const { status, clearInstallProgress } = useInstallProgress();
  const { reducedMotion } = useMotionPrefs();
  // The user agent does not change during a visit, so it is read once.
  const [isDesktop] = useState(() => detectPlatform() === "desktop");
  const [isMinimized, setIsMinimized] = useState(false);
  const chipRef = useRef<HTMLButtonElement>(null);
  const focusRecordRef = useRef<ScreenFocusRecord | null>(null);
  // Set only by a keyboard minimize, read once the screen's exit has finished.
  const shouldFocusChipRef = useRef(false);
  // Every new run opens expanded. Adjusted during render (React's pattern for
  // state that follows a changing value), so the chip never flashes first.
  const [lastSeenStatus, setLastSeenStatus] = useState(status);
  if (status !== lastSeenStatus) {
    setLastSeenStatus(status);
    if (status === "installing") setIsMinimized(false);
  }

  useInstallFinishedNotice(
    status,
    isMinimized,
    isDesktop,
    clearInstallProgress,
  );

  function minimize(isKeyboardMinimize: boolean) {
    shouldFocusChipRef.current = isKeyboardMinimize;
    setIsMinimized(true);
  }

  function closeFinishedScreen() {
    shouldFocusChipRef.current = false;
    clearInstallProgress();
  }

  // Runs as the dialog's exit ends, after it has handed focus back to its
  // opener. A focus the member placed during the exit is left alone. A
  // keyboard minimize sends focus on to the chip; a tap keeps the hand-back
  // (no focus ring appears for a pointer). Focus left on nothing, or in the
  // dialog itself (a scrim tap blurs to the body), goes back to the opener
  // while it is still on the page, and to the main landmark after that.
  function handleScreenExitComplete() {
    const record = focusRecordRef.current;
    const chip = chipRef.current;
    if (
      shouldFocusChipRef.current &&
      chip?.isConnected &&
      isFocusUnclaimed(record, record?.opener ?? null)
    ) {
      chip.focus({ preventScroll: true });
    } else if (isFocusUnclaimed(record)) {
      focusOpenerOrMainLandmark(record);
    }
    shouldFocusChipRef.current = false;
  }

  // The chip leaves while it may still hold focus (a run that finished while
  // it was focused); focus moves to the page before the chip is removed.
  function handleChipExitComplete() {
    if (isFocusUnclaimed(null, chipRef.current)) focusMainLandmark();
  }

  const isChipVisible = status === "installing" && isMinimized;

  return (
    <>
      {/* AnimatePresence lets the screen play its exit (see useModalExit). */}
      <AnimatePresence onExitComplete={handleScreenExitComplete}>
        {status !== "idle" && !isMinimized && (
          <InstallProgressScreen
            key="install-progress-screen"
            phase={status}
            isDesktop={isDesktop}
            onMinimize={minimize}
            onDone={closeFinishedScreen}
            focusRecordRef={focusRecordRef}
          />
        )}
      </AnimatePresence>
      <AnimatePresence
        initial={!reducedMotion}
        onExitComplete={handleChipExitComplete}
      >
        {isChipVisible && (
          <InstallProgressChip
            key="install-progress-chip"
            chipRef={chipRef}
            onExpand={() => setIsMinimized(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
