import {
  useLayoutEffect,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import { useRepositionFrameGestures } from "../../marketing/useRepositionFrameGestures";
import { portraitFramingStyle } from "../../members/memberPhotoFraming";
import {
  useFocusOnRepositionStart,
  useLandingStartFraming,
} from "./useLandingPortraitFraming";

/**
 * A drag shows its framing on the photo itself and reaches the draft once,
 * when the last pointer lets go, so a pointer move re-renders this frame
 * alone and never the whole workspace. A change with no pointer held (an
 * arrow key) goes straight to the draft.
 */
function useLiveFraming(commit: (framing: PhotoFraming) => void) {
  const [liveFraming, setLiveFraming] = useState<PhotoFraming | null>(null);
  const liveFramingRef = useRef<PhotoFraming | null>(null);
  const heldPointerIdsRef = useRef(new Set<number>());

  function change(next: PhotoFraming) {
    if (heldPointerIdsRef.current.size === 0) {
      commit(next);
      return;
    }
    liveFramingRef.current = next;
    setLiveFraming(next);
  }

  function holdPointer(pointerId: number) {
    heldPointerIdsRef.current.add(pointerId);
  }

  function releasePointer(pointerId: number) {
    const heldPointerIds = heldPointerIdsRef.current;
    if (!heldPointerIds.delete(pointerId) || heldPointerIds.size > 0) return;
    const finalFraming = liveFramingRef.current;
    liveFramingRef.current = null;
    if (finalFraming === null) return;
    commit(finalFraming);
    setLiveFraming(null);
  }

  return { liveFraming, change, holdPointer, releasePointer };
}

/** Writes the live framing onto the `<img>` the homepage drew, which keeps
 *  its committed props until the drag ends and the draft catches up. */
function useApplyLiveFraming(
  imageRef: RefObject<HTMLImageElement | null>,
  liveFraming: PhotoFraming | null,
) {
  useLayoutEffect(() => {
    const image = imageRef.current;
    if (image === null || liveFraming === null) return;
    const style = portraitFramingStyle(liveFraming) ?? {};
    for (const [property, value] of Object.entries(style)) {
      image.style.setProperty(property, String(value));
    }
    image.setAttribute("data-framed", "");
  }, [imageRef, liveFraming]);
}

export interface UseLandingPortraitGesturesOptions {
  storedFraming: PhotoFraming | null;
  isRepositioning: boolean;
  onCommit: (framing: PhotoFraming) => void;
}

/**
 * Everything the portrait frame needs to reposition: the framing on screen
 * (live while dragging, measured from the page for an unframed photo), the
 * frame and image refs, the pointer-end handlers that stay wired in every
 * mode, and the handlers that only reposition mode attaches.
 */
export function useLandingPortraitGestures({
  storedFraming,
  isRepositioning,
  onCommit,
}: UseLandingPortraitGesturesOptions) {
  const { framing, measure } = useLandingStartFraming(storedFraming);
  const live = useLiveFraming(onCommit);
  const shownFraming = live.liveFraming ?? framing;
  const { frameRef, imageRef, isDragging, frameHandlers } =
    useRepositionFrameGestures({
      framing: shownFraming,
      onFramingChange: live.change,
      isEnabled: isRepositioning,
    });
  useApplyLiveFraming(imageRef, live.liveFraming);
  useFocusOnRepositionStart(frameRef, isRepositioning);

  // Ending a pointer stays wired outside reposition mode, so Escape in the
  // middle of a drag still lets go of the pointer and keeps the drag.
  function endPointer(event: PointerEvent<HTMLDivElement>) {
    frameHandlers.onPointerUp?.(event);
    live.releasePointer(event.pointerId);
  }

  return {
    framing: shownFraming,
    measure,
    frameRef,
    imageRef,
    isDragging,
    pointerEndHandlers: {
      onPointerUp: endPointer,
      onPointerCancel: endPointer,
      onLostPointerCapture: endPointer,
    },
    repositionHandlers: {
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        live.holdPointer(event.pointerId);
        frameHandlers.onPointerDown?.(event);
      },
      onPointerMove: frameHandlers.onPointerMove,
      // A press on the <img> would start the browser's own image drag, which
      // cancels the pointer a few pixels in.
      onDragStart: (event: DragEvent<HTMLDivElement>) => event.preventDefault(),
      // Arrow keys move the photo only while the frame itself has focus; on
      // a toolbar button they stay that button's.
      onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
          frameHandlers.onKeyDown?.(event);
        }
      },
    },
  };
}
