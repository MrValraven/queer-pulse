import { useCallback, useEffect, useRef, useState } from "react";
import { findMainLandmark } from "../../../app/mainLandmarkFocus";

/** The element `src/main.tsx` renders the whole app into. */
const APP_ROOT_ID = "root";
/** How long the last line stays in the live region before it empties again. */
const ANNOUNCEMENT_CLEAR_MS = 4000;

/** What the loader's live region is saying: nothing, the start line, or the ready line. */
export type RoomLoaderAnnouncementPhase = "idle" | "starting" | "ready";

/**
 * Takes the app out of the tab order and the accessibility tree while the
 * loader is on screen, so Tab and a screen reader's virtual cursor stay on the
 * overlay (portalled outside the app root). The `inert` attribute is only
 * removed when this hook added it. Once the loader has gone, focus lands on
 * the page's main landmark without scrolling, so it never rests on whatever
 * feed control happened to sit under the overlay.
 */
export function useRoomLoaderInertApp(isMounted: boolean) {
  const wasMountedRef = useRef(false);

  useEffect(() => {
    if (!isMounted) {
      if (!wasMountedRef.current) return;
      wasMountedRef.current = false;
      findMainLandmark()?.focus({ preventScroll: true });
      return;
    }
    wasMountedRef.current = true;
    const appRoot = document.getElementById(APP_ROOT_ID);
    if (!appRoot || appRoot.hasAttribute("inert")) return;
    appRoot.setAttribute("inert", "");
    return () => appRoot.removeAttribute("inert");
  }, [isMounted]);
}

/**
 * Drives the loader's always-present status region. It says the start line
 * one frame after preparing begins (the region already exists, so the change
 * is announced), the ready line once the step sequence calls `announceReady`,
 * and empties itself a few seconds after preparing ends.
 */
export function useRoomLoaderAnnouncer(isPreparing: boolean) {
  const [phase, setPhase] = useState<RoomLoaderAnnouncementPhase>("idle");

  useEffect(() => {
    if (isPreparing) {
      const startRaf = requestAnimationFrame(() => setPhase("starting"));
      return () => cancelAnimationFrame(startRaf);
    }
    const clearTimer = window.setTimeout(
      () => setPhase("idle"),
      ANNOUNCEMENT_CLEAR_MS,
    );
    return () => window.clearTimeout(clearTimer);
  }, [isPreparing]);

  const announceReady = useCallback(() => setPhase("ready"), []);

  return { phase, announceReady };
}
