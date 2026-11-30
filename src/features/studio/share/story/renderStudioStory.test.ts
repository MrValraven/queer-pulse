import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from "vitest";
import { STORY_COVER_LOAD_TIMEOUT_MS } from "../../../../shared/storyShare/storyCoverLoader";
import {
  renderStudioStoryBlob,
  studioStoryCoverUrls,
} from "./renderStudioStory";
import type { StudioLyricStoryContent } from "./studioLyricStory";
import type { StudioStoryCardContent } from "./studioStoryCard";

const playlistContent: StudioStoryCardContent = {
  kind: "playlist",
  title: "Sunday dishes",
  byline: "Rui",
  kindLine: "Playlist · 24 tracks",
  coverUrls: [
    "https://cdn.example/a.jpg",
    "https://cdn.example/b.jpg",
    "https://cdn.example/c.jpg",
    "https://cdn.example/d.jpg",
    "https://cdn.example/e.jpg",
  ],
  tint: "jade",
  displayUrl: "queerpulse.com/studio/collection?id=demo-playlist",
};

const lyricContent: StudioLyricStoryContent = {
  kind: "lyric",
  line: "We found each other on the night bus",
  trackTitle: "Chosen Family",
  byline: "Marés · Night Bus",
  coverUrl: "https://cdn.example/cover.jpg",
  tint: "coral",
  displayUrl: "queerpulse.com/studio/track?id=demo-track&line=0",
};

describe("studioStoryCoverUrls", () => {
  it("asks for four covers for a mosaic and the first one otherwise", () => {
    expect(studioStoryCoverUrls(playlistContent)).toHaveLength(4);
    expect(
      studioStoryCoverUrls({
        ...playlistContent,
        coverUrls: playlistContent.coverUrls.slice(0, 3),
      }),
    ).toEqual(["https://cdn.example/a.jpg"]);
    expect(studioStoryCoverUrls({ ...playlistContent, coverUrls: [] })).toEqual(
      [],
    );
    expect(studioStoryCoverUrls(lyricContent)).toEqual([
      "https://cdn.example/cover.jpg",
    ]);
  });
});

describe("renderStudioStoryBlob", () => {
  const drawImageCalls: unknown[][] = [];
  const paintedTexts: string[] = [];
  const paintedFonts: string[] = [];
  let toBlobMock: MockInstance<HTMLCanvasElement["toBlob"]>;
  let coverImageMode: "loads" | "errors" | "hangs" = "loads";

  class FakeImage {
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    crossOrigin = "";
    decoding = "";
    naturalWidth = 1200;
    naturalHeight = 1200;
    width = 1200;
    height = 1200;
    set src(value: string) {
      if (!value || coverImageMode === "hangs") return;
      queueMicrotask(() =>
        coverImageMode === "errors" ? this.onerror?.() : this.onload?.(),
      );
    }
  }

  function createFakeContext() {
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
      fillRect: vi.fn(),
      createLinearGradient: vi.fn(() => gradient),
      createRadialGradient: vi.fn(() => gradient),
      measureText: (text: string) => ({ width: text.length * 10 }),
      fillText: (text: string) => {
        paintedTexts.push(text);
        paintedFonts.push(context.font);
      },
      drawImage: (...args: unknown[]) => {
        drawImageCalls.push(args);
      },
    };
    return context as unknown as CanvasRenderingContext2D;
  }

  function encodeAsPng() {
    toBlobMock.mockImplementation((callback: BlobCallback) => {
      callback(new Blob(["png"], { type: "image/png" }));
    });
  }

  beforeEach(() => {
    drawImageCalls.length = 0;
    paintedTexts.length = 0;
    paintedFonts.length = 0;
    coverImageMode = "loads";
    vi.stubGlobal("Image", FakeImage);
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))),
    );
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() =>
      createFakeContext(),
    );
    toBlobMock = vi.spyOn(HTMLCanvasElement.prototype, "toBlob");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("draws the playlist mosaic from four loaded covers", async () => {
    encodeAsPng();
    await expect(
      renderStudioStoryBlob(playlistContent),
    ).resolves.toBeInstanceOf(Blob);
    expect(drawImageCalls).toHaveLength(4);
  });

  it("still renders, with the tinted initial square, when every cover fails", async () => {
    coverImageMode = "errors";
    encodeAsPng();
    await expect(
      renderStudioStoryBlob(playlistContent),
    ).resolves.toBeInstanceOf(Blob);
    expect(drawImageCalls).toHaveLength(0);
    // The STUDIO label paints an "S" too; the initial paints in the serif.
    const initialIndex = paintedTexts.findIndex(
      (text, index) => text === "S" && !paintedFonts[index]?.startsWith("700"),
    );
    expect(initialIndex).toBeGreaterThanOrEqual(0);
  });

  it("still renders the lyric story when its cover never loads", async () => {
    vi.useFakeTimers();
    coverImageMode = "hangs";
    encodeAsPng();
    const rendering = renderStudioStoryBlob(lyricContent);
    await vi.advanceTimersByTimeAsync(STORY_COVER_LOAD_TIMEOUT_MS);
    await expect(rendering).resolves.toBeInstanceOf(Blob);
    expect(drawImageCalls).toHaveLength(0);
    expect(paintedTexts).toContain("C");
  });

  it("renders again with the initial square when the cover taints the canvas", async () => {
    toBlobMock
      .mockImplementationOnce(() => {
        throw new DOMException("tainted", "SecurityError");
      })
      .mockImplementationOnce((callback: BlobCallback) => {
        callback(new Blob(["png"], { type: "image/png" }));
      });
    await expect(renderStudioStoryBlob(lyricContent)).resolves.toBeInstanceOf(
      Blob,
    );
    expect(toBlobMock).toHaveBeenCalledTimes(2);
    expect(drawImageCalls).toHaveLength(1); // only the tainted attempt drew it
    expect(paintedTexts).toContain("C");
  });
});
