import type { ImageSlotTint } from "../../../../shared/components/ui/ImageSlot";
import type {
  StoryPalette,
  StoryTextSpec,
} from "../../../../shared/storyShare/storyCanvas";
import { storyWordmarkFontSpecs } from "../../../../shared/storyShare/storyDraw";

/**
 * The Studio story images: 1080x1920 portrait PNGs on the plum ground, with
 * a soft glow in the cover's own tint. Every coordinate is canvas pixels and
 * every text baseline sits between y 220 and y 1700, clear of Instagram's
 * top bar and reply bar.
 */

/** The small coral label after the wordmark, as the Studio rail shows it.
 *  A proper noun in every language; the lockup paints it in upper case. */
export const STUDIO_STORY_BRAND_LABEL = "Studio";

/** The left edge every line and the cover share. 760 wide, centred. */
export const STUDIO_STORY_CONTENT_X = 160;
export const STUDIO_STORY_CONTENT_WIDTH = 760;

/** The palette channel each cover tint glows in. A plum tint glows in a
 *  faint cream, since plum on the plum ground would vanish. */
export const STUDIO_STORY_TINT_TONE: Readonly<
  Record<ImageSlotTint, keyof Pick<StoryPalette, "accent" | "jade" | "cream">>
> = {
  default: "accent",
  coral: "accent",
  jade: "jade",
  plum: "cream",
};

/** How strong the glow is at its centre, per tone. Cream is much brighter
 *  on plum, so it stays faint, and jade stays low so it reads green over
 *  plum and never goes grey. */
export const STUDIO_STORY_GLOW_ALPHA: Readonly<
  Record<keyof Pick<StoryPalette, "accent" | "jade" | "cream">, number>
> = {
  accent: 0.42,
  jade: 0.32,
  cream: 0.16,
};

/** The lockup near the top (`drawStoryWordmark`): the coral dot's left
 *  edge on the content edge, "Queer" from about x 202 on baseline 290. */
export const STUDIO_STORY_WORDMARK = {
  x: STUDIO_STORY_CONTENT_X,
  baselineY: 290,
  size: 44,
} as const;

/** The soft shadow under every cover and the fall at the foot. Both use
 *  the plum channels scaled by `plumShade`, a deep plum close to black, so
 *  the shadow reads on the plum ground and follows the brand tokens. */
export const STUDIO_STORY_COVER_SHADOW = {
  plumShade: 0.3,
  alpha: 0.55,
  blur: 90,
  offsetY: 32,
} as const;

/** The hero cover on the track, release and playlist stories: 440 to
 *  1200, so the gap to the wordmark matches the gap to the title. */
export const STUDIO_STORY_COVER = {
  x: STUDIO_STORY_CONTENT_X,
  y: 440,
  size: STUDIO_STORY_CONTENT_WIDTH,
  radius: 24,
} as const;

/** The large glow, centred on the hero cover, and a darker fall at the foot
 *  that keeps the URL calm. */
export const STUDIO_STORY_GROUND = {
  glowX: 540,
  glowY: STUDIO_STORY_COVER.y + STUDIO_STORY_COVER.size / 2,
  glowRadius: 760,
  footFadeStartY: 1380,
  footFadeAlpha: 0.55,
} as const;

/** The initial on a cover that is missing or failed to load, as a share of
 *  the cover's size, and the tint fill under it, per tone. Each tint alpha
 *  keeps the cream initial at 4.5:1 or more on its square: about 5.4:1 on
 *  coral, 7.5:1 on jade and 8.3:1 on the faint cream of a plum tint. */
export const STUDIO_STORY_INITIAL = {
  sizeRatio: 0.46,
  weight: 400,
  tintAlpha: { accent: 0.5, jade: 0.4, cream: 0.14 },
  cream: 0.92,
} as const;

/** The URL at the foot of both templates. It stays on one line while it
 *  fits the content width, else it wraps once, with the second line
 *  starting at the "?". Only then does it shrink a step at a time to the
 *  floor, and only at the floor does a line end in an ellipsis. `y` in the
 *  URL spec is the block's last baseline, so a wrapped URL grows upward. */
export const STUDIO_STORY_URL_FIT = {
  maxWidth: STUDIO_STORY_CONTENT_WIDTH,
  maxSize: 30,
  minSize: 26,
  sizeStep: 2,
  maxLines: 2,
  lineHeight: 40,
  breakBefore: "?",
} as const;

/** The track, release and playlist text. The title's first baseline sits
 *  at `title.y`; the byline and kind line hang off its last baseline. */
export const STUDIO_STORY_CARD_TEXT = {
  title: {
    x: STUDIO_STORY_CONTENT_X,
    y: 1316,
    size: 76,
    weight: 500,
    family: "serif",
  },
  byline: {
    x: STUDIO_STORY_CONTENT_X,
    y: 0,
    size: 40,
    weight: 500,
    family: "sans",
    alpha: 0.85,
  },
  kindLine: {
    x: STUDIO_STORY_CONTENT_X,
    y: 0,
    size: 32,
    weight: 500,
    family: "sans",
    alpha: 0.6,
  },
  url: {
    x: STUDIO_STORY_CONTENT_X,
    y: 1640,
    size: STUDIO_STORY_URL_FIT.maxSize,
    weight: 500,
    family: "sans",
    alpha: 0.5,
  },
} as const satisfies Record<string, StoryTextSpec>;

/** The title shrinks a step at a time until it fits in two lines, and ends
 *  in an ellipsis only at the floor size. One line puts the kind line at
 *  1432; two lines at 76 end at y 1400 and put it at 1516, clear of a
 *  wrapped URL's first line at 1600. With no byline (a show named like its
 *  host), the kind line takes the byline's place. */
export const STUDIO_STORY_TITLE_FIT = {
  maxWidth: STUDIO_STORY_CONTENT_WIDTH,
  maxLines: 2,
  minSize: 56,
  sizeStep: 4,
  lineHeightRatio: 1.1,
  bylineOffsetY: 64,
  kindLineOffsetY: 116,
} as const;

/** The playlist mosaic: four covers in a 2x2 grid inside the hero square. */
export const STUDIO_STORY_MOSAIC_COUNT = 4;

/** The lyric story: a small cover chip at the top, then the line large on
 *  a card in the cover's tint. */
export const STUDIO_LYRIC_STORY_CHIP = {
  x: STUDIO_STORY_CONTENT_X,
  y: 372,
  size: 128,
  radius: 16,
  textX: 320,
} as const;

/** The card hugs its words: the rule, the gap and the lines, with
 *  `paddingY` above and below and `minHeight` as its floor, centred on
 *  `centreY`. Six lines at 84 make it 840 tall, 640 to 1480, clear of the
 *  chip above and the URL below. */
export const STUDIO_LYRIC_STORY_CARD = {
  x: 120,
  width: 840,
  radius: 28,
  centreY: 1060,
  minHeight: 480,
  paddingY: 112,
  /** The tint fill, per glow tone. */
  fillAlpha: { accent: 0.24, jade: 0.26, cream: 0.08 },
  /** The short coral rule, `ruleGapY` above the first line's cap height. */
  ruleX: 184,
  ruleWidth: 72,
  ruleHeight: 6,
  ruleGapY: 56,
  /** About this share of the font size sits above a baseline. */
  capHeightRatio: 0.7,
} as const;

export const STUDIO_LYRIC_STORY_TEXT = {
  trackTitle: {
    x: STUDIO_LYRIC_STORY_CHIP.textX,
    y: 428,
    size: 40,
    weight: 500,
    family: "serif",
  },
  byline: {
    x: STUDIO_LYRIC_STORY_CHIP.textX,
    y: 478,
    size: 32,
    weight: 500,
    family: "sans",
    alpha: 0.7,
  },
  line: {
    x: 184,
    y: 0,
    size: 84,
    weight: 400,
    family: "serif",
    isItalic: true,
  },
  url: STUDIO_STORY_CARD_TEXT.url,
} as const satisfies Record<string, StoryTextSpec>;

/** The lyric wraps to six lines inside the card, and shrinks a step at a
 *  time before it ends in an ellipsis. */
export const STUDIO_LYRIC_STORY_FIT = {
  maxWidth: STUDIO_LYRIC_STORY_CARD.width - 2 * 64,
  maxLines: 6,
  minSize: 52,
  sizeStep: 4,
  lineHeightRatio: 1.18,
} as const;

/** Every face the Studio stories paint in, for the font preload. */
export const STUDIO_STORY_FONT_SPECS: readonly StoryTextSpec[] = [
  ...Object.values(STUDIO_STORY_CARD_TEXT),
  ...Object.values(STUDIO_LYRIC_STORY_TEXT),
  ...storyWordmarkFontSpecs(STUDIO_STORY_WORDMARK.size, true),
  {
    x: 0,
    y: 0,
    size: 100,
    weight: STUDIO_STORY_INITIAL.weight,
    family: "serif",
  },
];
