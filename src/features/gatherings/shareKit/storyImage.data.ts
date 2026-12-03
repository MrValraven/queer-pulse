import {
  STORY_CANVAS_WIDTH,
  STORY_SIDE_MARGIN,
  type StoryTextSpec,
} from "../../../shared/storyShare/storyCanvas";

/**
 * The story image recipe from the Create Gathering v2 design: a 1080x1920
 * portrait PNG. Every coordinate is a text baseline in canvas pixels.
 */

export interface StoryOrb {
  tone: "accent" | "jade";
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export const STORY_ORBS: readonly StoryOrb[] = [
  { tone: "accent", x: 950, y: 200, radius: 700, alpha: 0.45 },
  { tone: "jade", x: 100, y: 1750, radius: 700, alpha: 0.4 },
];

export const STORY_TEXT = {
  formatName: {
    x: 120,
    y: 520,
    size: 34,
    weight: 500,
    family: "sans",
    alpha: 0.6,
  },
  dayNumber: { x: 100, y: 860, size: 300, weight: 300, family: "serif" },
  weekday: { x: 120, y: 940, size: 60, weight: 400, family: "serif" },
  monthAndTime: { x: 120, y: 1020, size: 60, weight: 400, family: "serif" },
  title: { x: 120, y: 1220, size: 88, weight: 500, family: "serif" },
  place: {
    x: 120,
    y: 0,
    size: 52,
    weight: 400,
    family: "serif",
    tone: "accent",
  },
  details: { x: 120, y: 0, size: 36, weight: 500, family: "sans", alpha: 0.7 },
  url: { x: 120, y: 1670, size: 30, weight: 500, family: "sans", alpha: 0.5 },
} as const satisfies Record<string, StoryTextSpec>;

/** Title wrapping, and where the two lines under it sit, measured from the
 *  baseline of the title's last line. */
export const STORY_TITLE_LAYOUT = {
  /** 840: the canvas width less the title's x and the side margin. */
  maxWidth: STORY_CANVAS_WIDTH - STORY_TEXT.title.x - STORY_SIDE_MARGIN,
  lineHeight: 100,
  /** Three lines end at y 1420, so the details at 1600 stay clear of the URL
   *  at 1670 and of the reply bar from y 1700. */
  maxLines: 3,
  placeOffsetY: 120,
  detailsOffsetY: 180,
} as const;
