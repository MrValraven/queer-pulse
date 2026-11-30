import {
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  STORY_COLOR_TOKENS,
  STORY_FALLBACK_PALETTE,
  STORY_FONT_TOKENS,
  STORY_IMAGE_MIME_TYPE,
  type StoryPalette,
} from "./storyCanvas.data";

export {
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  STORY_FALLBACK_PALETTE,
  STORY_IMAGE_MIME_TYPE,
  STORY_SIDE_MARGIN,
  STORY_URL_FIT,
} from "./storyCanvas.data";
export type { StoryPalette, StoryTextSpec } from "./storyCanvas.data";

/** The brand colours and fonts, read from the live tokens at draw time. */
export function readStoryPalette(): StoryPalette {
  if (typeof document === "undefined") return { ...STORY_FALLBACK_PALETTE };
  const rootStyles = getComputedStyle(document.documentElement);
  const read = (token: string, fallback: string) =>
    rootStyles.getPropertyValue(token).trim() || fallback;
  return {
    plum: read(STORY_COLOR_TOKENS.plum, STORY_FALLBACK_PALETTE.plum),
    accent: read(STORY_COLOR_TOKENS.accent, STORY_FALLBACK_PALETTE.accent),
    jade: read(STORY_COLOR_TOKENS.jade, STORY_FALLBACK_PALETTE.jade),
    cream: read(STORY_COLOR_TOKENS.cream, STORY_FALLBACK_PALETTE.cream),
    serif: read(STORY_FONT_TOKENS.serif, STORY_FALLBACK_PALETTE.serif),
    sans: read(STORY_FONT_TOKENS.sans, STORY_FALLBACK_PALETTE.sans),
  };
}

/** A fresh 1080x1920 canvas and its 2D context. */
export function createStoryCanvas(): {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
} {
  const canvas = document.createElement("canvas");
  canvas.width = STORY_CANVAS_WIDTH;
  canvas.height = STORY_CANVAS_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable");
  return { canvas, context };
}

/** Encode a canvas as a PNG blob. A canvas tainted by a cover served without
 *  CORS headers makes `toBlob` throw a SecurityError, which rejects here. */
export function encodeStoryCanvas(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The story image could not be encoded"));
    }, STORY_IMAGE_MIME_TYPE);
  });
}
