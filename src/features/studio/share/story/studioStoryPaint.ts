import type { ImageSlotTint } from "../../../../shared/components/ui/ImageSlot";
import {
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  type StoryPalette,
  type StoryTextSpec,
} from "../../../../shared/storyShare/storyCanvas";
import {
  coverCropRect,
  type StoryCoverSource,
} from "../../../../shared/storyShare/storyCoverLoader";
import {
  canvasFont,
  drawStoryWordmark,
  drawText,
  rgba,
} from "../../../../shared/storyShare/storyDraw";
import {
  STUDIO_STORY_BRAND_LABEL,
  STUDIO_STORY_COVER,
  STUDIO_STORY_COVER_SHADOW,
  STUDIO_STORY_GLOW_ALPHA,
  STUDIO_STORY_GROUND,
  STUDIO_STORY_INITIAL,
  STUDIO_STORY_MOSAIC_COUNT,
  STUDIO_STORY_TINT_TONE,
  STUDIO_STORY_URL_FIT,
  STUDIO_STORY_WORDMARK,
} from "./studioStory.data";
import { fitUrlBlock, storyInitialOf } from "./studioStoryTextFit";

/** Painting helpers both Studio templates share: the ground, the wordmark
 *  and the rounded covers. */

export type StudioStoryGlowTone = "accent" | "jade" | "cream";

export interface StudioStorySquare {
  x: number;
  y: number;
  size: number;
  radius: number;
}

/** "r, g, b" channels scaled toward black by `factor` (0 is black, 1 the
 *  channels as given). Unreadable channels fall back to black. */
export function shadeChannels(channels: string, factor: number): string {
  return channels
    .split(",")
    .map((channel) => {
      const value = Number.parseFloat(channel);
      return Number.isFinite(value) ? Math.round(value * factor) : 0;
    })
    .join(", ");
}

/** The palette tone a tint glows in. No tint leaves the plain plum ground. */
export function studioStoryGlowTone(
  tint: ImageSlotTint | null,
): StudioStoryGlowTone | null {
  return tint ? STUDIO_STORY_TINT_TONE[tint] : null;
}

/** A rounded-rectangle path, drawn with arcs so every canvas supports it. */
export function traceRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

/** The plum ground, the tint glow behind the cover and a darker fall at the
 *  foot, then the lockup: the coral dot, the wordmark and the label. */
export function drawStudioStoryGround(
  context: CanvasRenderingContext2D,
  palette: StoryPalette,
  tone: StudioStoryGlowTone | null,
) {
  context.fillStyle = rgba(palette.plum, 1);
  context.fillRect(0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
  const { glowX, glowY, glowRadius, footFadeStartY, footFadeAlpha } =
    STUDIO_STORY_GROUND;
  if (tone) {
    const glow = context.createRadialGradient(
      glowX,
      glowY,
      0,
      glowX,
      glowY,
      glowRadius,
    );
    glow.addColorStop(0, rgba(palette[tone], STUDIO_STORY_GLOW_ALPHA[tone]));
    glow.addColorStop(1, rgba(palette[tone], 0));
    context.fillStyle = glow;
    context.fillRect(0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
  }
  const shadowChannels = shadeChannels(
    palette.plum,
    STUDIO_STORY_COVER_SHADOW.plumShade,
  );
  const foot = context.createLinearGradient(
    0,
    footFadeStartY,
    0,
    STORY_CANVAS_HEIGHT,
  );
  foot.addColorStop(0, rgba(shadowChannels, 0));
  foot.addColorStop(1, rgba(shadowChannels, footFadeAlpha));
  context.fillStyle = foot;
  context.fillRect(
    0,
    footFadeStartY,
    STORY_CANVAS_WIDTH,
    STORY_CANVAS_HEIGHT - footFadeStartY,
  );

  drawStoryWordmark(context, {
    ...STUDIO_STORY_WORDMARK,
    palette,
    studioLabel: STUDIO_STORY_BRAND_LABEL,
  });
}

function sourceSize(cover: StoryCoverSource): {
  width: number;
  height: number;
} {
  const width =
    ("naturalWidth" in cover ? cover.naturalWidth : 0) || cover.width;
  const height =
    ("naturalHeight" in cover ? cover.naturalHeight : 0) || cover.height;
  return { width, height };
}

/** One cover with pixels, cropped to fill a box (object-fit: cover). */
function drawCoverInto(
  context: CanvasRenderingContext2D,
  cover: StoryCoverSource,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const { width: imageWidth, height: imageHeight } = sourceSize(cover);
  const crop = coverCropRect(imageWidth, imageHeight, width, height);
  context.drawImage(
    cover,
    crop.sourceX,
    crop.sourceY,
    crop.sourceWidth,
    crop.sourceHeight,
    x,
    y,
    width,
    height,
  );
}

/** The stand-in for a missing cover: the tint over plum with the title's
 *  initial in Fraunces, centred. */
function drawInitialSquare(
  context: CanvasRenderingContext2D,
  square: StudioStorySquare,
  palette: StoryPalette,
  tone: StudioStoryGlowTone | null,
  title: string,
) {
  const fillTone = tone ?? "accent";
  context.fillStyle = rgba(palette.plum, 1);
  context.fillRect(square.x, square.y, square.size, square.size);
  context.fillStyle = rgba(
    palette[fillTone],
    STUDIO_STORY_INITIAL.tintAlpha[fillTone],
  );
  context.fillRect(square.x, square.y, square.size, square.size);
  const initial = storyInitialOf(title);
  if (!initial) return;
  const fontSize = Math.round(square.size * STUDIO_STORY_INITIAL.sizeRatio);
  context.font = `${STUDIO_STORY_INITIAL.weight} ${fontSize}px ${palette.serif}`;
  context.fillStyle = rgba(palette.cream, STUDIO_STORY_INITIAL.cream);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(
    initial,
    square.x + square.size / 2,
    square.y + square.size / 2,
  );
}

/** Paints the covers inside the clipped square: a 2x2 mosaic for four
 *  covers, else the first cover, else the stand-in. */
function paintSquareContents(
  context: CanvasRenderingContext2D,
  square: StudioStorySquare,
  covers: readonly StoryCoverSource[],
  paintStandIn: () => void,
) {
  const drawableCovers = covers.filter((cover) => {
    const { width, height } = sourceSize(cover);
    return width > 0 && height > 0;
  });
  if (drawableCovers.length >= STUDIO_STORY_MOSAIC_COUNT) {
    const half = square.size / 2;
    drawableCovers
      .slice(0, STUDIO_STORY_MOSAIC_COUNT)
      .forEach((cover, index) => {
        const tileX = square.x + (index % 2) * half;
        const tileY = square.y + Math.floor(index / 2) * half;
        drawCoverInto(context, cover, tileX, tileY, half, half);
      });
    return;
  }
  const [firstCover] = drawableCovers;
  if (firstCover === undefined) {
    paintStandIn();
    return;
  }
  drawCoverInto(
    context,
    firstCover,
    square.x,
    square.y,
    square.size,
    square.size,
  );
}

/** A rounded cover square with a soft shadow under it. */
export function drawStudioStoryCover(
  context: CanvasRenderingContext2D,
  square: StudioStorySquare,
  covers: readonly StoryCoverSource[],
  palette: StoryPalette,
  tone: StudioStoryGlowTone | null,
  title: string,
) {
  const { plumShade, alpha, blur, offsetY } = STUDIO_STORY_COVER_SHADOW;
  const channels = shadeChannels(palette.plum, plumShade);
  // A small chip casts a smaller shadow, in step with its size.
  const shadowScale = Math.min(1, square.size / STUDIO_STORY_COVER.size);
  context.save();
  context.shadowColor = rgba(channels, alpha);
  context.shadowBlur = blur * shadowScale;
  context.shadowOffsetY = offsetY * shadowScale;
  traceRoundedRect(
    context,
    square.x,
    square.y,
    square.size,
    square.size,
    square.radius,
  );
  context.fillStyle = rgba(palette.plum, 1);
  context.fill();
  context.restore();

  context.save();
  traceRoundedRect(
    context,
    square.x,
    square.y,
    square.size,
    square.size,
    square.radius,
  );
  context.clip();
  paintSquareContents(context, square, covers, () =>
    drawInitialSquare(context, square, palette, tone, title),
  );
  context.restore();
}

/** The URL block at the foot, fitted to the content width (`fitUrlBlock`).
 *  `spec.y` is its last baseline, so a wrapped URL grows upward. */
export function drawStudioStoryUrl(
  context: CanvasRenderingContext2D,
  text: string,
  spec: StoryTextSpec,
  palette: StoryPalette,
) {
  if (!text) return;
  const block = fitUrlBlock(text, STUDIO_STORY_URL_FIT, (line, size) => {
    context.font = canvasFont({ ...spec, size }, palette);
    return context.measureText(line).width;
  });
  const { lineHeight } = STUDIO_STORY_URL_FIT;
  const firstBaseline = spec.y - (block.lines.length - 1) * lineHeight;
  block.lines.forEach((line, index) =>
    drawText(
      context,
      line,
      { ...spec, size: block.size },
      palette,
      firstBaseline + index * lineHeight,
    ),
  );
}
