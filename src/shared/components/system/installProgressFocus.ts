import { useEffect, useRef, type RefObject } from "react";

/**
 * Focus bookkeeping for the install progress screen: where focus was when the
 * screen opened, and the dialog element itself, recorded on open so the code
 * that runs after the close can tell a focus the member chose from one left
 * behind by the dialog.
 */
export interface ScreenFocusRecord {
  opener: Element | null;
  dialog: Element | null;
}

function findMainLandmark(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>("main[data-page-main]") ??
    document.querySelector<HTMLElement>("main")
  );
}

/**
 * True when focus sits somewhere the member did not choose: nowhere (body or
 * null), on an element that has left the page, inside the closing dialog, or
 * on `extraUnclaimedElement` (the opener the dialog handed focus back to, or
 * a chip on its way out).
 */
export function isFocusUnclaimed(
  record: ScreenFocusRecord | null,
  extraUnclaimedElement: Element | null = null,
): boolean {
  const activeElement = document.activeElement;
  if (activeElement === null || activeElement === document.body) return true;
  if (!activeElement.isConnected) return true;
  if (record?.dialog?.contains(activeElement)) return true;
  return (
    extraUnclaimedElement !== null && activeElement === extraUnclaimedElement
  );
}

/** Lands focus on the page's main landmark, so it never rests on the body. */
export function focusMainLandmark(): void {
  findMainLandmark()?.focus({ preventScroll: true });
}

/**
 * Hands focus back to the element that opened the screen when it is still on
 * the page and outside the dialog, and lands it on the main landmark when the
 * opener is gone.
 */
export function focusOpenerOrMainLandmark(
  record: ScreenFocusRecord | null,
): void {
  const opener = record?.opener;
  if (
    opener instanceof HTMLElement &&
    opener.isConnected &&
    opener !== document.body &&
    !record?.dialog?.contains(opener)
  ) {
    opener.focus({ preventScroll: true });
    return;
  }
  focusMainLandmark();
}

/**
 * Tracks whether the member's latest input, while `isActive`, was a key press
 * (true) or a pointer press (false). Capture-phase listeners on the document
 * run ahead of the dialog's own Escape handler, so the value is current by the
 * time a close reaches the caller.
 */
export function useIsKeyboardInteractionRef(): RefObject<boolean> {
  const isKeyboardInteractionRef = useRef(false);
  useEffect(() => {
    function markKeyboard() {
      isKeyboardInteractionRef.current = true;
    }
    function markPointer() {
      isKeyboardInteractionRef.current = false;
    }
    document.addEventListener("keydown", markKeyboard, true);
    document.addEventListener("pointerdown", markPointer, true);
    return () => {
      document.removeEventListener("keydown", markKeyboard, true);
      document.removeEventListener("pointerdown", markPointer, true);
    };
  }, []);
  return isKeyboardInteractionRef;
}
