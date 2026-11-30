import {
  STORY_URL_FIT,
  type StoryPalette,
  type StoryTextSpec,
} from "./storyCanvas.data";
import { fitLine, fitLineShrinking, storyLineMaxWidth } from "./storyTextFit";

/** Canvas drawing helpers shared by every story image template. */

export const rgba = (channels: string, alpha: number) =>
  `rgba(${channels}, ${alpha})`;

export function canvasFont(spec: StoryTextSpec, palette: StoryPalette): string {
  const style = spec.isItalic ? "italic " : "";
  return `${style}${spec.weight} ${spec.size}px ${palette[spec.family]}`;
}

/** Paint one line at its spec, fitted to the canvas: a line too long for the
 *  space right of `spec.x` ends in an ellipsis inside the side margin. */
export function drawText(
  context: CanvasRenderingContext2D,
  text: string,
  spec: StoryTextSpec,
  palette: StoryPalette,
  baselineY: number = spec.y,
) {
  if (!text) return;
  context.font = canvasFont(spec, palette);
  context.fillStyle =
    spec.tone === "accent"
      ? rgba(palette.accent, 1)
      : rgba(palette.cream, spec.alpha ?? 1);
  const fittedText = fitLine(
    text,
    storyLineMaxWidth(spec),
    (line) => context.measureText(line).width,
  );
  context.fillText(fittedText, spec.x, baselineY);
}

/** Paint the URL line so it keeps working as a link: a long URL shrinks a
 *  step at a time down to the floor size, and only then ends in an ellipsis. */
export function drawUrlText(
  context: CanvasRenderingContext2D,
  text: string,
  spec: StoryTextSpec,
  palette: StoryPalette,
  baselineY: number = spec.y,
) {
  if (!text) return;
  const fitted = fitLineShrinking(
    text,
    storyLineMaxWidth(spec),
    spec.size,
    STORY_URL_FIT,
    (line, size) => {
      context.font = canvasFont({ ...spec, size }, palette);
      return context.measureText(line).width;
    },
  );
  drawText(
    context,
    fitted.text,
    { ...spec, size: fitted.size },
    palette,
    baselineY,
  );
}

/** The app's wordmark, split where NavBrand puts its `<em>`: "Queer" upright
 *  and "Pulse" in italic. Every story template and STORY_BRAND_NAME read the
 *  brand from here. */
export const STORY_WORDMARK_RUNS = {
  upright: "Queer",
  italic: "Pulse",
} as const;

/**
 * The lockup's proportions, as shares of the wordmark size. The dot keeps
 * the event card's 56px recipe: radius 14, centre 20 above the baseline and
 * 26 clear of the "Q". The label follows the Studio rail: 11px tracked at
 * 0.14em beside a 21px wordmark, 9px after it, bold and upper case.
 */
export const STORY_WORDMARK_LOCKUP = {
  weight: 600,
  dotRadiusRatio: 14 / 56,
  dotRiseRatio: 20 / 56,
  dotGapRatio: 26 / 56,
  labelSizeRatio: 11 / 21,
  labelWeight: 700,
  /** Letter-spacing in ems of the label's own size. */
  labelTrackingRatio: 0.14,
  labelGapRatio: 9 / 21,
} as const;

export interface StoryWordmarkOptions {
  /** The dot's left edge. */
  x: number;
  baselineY: number;
  size: number;
  palette: StoryPalette;
  /** A small coral label after the wordmark, such as "Studio". */
  studioLabel?: string;
}

function wordmarkRunSpec(size: number, isItalic: boolean): StoryTextSpec {
  return {
    x: 0,
    y: 0,
    size,
    weight: STORY_WORDMARK_LOCKUP.weight,
    family: "serif",
    isItalic,
  };
}

function wordmarkLabelSpec(size: number): StoryTextSpec {
  return {
    x: 0,
    y: 0,
    size: Math.round(size * STORY_WORDMARK_LOCKUP.labelSizeRatio),
    weight: STORY_WORDMARK_LOCKUP.labelWeight,
    family: "sans",
    tone: "accent",
  };
}

/** Every face the wordmark paints in at `size`, for `loadStoryFonts`. The
 *  italic face is its own font file, so it must load before drawing. */
export function storyWordmarkFontSpecs(
  size: number,
  hasLabel = false,
): StoryTextSpec[] {
  const specs = [wordmarkRunSpec(size, false), wordmarkRunSpec(size, true)];
  return hasLabel ? [...specs, wordmarkLabelSpec(size)] : specs;
}

/** Paint the label one character at a time, so its tracking holds in every
 *  browser (canvas `letterSpacing` is missing from some Safari versions).
 *  Returns the right edge of the last character. */
function drawTrackedLabel(
  context: CanvasRenderingContext2D,
  label: string,
  startX: number,
  baselineY: number,
  size: number,
  palette: StoryPalette,
): number {
  const spec = wordmarkLabelSpec(size);
  const tracking = spec.size * STORY_WORDMARK_LOCKUP.labelTrackingRatio;
  context.font = canvasFont(spec, palette);
  context.fillStyle = rgba(palette.accent, 1);
  let penX = startX;
  Array.from(label.toUpperCase()).forEach((character, index) => {
    if (index > 0) penX += tracking;
    context.fillText(character, penX, baselineY);
    penX += context.measureText(character).width;
  });
  return penX;
}

/** Paint the app's lockup: the coral dot, "Queer", italic "Pulse" and the
 *  optional label, each run measured so it starts where the last one ends.
 *  Returns the lockup's right edge. */
export function drawStoryWordmark(
  context: CanvasRenderingContext2D,
  { x, baselineY, size, palette, studioLabel }: StoryWordmarkOptions,
): number {
  const lockup = STORY_WORDMARK_LOCKUP;
  const dotRadius = size * lockup.dotRadiusRatio;
  context.beginPath();
  context.arc(
    x + dotRadius,
    baselineY - size * lockup.dotRiseRatio,
    dotRadius,
    0,
    Math.PI * 2,
  );
  context.fillStyle = rgba(palette.accent, 1);
  context.fill();

  const runs = [
    { text: STORY_WORDMARK_RUNS.upright, spec: wordmarkRunSpec(size, false) },
    { text: STORY_WORDMARK_RUNS.italic, spec: wordmarkRunSpec(size, true) },
  ];
  let penX = x + 2 * dotRadius + size * lockup.dotGapRatio;
  context.fillStyle = rgba(palette.cream, 1);
  for (const run of runs) {
    context.font = canvasFont(run.spec, palette);
    context.fillText(run.text, penX, baselineY);
    penX += context.measureText(run.text).width;
  }
  if (!studioLabel) return penX;
  return drawTrackedLabel(
    context,
    studioLabel,
    penX + size * lockup.labelGapRatio,
    baselineY,
    size,
    palette,
  );
}

/** Wait for every face in `specs`, so no line paints in a fallback font.
 *  A face that fails to load leaves the browser's fallback in place. */
export async function loadStoryFonts(
  palette: StoryPalette,
  specs: readonly StoryTextSpec[],
) {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  const fonts = new Set(specs.map((spec) => canvasFont(spec, palette)));
  await Promise.all(
    [...fonts].map((font) => document.fonts.load(font).catch(() => [])),
  );
}
