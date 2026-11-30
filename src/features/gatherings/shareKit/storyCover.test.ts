import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from "vitest";
import {
  STORY_FALLBACK_PALETTE,
  STORY_URL_FIT,
} from "../../../shared/storyShare/storyCanvas";
import {
  coverCropRect,
  STORY_COVER_LOAD_TIMEOUT_MS,
} from "../../../shared/storyShare/storyCoverLoader";
import { fitLineShrinking } from "../../../shared/storyShare/storyTextFit";
import { drawStoryCoverImage } from "./storyCover";
import {
  STORY_COVER_DAY_GAP,
  STORY_COVER_TEXT,
  STORY_COVER_TITLE_LAYOUT,
  STORY_COVER_WORDMARK,
} from "./storyCover.data";
import {
  drawStoryImage,
  renderStoryImageBlob,
  type StoryImageContent,
} from "./storyImage";
import {
  STORY_TEXT,
  STORY_TITLE_LAYOUT,
  STORY_WORDMARK,
} from "./storyImage.data";

/** Instagram covers y 0-220 at the top and y 1700-1920 at the foot. */
const SAFE_TOP = 220;
const SAFE_BOTTOM = 1700;
/** With the fake 10px-per-character measure a line holds 84 characters, so
 *  these titles wrap onto two and three lines. */
const TWO_LINE_TITLE = "word ".repeat(30).trim();
const THREE_LINE_TITLE = "word ".repeat(60).trim();
/** Generous ink extents around a baseline, as fractions of the font size. */
const ASCENT_RATIO = 1;
const DESCENT_RATIO = 0.25;

const content: StoryImageContent = {
  brandName: "QueerPulse",
  formatName: "Dinner",
  dayNumber: "14",
  weekday: "Saturday",
  monthAndTime: "March · 19:30",
  title: "Long table supper for the neighbourhood",
  place: "Lisbon",
  details: "Free · 24 spots",
  displayUrl: "queerpulse.app/e/long-table",
};

describe("coverCropRect", () => {
  it("crops the sides of a wide photo, centered", () => {
    expect(coverCropRect(2000, 1000, 1080, 1040)).toEqual({
      sourceX: (2000 - 1000 * (1080 / 1040)) / 2,
      sourceY: 0,
      sourceWidth: 1000 * (1080 / 1040),
      sourceHeight: 1000,
    });
  });

  it("crops the top and bottom of a tall photo, centered", () => {
    const rect = coverCropRect(1000, 3000, 1080, 1040);
    expect(rect.sourceX).toBe(0);
    expect(rect.sourceWidth).toBe(1000);
    expect(rect.sourceHeight).toBeCloseTo(1000 * (1040 / 1080));
    expect(rect.sourceY).toBeCloseTo((3000 - rect.sourceHeight) / 2);
  });
});

function expectInkInsideSafeZone(spec: { y: number; size: number }): void {
  expect(spec.y - spec.size * ASCENT_RATIO).toBeGreaterThanOrEqual(SAFE_TOP);
  expect(spec.y + spec.size * DESCENT_RATIO).toBeLessThanOrEqual(SAFE_BOTTOM);
}

describe("STORY_COVER_TEXT", () => {
  it("keeps every fixed line, ascenders and descenders included, inside the safe zone", () => {
    for (const spec of Object.values(STORY_COVER_TEXT)) {
      if (spec.y === 0) continue; // place and details hang off the title
      expectInkInsideSafeZone(spec);
    }
  });

  it("keeps the details under a full-length title at or above y 1610", () => {
    const detailsBaseline =
      STORY_COVER_TEXT.title.y +
      (STORY_COVER_TITLE_LAYOUT.maxLines - 1) *
        STORY_COVER_TITLE_LAYOUT.lineHeight +
      STORY_COVER_TITLE_LAYOUT.detailsOffsetY;
    expect(detailsBaseline).toBeLessThanOrEqual(1610);
    expectInkInsideSafeZone({
      y: detailsBaseline,
      size: STORY_COVER_TEXT.details.size,
    });
    expect(detailsBaseline).toBeLessThan(STORY_COVER_TEXT.url.y);
  });

  it("puts the cover wordmark at y 290 and the URL at y 1670", () => {
    expect(STORY_COVER_WORDMARK.baselineY).toBe(290);
    expect(STORY_COVER_TEXT.url.y).toBe(1670);
  });

  it("keeps both wordmarks, ascenders and descenders included, inside the safe zone", () => {
    for (const wordmark of [STORY_WORDMARK, STORY_COVER_WORDMARK]) {
      expectInkInsideSafeZone({ y: wordmark.baselineY, size: wordmark.size });
    }
  });
});

describe("STORY_TEXT on the plum card", () => {
  it("keeps every fixed line, ascenders and descenders included, inside the safe zone", () => {
    for (const spec of Object.values(STORY_TEXT)) {
      if (spec.y === 0) continue; // place and details hang off the title
      expectInkInsideSafeZone(spec);
    }
  });

  it("keeps the details under a full-length title inside the safe zone", () => {
    const detailsBaseline =
      STORY_TEXT.title.y +
      (STORY_TITLE_LAYOUT.maxLines - 1) * STORY_TITLE_LAYOUT.lineHeight +
      STORY_TITLE_LAYOUT.detailsOffsetY;
    expect(STORY_TITLE_LAYOUT.maxLines).toBe(3);
    expect(detailsBaseline).toBe(1600);
    expectInkInsideSafeZone({
      y: detailsBaseline,
      size: STORY_TEXT.details.size,
    });
    expect(detailsBaseline).toBeLessThan(STORY_TEXT.url.y);
  });
});

describe("fitLineShrinking", () => {
  const measureByLengthAndSize = (line: string, size: number) =>
    Array.from(line).length * size;

  it("keeps the start size when the text already fits", () => {
    expect(
      fitLineShrinking(
        "abcdef",
        200,
        30,
        STORY_URL_FIT,
        measureByLengthAndSize,
      ),
    ).toEqual({ text: "abcdef", size: 30 });
  });

  it("steps the size down until the text fits whole", () => {
    // 8 characters: 30 gives 240, 26 gives 208, 24 gives 192.
    expect(
      fitLineShrinking(
        "abcdefgh",
        200,
        30,
        STORY_URL_FIT,
        measureByLengthAndSize,
      ),
    ).toEqual({ text: "abcdefgh", size: 24 });
  });

  it("ends in an ellipsis at the floor size when no step fits", () => {
    const fitted = fitLineShrinking(
      "abcdefghijklmnop",
      200,
      30,
      STORY_URL_FIT,
      measureByLengthAndSize,
    );
    expect(fitted.size).toBe(STORY_URL_FIT.minSize);
    expect(fitted.size).toBe(22);
    expect(fitted.text.endsWith("…")).toBe(true);
    expect(
      measureByLengthAndSize(fitted.text, fitted.size),
    ).toBeLessThanOrEqual(200);
  });

  it("never goes below the floor", () => {
    const sizesMeasured: number[] = [];
    fitLineShrinking(
      "abcdefghijklmnop",
      100,
      30,
      STORY_URL_FIT,
      (line, size) => {
        sizesMeasured.push(size);
        return line.length * size;
      },
    );
    expect(Math.min(...sizesMeasured)).toBe(STORY_URL_FIT.minSize);
  });
});

interface PaintedLine {
  text: string;
  x: number;
  y: number;
  size: number;
}

/** A canvas context that records every painted line with its font size. */
function createRecordingContext(
  drawImageCalls: unknown[][],
  gradientStops: Array<[number, string]> = [],
) {
  const paintedLines: PaintedLine[] = [];
  const paintedFonts: string[] = [];
  const createGradient = () => ({
    addColorStop: (offset: number, color: string) => {
      gradientStops.push([offset, color]);
    },
  });
  const context = {
    font: "",
    fillStyle: "",
    fillRect: vi.fn(),
    fillText: (text: string, x: number, y: number) => {
      const size = Number(/(\d+)px/.exec(context.font)?.[1] ?? 0);
      paintedLines.push({ text, x, y, size });
      paintedFonts.push(context.font);
    },
    fill: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    createLinearGradient: vi.fn(createGradient),
    createRadialGradient: vi.fn(createGradient),
    measureText: (text: string) => ({ width: text.length * 10 }),
    drawImage: (...args: unknown[]) => {
      drawImageCalls.push(args);
    },
  };
  return { context, paintedLines, paintedFonts };
}

function fakeBitmap() {
  return { width: 2000, height: 1000, close: vi.fn() };
}

describe("drawStoryCoverImage", () => {
  const drawImageCalls: unknown[][] = [];

  function drawCover(
    overrides: Partial<StoryImageContent>,
    gradientStops?: Array<[number, string]>,
  ) {
    const bitmap = fakeBitmap();
    const { context, paintedLines } = createRecordingContext(
      drawImageCalls,
      gradientStops,
    );
    drawStoryCoverImage(
      context as unknown as CanvasRenderingContext2D,
      { ...content, ...overrides },
      { ...STORY_FALLBACK_PALETTE },
      bitmap,
    );
    return { paintedLines, bitmap };
  }

  const lineOf = (lines: PaintedLine[], text: string) => {
    const line = lines.find((candidate) => candidate.text === text);
    if (!line) throw new Error(`No painted line reads "${text}"`);
    return line;
  };

  beforeEach(() => {
    drawImageCalls.length = 0;
  });

  it("closes an ImageBitmap after drawing it", () => {
    const { bitmap } = drawCover({});
    expect(drawImageCalls).toHaveLength(1);
    expect(bitmap.close).toHaveBeenCalledTimes(1);
  });

  it("darkens the top scrim to 0.85, 0.7 at the middle and clear at the end", () => {
    const gradientStops: Array<[number, string]> = [];
    drawCover({}, gradientStops);
    expect(gradientStops.slice(0, 3)).toEqual([
      [0, `rgba(${STORY_FALLBACK_PALETTE.plum}, 0.85)`],
      [0.5, `rgba(${STORY_FALLBACK_PALETTE.plum}, 0.7)`],
      [1, `rgba(${STORY_FALLBACK_PALETTE.plum}, 0)`],
    ]);
  });

  it("starts the weekday and month line a fixed gap after the day number", () => {
    const oneDigit = drawCover({ dayNumber: "7" }).paintedLines;
    const twoDigits = drawCover({ dayNumber: "14" }).paintedLines;
    const dayX = STORY_COVER_TEXT.dayNumber.x;
    // The fake measure gives each character 10px.
    expect(lineOf(oneDigit, content.weekday).x).toBe(
      dayX + 10 + STORY_COVER_DAY_GAP,
    );
    expect(lineOf(oneDigit, content.monthAndTime).x).toBe(
      dayX + 10 + STORY_COVER_DAY_GAP,
    );
    expect(lineOf(twoDigits, content.weekday).x).toBe(
      dayX + 20 + STORY_COVER_DAY_GAP,
    );
  });

  it("moves the block down by half the lines a short title leaves free", () => {
    const threeLines = drawCover({ title: THREE_LINE_TITLE }).paintedLines;
    const oneLine = drawCover({ title: "Supper" }).paintedLines;
    const shiftY =
      ((STORY_COVER_TITLE_LAYOUT.maxLines - 1) *
        STORY_COVER_TITLE_LAYOUT.lineHeight) /
      2;
    expect(lineOf(oneLine, "Supper").y).toBe(STORY_COVER_TEXT.title.y + shiftY);
    expect(lineOf(oneLine, content.details).y).toBe(
      STORY_COVER_TEXT.title.y +
        shiftY +
        STORY_COVER_TITLE_LAYOUT.detailsOffsetY,
    );
    expect(lineOf(threeLines, content.details).y).toBe(1610);
  });

  it("keeps every painted line inside the safe zone for one to three title lines", () => {
    const titles = ["Supper", TWO_LINE_TITLE, THREE_LINE_TITLE];
    for (const title of titles) {
      const { paintedLines } = drawCover({ title });
      for (const line of paintedLines) {
        expect(line.y - line.size * ASCENT_RATIO).toBeGreaterThanOrEqual(
          SAFE_TOP,
        );
        expect(line.y + line.size * DESCENT_RATIO).toBeLessThanOrEqual(
          SAFE_BOTTOM,
        );
      }
    }
  });

  it("paints a long URL at a smaller size before it ends in an ellipsis", () => {
    const { paintedLines } = drawCover({
      displayUrl: `queerpulse.app/e/${"a".repeat(100)}`,
    });
    const urlLine = paintedLines.find((line) => line.y === 1670);
    // The fake measure ignores the size, so the floor is reached and the
    // line ends in an ellipsis at the floor size.
    expect(urlLine?.size).toBe(STORY_URL_FIT.minSize);
    expect(urlLine?.text.endsWith("…")).toBe(true);
  });
});

describe("the story wordmark", () => {
  it('paints "Queer" and an italic "Pulse" on the plum card and the cover', () => {
    const plumCard = createRecordingContext([]);
    drawStoryImage(
      plumCard.context as unknown as CanvasRenderingContext2D,
      content,
      { ...STORY_FALLBACK_PALETTE },
    );
    const cover = createRecordingContext([]);
    drawStoryCoverImage(
      cover.context as unknown as CanvasRenderingContext2D,
      content,
      { ...STORY_FALLBACK_PALETTE },
      fakeBitmap(),
    );
    for (const { paintedLines, paintedFonts } of [plumCard, cover]) {
      const queerIndex = paintedLines.findIndex(
        (line) => line.text === "Queer",
      );
      const pulseIndex = paintedLines.findIndex(
        (line) => line.text === "Pulse",
      );
      expect(paintedLines[queerIndex]?.y).toBe(STORY_WORDMARK.baselineY);
      expect(paintedLines[pulseIndex]?.y).toBe(STORY_WORDMARK.baselineY);
      expect(paintedFonts[queerIndex]?.startsWith("italic")).toBe(false);
      expect(paintedFonts[pulseIndex]?.startsWith("italic")).toBe(true);
    }
  });
});

describe("drawStoryImage on the plum card", () => {
  it("keeps every painted line inside the safe zone for one to three title lines", () => {
    const titles = ["Supper", TWO_LINE_TITLE, THREE_LINE_TITLE];
    for (const title of titles) {
      const { context, paintedLines } = createRecordingContext([]);
      drawStoryImage(
        context as unknown as CanvasRenderingContext2D,
        { ...content, title },
        { ...STORY_FALLBACK_PALETTE },
      );
      for (const line of paintedLines) {
        expect(line.y - line.size * ASCENT_RATIO).toBeGreaterThanOrEqual(
          SAFE_TOP,
        );
        expect(line.y + line.size * DESCENT_RATIO).toBeLessThanOrEqual(
          SAFE_BOTTOM,
        );
      }
    }
  });
});

describe("renderStoryImageBlob with a cover", () => {
  const drawImageCalls: unknown[][] = [];
  let toBlobMock: MockInstance<HTMLCanvasElement["toBlob"]>;
  let coverImageMode: "loads" | "errors" | "hangs" = "loads";

  class FakeImage {
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    crossOrigin = "";
    decoding = "";
    naturalWidth = 2000;
    naturalHeight = 1000;
    set src(value: string) {
      if (!value || coverImageMode === "hangs") return;
      queueMicrotask(() =>
        coverImageMode === "errors" ? this.onerror?.() : this.onload?.(),
      );
    }
  }

  const coverUrl = "https://x/cover.jpg";

  function stubFetchAnswering(isOk: boolean) {
    const fetchMock = vi.fn(() =>
      isOk
        ? Promise.resolve({
            ok: true,
            status: 200,
            blob: () => Promise.resolve(new Blob(["jpg"])),
          })
        : Promise.reject(new TypeError("Failed to fetch")),
    );
    vi.stubGlobal("fetch", fetchMock);
    return fetchMock;
  }

  beforeEach(() => {
    drawImageCalls.length = 0;
    coverImageMode = "loads";
    vi.stubGlobal("Image", FakeImage);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
      () =>
        createRecordingContext(drawImageCalls)
          .context as unknown as CanvasRenderingContext2D,
    );
    toBlobMock = vi.spyOn(HTMLCanvasElement.prototype, "toBlob");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function encodeAsPng() {
    toBlobMock.mockImplementation((callback: BlobCallback) => {
      callback(new Blob(["png"], { type: "image/png" }));
    });
  }

  it("falls back to the plum card when encoding the cover canvas throws SecurityError", async () => {
    toBlobMock
      .mockImplementationOnce(() => {
        throw new DOMException("tainted", "SecurityError");
      })
      .mockImplementationOnce((callback: BlobCallback) => {
        callback(new Blob(["png"], { type: "image/png" }));
      });
    await expect(
      renderStoryImageBlob({ ...content, coverImageUrl: coverUrl }),
    ).resolves.toBeInstanceOf(Blob);
    expect(toBlobMock).toHaveBeenCalledTimes(2);
    expect(drawImageCalls).toHaveLength(1); // only the failed cover attempt drew the photo
  });

  it("falls back to the plum card when the cover never loads", async () => {
    vi.useFakeTimers();
    coverImageMode = "hangs";
    encodeAsPng();
    const rendering = renderStoryImageBlob({
      ...content,
      coverImageUrl: "https://x/slow-cover.jpg",
    });
    await vi.advanceTimersByTimeAsync(STORY_COVER_LOAD_TIMEOUT_MS);
    await expect(rendering).resolves.toBeInstanceOf(Blob);
    expect(drawImageCalls).toHaveLength(0);
  });

  it("draws the plum card straight away when there is no cover", async () => {
    encodeAsPng();
    await expect(
      renderStoryImageBlob({ ...content, coverImageUrl: null }),
    ).resolves.toBeInstanceOf(Blob);
    expect(drawImageCalls).toHaveLength(0);
  });

  it("retries a failed CORS image load through fetch and draws the decoded bitmap", async () => {
    coverImageMode = "errors";
    encodeAsPng();
    const fetchMock = stubFetchAnswering(true);
    const bitmap = fakeBitmap();
    vi.stubGlobal("createImageBitmap", vi.fn().mockResolvedValue(bitmap));
    await expect(
      renderStoryImageBlob({ ...content, coverImageUrl: coverUrl }),
    ).resolves.toBeInstanceOf(Blob);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      coverUrl,
      expect.objectContaining({
        mode: "cors",
        credentials: "omit",
        cache: "reload",
      }),
    );
    expect(drawImageCalls).toHaveLength(1);
    expect(drawImageCalls[0]?.[0]).toBe(bitmap);
    expect(bitmap.close).toHaveBeenCalledTimes(1);
  });

  it("falls back to the plum card when the fetch retry fails too", async () => {
    coverImageMode = "errors";
    encodeAsPng();
    const fetchMock = stubFetchAnswering(false);
    await expect(
      renderStoryImageBlob({ ...content, coverImageUrl: coverUrl }),
    ).resolves.toBeInstanceOf(Blob);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(drawImageCalls).toHaveLength(0);
  });

  it("does not retry through fetch when the image load simply loads", async () => {
    encodeAsPng();
    const fetchMock = stubFetchAnswering(true);
    await renderStoryImageBlob({ ...content, coverImageUrl: coverUrl });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(drawImageCalls).toHaveLength(1);
  });
});
