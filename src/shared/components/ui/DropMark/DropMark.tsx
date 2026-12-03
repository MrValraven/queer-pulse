import { useId, type CSSProperties } from "react";
import {
  DROP_MARK_BOWL_PATH,
  DROP_MARK_HALO_STROKE_WIDTH,
  DROP_MARK_LETTER_PATH,
  DROP_MARK_RING_PATH,
  DROP_MARK_RING_STROKE_WIDTH,
  DROP_MARK_RIPPLE_ARCS,
  DROP_MARK_RIPPLE_STROKE_WIDTH,
  DROP_MARK_TAIL_PATH,
  DROP_MARK_TAIL_STROKE_WIDTH,
  DROP_MARK_VIEW_BOX,
  type DropMarkRippleBand,
} from "./dropMark.geometry";
import styles from "./DropMark.module.css";

/**
 * `ripples` keeps the drawing still and lights the three ripple circles one
 * after another from the centre out, twice per 3200ms cycle. `none` is the
 * finished logo, still.
 */
export type DropMarkMotion = "ripples" | "none";

export interface DropMarkProps {
  /** Side of the square box in pixels. */
  size: number;
  motion: DropMarkMotion;
  className?: string;
}

const MOTION_CLASS_NAMES: Record<DropMarkMotion, string | undefined> = {
  ripples: styles.ripples,
  none: undefined,
};

const BAND_CLASS_NAMES: Record<DropMarkRippleBand, string | undefined> = {
  inner: styles.rippleInner,
  middle: styles.rippleMiddle,
  outer: styles.rippleOuter,
};

/** The mask covers the original 1024 artboard, which holds every stroke. */
const MASK_EXTENT = 1024;

/**
 * The Drop mark: a plum Q ring with three broken ripple circles inside it and
 * a coral Fraunces P dropped across it, its tail running out of the ring. A
 * mask cuts a thin halo of ground around the P (and its bowl) out of every
 * plum stroke, so the letter sits clear of the ink it crosses.
 *
 * Decorative only: it is hidden from assistive tech, so whatever shows it
 * names the moment in text (the loader's caption does). The ripple motion
 * stays upright and only changes opacity. The timeline reads `--drop-elapsed`
 * (default 0ms) and pulls every delay back by it, so a caller can hand over a
 * motion already in progress. Under reduced motion the stylesheet shows the
 * finished logo.
 */
export function DropMark({ size, motion, className }: DropMarkProps) {
  const maskId = `drop-mark-halo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const style: CSSProperties = { width: size, height: size };
  const rootClassName = [styles.mark, MOTION_CLASS_NAMES[motion], className]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      viewBox={DROP_MARK_VIEW_BOX}
      className={rootClassName}
      style={style}
      focusable="false"
      aria-hidden
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={MASK_EXTENT}
          height={MASK_EXTENT}
        >
          <rect width={MASK_EXTENT} height={MASK_EXTENT} fill="white" />
          <path
            d={`${DROP_MARK_LETTER_PATH}${DROP_MARK_BOWL_PATH}`}
            fill="black"
            stroke="black"
            strokeWidth={DROP_MARK_HALO_STROKE_WIDTH}
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <g className={styles.ink} mask={`url(#${maskId})`}>
        <path
          className={styles.ring}
          d={DROP_MARK_RING_PATH}
          strokeWidth={DROP_MARK_RING_STROKE_WIDTH}
        />
        {DROP_MARK_RIPPLE_ARCS.map((ripple) => (
          <path
            key={ripple.id}
            className={BAND_CLASS_NAMES[ripple.band]}
            d={ripple.path}
            strokeWidth={DROP_MARK_RIPPLE_STROKE_WIDTH}
          />
        ))}
        <path
          className={styles.tail}
          d={DROP_MARK_TAIL_PATH}
          strokeWidth={DROP_MARK_TAIL_STROKE_WIDTH}
        />
      </g>
      <path className={styles.letter} d={DROP_MARK_LETTER_PATH} />
    </svg>
  );
}
