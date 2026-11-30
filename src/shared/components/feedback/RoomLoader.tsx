import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAuth } from "../../../app/providers/authContext";
import { usePreparing } from "../../../app/providers/preparingContext";
import { useScrollLock } from "../../hooks";
import { useTranslation } from "../../i18n/useTranslation";
import { ConstellationLoader } from "./roomLoader/ConstellationLoader";
import {
  ROOM_LOADER_EXIT_MS,
  ROOM_LOADER_FINISH_HOLD_MS,
  ROOM_LOADER_STEP_MS,
} from "./roomLoader/roomLoaderContract";
import styles from "./RoomLoader.module.css";
import {
  useRoomLoaderAnnouncer,
  useRoomLoaderInertApp,
  type RoomLoaderAnnouncementPhase,
} from "./useRoomLoaderAccessibility";

const STEP_KEYS = [
  "shared:feedback.roomLoader.steps.signingIn",
  "shared:feedback.roomLoader.steps.catchingUp",
  "shared:feedback.roomLoader.steps.liningUpFeed",
];
/** How often to re-check a still-in-flight session load once the checklist ends. */
const CHECK_POLL_MS = 150;
/** The catalog line the status region says in each announcement phase. */
const ANNOUNCEMENT_KEYS: Record<RoomLoaderAnnouncementPhase, string | null> = {
  idle: null,
  starting: "shared:feedback.roomLoader.ariaLabel",
  ready: "shared:feedback.roomLoader.ready",
};

/**
 * Full-screen take-over shown briefly after an explicit sign-in, while the
 * session settles and the feed gets ready. Driven by
 * `usePreparing().preparing`; it runs a short step sequence and then calls
 * `endPreparing()` to dismiss itself.
 * This shell owns the lifecycle; ConstellationLoader draws the screen.
 *
 * The overlay and its status region are portalled into `document.body`, so
 * they stay reachable while the app root underneath is `inert`. The region is
 * always in the DOM and empty at rest, which lets screen readers announce the
 * start line and the ready line when they arrive.
 */
export function RoomLoader() {
  const { preparing, endPreparing } = usePreparing();
  const { checking } = useAuth();
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  // Read inside the sequence timers, which outlive the render that scheduled
  // them, so a ref keeps them looking at the *current* session-check state.
  const checkingRef = useRef(checking);
  useEffect(() => {
    checkingRef.current = checking;
  }, [checking]);
  // `mounted` keeps the overlay in the tree through its exit; `shown` drives
  // the enter/exit transitions (false on mount and during exit).
  const [mounted, setMounted] = useState(preparing);
  const [shown, setShown] = useState(false);
  useScrollLock(mounted);
  useRoomLoaderInertApp(mounted);
  const { phase, announceReady } = useRoomLoaderAnnouncer(preparing);

  // Mount + reset on one frame; exit + unmount when preparing ends. State
  // changes run inside rAF/timeout callbacks (not the effect body) so they
  // don't fire synchronously during the effect.
  useEffect(() => {
    if (preparing) {
      const mountRaf = requestAnimationFrame(() => {
        setMounted(true);
        setStep(0);
      });
      return () => cancelAnimationFrame(mountRaf);
    }
    const fadeRaf = requestAnimationFrame(() => setShown(false));
    const unmountTimer = window.setTimeout(
      () => setMounted(false),
      ROOM_LOADER_EXIT_MS,
    );
    return () => {
      cancelAnimationFrame(fadeRaf);
      window.clearTimeout(unmountTimer);
    };
  }, [preparing]);

  // Enter only once the design has painted in its hidden state. This effect
  // runs after the commit that mounted it, and the second frame lands after
  // that paint, so every design's enter transition has a start to run from.
  useEffect(() => {
    if (!mounted || !preparing) return;
    let enterRaf = 0;
    const paintRaf = requestAnimationFrame(() => {
      enterRaf = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(paintRaf);
      cancelAnimationFrame(enterRaf);
    };
  }, [mounted, preparing]);

  // Run the step sequence while preparing, then dismiss.
  useEffect(() => {
    if (!preparing) return;
    let current = 0;
    let finishTimer = 0;
    // Hold the finished sequence on screen until the live-mode session check
    // has settled, re-checking on a short beat. Otherwise a slow `GET /auth/me`
    // would drop the member onto the bare session spinner right after this
    // loader said the feed was ready.
    const finish = () => {
      if (checkingRef.current) {
        finishTimer = window.setTimeout(finish, CHECK_POLL_MS);
        return;
      }
      announceReady();
      endPreparing();
    };
    const intervalId = window.setInterval(() => {
      current += 1;
      setStep(current);
      if (current >= STEP_KEYS.length) {
        window.clearInterval(intervalId);
        finishTimer = window.setTimeout(finish, ROOM_LOADER_FINISH_HOLD_MS);
      }
    }, ROOM_LOADER_STEP_MS);
    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(finishTimer);
    };
  }, [preparing, endPreparing, announceReady]);

  const stepLabels = STEP_KEYS.map((stepKey) => t(stepKey));
  const isExiting = mounted && !preparing;
  const announcementKey = ANNOUNCEMENT_KEYS[phase];

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      <div role="status" aria-live="polite" className="visuallyHidden">
        {announcementKey ? t(announcementKey) : null}
      </div>
      {mounted ? (
        <div className={styles.overlay}>
          <ConstellationLoader
            step={step}
            stepLabels={stepLabels}
            isShown={shown}
            isExiting={isExiting}
          />
        </div>
      ) : null}
    </>,
    document.body,
  );
}
