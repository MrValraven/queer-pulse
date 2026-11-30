import {
  STORY_CANVAS_WIDTH,
  STORY_SIDE_MARGIN,
  type StoryTextSpec,
} from "../../../shared/storyShare/storyCanvas";
import { STORY_TEXT, STORY_WORDMARK } from "./storyImage.data";

/**
 * The cover variant of the story image: the event's cover photo fills the top
 * of the 1080x1920 canvas and fades into the plum ground, with the same lines
 * of text below it. Every coordinate is canvas pixels; every text baseline
 * sits between y 220 and y 1700, clear of Instagram's top and reply bars.
 */

export const STORY_COVER_LAYOUT = {
  /** The photo is drawn into 0..1080 x 0..photoHeight. */
  photoHeight: 1040,
  /** The plum scrim at the top that keeps the wordmark readable. */
  topScrimHeight: 560,
  topScrimStartAlpha: 0.85,
  /** The scrim stays this dark halfway down, so the wordmark holds contrast
   *  on a bright photo. */
  topScrimMidAlpha: 0.7,
  /** The photo turns from clear to solid plum between these two y values. */
  fadeStartY: 640,
  fadeEndY: 1040,
} as const;

/** The gap between the day number and the weekday and month lines. */
export const STORY_COVER_DAY_GAP = 56;

/** The lockup sits where it does on the plum card, in cream over the top
 *  scrim, so it keeps 4.5:1 or more on a bright photo. */
export const STORY_COVER_WORDMARK = STORY_WORDMARK;

export const STORY_COVER_TEXT: Record<keyof typeof STORY_TEXT, StoryTextSpec> =
  {
    formatName: { ...STORY_TEXT.formatName, y: 1090 },
    dayNumber: { ...STORY_TEXT.dayNumber, y: 1250, size: 180 },
    weekday: { ...STORY_TEXT.weekday, x: 360, y: 1190, size: 48 },
    monthAndTime: { ...STORY_TEXT.monthAndTime, x: 360, y: 1250, size: 48 },
    title: { ...STORY_TEXT.title, y: 1350, size: 72 },
    place: { ...STORY_TEXT.place, size: 44 },
    details: { ...STORY_TEXT.details, size: 34 },
    url: { ...STORY_TEXT.url, y: 1670 },
  };

/** Title wrapping on the cover variant, and where the place and details sit
 *  under the title's last baseline. Three lines end at y 1502, so the details
 *  at 1610 stay clear of the URL at 1670. A shorter title moves the whole
 *  block down by half the lines it leaves free. */
export const STORY_COVER_TITLE_LAYOUT = {
  maxWidth: STORY_CANVAS_WIDTH - STORY_COVER_TEXT.title.x - STORY_SIDE_MARGIN,
  lineHeight: 76,
  maxLines: 3,
  placeOffsetY: 64,
  detailsOffsetY: 108,
} as const;
