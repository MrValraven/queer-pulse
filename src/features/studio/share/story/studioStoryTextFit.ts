import {
  fitLine,
  wrapTitleLines,
} from "../../../../shared/storyShare/storyTextFit";

/** A block of wrapped lines and the font size they paint at. */
export interface ShrunkBlock {
  lines: string[];
  size: number;
}

export interface ShrinkingBlockFit {
  maxWidth: number;
  maxLines: number;
  minSize: number;
  sizeStep: number;
}

/** A line's width at a given font size. */
export type MeasureWidthAtSize = (line: string, size: number) => number;

/** Wraps with no line cap: every word kept, so the caller can count lines. */
const UNCAPPED_LINES = Number.MAX_SAFE_INTEGER;

/**
 * A block of text that stays whole while it can: the font size drops
 * `sizeStep` at a time from `startSize` until the text wraps into
 * `maxLines` or fewer. Only at `minSize` does the last kept line end in an
 * ellipsis.
 */
export function fitBlockShrinking(
  text: string,
  startSize: number,
  fit: ShrinkingBlockFit,
  measureWidthAtSize: MeasureWidthAtSize,
): ShrunkBlock {
  const floorSize = Math.min(startSize, fit.minSize);
  for (let size = startSize; size > floorSize; size -= fit.sizeStep) {
    const lines = wrapTitleLines(
      text,
      fit.maxWidth,
      (line) => measureWidthAtSize(line, size),
      UNCAPPED_LINES,
    );
    if (lines.length <= fit.maxLines) return { lines, size };
  }
  return {
    lines: wrapTitleLines(
      text,
      fit.maxWidth,
      (line) => measureWidthAtSize(line, floorSize),
      fit.maxLines,
    ),
    size: floorSize,
  };
}

export interface UrlBlockFit {
  maxWidth: number;
  maxSize: number;
  minSize: number;
  sizeStep: number;
  maxLines: number;
  /** The second line starts at this character, the query's "?". */
  breakBefore: string;
}

/** The URL split before `breakBefore` into a path line and a query line,
 *  or the URL whole when it has no such character past its start. */
function urlPieces(text: string, fit: UrlBlockFit): string[] {
  const breakIndex = text.indexOf(fit.breakBefore);
  if (fit.maxLines < 2 || breakIndex <= 0) return [text];
  return [text.slice(0, breakIndex), text.slice(breakIndex)];
}

/**
 * The URL as a block that keeps working as a link: one line while it fits
 * `maxWidth`, else two lines split before the "?". The size drops
 * `sizeStep` at a time from `maxSize` only when two lines still run too
 * wide, and only at `minSize` does a line end in an ellipsis.
 */
export function fitUrlBlock(
  text: string,
  fit: UrlBlockFit,
  measureWidthAtSize: MeasureWidthAtSize,
): ShrunkBlock {
  const pieces = urlPieces(text, fit);
  for (let size = fit.maxSize; size >= fit.minSize; size -= fit.sizeStep) {
    const fits = (line: string) =>
      measureWidthAtSize(line, size) <= fit.maxWidth;
    if (fits(text)) return { lines: [text], size };
    if (pieces.length > 1 && pieces.every(fits)) return { lines: pieces, size };
  }
  const floorSize = Math.min(fit.maxSize, fit.minSize);
  return {
    lines: pieces.map((piece) =>
      fitLine(piece, fit.maxWidth, (line) =>
        measureWidthAtSize(line, floorSize),
      ),
    ),
    size: floorSize,
  };
}

/** The first character of a title, upper-cased, for the stand-in cover.
 *  Whole code points, so an emoji stays in one piece. Empty for no title. */
export function storyInitialOf(title: string): string {
  const firstCharacter = Array.from(title.trim())[0] ?? "";
  return firstCharacter.toLocaleUpperCase();
}
