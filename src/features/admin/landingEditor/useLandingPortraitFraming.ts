import { useEffect, useRef, useState, type RefObject } from "react";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import { resolvePortraitFraming } from "../../members/memberPhotoFraming";

const KEYWORD_FRACTION: Readonly<Record<string, number>> = {
  left: 0,
  top: 0,
  center: 0.5,
  right: 1,
  bottom: 1,
};

/** One `object-position` part as a fraction: a percentage or a keyword. */
function fractionOf(part: string | undefined, fallback: number): number {
  if (part === undefined) return fallback;
  if (part.endsWith("%")) {
    const percent = Number.parseFloat(part);
    return Number.isFinite(percent) ? percent / 100 : fallback;
  }
  return KEYWORD_FRACTION[part] ?? fallback;
}

/**
 * Where an unframed portrait sits on screen, as a framing. Each homepage
 * surface has its own fallback placement (the hero sits at 18% from the top,
 * the deck at 22%), so the first drag, zoom or arrow starts from what the
 * admin sees and the photo never jumps.
 */
export function readRenderedFraming(image: HTMLImageElement): PhotoFraming {
  const fallback = resolvePortraitFraming(null);
  const [horizontal, vertical] = window
    .getComputedStyle(image)
    .objectPosition.trim()
    .split(/\s+/);
  return resolvePortraitFraming({
    focusX: fractionOf(horizontal, fallback.focusX),
    focusY: fractionOf(vertical, fallback.focusY),
    zoom: 1,
  });
}

/**
 * The framing the reposition tools work from: the stored one, or for an
 * unframed portrait the placement last measured on screen. `measure` runs
 * when reposition mode starts and once more after a reset has rendered.
 */
export function useLandingStartFraming(storedFraming: PhotoFraming | null) {
  const [renderedFraming, setRenderedFraming] = useState<PhotoFraming | null>(
    null,
  );
  const framing = storedFraming
    ? resolvePortraitFraming(storedFraming)
    : (renderedFraming ?? resolvePortraitFraming(null));

  function measure(image: HTMLImageElement | null) {
    if (image !== null) setRenderedFraming(readRenderedFraming(image));
  }

  return { framing, measure };
}

/** The frame takes focus when reposition mode starts, so the arrow keys move
 *  the photo at once. The page scroll stays still. */
export function useFocusOnRepositionStart(
  frameRef: RefObject<HTMLDivElement | null>,
  isRepositioning: boolean,
) {
  const wasRepositioningRef = useRef(false);
  useEffect(() => {
    const wasRepositioning = wasRepositioningRef.current;
    wasRepositioningRef.current = isRepositioning;
    if (isRepositioning && !wasRepositioning) {
      frameRef.current?.focus({ preventScroll: true });
    }
  }, [frameRef, isRepositioning]);
}
