import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";

/** A selection this soon after a press inside the preview came from that
 *  press: the slot is already where the admin is looking. */
const PREVIEW_PRESS_WINDOW_MS = 1000;
/** On load the scaled device frame measures itself after the first paint;
 *  the first scroll waits for it to settle. */
const LOAD_SETTLE_MS = 180;
/** A slot counts as comfortably in view when this share of the visible band
 *  (or all of the slot, when shorter) shows. */
const COMFORTABLE_SHARE = 0.6;

/** An element a hidden layer (an inactive mosaic slide) or a closing panel
 *  holds is not where the admin can see or reach it. */
function isReachable(element: HTMLElement): boolean {
  return element.closest('[aria-hidden="true"], [inert]') === null;
}

function findReachable(
  root: ParentNode,
  selector: string,
  matches: (element: HTMLElement) => boolean,
): HTMLElement | undefined {
  return Array.from(root.querySelectorAll<HTMLElement>(selector)).find(
    (element) => matches(element) && isReachable(element),
  );
}

/** The selected slot's card in the preview. In the faces mosaic it is the
 *  phone deck's card for that member, else the bento's featured block. */
function findSlotTarget(
  root: HTMLElement,
  featureId: string,
): HTMLElement | undefined {
  const slotElement = findReachable(
    root,
    "[data-landing-slot]",
    (element) => element.dataset.landingSlot === featureId,
  );
  if (slotElement) return slotElement;
  const memberStage = root.querySelector<HTMLElement>(
    "[data-landing-member-stage]",
  );
  if (!memberStage) return undefined;
  return (
    findReachable(
      memberStage,
      "[data-landing-deck-card]",
      (element) => element.dataset.landingDeckCard === featureId,
    ) ??
    memberStage.querySelector<HTMLElement>("[data-landing-editing]") ??
    memberStage
  );
}

/** The window band an element can be seen in: under the admin top bar and
 *  above the save bar, read from the element's own scroll margins
 *  (`AdminLandingPreview.module.css`). */
function visibleBandFor(element: HTMLElement) {
  const style = getComputedStyle(element);
  const top = parseFloat(style.scrollMarginTop) || 0;
  const bottom =
    window.innerHeight - (parseFloat(style.scrollMarginBottom) || 0);
  return { top, bottom };
}

/**
 * How far the window should scroll to show the slot comfortably, or 0 when
 * it already does. A selection brings the slot's top under the top bar; the
 * first load moves only as far as it must, so the page header stays in
 * sight where it can.
 */
function slotScrollDelta(target: HTMLElement, isMinimal: boolean): number {
  const box = target.getBoundingClientRect();
  const band = visibleBandFor(target);
  const needed = Math.min(
    box.height,
    (band.bottom - band.top) * COMFORTABLE_SHARE,
  );
  const isComfortable = box.top >= band.top && box.top + needed <= band.bottom;
  if (isComfortable) return 0;
  if (isMinimal && box.top > band.top) return box.top + needed - band.bottom;
  return box.top - band.top;
}

/** Scrolls the window so `element` sits in the middle of its visible band. */
function centreInBand(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const band = visibleBandFor(element);
  const delta = box.top + box.height / 2 - (band.top + band.bottom) / 2;
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "auto" });
}

/**
 * Keeps the selected slot where the admin can edit it. On a new selection
 * the page scrolls the slot's card up under the admin top bar, unless it
 * already shows comfortably. The first slot after the page opens is brought
 * into sight with the smallest scroll; after a section switch it is left
 * where it is, so the section tabs stay in view. A selection made by
 * pressing or typing inside the preview never moves the page.
 *
 * `revealInvalidField(featureId)` is for Save pressed while a field blocks
 * it: once that slot shows, its first invalid field opens for editing, and
 * then the editor (which has focus) is centred above the save bar.
 */
export function usePreviewActiveSlot(
  previewRef: RefObject<HTMLElement | null>,
  activeFeatureId: string | null,
  { isLoadScrollSkipped }: { isLoadScrollSkipped: boolean },
): { revealInvalidField: (featureId: string) => void } {
  const { reducedMotion } = useMotionPrefs();
  const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";
  const handledFeatureIdRef = useRef<string | null>(null);
  const lastPreviewPressRef = useRef(Number.NEGATIVE_INFINITY);
  const pendingFieldFeatureIdRef = useRef<string | null>(null);
  const [fieldRevealCount, setFieldRevealCount] = useState(0);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const notePress = () => {
      lastPreviewPressRef.current = performance.now();
    };
    preview.addEventListener("pointerdown", notePress, { capture: true });
    return () =>
      preview.removeEventListener("pointerdown", notePress, { capture: true });
  }, [previewRef]);

  useEffect(() => {
    // `handledFeatureIdRef` moves on only once a selection is dealt with, so
    // a scroll cancelled by an effect re-run (Strict Mode included) is
    // scheduled again.
    const handledFeatureId = handledFeatureIdRef.current;
    if (activeFeatureId === null || handledFeatureId === activeFeatureId) {
      return;
    }
    const markHandled = () => {
      handledFeatureIdRef.current = activeFeatureId;
    };
    const isFirstSelection = handledFeatureId === null;
    // A field reveal is on its way and does its own scrolling.
    if (pendingFieldFeatureIdRef.current !== null) return markHandled();
    if (isFirstSelection && isLoadScrollSkipped) return markHandled();
    const isFromPreviewPress =
      performance.now() - lastPreviewPressRef.current < PREVIEW_PRESS_WINDOW_MS;
    const focused = document.activeElement;
    const isFocusInPreview =
      focused !== null && previewRef.current?.contains(focused) === true;
    if (isFromPreviewPress || isFocusInPreview) return markHandled();
    const timer = window.setTimeout(
      () => {
        markHandled();
        const root = previewRef.current;
        const target = root ? findSlotTarget(root, activeFeatureId) : undefined;
        if (!target) return;
        const delta = slotScrollDelta(target, isFirstSelection);
        if (delta !== 0) window.scrollBy({ top: delta, behavior });
      },
      isFirstSelection ? LOAD_SETTLE_MS : 0,
    );
    return () => window.clearTimeout(timer);
  }, [previewRef, activeFeatureId, behavior, isLoadScrollSkipped]);

  useEffect(() => {
    const featureId = pendingFieldFeatureIdRef.current;
    if (featureId === null || featureId !== activeFeatureId) return;
    let settleFrame = 0;
    const frame = window.requestAnimationFrame(() => {
      pendingFieldFeatureIdRef.current = null;
      const root = previewRef.current;
      if (!root) return;
      const field = findReachable(
        root,
        "[data-landing-feature-id][data-landing-field-invalid]",
        (element) => element.dataset.landingFeatureId === featureId,
      );
      if (!field) {
        const target = findSlotTarget(root, featureId);
        if (target) window.scrollBy({ top: slotScrollDelta(target, false) });
        return;
      }
      // Open the editor first: its error line measures itself as it folds
      // open and puts the scroll back, which would cancel a scroll started
      // earlier. Two frames later the editor has settled and holds focus.
      field.focus({ preventScroll: true });
      field.click();
      settleFrame = window.requestAnimationFrame(() => {
        settleFrame = window.requestAnimationFrame(() => {
          const focused = document.activeElement;
          const editor =
            focused instanceof HTMLElement && root.contains(focused)
              ? focused
              : field;
          centreInBand(editor);
        });
      });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(settleFrame);
    };
  }, [previewRef, activeFeatureId, fieldRevealCount]);

  const revealInvalidField = useCallback((featureId: string) => {
    pendingFieldFeatureIdRef.current = featureId;
    setFieldRevealCount((count) => count + 1);
  }, []);

  return { revealInvalidField };
}
