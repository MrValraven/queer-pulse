import type { CSSProperties } from "react";
import { BrandMark } from "../../ui/BrandMark";
import { usePrefersReducedMotion } from "../../../hooks";
import type { ScreenLoaderVariantProps } from "./screenLoaderTypes";
import styles from "./BarScreenLoader.module.css";

/** The mark's side in pixels: the smallest size the `rest` drawing is made for. */
const MARK_SIZE = 40;

/**
 * Option "bar" of the full-screen loader comparison: a slim coral progress
 * line along the top edge of the viewport, in the same progress language as
 * the installed-app hairline (features/system/AppLaunch.module.css), over a
 * quiet cream page with a small resting mark at the optical centre.
 *
 * The line is honest about an unknown wait: it eases out toward 85% over
 * about eight seconds and never completes on its own, and once it is near the
 * end a sheen travels along it to show the wait is still live. The caption is
 * read to screen readers only. Under reduced motion the line holds still at a
 * partial width and the sheen is removed.
 */
export function BarScreenLoader({
  label,
  elapsedMs,
}: ScreenLoaderVariantProps) {
  const isReducedMotion = usePrefersReducedMotion();
  const rootStyle = {
    "--loader-elapsed": `${Math.round(elapsedMs)}ms`,
  } as CSSProperties;
  const rootClassName = [styles.loader, isReducedMotion && styles.still]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClassName}
      style={rootStyle}
      role="status"
      aria-live="polite"
    >
      <span className={styles.bar} aria-hidden>
        <span className={styles.barFill} />
      </span>
      <BrandMark
        className={styles.mark}
        state="rest"
        motion="none"
        size={MARK_SIZE}
      />
      <span className="visuallyHidden">{label}</span>
    </div>
  );
}
