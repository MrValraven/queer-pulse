/**
 * The canvas every story image paints on: a 1080x1920 portrait PNG in the
 * brand colours and fonts. Every coordinate is a text baseline in canvas
 * pixels.
 */

export const STORY_CANVAS_WIDTH = 1080;
export const STORY_CANVAS_HEIGHT = 1920;

export const STORY_IMAGE_MIME_TYPE = "image/png";

/** Brand colour channel tokens (each "r, g, b"). All four stay the same in
 *  both themes, so the image reads identically from a dark-mode session. */
export const STORY_COLOR_TOKENS = {
  plum: "--plum-rgb",
  accent: "--accent-rgb",
  jade: "--jade-rgb",
  cream: "--cream-rgb",
} as const;

export const STORY_FONT_TOKENS = {
  serif: "--serif",
  sans: "--sans",
} as const;

/**
 * Used only when a token cannot be read from the document (no DOM, or a
 * stylesheet that failed to load). Mirrors src/styles/tokens/colors.css and
 * typography.css; keep them in step if the brand palette changes.
 */
export const STORY_FALLBACK_PALETTE = {
  plum: "45, 27, 61",
  accent: "232, 119, 90",
  jade: "74, 140, 111",
  cream: "247, 243, 238",
  serif: '"Fraunces Variable", "Fraunces", Georgia, serif',
  sans: '"DM Sans Variable", "DM Sans", system-ui, sans-serif',
} as const;

export type StoryPalette = Record<keyof typeof STORY_FALLBACK_PALETTE, string>;

export interface StoryTextSpec {
  x: number;
  y: number;
  size: number;
  weight: number;
  family: "serif" | "sans";
  isItalic?: boolean;
  /** Cream opacity; ignored for the accent tone. */
  alpha?: number;
  tone?: "cream" | "accent";
}

/** The clear edge kept right of every line. It matches the 120 most lines
 *  start from on the left, so a fitted line ends where the title wraps. */
export const STORY_SIDE_MARGIN = 120;

/** The URL line shrinks a step at a time until it fits, and only below the
 *  floor does it end in an ellipsis. */
export const STORY_URL_FIT = {
  minSize: 22,
  sizeStep: 2,
} as const;

export const STORY_TRUNCATION_MARK = "…";
