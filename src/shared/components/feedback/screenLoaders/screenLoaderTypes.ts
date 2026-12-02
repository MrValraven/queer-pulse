/**
 * TEMPORARY design comparison (2026-12-02): the full-screen loader options
 * behind the `?loader=` switch. Delete this folder's losing options, the
 * switch and this union once one is picked.
 */
export type ScreenLoaderVariant =
  | "current"
  | "skeleton"
  | "bar"
  | "wordmark"
  | "mark";

/** Every option a variant component receives from PageLoader. */
export interface ScreenLoaderVariantProps {
  /** The wait's caption, already translated. Read by screen readers. */
  label: string;
  /**
   * How long this wait has already run on screen when this loader mounted
   * (the session check handing off to the route fallback). Set it on the
   * root as `--loader-elapsed` and subtract it from every animation delay so
   * the 200ms reveal hold is spent once and motion continues mid-cycle.
   */
  elapsedMs: number;
}
