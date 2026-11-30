import {
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  type StoryPalette,
  type StoryTextSpec,
} from "../../../shared/storyShare/storyCanvas";
import {
  closeStoryCoverSource,
  coverCropRect,
  type StoryCoverSource,
} from "../../../shared/storyShare/storyCoverLoader";
import {
  canvasFont,
  drawStoryWordmark,
  drawText,
  drawUrlText,
  rgba,
} from "../../../shared/storyShare/storyDraw";
import { wrapTitleLines } from "../../../shared/storyShare/storyTextFit";
import {
  STORY_COVER_DAY_GAP,
  STORY_COVER_LAYOUT,
  STORY_COVER_TEXT,
  STORY_COVER_TITLE_LAYOUT,
  STORY_COVER_WORDMARK,
} from "./storyCover.data";
import type { StoryImageContent } from "./storyImage";

function drawCoverPhoto(
  context: CanvasRenderingContext2D,
  cover: StoryCoverSource,
) {
  const imageWidth =
    ("naturalWidth" in cover ? cover.naturalWidth : 0) || cover.width;
  const imageHeight =
    ("naturalHeight" in cover ? cover.naturalHeight : 0) || cover.height;
  if (!imageWidth || !imageHeight) {
    throw new Error("The cover image has no pixels to draw");
  }
  const crop = coverCropRect(
    imageWidth,
    imageHeight,
    STORY_CANVAS_WIDTH,
    STORY_COVER_LAYOUT.photoHeight,
  );
  context.drawImage(
    cover,
    crop.sourceX,
    crop.sourceY,
    crop.sourceWidth,
    crop.sourceHeight,
    0,
    0,
    STORY_CANVAS_WIDTH,
    STORY_COVER_LAYOUT.photoHeight,
  );
}

/** The plum scrim at the top and the plum fade at the foot of the photo. */
function drawCoverShading(
  context: CanvasRenderingContext2D,
  palette: StoryPalette,
) {
  const {
    topScrimHeight,
    topScrimStartAlpha,
    topScrimMidAlpha,
    fadeStartY,
    fadeEndY,
  } = STORY_COVER_LAYOUT;
  const scrim = context.createLinearGradient(0, 0, 0, topScrimHeight);
  scrim.addColorStop(0, rgba(palette.plum, topScrimStartAlpha));
  scrim.addColorStop(0.5, rgba(palette.plum, topScrimMidAlpha));
  scrim.addColorStop(1, rgba(palette.plum, 0));
  context.fillStyle = scrim;
  context.fillRect(0, 0, STORY_CANVAS_WIDTH, topScrimHeight);

  const fade = context.createLinearGradient(0, fadeStartY, 0, fadeEndY);
  fade.addColorStop(0, rgba(palette.plum, 0));
  fade.addColorStop(1, rgba(palette.plum, 1));
  context.fillStyle = fade;
  context.fillRect(0, fadeStartY, STORY_CANVAS_WIDTH, fadeEndY - fadeStartY);
}

function drawCoverText(
  context: CanvasRenderingContext2D,
  content: StoryImageContent,
  palette: StoryPalette,
) {
  context.font = canvasFont(STORY_COVER_TEXT.title, palette);
  const titleLines = wrapTitleLines(
    content.title,
    STORY_COVER_TITLE_LAYOUT.maxWidth,
    (line) => context.measureText(line).width,
    STORY_COVER_TITLE_LAYOUT.maxLines,
  );
  // A short title leaves lines free; the block under the photo moves down by
  // half of them, so the free space is shared above and below it.
  const blockShiftY =
    ((STORY_COVER_TITLE_LAYOUT.maxLines - Math.max(titleLines.length, 1)) *
      STORY_COVER_TITLE_LAYOUT.lineHeight) /
    2;
  const shifted = (spec: StoryTextSpec) => spec.y + blockShiftY;

  // The weekday and the month line start a fixed gap after the day number,
  // so a one-digit day leaves no hole.
  context.font = canvasFont(STORY_COVER_TEXT.dayNumber, palette);
  const dayWidth = content.dayNumber
    ? context.measureText(content.dayNumber).width
    : 0;
  const weekdayX =
    STORY_COVER_TEXT.dayNumber.x + dayWidth + STORY_COVER_DAY_GAP;

  drawText(
    context,
    content.formatName,
    STORY_COVER_TEXT.formatName,
    palette,
    shifted(STORY_COVER_TEXT.formatName),
  );
  drawText(
    context,
    content.dayNumber,
    STORY_COVER_TEXT.dayNumber,
    palette,
    shifted(STORY_COVER_TEXT.dayNumber),
  );
  drawText(
    context,
    content.weekday,
    { ...STORY_COVER_TEXT.weekday, x: weekdayX },
    palette,
    shifted(STORY_COVER_TEXT.weekday),
  );
  drawText(
    context,
    content.monthAndTime,
    { ...STORY_COVER_TEXT.monthAndTime, x: weekdayX },
    palette,
    shifted(STORY_COVER_TEXT.monthAndTime),
  );

  const firstTitleBaseline = shifted(STORY_COVER_TEXT.title);
  titleLines.forEach((line, index) =>
    drawText(
      context,
      line,
      STORY_COVER_TEXT.title,
      palette,
      firstTitleBaseline + index * STORY_COVER_TITLE_LAYOUT.lineHeight,
    ),
  );
  const lastTitleBaseline =
    firstTitleBaseline +
    Math.max(titleLines.length - 1, 0) * STORY_COVER_TITLE_LAYOUT.lineHeight;
  drawText(
    context,
    content.place,
    STORY_COVER_TEXT.place,
    palette,
    lastTitleBaseline + STORY_COVER_TITLE_LAYOUT.placeOffsetY,
  );
  drawText(
    context,
    content.details,
    STORY_COVER_TEXT.details,
    palette,
    lastTitleBaseline + STORY_COVER_TITLE_LAYOUT.detailsOffsetY,
  );
  drawUrlText(context, content.displayUrl, STORY_COVER_TEXT.url, palette);
}

/** Paint the cover variant of the story image onto a 1080x1920 context. */
export function drawStoryCoverImage(
  context: CanvasRenderingContext2D,
  content: StoryImageContent,
  palette: StoryPalette,
  cover: StoryCoverSource,
) {
  context.fillStyle = rgba(palette.plum, 1);
  context.fillRect(0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
  try {
    drawCoverPhoto(context, cover);
  } finally {
    closeStoryCoverSource(cover);
  }
  drawCoverShading(context, palette);
  drawStoryWordmark(context, { ...STORY_COVER_WORDMARK, palette });
  drawCoverText(context, content, palette);
}
