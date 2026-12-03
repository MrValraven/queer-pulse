import {
  STORY_CANVAS_WIDTH,
  STORY_SIDE_MARGIN,
  type StoryTextSpec,
} from "../../../shared/storyShare/storyCanvas";
import { STORY_TEXT } from "./storyImage.data";

/**
 * The cover variant of the story image: the event's cover photo fills the top
 * of the 1080x1920 canvas and fades into the plum ground, with the event's
 * lines of text below it. Every coordinate is canvas pixels. The text block
 * flows down from y 990 (`layoutCoverTextBlock`), sized to its content, and
 * the URL keeps its fixed baseline at y 1670, clear of Instagram's reply bar
 * from y 1700.
 */

export const STORY_COVER_LAYOUT = {
  /** The photo is drawn into 0..1080 x 0..photoHeight. */
  photoHeight: 980,
  /** A light plum scrim at the top keeps Instagram's own top bar (the
   *  progress line, avatar and close button) readable over a bright photo. */
  topScrimHeight: 260,
  topScrimStartAlpha: 0.3,
  topScrimMidAlpha: 0.1,
  /** The photo turns from clear to solid plum between these two y values.
   *  The fade ends on the photo's foot, so no hard edge shows. */
  fadeStartY: 820,
  fadeEndY: 980,
  /** The fade is already this dark this far along it, so a bright photo
   *  settles into plum before the event type label under it. */
  fadeMidStop: 0.55,
  fadeMidAlpha: 0.85,
} as const;

/** The gap between the day number and the weekday and month lines. */
export const STORY_COVER_DAY_GAP = 56;

/** The type of every cover line. The flow layout places them, so every `y`
 *  is 0 apart from the URL, which keeps its fixed baseline. The title's size
 *  is its largest step; `STORY_COVER_TITLE_FIT` picks the size it paints at. */
export const STORY_COVER_TEXT: Record<keyof typeof STORY_TEXT, StoryTextSpec> =
  {
    /** The event type label: large and near full cream, so it reads at a
     *  glance on a phone. */
    formatName: {
      x: 120,
      y: 0,
      size: 38,
      weight: 600,
      family: "sans",
      alpha: 0.9,
    },
    dayNumber: { x: 120, y: 0, size: 200, weight: 300, family: "serif" },
    weekday: { x: 120, y: 0, size: 52, weight: 400, family: "serif" },
    monthAndTime: { x: 120, y: 0, size: 52, weight: 400, family: "serif" },
    title: { x: 120, y: 0, size: 84, weight: 500, family: "serif" },
    place: {
      x: 120,
      y: 0,
      size: 46,
      weight: 400,
      family: "serif",
      tone: "accent",
    },
    details: {
      x: 120,
      y: 0,
      size: 36,
      weight: 500,
      family: "sans",
      alpha: 0.72,
    },
    url: { ...STORY_TEXT.url, y: 1670 },
  };

/** The title tries each size from `maxSize` down to `minSize`, a step at a
 *  time. It takes the largest size that holds the whole title on two lines,
 *  then the largest that holds it whole on three, and at the floor it wraps
 *  onto three lines that end in an ellipsis. */
export const STORY_COVER_TITLE_FIT = {
  maxWidth: STORY_CANVAS_WIDTH - STORY_COVER_TEXT.title.x - STORY_SIDE_MARGIN,
  maxSize: 84,
  minSize: 64,
  sizeStep: 4,
  preferredMaxLines: 2,
  maxLines: 3,
  /** A title line's height as a share of its font size. */
  lineHeightRatio: 1.12,
} as const;

/** A capital letter's height as a share of the font size, per family. A
 *  block's top edge is its first line's cap top. */
export const STORY_COVER_CAP_HEIGHT_RATIO = {
  serif: 0.7,
  sans: 0.72,
} as const;

/** The text block under the photo, in canvas pixels. */
export const STORY_COVER_FLOW = {
  /** The highest the first line's cap top may sit: on the solid plum just
   *  under the photo fade, so no bright patch of the photo shows through. */
  regionTopY: 990,
  /** The lowest the last baseline may sit: 80 above the URL baseline. */
  regionBottomY: 1590,
  /** The base gap above each block, from the baseline of the block before it
   *  to this block's cap top. The first block present has no gap above. */
  gapAbove: {
    date: 64,
    title: 88,
    place: 56,
    details: 36,
  },
  /** A crowded block shrinks every gap, at most down to this share. */
  minGapScale: 0.5,
  /** A roomy block grows every gap, at most up to this share, and centres
   *  in the space still left. */
  maxGapScale: 1.35,
  /** The weekday sits this far above the day number's baseline; the month
   *  line shares the day number's baseline. */
  weekdayRaiseY: 64,
} as const;
