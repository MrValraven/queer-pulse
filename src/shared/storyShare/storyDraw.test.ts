import { describe, expect, it, vi } from "vitest";
import { STORY_FALLBACK_PALETTE } from "./storyCanvas.data";
import {
  canvasFont,
  drawStoryWordmark,
  STORY_WORDMARK_LOCKUP,
  STORY_WORDMARK_RUNS,
  storyWordmarkFontSpecs,
} from "./storyDraw";

/** Each character measures this share of the font size. */
const CHARACTER_WIDTH_RATIO = 0.5;

const fontSizeOf = (font: string) => Number(/(\d+)px/.exec(font)?.[1] ?? 0);

interface PaintedRun {
  text: string;
  x: number;
  y: number;
  font: string;
  fillStyle: string;
}

/** A canvas context that records every painted run with its font and fill,
 *  and every dot. A run measures in step with its font size. */
function createRecordingContext() {
  const paintedRuns: PaintedRun[] = [];
  const arcs: number[][] = [];
  const context = {
    font: "",
    fillStyle: "",
    beginPath: vi.fn(),
    fill: vi.fn(),
    arc: (...args: number[]) => {
      arcs.push(args);
    },
    measureText: (text: string) => ({
      width:
        Array.from(text).length *
        fontSizeOf(context.font) *
        CHARACTER_WIDTH_RATIO,
    }),
    fillText: (text: string, x: number, y: number) => {
      paintedRuns.push({
        text,
        x,
        y,
        font: context.font,
        fillStyle: context.fillStyle,
      });
    },
  };
  return {
    context: context as unknown as CanvasRenderingContext2D,
    paintedRuns,
    arcs,
  };
}

const palette = { ...STORY_FALLBACK_PALETTE };

describe("drawStoryWordmark", () => {
  it('paints "Queer" upright and "Pulse" in the italic face, side by side', () => {
    const { context, paintedRuns } = createRecordingContext();
    drawStoryWordmark(context, { x: 106, baselineY: 290, size: 56, palette });
    expect(paintedRuns.map((run) => run.text)).toEqual(["Queer", "Pulse"]);
    const [queer, pulse] = paintedRuns;
    expect(queer?.font.startsWith("italic")).toBe(false);
    expect(pulse?.font).toBe(
      `italic ${STORY_WORDMARK_LOCKUP.weight} 56px ${palette.serif}`,
    );
    // "Pulse" starts where the measured "Queer" ends.
    expect(pulse?.x).toBeCloseTo(
      (queer?.x ?? 0) + 5 * 56 * CHARACTER_WIDTH_RATIO,
    );
    expect(paintedRuns.every((run) => run.y === 290)).toBe(true);
    expect(
      paintedRuns.every((run) => run.fillStyle === `rgba(${palette.cream}, 1)`),
    ).toBe(true);
  });

  it("keeps the event card's dot: centre 120, 270, radius 14, the Q at 160", () => {
    const { context, paintedRuns, arcs } = createRecordingContext();
    drawStoryWordmark(context, { x: 106, baselineY: 290, size: 56, palette });
    const [centreX = 0, centreY = 0, radius = 0] = arcs[0] ?? [];
    expect(centreX).toBeCloseTo(120);
    expect(centreY).toBeCloseTo(270);
    expect(radius).toBeCloseTo(14);
    expect(paintedRuns[0]?.x).toBeCloseTo(160);
  });

  it("reads the brand from one split constant", () => {
    expect(`${STORY_WORDMARK_RUNS.upright}${STORY_WORDMARK_RUNS.italic}`).toBe(
      "QueerPulse",
    );
  });

  it("draws no label when none is given", () => {
    const { context, paintedRuns } = createRecordingContext();
    drawStoryWordmark(context, { x: 160, baselineY: 290, size: 44, palette });
    expect(paintedRuns).toHaveLength(2);
  });

  it("draws the label in coral, upper case, one tracked character at a time", () => {
    const { context, paintedRuns } = createRecordingContext();
    const rightEdge = drawStoryWordmark(context, {
      x: 160,
      baselineY: 290,
      size: 44,
      palette,
      studioLabel: "Studio",
    });
    const labelRuns = paintedRuns.slice(2);
    expect(labelRuns.map((run) => run.text)).toEqual([
      "S",
      "T",
      "U",
      "D",
      "I",
      "O",
    ]);
    const labelSize = Math.round(44 * STORY_WORDMARK_LOCKUP.labelSizeRatio);
    const tracking = labelSize * STORY_WORDMARK_LOCKUP.labelTrackingRatio;
    const advance = labelSize * CHARACTER_WIDTH_RATIO + tracking;
    labelRuns.forEach((run, index) => {
      expect(run.font).toBe(
        `${STORY_WORDMARK_LOCKUP.labelWeight} ${labelSize}px ${palette.sans}`,
      );
      expect(run.fillStyle).toBe(`rgba(${palette.accent}, 1)`);
      expect(run.y).toBe(290);
      expect(run.x).toBeCloseTo((labelRuns[0]?.x ?? 0) + index * advance);
    });
    const pulse = paintedRuns[1];
    expect(labelRuns[0]?.x).toBeCloseTo(
      (pulse?.x ?? 0) +
        5 * 44 * CHARACTER_WIDTH_RATIO +
        44 * STORY_WORDMARK_LOCKUP.labelGapRatio,
    );
    expect(rightEdge).toBeCloseTo(
      (labelRuns[5]?.x ?? 0) + labelSize * CHARACTER_WIDTH_RATIO,
    );
  });
});

describe("storyWordmarkFontSpecs", () => {
  it("asks for the italic face, and the label face only with a label", () => {
    const fonts = storyWordmarkFontSpecs(56).map((spec) =>
      canvasFont(spec, palette),
    );
    expect(fonts).toEqual([
      `600 56px ${palette.serif}`,
      `italic 600 56px ${palette.serif}`,
    ]);
    const withLabel = storyWordmarkFontSpecs(44, true);
    expect(withLabel).toHaveLength(3);
    expect(withLabel[2]?.family).toBe("sans");
  });
});
