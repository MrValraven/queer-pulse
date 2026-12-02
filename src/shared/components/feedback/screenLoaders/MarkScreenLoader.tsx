import type { CSSProperties } from "react";
import { BrandMark } from "../../ui/BrandMark";
import { usePrefersReducedMotion } from "../../../hooks";
import type { ScreenLoaderVariantProps } from "./screenLoaderTypes";
import styles from "./MarkScreenLoader.module.css";

/** The mark's side in pixels, splash size. */
const MARK_SIZE = 64;

/**
 * Option "mark" of the full-screen loader comparison: the solid QueerPulse
 * mark alone at the optical centre, breathing very gently, the way a native
 * app splash holds its icon while it starts.
 *
 * The mark is decorative and the wait's caption is read to screen readers
 * only. Under reduced motion the mark is simply there.
 */
export function MarkScreenLoader({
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
      <span className={styles.breath} aria-hidden>
        <BrandMark state="rest" motion="none" size={MARK_SIZE} />
      </span>
      <span className="visuallyHidden">{label}</span>
    </div>
  );
}
