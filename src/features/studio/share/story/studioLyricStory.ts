import type { StoryPalette } from "../../../../shared/storyShare/storyCanvas";
import type { StoryCoverSource } from "../../../../shared/storyShare/storyCoverLoader";
import {
  canvasFont,
  drawText,
  rgba,
} from "../../../../shared/storyShare/storyDraw";
import {
  STUDIO_LYRIC_STORY_CARD,
  STUDIO_LYRIC_STORY_CHIP,
  STUDIO_LYRIC_STORY_FIT,
  STUDIO_LYRIC_STORY_TEXT,
} from "./studioStory.data";
import type { StudioStoryContent } from "./studioStoryContent";
import {
  drawStudioStoryCover,
  drawStudioStoryGround,
  drawStudioStoryUrl,
  studioStoryGlowTone,
  traceRoundedRect,
  type StudioStoryGlowTone,
} from "./studioStoryPaint";
import { fitBlockShrinking } from "./studioStoryTextFit";

export type StudioLyricStoryContent = Extract<
  StudioStoryContent,
  { kind: "lyric" }
>;

/** Where the lyric card, its rule and its first line sit for a block of
 *  `lineCount` lines at `size`. */
export interface StudioLyricCardLayout {
  cardY: number;
  cardHeight: number;
  ruleY: number;
  firstBaseline: number;
  lineHeight: number;
}

/** The card hugs its words: the rule, the gap under it and the lines from
 *  the first cap height to the last baseline, padded above and below with
 *  the minimum height as its floor, and centred on the card's centre line.
 *  The words sit centred inside it, so a short line stays in the middle of
 *  a minimum-height card. */
export function studioLyricCardLayout(
  lineCount: number,
  size: number,
): StudioLyricCardLayout {
  const card = STUDIO_LYRIC_STORY_CARD;
  const lineHeight = Math.round(size * STUDIO_LYRIC_STORY_FIT.lineHeightRatio);
  const capHeight = size * card.capHeightRatio;
  const blockHeight =
    card.ruleHeight +
    card.ruleGapY +
    capHeight +
    Math.max(lineCount - 1, 0) * lineHeight;
  const cardHeight = Math.round(
    Math.max(card.minHeight, blockHeight + 2 * card.paddingY),
  );
  const cardY = Math.round(card.centreY - cardHeight / 2);
  const ruleY = Math.round(card.centreY - blockHeight / 2);
  const firstBaseline = Math.round(
    ruleY + card.ruleHeight + card.ruleGapY + capHeight,
  );
  return { cardY, cardHeight, ruleY, firstBaseline, lineHeight };
}

/** The card in the cover's tint and the short coral rule above the words. */
function drawLyricCard(
  context: CanvasRenderingContext2D,
  palette: StoryPalette,
  tone: StudioStoryGlowTone | null,
  layout: StudioLyricCardLayout,
) {
  const card = STUDIO_LYRIC_STORY_CARD;
  const fillTone = tone ?? "cream";
  traceRoundedRect(
    context,
    card.x,
    layout.cardY,
    card.width,
    layout.cardHeight,
    card.radius,
  );
  context.fillStyle = rgba(palette[fillTone], card.fillAlpha[fillTone]);
  context.fill();
  context.fillStyle = rgba(palette.accent, 1);
  context.fillRect(card.ruleX, layout.ruleY, card.ruleWidth, card.ruleHeight);
}

/** The lyric line, wrapped to six lines at most and shrinking before it
 *  ends in an ellipsis, on a card that hugs it. */
function drawLyricCardAndLine(
  context: CanvasRenderingContext2D,
  line: string,
  palette: StoryPalette,
  tone: StudioStoryGlowTone | null,
) {
  const spec = STUDIO_LYRIC_STORY_TEXT.line;
  const block = fitBlockShrinking(
    line,
    spec.size,
    STUDIO_LYRIC_STORY_FIT,
    (candidate, size) => {
      context.font = canvasFont({ ...spec, size }, palette);
      return context.measureText(candidate).width;
    },
  );
  const layout = studioLyricCardLayout(block.lines.length, block.size);
  drawLyricCard(context, palette, tone, layout);
  block.lines.forEach((text, index) =>
    drawText(
      context,
      text,
      { ...spec, size: block.size },
      palette,
      layout.firstBaseline + index * layout.lineHeight,
    ),
  );
}

/** Paint the lyric story onto a 1080x1920 context: the wordmark, the small
 *  cover chip with the track and artist, the line on its tinted card and
 *  the link. A null `cover` draws the tinted initial chip. */
export function drawStudioLyricStory(
  context: CanvasRenderingContext2D,
  content: StudioLyricStoryContent,
  palette: StoryPalette,
  cover: StoryCoverSource | null,
) {
  const tone = studioStoryGlowTone(content.tint);
  drawStudioStoryGround(context, palette, tone);
  drawStudioStoryCover(
    context,
    STUDIO_LYRIC_STORY_CHIP,
    cover ? [cover] : [],
    palette,
    tone,
    content.trackTitle,
  );
  drawText(
    context,
    content.trackTitle,
    STUDIO_LYRIC_STORY_TEXT.trackTitle,
    palette,
  );
  drawText(context, content.byline, STUDIO_LYRIC_STORY_TEXT.byline, palette);
  drawLyricCardAndLine(context, content.line, palette, tone);
  drawStudioStoryUrl(
    context,
    content.displayUrl,
    STUDIO_LYRIC_STORY_TEXT.url,
    palette,
  );
}
