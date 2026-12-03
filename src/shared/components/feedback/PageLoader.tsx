import type { CSSProperties } from "react";
import { DropMark } from "../ui/DropMark/DropMark";
import { usePrefersReducedMotion } from "../../hooks";
import { useTranslation } from "../../i18n/useTranslation";
import { useScreenLoaderHandoff } from "./screenLoaderHandoff";
import styles from "./PageLoader.module.css";

export interface PageLoaderProps {
  /**
   * Announced to screen readers through the live region and never shown.
   * Defaults to t("shared:loading.label").
   */
  label?: string;
  /**
   * "screen" fills the whole viewport, for a wait with no shell around it
   * (the session check and the route Suspense fallbacks); "page" fills the
   * body of a page under its nav; "section" is a compact block inside a page
   * body or panel. Default "page".
   */
  size?: "screen" | "page" | "section";
  className?: string;
}

type PageLoaderSize = NonNullable<PageLoaderProps["size"]>;

/**
 * The mark's pixel size for each loader size. The Drop mark's box is cropped
 * to its drawing, so at 72px the Q ring is about 58px across and its thinnest
 * ripple strokes still land near 1.4px.
 */
const MARK_SIZE: Record<PageLoaderSize, number> = {
  screen: 96,
  page: 96,
  section: 72,
};

const SIZE_CLASS_NAMES: Record<PageLoaderSize, string | undefined> = {
  screen: styles.screen,
  page: styles.page,
  section: styles.section,
};

/**
 * The branded wait: the Drop mark on a breathing coral halo, its ripple
 * circles lighting up from the centre out on each beat. No words show at any
 * size. It is the one loader for a whole screen and for a block inside a
 * page, so every wait in the app reads as the same product moment.
 *
 * `size="screen"` is the one full-screen loader: the session check in
 * app/routes.tsx, the auth chunks' Suspense fallback (`auth()` in
 * app/routeHelpers.tsx) and RouteFallback all render it. A cold load of a
 * gated route mounts two of these back to back, so a screen loader that takes
 * over from one still on screen (or gone within a frame or two) continues its
 * timeline: the `--loader-elapsed` it sets pulls every animation delay back by
 * how long the wait has already run, so the reveal hold is spent once and the
 * ripples and halo carry on mid-cycle. See `useScreenLoaderHandoff`. The page
 * and section sizes always start fresh.
 *
 * The root is the live region, so callers render it bare and add no wrapper of
 * their own. The mark is decorative; the visually hidden label inside the
 * live region names the wait for assistive tech. Under reduced motion the mark
 * is told to hold still as well, on top of DropMark's own reduced-motion
 * rules, and the halo stays put.
 */
export function PageLoader({
  label,
  size = "page",
  className,
}: PageLoaderProps) {
  const { t } = useTranslation();
  const isReducedMotion = usePrefersReducedMotion();
  const isScreen = size === "screen";
  const elapsedMs = useScreenLoaderHandoff(isScreen);
  const markSize = MARK_SIZE[size];
  const stageStyle = { "--mark-size": `${markSize}px` } as CSSProperties;
  const rootStyle = isScreen
    ? ({ "--loader-elapsed": `${Math.round(elapsedMs)}ms` } as CSSProperties)
    : undefined;

  const rootClassName = [
    styles.loader,
    SIZE_CLASS_NAMES[size],
    isReducedMotion && styles.still,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClassName}
      style={rootStyle}
      role="status"
      aria-live="polite"
    >
      <div className={styles.stage} style={stageStyle}>
        <span className={styles.halo} aria-hidden />
        <DropMark
          className={styles.mark}
          motion={isReducedMotion ? "none" : "ripples"}
          size={markSize}
        />
      </div>
      <p className="visuallyHidden">{label ?? t("shared:loading.label")}</p>
    </div>
  );
}
