import {
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  type StoryPalette,
} from "../../../shared/storyShare/storyCanvas";
import {
  closeStoryCoverSource,
  coverCropRect,
  type StoryCoverSource,
} from "../../../shared/storyShare/storyCoverLoader";
import {
  canvasFont,
  drawText,
  drawUrlText,
  rgba,
} from "../../../shared/storyShare/storyDraw";
import {
  STORY_COVER_DAY_GAP,
  STORY_COVER_LAYOUT,
  STORY_COVER_TEXT,
} from "./storyCover.data";
import { fitCoverTitle, layoutCoverTextBlock } from "./storyCoverLayout";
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

/** The light plum scrim at the top and the plum fade at the foot of the
 *  photo. */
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
    fadeMidStop,
    fadeMidAlpha,
  } = STORY_COVER_LAYOUT;
  const scrim = context.createLinearGradient(0, 0, 0, topScrimHeight);
  scrim.addColorStop(0, rgba(palette.plum, topScrimStartAlpha));
  scrim.addColorStop(0.5, rgba(palette.plum, topScrimMidAlpha));
  scrim.addColorStop(1, rgba(palette.plum, 0));
  context.fillStyle = scrim;
  context.fillRect(0, 0, STORY_CANVAS_WIDTH, topScrimHeight);

  const fade = context.createLinearGradient(0, fadeStartY, 0, fadeEndY);
  fade.addColorStop(0, rgba(palette.plum, 0));
  fade.addColorStop(fadeMidStop, rgba(palette.plum, fadeMidAlpha));
  fade.addColorStop(1, rgba(palette.plum, 1));
  context.fillStyle = fade;
  context.fillRect(0, fadeStartY, STORY_CANVAS_WIDTH, fadeEndY - fadeStartY);
}

function drawCoverText(
  context: CanvasRenderingContext2D,
  content: StoryImageContent,
  palette: StoryPalette,
) {
  // The title takes the largest size that keeps it whole, and the block's
  // gaps then stretch or shrink around the lines it ends up with.
  const titleFit = fitCoverTitle(content.title, (line, size) => {
    context.font = canvasFont({ ...STORY_COVER_TEXT.title, size }, palette);
    return context.measureText(line).width;
  });
  const titleSpec = { ...STORY_COVER_TEXT.title, size: titleFit.size };
  const layout = layoutCoverTextBlock({
    titleLineCount: titleFit.lines.length,
    titleSize: titleFit.size,
    hasFormatName: Boolean(content.formatName),
    hasDate: Boolean(
      content.dayNumber || content.weekday || content.monthAndTime,
    ),
    hasPlace: Boolean(content.place),
    hasDetails: Boolean(content.details),
  });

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
    layout.formatNameBaseline,
  );
  drawText(
    context,
    content.dayNumber,
    STORY_COVER_TEXT.dayNumber,
    palette,
    layout.dayBaseline,
  );
  drawText(
    context,
    content.weekday,
    { ...STORY_COVER_TEXT.weekday, x: weekdayX },
    palette,
    layout.weekdayBaseline,
  );
  drawText(
    context,
    content.monthAndTime,
    { ...STORY_COVER_TEXT.monthAndTime, x: weekdayX },
    palette,
    layout.monthBaseline,
  );
  titleFit.lines.forEach((line, index) =>
    drawText(context, line, titleSpec, palette, layout.titleBaselines[index]),
  );
  drawText(
    context,
    content.place,
    STORY_COVER_TEXT.place,
    palette,
    layout.placeBaseline,
  );
  drawText(
    context,
    content.details,
    STORY_COVER_TEXT.details,
    palette,
    layout.detailsBaseline,
  );
  drawUrlText(context, content.displayUrl, STORY_COVER_TEXT.url, palette);
}

/** Paint the cover variant of the story image onto a 1080x1920 context: the
 *  photo with its shading, then the text block that flows under it. */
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
  drawCoverText(context, content, palette);
}
