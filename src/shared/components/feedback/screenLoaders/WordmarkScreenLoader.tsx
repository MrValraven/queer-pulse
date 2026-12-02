import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "../../../hooks";
import { Translation } from "../../../i18n/Translation";
import type { ScreenLoaderVariantProps } from "./screenLoaderTypes";
import styles from "./WordmarkScreenLoader.module.css";

/**
 * Option "wordmark" of the full-screen loader comparison: the QueerPulse
 * wordmark alone at the optical centre, set exactly like PageLoader's (serif,
 * italic "Pulse") one step larger, with a hairline track under it that a
 * short coral segment slides across.
 *
 * The wordmark is the only visible text and names the product; the wait's
 * caption is read to screen readers only. Under reduced motion the segment
 * holds still in the middle of the track.
 */
export function WordmarkScreenLoader({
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
      <p className={styles.wordmark} aria-hidden>
        <Translation
          i18nKey="shared:brand.wordmark"
          components={{ em: <span className={styles.wordmarkItalic} /> }}
        />
      </p>
      <span className={styles.track} aria-hidden>
        <span className={styles.segment} />
      </span>
      <span className="visuallyHidden">{label}</span>
    </div>
  );
}
