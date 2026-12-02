import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "../../../hooks";
import type { ScreenLoaderVariantProps } from "./screenLoaderTypes";
import { SkeletonScreenNav } from "./SkeletonScreenNav";
import {
  SkeletonScreenFeed,
  SkeletonScreenGeneric,
} from "./SkeletonScreenContent";
import styles from "./SkeletonScreenLoader.module.css";

/** Routes whose placeholder mirrors the feed layout. */
const FEED_PATH_PREFIX = "/feed";
/** The first-load simulation hands over to the feed, so it previews the feed shape. */
const FIRST_LOAD_PREVIEW_PATH = "/simulations/preview/first-load";

/**
 * Option "skeleton" of the full-screen loader comparison: the page's own
 * shape drawn in quiet shimmer blocks, the way LinkedIn, Instagram and
 * Facebook hold a cold load. The nav chrome is drawn at the real Navbar's
 * geometry (the floating pill on desktop, the slim app bar plus the bottom
 * tab bar on a phone, the plum rail in sidebar nav mode), so when the real
 * page replaces this one nothing around the content moves.
 *
 * The content mirrors the feed's greeting, tabs, masonry cards and sidebar on
 * `/feed`, and draws a title with a row of cards everywhere else. The path is
 * read from `window.location` because the session check renders this loader
 * before the router has a location to offer.
 *
 * The caption is read to screen readers only; every block is decorative.
 * Under reduced motion the shimmer holds still. The 200ms reveal hold is kept
 * in both cases.
 */
export function SkeletonScreenLoader({
  label,
  elapsedMs,
}: ScreenLoaderVariantProps) {
  const isReducedMotion = usePrefersReducedMotion();
  const { pathname } = window.location;
  const isFeedRoute =
    pathname.startsWith(FEED_PATH_PREFIX) ||
    pathname.startsWith(FIRST_LOAD_PREVIEW_PATH);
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
      <SkeletonScreenNav />
      <div className={styles.main} aria-hidden>
        <div className="wrap">
          {isFeedRoute ? <SkeletonScreenFeed /> : <SkeletonScreenGeneric />}
        </div>
      </div>
      <span className="visuallyHidden">{label}</span>
    </div>
  );
}
