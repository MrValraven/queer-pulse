import type { StoryTextSpec } from "../../../shared/storyShare/storyCanvas";
import {
  wrapTitleLines,
  type MeasureLineWidthAtSize,
} from "../../../shared/storyShare/storyTextFit";
import {
  STORY_COVER_CAP_HEIGHT_RATIO,
  STORY_COVER_FLOW,
  STORY_COVER_TEXT,
  STORY_COVER_TITLE_FIT,
} from "./storyCover.data";

/**
 * The cover variant's text block, worked out without a canvas: the title's
 * size and lines from a width callback, and every baseline from the measured
 * block heights. `drawStoryCoverImage` paints what these return.
 */

/** Every size the title may paint at, largest first. */
export function coverTitleSizes(): number[] {
  const sizes: number[] = [];
  for (
    let size = STORY_COVER_TITLE_FIT.maxSize;
    size >= STORY_COVER_TITLE_FIT.minSize;
    size -= STORY_COVER_TITLE_FIT.sizeStep
  ) {
    sizes.push(size);
  }
  return sizes;
}

/** The distance between two title baselines at `titleSize`. */
export function coverTitleLineHeight(titleSize: number): number {
  return Math.round(titleSize * STORY_COVER_TITLE_FIT.lineHeightRatio);
}

/** Every face the cover variant paints, the title at each of its sizes, so
 *  the fonts can load before the first line is drawn. */
export function storyCoverFontSpecs(): StoryTextSpec[] {
  return [
    ...Object.values(STORY_COVER_TEXT),
    ...coverTitleSizes().map((size) => ({ ...STORY_COVER_TEXT.title, size })),
  ];
}

const normaliseWhitespace = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).join(" ");

/** Whether the wrapped lines still read as the whole title. Cutting a line
 *  short always drops text and adds an ellipsis, and breaking a word across
 *  lines splits it with a space, so either one makes the joined lines differ
 *  from the title. */
export function isTitleWrapWhole(title: string, lines: string[]): boolean {
  return normaliseWhitespace(lines.join(" ")) === normaliseWhitespace(title);
}

export interface CoverTitleFit {
  lines: string[];
  size: number;
}

/**
 * The title's size and lines. Sizes run from the largest down: the first that
 * holds the whole title on two lines wins, then the first that holds it whole
 * on three, and at the floor size the title wraps onto three lines that end
 * in an ellipsis.
 */
export function fitCoverTitle(
  title: string,
  measureWidthAtSize: MeasureLineWidthAtSize,
): CoverTitleFit {
  const wraps = coverTitleSizes().map((size) => ({
    size,
    lines: wrapTitleLines(
      title,
      STORY_COVER_TITLE_FIT.maxWidth,
      (line) => measureWidthAtSize(line, size),
      STORY_COVER_TITLE_FIT.maxLines,
    ),
  }));
  const wholeWithin = (lineLimit: number) =>
    wraps.find(
      (wrap) =>
        wrap.lines.length <= lineLimit && isTitleWrapWhole(title, wrap.lines),
    );
  const chosen =
    wholeWithin(STORY_COVER_TITLE_FIT.preferredMaxLines) ??
    wholeWithin(STORY_COVER_TITLE_FIT.maxLines) ??
    wraps[wraps.length - 1];
  return chosen ?? { size: STORY_COVER_TITLE_FIT.minSize, lines: [] };
}

export interface CoverTextBlockInput {
  titleLineCount: number;
  titleSize: number;
  hasFormatName: boolean;
  hasDate: boolean;
  hasPlace: boolean;
  hasDetails: boolean;
}

/** Text baselines in canvas pixels. A block that is not present reads 0
 *  (an empty title reads no baselines). */
export interface CoverTextBlockLayout {
  formatNameBaseline: number;
  dayBaseline: number;
  weekdayBaseline: number;
  monthBaseline: number;
  titleBaselines: number[];
  placeBaseline: number;
  detailsBaseline: number;
  titleLineHeight: number;
}

type CoverBlockKey = "formatName" | "date" | "title" | "place" | "details";

interface CoverFlowBlock {
  key: CoverBlockKey;
  /** From the first line's cap top to the last line's baseline. */
  height: number;
  /** From the cap top to the first line's baseline. */
  firstCapHeight: number;
  gapAbove: number;
}

const capHeight = (spec: Pick<StoryTextSpec, "size" | "family">) =>
  spec.size * STORY_COVER_CAP_HEIGHT_RATIO[spec.family];

function presentBlocks(
  input: CoverTextBlockInput,
  titleLineHeight: number,
): CoverFlowBlock[] {
  const { gapAbove } = STORY_COVER_FLOW;
  const formatCap = capHeight(STORY_COVER_TEXT.formatName);
  const dayCap = capHeight(STORY_COVER_TEXT.dayNumber);
  const titleCap = capHeight({
    ...STORY_COVER_TEXT.title,
    size: input.titleSize,
  });
  const placeCap = capHeight(STORY_COVER_TEXT.place);
  const detailsCap = capHeight(STORY_COVER_TEXT.details);
  const candidates: Array<CoverFlowBlock & { isPresent: boolean }> = [
    {
      key: "formatName",
      isPresent: input.hasFormatName,
      height: formatCap,
      firstCapHeight: formatCap,
      gapAbove: 0,
    },
    {
      key: "date",
      isPresent: input.hasDate,
      height: dayCap,
      firstCapHeight: dayCap,
      gapAbove: gapAbove.date,
    },
    {
      key: "title",
      isPresent: input.titleLineCount > 0,
      height: titleCap + (input.titleLineCount - 1) * titleLineHeight,
      firstCapHeight: titleCap,
      gapAbove: gapAbove.title,
    },
    {
      key: "place",
      isPresent: input.hasPlace,
      height: placeCap,
      firstCapHeight: placeCap,
      gapAbove: gapAbove.place,
    },
    {
      key: "details",
      isPresent: input.hasDetails,
      height: detailsCap,
      firstCapHeight: detailsCap,
      gapAbove: gapAbove.details,
    },
  ];
  return candidates.filter((block) => block.isPresent);
}

/** How much every gap stretches or shrinks, and how far the whole block moves
 *  down from the region's top. */
function fitGaps(blockHeights: number, gapSum: number) {
  const regionHeight =
    STORY_COVER_FLOW.regionBottomY - STORY_COVER_FLOW.regionTopY;
  const freeSpace = regionHeight - blockHeights - gapSum;
  if (gapSum <= 0) {
    return { gapScale: 1, offsetY: freeSpace >= 0 ? freeSpace / 2 : freeSpace };
  }
  const gapScale =
    freeSpace < 0
      ? Math.max(STORY_COVER_FLOW.minGapScale, (gapSum + freeSpace) / gapSum)
      : Math.min(STORY_COVER_FLOW.maxGapScale, (gapSum + freeSpace) / gapSum);
  const spaceLeft = regionHeight - blockHeights - gapSum * gapScale;
  // Space left over centres the block. A block still too tall at the
  // smallest gaps rises by its overflow, so the URL line stays clear.
  return { gapScale, offsetY: spaceLeft >= 0 ? spaceLeft / 2 : spaceLeft };
}

/**
 * Every baseline of the text under the cover photo. The present blocks
 * (format, date row, title, place, details) stack from the region's top with
 * their base gaps; a crowded block shrinks every gap, a roomy one grows them
 * and centres in what is left, so the last baseline stays at or above
 * `STORY_COVER_FLOW.regionBottomY`.
 */
export function layoutCoverTextBlock(
  input: CoverTextBlockInput,
): CoverTextBlockLayout {
  const titleLineHeight = coverTitleLineHeight(input.titleSize);
  const blocks = presentBlocks(input, titleLineHeight);
  const blockHeights = blocks.reduce((sum, block) => sum + block.height, 0);
  const gapSum = blocks
    .slice(1)
    .reduce((sum, block) => sum + block.gapAbove, 0);
  const { gapScale, offsetY } = fitGaps(blockHeights, gapSum);

  const firstBaselines: Partial<Record<CoverBlockKey, number>> = {};
  let cursorY = STORY_COVER_FLOW.regionTopY + offsetY;
  blocks.forEach((block, index) => {
    const capTopY = index === 0 ? cursorY : cursorY + block.gapAbove * gapScale;
    firstBaselines[block.key] = Math.round(capTopY + block.firstCapHeight);
    cursorY = capTopY + block.height;
  });

  const dayBaseline = firstBaselines.date ?? 0;
  const firstTitleBaseline = firstBaselines.title ?? 0;
  return {
    formatNameBaseline: firstBaselines.formatName ?? 0,
    dayBaseline,
    weekdayBaseline: dayBaseline
      ? dayBaseline - STORY_COVER_FLOW.weekdayRaiseY
      : 0,
    monthBaseline: dayBaseline,
    titleBaselines: Array.from(
      { length: Math.max(input.titleLineCount, 0) },
      (_line, index) => firstTitleBaseline + index * titleLineHeight,
    ),
    placeBaseline: firstBaselines.place ?? 0,
    detailsBaseline: firstBaselines.details ?? 0,
    titleLineHeight,
  };
}
