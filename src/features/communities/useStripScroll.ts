import { useCallback, useEffect, useState, type RefObject } from "react";
import { useMotionPrefs } from "../../app/providers/motionPrefs";

/** Sub-pixel slack for the edge checks: a zoomed page reports fractional
 *  scroll offsets that never land exactly on 0 or the maximum. */
const EDGE_SLACK = 1;

interface StripEdges {
  isOverflowing: boolean;
  isAtStart: boolean;
  isAtEnd: boolean;
}

const AT_REST: StripEdges = {
  isOverflowing: false,
  isAtStart: true,
  isAtEnd: true,
};

interface LinkPlacement {
  /** Distance from the strip's start edge to the link's start edge, in the
   *  strip's current scroll position (negative while hidden before the start). */
  startInView: number;
  width: number;
  /** The scroll offset (a magnitude) that puts the link's start at the snap
   *  position, clamped to the scrollable range. */
  snapOffset: number;
}

/** Where each link sits, measured from the live layout so a strip with the
 *  phone bleed, a different gap or right-to-left text needs no special case. */
function measureLinks(
  strip: HTMLElement,
  isRightToLeft: boolean,
): { links: LinkPlacement[]; offset: number; maxOffset: number } {
  const stripBox = strip.getBoundingClientRect();
  const offset = Math.abs(strip.scrollLeft);
  const maxOffset = Math.max(0, strip.scrollWidth - strip.clientWidth);
  const scrollPaddingStart =
    Number.parseFloat(
      getComputedStyle(strip).getPropertyValue("scroll-padding-inline-start"),
    ) || 0;
  const links = Array.from(strip.children).map((child) => {
    const box = child.getBoundingClientRect();
    const startInView = isRightToLeft
      ? stripBox.right - box.right
      : box.left - stripBox.left;
    return {
      startInView,
      width: box.width,
      snapOffset: Math.min(
        maxOffset,
        Math.max(0, offset + startInView - scrollPaddingStart),
      ),
    };
  });
  return { links, offset, maxOffset };
}

/**
 * The scroll offset (a magnitude) for one press, or null when there is
 * nothing to move. Next lands on the first link whose far edge passes the
 * visible edge. Previous finds the first link cut off at the start and picks
 * the furthest-left snap position that still shows that link whole, so it
 * becomes the last fully visible one.
 */
function pageTargetOffset(
  strip: HTMLElement,
  step: 1 | -1,
  isRightToLeft: boolean,
): number | null {
  const { links, offset, maxOffset } = measureLinks(strip, isRightToLeft);
  if (links.length === 0) return null;
  if (step === 1) {
    const nextLink = links.find(
      (link) =>
        link.startInView + link.width > strip.clientWidth + EDGE_SLACK &&
        link.snapOffset > offset + EDGE_SLACK,
    );
    return nextLink ? nextLink.snapOffset : maxOffset;
  }
  const cutOffLink = [...links]
    .reverse()
    .find((link) => link.startInView < -EDGE_SLACK);
  if (!cutOffLink) return 0;
  const lastFullyVisibleOffset = Math.max(
    0,
    offset + cutOffLink.startInView + cutOffLink.width - strip.clientWidth,
  );
  const snapOffsets = links
    .map((link) => link.snapOffset)
    .filter(
      (snapOffset) =>
        snapOffset >= lastFullyVisibleOffset - EDGE_SLACK &&
        snapOffset < offset - EDGE_SLACK,
    );
  return snapOffsets.length > 0
    ? Math.min(...snapOffsets)
    : cutOffLink.snapOffset;
}

/**
 * Tracks a horizontally scrolling strip for its prev/next buttons: whether it
 * overflows at all, whether it sits at either end, and a `scrollByPage` that
 * moves it by one link at a time (smooth unless reduced motion is on). Reads
 * offsets as magnitudes and flips the step under `direction: rtl`, where
 * `scrollLeft` runs negative. `itemCount` re-measures when the links change.
 */
export function useStripScroll(
  stripRef: RefObject<HTMLElement | null>,
  itemCount: number,
) {
  const { reducedMotion } = useMotionPrefs();
  const [edges, setEdges] = useState<StripEdges>(AT_REST);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const measure = () => {
      const maxOffset = strip.scrollWidth - strip.clientWidth;
      const offset = Math.abs(strip.scrollLeft);
      const next: StripEdges = {
        isOverflowing: maxOffset > EDGE_SLACK,
        isAtStart: offset <= EDGE_SLACK,
        isAtEnd: offset >= maxOffset - EDGE_SLACK,
      };
      setEdges((previous) =>
        previous.isOverflowing === next.isOverflowing &&
        previous.isAtStart === next.isAtStart &&
        previous.isAtEnd === next.isAtEnd
          ? previous
          : next,
      );
    };
    measure();
    strip.addEventListener("scroll", measure, { passive: true });
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    resizeObserver?.observe(strip);
    return () => {
      strip.removeEventListener("scroll", measure);
      resizeObserver?.disconnect();
    };
  }, [stripRef, itemCount]);

  const scrollByPage = useCallback(
    (step: 1 | -1) => {
      const strip = stripRef.current;
      if (!strip) return;
      const isRightToLeft = getComputedStyle(strip).direction === "rtl";
      const targetOffset = pageTargetOffset(strip, step, isRightToLeft);
      if (targetOffset === null) return;
      strip.scrollTo({
        left: (isRightToLeft ? -1 : 1) * targetOffset,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [stripRef, reducedMotion],
  );

  return { ...edges, scrollByPage };
}
