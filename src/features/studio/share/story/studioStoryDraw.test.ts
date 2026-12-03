import { describe, expect, it, vi } from "vitest";
import type { StoryPalette } from "../../../../shared/storyShare/storyCanvas";
import {
  drawStudioLyricStory,
  studioLyricCardLayout,
  type StudioLyricStoryContent,
} from "./studioLyricStory";
import {
  STUDIO_LYRIC_STORY_CARD,
  STUDIO_LYRIC_STORY_CHIP,
  STUDIO_LYRIC_STORY_FIT,
  STUDIO_LYRIC_STORY_TEXT,
  STUDIO_STORY_CARD_TEXT,
  STUDIO_STORY_CONTENT_WIDTH,
  STUDIO_STORY_CONTENT_X,
  STUDIO_STORY_COVER,
  STUDIO_STORY_GROUND,
  STUDIO_STORY_INITIAL,
  STUDIO_STORY_TITLE_FIT,
  STUDIO_STORY_URL_FIT,
  STUDIO_STORY_WORDMARK,
} from "./studioStory.data";
import {
  drawStudioStoryCard,
  type StudioStoryCardContent,
} from "./studioStoryCard";
import {
  fitBlockShrinking,
  fitUrlBlock,
  storyInitialOf,
} from "./studioStoryTextFit";

/** Instagram covers y 0-220 at the top and y 1700-1920 at the foot. */
const SAFE_TOP = 220;
const SAFE_BOTTOM = 1700;
/** Generous ink extents around a baseline, as fractions of the font size. */
const ASCENT_RATIO = 1;
const DESCENT_RATIO = 0.25;
/** The fake measure gives each character half the font size, so at 76 a
 *  760px title line holds 20 characters and at 60 it holds 25. "word"
 *  repeated: four words a line at 76, five at 60. */
const SHORT_TITLE = "Sunday dishes";
const LONG_TITLE = "word ".repeat(40).trim();
const VERY_LONG_TITLE = "word ".repeat(200).trim();
/** A real track link as printed: 68 characters, 1020px at 30, so it wraps
 *  into a 27-character path line and a 41-character query line. */
const UUID_TRACK_URL =
  "queerpulse.org/studio/track?id=6b1e2f9a-3c4d-4e5f-8a9b-0c1d2e3f4a5b";
/** The baseline of a wrapped URL's first line. */
const WRAPPED_URL_FIRST_BASELINE =
  STUDIO_STORY_CARD_TEXT.url.y -
  (STUDIO_STORY_URL_FIT.maxLines - 1) * STUDIO_STORY_URL_FIT.lineHeight;

/** Brand channels as the tokens hold them; the fake context ignores them. */
const TEST_PALETTE: StoryPalette = {
  plum: "45, 27, 61",
  accent: "232, 119, 90",
  jade: "74, 140, 111",
  cream: "247, 243, 238",
  serif: "Fraunces, serif",
  sans: "DM Sans, sans-serif",
};

const cardContent: StudioStoryCardContent = {
  kind: "track",
  title: SHORT_TITLE,
  byline: "Marés",
  kindLine: "Track from Night Bus",
  coverUrls: [],
  tint: "coral",
  displayUrl: "queerpulse.com/studio/track?id=demo-track",
};

const lyricContent: StudioLyricStoryContent = {
  kind: "lyric",
  line: "We found each other on the night bus",
  trackTitle: "Chosen Family",
  byline: "Marés · Night Bus",
  coverUrl: null,
  tint: "jade",
  displayUrl: "queerpulse.com/studio/track?id=demo-track&line=0",
};

/** Each character measures this share of the font size. */
const CHARACTER_WIDTH_RATIO = 0.5;

const fontSizeOf = (font: string) => Number(/(\d+)px/.exec(font)?.[1] ?? 0);

interface PaintedLine {
  text: string;
  x: number;
  y: number;
  size: number;
}

interface FilledRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A canvas context that records every painted line with its font size,
 *  and every drawn image. A line measures in step with its font size. */
function createRecordingContext() {
  const paintedLines: PaintedLine[] = [];
  const paintedFonts: string[] = [];
  const filledRects: FilledRect[] = [];
  const drawImageCalls: unknown[][] = [];
  const gradient = { addColorStop: vi.fn() };
  const context = {
    font: "",
    fillStyle: "",
    textAlign: "start",
    textBaseline: "alphabetic",
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
    save: vi.fn(),
    restore: vi.fn(),
    clip: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    arcTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    fillRect: (x: number, y: number, width: number, height: number) => {
      filledRects.push({ x, y, width, height });
    },
    createLinearGradient: vi.fn(() => gradient),
    createRadialGradient: vi.fn(() => gradient),
    measureText: (text: string) => ({
      width: text.length * fontSizeOf(context.font) * CHARACTER_WIDTH_RATIO,
    }),
    fillText: (text: string, x: number, y: number) => {
      const size = fontSizeOf(context.font);
      paintedLines.push({ text, x, y, size });
      paintedFonts.push(context.font);
    },
    drawImage: (...args: unknown[]) => {
      drawImageCalls.push(args);
    },
  };
  return {
    context: context as unknown as CanvasRenderingContext2D,
    paintedLines,
    paintedFonts,
    filledRects,
    drawImageCalls,
  };
}

function fakeBitmap() {
  return {
    width: 1200,
    height: 1200,
    close: vi.fn(),
  } as unknown as ImageBitmap;
}

function expectInsideSafeZone(lines: readonly PaintedLine[]) {
  expect(lines.length).toBeGreaterThan(0);
  for (const line of lines) {
    expect(line.y - line.size * ASCENT_RATIO).toBeGreaterThanOrEqual(SAFE_TOP);
    expect(line.y + line.size * DESCENT_RATIO).toBeLessThanOrEqual(SAFE_BOTTOM);
  }
}

describe("Studio story layout specs", () => {
  it("keeps every fixed line of both templates inside the safe zone", () => {
    const specs = [
      ...Object.values(STUDIO_STORY_CARD_TEXT),
      ...Object.values(STUDIO_LYRIC_STORY_TEXT),
    ].filter((spec) => spec.y !== 0); // lines that hang off a title
    const wordmarkSpec = {
      y: STUDIO_STORY_WORDMARK.baselineY,
      size: STUDIO_STORY_WORDMARK.size,
    };
    for (const spec of [...specs, wordmarkSpec]) {
      expect(spec.y - spec.size * ASCENT_RATIO).toBeGreaterThanOrEqual(
        SAFE_TOP,
      );
      expect(spec.y + spec.size * DESCENT_RATIO).toBeLessThanOrEqual(
        SAFE_BOTTOM,
      );
    }
  });

  it("ends the kind line at 1432 and 1516, clear of a wrapped URL", () => {
    const lineHeight = Math.round(
      STUDIO_STORY_CARD_TEXT.title.size *
        STUDIO_STORY_TITLE_FIT.lineHeightRatio,
    );
    const kindLineBaselineFor = (titleLineCount: number) =>
      STUDIO_STORY_CARD_TEXT.title.y +
      (titleLineCount - 1) * lineHeight +
      STUDIO_STORY_TITLE_FIT.kindLineOffsetY;
    expect(kindLineBaselineFor(1)).toBe(1432);
    expect(kindLineBaselineFor(STUDIO_STORY_TITLE_FIT.maxLines)).toBe(1516);
    expect(kindLineBaselineFor(STUDIO_STORY_TITLE_FIT.maxLines)).toBeLessThan(
      WRAPPED_URL_FIRST_BASELINE - STUDIO_STORY_URL_FIT.maxSize,
    );
  });

  it("keeps the URL block's last baseline at or above 1640", () => {
    expect(STUDIO_STORY_CARD_TEXT.url.y).toBeLessThanOrEqual(1640);
    expect(STUDIO_STORY_CARD_TEXT.url.size).toBe(STUDIO_STORY_URL_FIT.maxSize);
    expect(STUDIO_STORY_URL_FIT.maxWidth).toBe(STUDIO_STORY_CONTENT_WIDTH);
    expect(STUDIO_STORY_CONTENT_X + STUDIO_STORY_URL_FIT.maxWidth).toBe(920);
  });

  it("puts the wordmark at y 290 and the cover clear of the title", () => {
    expect(STUDIO_STORY_WORDMARK.baselineY).toBe(290);
    expect(STUDIO_STORY_COVER.y).toBe(440);
    expect(STUDIO_STORY_CARD_TEXT.title.y).toBe(1316);
    expect(STUDIO_STORY_COVER.y + STUDIO_STORY_COVER.size).toBeLessThan(
      STUDIO_STORY_CARD_TEXT.title.y - STUDIO_STORY_CARD_TEXT.title.size,
    );
  });

  it("centres the glow on the hero cover", () => {
    expect(STUDIO_STORY_GROUND.glowY).toBe(
      STUDIO_STORY_COVER.y + STUDIO_STORY_COVER.size / 2,
    );
    expect(STUDIO_STORY_GROUND.glowRadius).toBe(760);
  });

  it("keeps the six-line lyric card between the chip and the URL", () => {
    const layout = studioLyricCardLayout(
      STUDIO_LYRIC_STORY_FIT.maxLines,
      STUDIO_LYRIC_STORY_TEXT.line.size,
    );
    expect(layout.cardHeight).toBe(840);
    expect(layout.cardY).toBeGreaterThan(
      STUDIO_LYRIC_STORY_CHIP.y + STUDIO_LYRIC_STORY_CHIP.size,
    );
    expect(layout.cardY).toBeGreaterThan(SAFE_TOP);
    expect(layout.cardY + layout.cardHeight).toBeLessThan(
      WRAPPED_URL_FIRST_BASELINE - STUDIO_STORY_URL_FIT.maxSize,
    );
  });
});

/** WCAG relative luminance of "r, g, b" channels. */
function luminanceOf(channels: readonly number[]): number {
  const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

const channelsOf = (channels: string) =>
  channels.split(",").map((channel) => Number(channel));

/** `top` painted at `alpha` over `under`. */
const blend = (under: number[], top: number[], alpha: number) =>
  under.map(
    (channel, index) => channel * (1 - alpha) + (top[index] ?? 0) * alpha,
  );

describe("the missing-cover initial", () => {
  it.each(["accent", "jade", "cream"] as const)(
    "reaches 4.5:1 on the %s square",
    (tone) => {
      const square = blend(
        channelsOf(TEST_PALETTE.plum),
        channelsOf(TEST_PALETTE[tone]),
        STUDIO_STORY_INITIAL.tintAlpha[tone],
      );
      const initial = blend(
        square,
        channelsOf(TEST_PALETTE.cream),
        STUDIO_STORY_INITIAL.cream,
      );
      const lighter = Math.max(luminanceOf(square), luminanceOf(initial));
      const darker = Math.min(luminanceOf(square), luminanceOf(initial));
      expect((lighter + 0.05) / (darker + 0.05)).toBeGreaterThanOrEqual(4.5);
    },
  );
});

describe("fitUrlBlock", () => {
  const fit = { ...STUDIO_STORY_URL_FIT, maxWidth: 100 };
  /** Each character is a sixth of the size wide: a 100px line holds 20
   *  characters at 30 and 21 at 28. */
  const measure = (line: string, size: number) =>
    (Array.from(line).length * size) / 6;

  it("keeps a URL that fits on one line at the start size", () => {
    expect(fitUrlBlock("q.com/a?id=1", fit, measure)).toEqual({
      lines: ["q.com/a?id=1"],
      size: 30,
    });
  });

  it("wraps at the ? before it shrinks", () => {
    expect(fitUrlBlock("q.com/studio/track?id=abcdef", fit, measure)).toEqual({
      lines: ["q.com/studio/track", "?id=abcdef"],
      size: 30,
    });
  });

  it("shrinks a step once the query line runs too wide at the start size", () => {
    // 21 characters run 105 at 30 and 98 at 28.
    expect(
      fitUrlBlock("q.com/track?id=abcdefghijklmnopq", fit, measure),
    ).toEqual({ lines: ["q.com/track", "?id=abcdefghijklmnopq"], size: 28 });
  });

  it("ends a line in an ellipsis only at the floor size", () => {
    const block = fitUrlBlock(`q.com/track?id=${"a".repeat(60)}`, fit, measure);
    expect(block.size).toBe(STUDIO_STORY_URL_FIT.minSize);
    expect(block.lines).toHaveLength(2);
    expect(block.lines[0]).toBe("q.com/track");
    expect(block.lines[1]?.endsWith("…")).toBe(true);
  });

  it("keeps a URL with no query on one line", () => {
    const block = fitUrlBlock(`q.com/${"a".repeat(60)}`, fit, measure);
    expect(block.lines).toHaveLength(1);
    expect(block.lines[0]?.endsWith("…")).toBe(true);
  });
});

describe("fitBlockShrinking", () => {
  const fit = { maxWidth: 200, maxLines: 2, minSize: 16, sizeStep: 4 };
  const measureByLengthAndSize = (line: string, size: number) =>
    Array.from(line).length * size;

  it("keeps the start size when the text fits", () => {
    expect(
      fitBlockShrinking("abc def", 28, fit, measureByLengthAndSize),
    ).toEqual({ lines: ["abc def"], size: 28 });
  });

  it("shrinks before it ends in an ellipsis", () => {
    // A line holds 7 characters at 28 and 24, so three lines; at 20 it
    // holds 10, so two lines and every word kept.
    expect(
      fitBlockShrinking("abcd efgh ijkl", 28, fit, measureByLengthAndSize),
    ).toEqual({ lines: ["abcd efgh", "ijkl"], size: 20 });
  });

  it("ends in an ellipsis at the floor size when nothing fits", () => {
    const block = fitBlockShrinking(
      "word ".repeat(40).trim(),
      28,
      fit,
      measureByLengthAndSize,
    );
    expect(block.size).toBe(16);
    expect(block.lines).toHaveLength(2);
    expect(block.lines[1]?.endsWith("…")).toBe(true);
  });
});

describe("storyInitialOf", () => {
  it("upper-cases the first character and keeps a wide character whole", () => {
    expect(storyInitialOf("  sunday dishes")).toBe("S");
    // U+1D11E, the treble clef, sits outside the basic plane.
    const trebleClef = String.fromCodePoint(0x1d11e);
    expect(storyInitialOf(`${trebleClef} suite`)).toBe(trebleClef);
    expect(storyInitialOf("   ")).toBe("");
  });
});

describe("drawStudioStoryCard", () => {
  it("keeps every painted line inside the safe zone for short to very long titles", () => {
    for (const title of [SHORT_TITLE, LONG_TITLE, VERY_LONG_TITLE]) {
      const { context, paintedLines } = createRecordingContext();
      drawStudioStoryCard(
        context,
        { ...cardContent, title, displayUrl: `q.com/${"a".repeat(200)}` },
        { ...TEST_PALETTE },
        [],
      );
      expectInsideSafeZone(paintedLines);
    }
  });

  it("shrinks a title that needs three lines at 76 until it fits two whole lines", () => {
    // Ten words: three lines from 76 to 64, two lines of five at 60.
    const tenWordTitle = "word ".repeat(10).trim();
    const { context, paintedLines } = createRecordingContext();
    drawStudioStoryCard(
      context,
      { ...cardContent, title: tenWordTitle },
      { ...TEST_PALETTE },
      [],
    );
    const titleLines = paintedLines.filter((line) =>
      line.text.startsWith("word"),
    );
    expect(titleLines.map((line) => line.text)).toEqual([
      "word word word word word",
      "word word word word word",
    ]);
    expect(titleLines.every((line) => line.size === 60)).toBe(true);
  });

  it("ends a title in an ellipsis only at the floor size", () => {
    const { context, paintedLines } = createRecordingContext();
    drawStudioStoryCard(
      context,
      { ...cardContent, title: VERY_LONG_TITLE },
      { ...TEST_PALETTE },
      [],
    );
    const titleLines = paintedLines.filter((line) =>
      line.text.startsWith("word"),
    );
    expect(titleLines).toHaveLength(2);
    expect(titleLines[0]?.size).toBe(STUDIO_STORY_TITLE_FIT.minSize);
    expect(titleLines[1]?.text.endsWith("…")).toBe(true);
  });

  it("wraps a long URL onto two lines at the ?, ending at the content edge", () => {
    const { context, paintedLines } = createRecordingContext();
    drawStudioStoryCard(
      context,
      { ...cardContent, displayUrl: UUID_TRACK_URL },
      { ...TEST_PALETTE },
      [],
    );
    const urlLines = paintedLines.filter(
      (line) => line.size === STUDIO_STORY_URL_FIT.maxSize,
    );
    expect(urlLines.map((line) => line.text)).toEqual([
      "queerpulse.org/studio/track",
      "?id=6b1e2f9a-3c4d-4e5f-8a9b-0c1d2e3f4a5b",
    ]);
    expect(urlLines.map((line) => line.y)).toEqual([
      WRAPPED_URL_FIRST_BASELINE,
      STUDIO_STORY_CARD_TEXT.url.y,
    ]);
    for (const line of urlLines) {
      const width = line.text.length * line.size * CHARACTER_WIDTH_RATIO;
      expect(line.x + width).toBeLessThanOrEqual(920);
    }
  });

  it("moves the kind line into the byline's place when there is no byline", () => {
    const { context, paintedLines } = createRecordingContext();
    drawStudioStoryCard(
      context,
      { ...cardContent, byline: "" },
      { ...TEST_PALETTE },
      [],
    );
    const kindLine = paintedLines.find(
      (line) => line.text === cardContent.kindLine,
    );
    expect(kindLine?.y).toBe(
      STUDIO_STORY_CARD_TEXT.title.y + STUDIO_STORY_TITLE_FIT.bylineOffsetY,
    );
  });

  it("draws the tinted initial square when no cover loaded", () => {
    const { context, paintedLines, drawImageCalls } = createRecordingContext();
    drawStudioStoryCard(context, cardContent, { ...TEST_PALETTE }, []);
    expect(drawImageCalls).toHaveLength(0);
    // The label paints an "S" too, so the initial is told apart by its size.
    expect(paintedLines).toContainEqual(
      expect.objectContaining({
        text: "S",
        size: Math.round(
          STUDIO_STORY_COVER.size * STUDIO_STORY_INITIAL.sizeRatio,
        ),
      }),
    );
  });

  it('paints the lockup: "Queer", an italic "Pulse" and the tracked STUDIO label', () => {
    const { context, paintedLines, paintedFonts } = createRecordingContext();
    drawStudioStoryCard(context, cardContent, { ...TEST_PALETTE }, []);
    const texts = paintedLines.map((line) => line.text);
    const queerIndex = texts.indexOf("Queer");
    const pulseIndex = texts.indexOf("Pulse");
    expect(paintedFonts[queerIndex]?.startsWith("italic")).toBe(false);
    expect(paintedFonts[pulseIndex]?.startsWith("italic")).toBe(true);
    const label = texts.slice(pulseIndex + 1, pulseIndex + 7);
    expect(label).toEqual(["S", "T", "U", "D", "I", "O"]);
    const labelLines = paintedLines.slice(pulseIndex + 1, pulseIndex + 7);
    expect(
      labelLines.every(
        (line) =>
          line.y === STUDIO_STORY_WORDMARK.baselineY && line.size === 23,
      ),
    ).toBe(true);
    expect(texts).not.toContain("QueerPulse Studio");
  });

  it("draws a 2x2 mosaic for four covers and one cover otherwise", () => {
    const mosaic = createRecordingContext();
    const covers = [fakeBitmap(), fakeBitmap(), fakeBitmap(), fakeBitmap()];
    drawStudioStoryCard(
      mosaic.context,
      cardContent,
      { ...TEST_PALETTE },
      covers,
    );
    expect(mosaic.drawImageCalls).toHaveLength(4);
    const half = STUDIO_STORY_COVER.size / 2;
    expect(mosaic.drawImageCalls[3]?.slice(5)).toEqual([
      STUDIO_STORY_COVER.x + half,
      STUDIO_STORY_COVER.y + half,
      half,
      half,
    ]);

    const single = createRecordingContext();
    drawStudioStoryCard(
      single.context,
      cardContent,
      { ...TEST_PALETTE },
      covers.slice(0, 2),
    );
    expect(single.drawImageCalls).toHaveLength(1);
    // The STUDIO label paints an "S" too, so the initial is told apart by
    // its size.
    expect(single.paintedLines).not.toContainEqual(
      expect.objectContaining({
        text: "S",
        size: Math.round(
          STUDIO_STORY_COVER.size * STUDIO_STORY_INITIAL.sizeRatio,
        ),
      }),
    );
  });
});

describe("drawStudioLyricStory", () => {
  it("keeps every painted line inside the safe zone for short to very long lines", () => {
    for (const line of ["Stay", LONG_TITLE, VERY_LONG_TITLE]) {
      const { context, paintedLines } = createRecordingContext();
      drawStudioLyricStory(
        context,
        { ...lyricContent, line },
        { ...TEST_PALETTE },
        null,
      );
      expectInsideSafeZone(paintedLines);
    }
  });

  it("shrinks a line that needs seven lines at 84 until it fits six whole lines", () => {
    // A 712px line holds three words from 84 to 76 and four at 72, so 21
    // words take seven lines until 72, where they take six.
    const lyricLine = "word ".repeat(21).trim();
    const { context, paintedLines } = createRecordingContext();
    drawStudioLyricStory(
      context,
      { ...lyricContent, line: lyricLine },
      { ...TEST_PALETTE },
      null,
    );
    const lyricLines = paintedLines.filter((line) =>
      line.text.startsWith("word"),
    );
    expect(lyricLines).toHaveLength(6);
    expect(lyricLines.every((line) => line.size === 72)).toBe(true);
    expect(lyricLines.some((line) => line.text.endsWith("…"))).toBe(false);
    expect(lyricLines.map((line) => line.text).join(" ")).toBe(lyricLine);
  });

  it("wraps a very long line to six lines and ends it in an ellipsis at the floor", () => {
    const { context, paintedLines } = createRecordingContext();
    drawStudioLyricStory(
      context,
      { ...lyricContent, line: VERY_LONG_TITLE },
      { ...TEST_PALETTE },
      null,
    );
    const lyricLines = paintedLines.filter((line) =>
      line.text.startsWith("word"),
    );
    expect(lyricLines).toHaveLength(STUDIO_LYRIC_STORY_FIT.maxLines);
    expect(lyricLines[0]?.size).toBe(STUDIO_LYRIC_STORY_FIT.minSize);
    expect(lyricLines.at(-1)?.text.endsWith("…")).toBe(true);
  });

  it("hugs a one-line lyric with a minimum-height card", () => {
    const layout = studioLyricCardLayout(1, STUDIO_LYRIC_STORY_TEXT.line.size);
    expect(layout).toMatchObject({
      cardY: 820,
      cardHeight: STUDIO_LYRIC_STORY_CARD.minHeight,
      ruleY: 1000,
      firstBaseline: 1121,
    });
    // The rule's foot sits 56 above the cap height.
    const capTop =
      layout.firstBaseline -
      STUDIO_LYRIC_STORY_TEXT.line.size *
        STUDIO_LYRIC_STORY_CARD.capHeightRatio;
    expect(
      capTop - (layout.ruleY + STUDIO_LYRIC_STORY_CARD.ruleHeight),
    ).toBeCloseTo(STUDIO_LYRIC_STORY_CARD.ruleGapY, 0);
  });

  it("grows the card around six lines and keeps the rule as close to the words", () => {
    const paintLyric = (line: string) => {
      const recording = createRecordingContext();
      drawStudioLyricStory(
        recording.context,
        { ...lyricContent, line },
        { ...TEST_PALETTE },
        null,
      );
      const rule = recording.filledRects.find(
        (rect) => rect.width === STUDIO_LYRIC_STORY_CARD.ruleWidth,
      );
      const words = recording.paintedLines.filter((painted) =>
        painted.text.startsWith("word"),
      );
      return { rule, words };
    };
    // Three words a line at 84, so 18 words take six lines at the start size.
    const short = paintLyric("word");
    const tall = paintLyric("word ".repeat(18).trim());
    expect(short.words).toHaveLength(1);
    expect(tall.words).toHaveLength(6);
    expect(tall.words.every((line) => line.size === 84)).toBe(true);
    expect(short.rule?.y).toBe(1000);
    expect(tall.rule?.y).toBeLessThan(short.rule?.y ?? 0);
    const ruleToFirstLine = (painted: ReturnType<typeof paintLyric>) =>
      (painted.words[0]?.y ?? 0) - (painted.rule?.y ?? 0);
    expect(ruleToFirstLine(tall)).toBe(ruleToFirstLine(short));

    const tallLayout = studioLyricCardLayout(6, 84);
    const lastBaseline = tall.words.at(-1)?.y ?? 0;
    expect(lastBaseline).toBeLessThan(tallLayout.cardY + tallLayout.cardHeight);
    expect(
      tallLayout.cardY + tallLayout.cardHeight - lastBaseline,
    ).toBeGreaterThanOrEqual(STUDIO_LYRIC_STORY_CARD.paddingY - 1);
  });

  it("draws the cover chip from a loaded cover", () => {
    const { context, drawImageCalls } = createRecordingContext();
    drawStudioLyricStory(
      context,
      lyricContent,
      { ...TEST_PALETTE },
      fakeBitmap(),
    );
    expect(drawImageCalls).toHaveLength(1);
    expect(drawImageCalls[0]?.slice(5)).toEqual([
      STUDIO_LYRIC_STORY_CHIP.x,
      STUDIO_LYRIC_STORY_CHIP.y,
      STUDIO_LYRIC_STORY_CHIP.size,
      STUDIO_LYRIC_STORY_CHIP.size,
    ]);
  });
});
