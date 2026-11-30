import {
  createStoryCanvas,
  encodeStoryCanvas,
  readStoryPalette,
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  type StoryPalette,
} from "../../../shared/storyShare/storyCanvas";
import {
  loadStoryCover,
  STORY_COVER_LOAD_TIMEOUT_MS,
} from "../../../shared/storyShare/storyCoverLoader";
import {
  canvasFont,
  drawStoryWordmark,
  drawText,
  drawUrlText,
  loadStoryFonts,
  rgba,
  storyWordmarkFontSpecs,
} from "../../../shared/storyShare/storyDraw";
import { wrapTitleLines } from "../../../shared/storyShare/storyTextFit";
import { drawStoryCoverImage } from "./storyCover";
import {
  STORY_ORBS,
  STORY_TEXT,
  STORY_TITLE_LAYOUT,
  STORY_WORDMARK,
} from "./storyImage.data";

/** Everything the story image prints, already translated and formatted. */
export interface StoryImageContent {
  /** The event's cover photo. Absent or null draws the plum card. */
  coverImageUrl?: string | null;
  /** The brand name (STORY_BRAND_NAME). The image paints it as the
   *  lockup, from STORY_WORDMARK_RUNS. */
  brandName: string;
  formatName: string;
  dayNumber: string;
  weekday: string;
  monthAndTime: string;
  title: string;
  place: string;
  details: string;
  displayUrl: string;
}

function drawGround(context: CanvasRenderingContext2D, palette: StoryPalette) {
  context.fillStyle = rgba(palette.plum, 1);
  context.fillRect(0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
  for (const orb of STORY_ORBS) {
    const channels = palette[orb.tone];
    const gradient = context.createRadialGradient(
      orb.x,
      orb.y,
      0,
      orb.x,
      orb.y,
      orb.radius,
    );
    gradient.addColorStop(0, rgba(channels, orb.alpha));
    gradient.addColorStop(1, rgba(channels, 0));
    context.fillStyle = gradient;
    context.fillRect(0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
  }
}

/** Paint the whole story image onto a 1080x1920 context. */
export function drawStoryImage(
  context: CanvasRenderingContext2D,
  content: StoryImageContent,
  palette: StoryPalette,
) {
  drawGround(context, palette);
  drawStoryWordmark(context, { ...STORY_WORDMARK, palette });
  drawText(context, content.formatName, STORY_TEXT.formatName, palette);
  drawText(context, content.dayNumber, STORY_TEXT.dayNumber, palette);
  drawText(context, content.weekday, STORY_TEXT.weekday, palette);
  drawText(context, content.monthAndTime, STORY_TEXT.monthAndTime, palette);

  context.font = canvasFont(STORY_TEXT.title, palette);
  const titleLines = wrapTitleLines(
    content.title,
    STORY_TITLE_LAYOUT.maxWidth,
    (line) => context.measureText(line).width,
    STORY_TITLE_LAYOUT.maxLines,
  );
  titleLines.forEach((line, index) =>
    drawText(
      context,
      line,
      STORY_TEXT.title,
      palette,
      STORY_TEXT.title.y + index * STORY_TITLE_LAYOUT.lineHeight,
    ),
  );
  const lastTitleBaseline =
    STORY_TEXT.title.y +
    Math.max(titleLines.length - 1, 0) * STORY_TITLE_LAYOUT.lineHeight;
  drawText(
    context,
    content.place,
    STORY_TEXT.place,
    palette,
    lastTitleBaseline + STORY_TITLE_LAYOUT.placeOffsetY,
  );
  drawText(
    context,
    content.details,
    STORY_TEXT.details,
    palette,
    lastTitleBaseline + STORY_TITLE_LAYOUT.detailsOffsetY,
  );
  drawUrlText(context, content.displayUrl, STORY_TEXT.url, palette);
}

async function renderPlumCardBlob(
  content: StoryImageContent,
  palette: StoryPalette,
): Promise<Blob> {
  const { canvas, context } = createStoryCanvas();
  drawStoryImage(context, content, palette);
  return encodeStoryCanvas(canvas);
}

async function renderCoverBlob(
  content: StoryImageContent,
  palette: StoryPalette,
  coverImageUrl: string,
): Promise<Blob> {
  const cover = await loadStoryCover(
    coverImageUrl,
    STORY_COVER_LOAD_TIMEOUT_MS,
  );
  const { canvas, context } = createStoryCanvas();
  drawStoryCoverImage(context, content, palette, cover);
  return encodeStoryCanvas(canvas);
}

/** Render the story image and hand it back as a PNG blob. With a cover URL
 *  the cover variant is tried first; any failure (the photo does not load in
 *  time, the canvas is tainted, encoding fails) renders the plum card on a
 *  fresh canvas, so the member always gets an image. */
export async function renderStoryImageBlob(
  content: StoryImageContent,
): Promise<Blob> {
  const palette = readStoryPalette();
  await loadStoryFonts(palette, [
    ...Object.values(STORY_TEXT),
    ...storyWordmarkFontSpecs(STORY_WORDMARK.size),
  ]);
  if (content.coverImageUrl) {
    try {
      return await renderCoverBlob(content, palette, content.coverImageUrl);
    } catch {
      // The plum card below is the answer to every cover failure.
    }
  }
  return renderPlumCardBlob(content, palette);
}
