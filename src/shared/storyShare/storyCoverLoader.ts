export { STORY_COVER_LOAD_TIMEOUT_MS } from "./storyShare.data";

export interface CoverCropRect {
  sourceX: number;
  sourceY: number;
  sourceWidth: number;
  sourceHeight: number;
}

/** The part of a photo that fills a target box with no gaps and no
 *  stretching (object-fit: cover), centered on the photo. */
export function coverCropRect(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
): CoverCropRect {
  const targetRatio = targetWidth / targetHeight;
  if (sourceWidth / sourceHeight > targetRatio) {
    const croppedWidth = sourceHeight * targetRatio;
    return {
      sourceX: (sourceWidth - croppedWidth) / 2,
      sourceY: 0,
      sourceWidth: croppedWidth,
      sourceHeight,
    };
  }
  const croppedHeight = sourceWidth * (targetHeight / targetWidth);
  return {
    sourceX: 0,
    sourceY: (sourceHeight - croppedHeight) / 2,
    sourceWidth,
    sourceHeight: croppedHeight,
  };
}

/** What a cover loads as: an image element, or a bitmap decoded from a
 *  fetched blob. Both carry `width` and `height` and draw onto a canvas. */
export type StoryCoverSource = HTMLImageElement | ImageBitmap;

/** Frees a decoded bitmap once it has been drawn. An image element has
 *  nothing to free. */
export function closeStoryCoverSource(source: StoryCoverSource) {
  if ("close" in source) source.close();
}

function describeCoverTimeout(timeoutMs: number): Error {
  return new Error(`The cover image took longer than ${timeoutMs} ms`);
}

/** Loads an image element. `isCrossOrigin` asks the server for CORS headers,
 *  which keeps the canvas readable. Rejects when the image fails to load or
 *  when `signal` aborts first. */
function loadCoverImageElement(
  url: string,
  signal: AbortSignal,
  isCrossOrigin: boolean,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const clearHandlers = () => {
      image.onload = null;
      image.onerror = null;
      signal.removeEventListener("abort", handleAbort);
    };
    function handleAbort() {
      clearHandlers();
      image.src = "";
      reject(new Error("The cover image load was cancelled"));
    }
    if (signal.aborted) {
      handleAbort();
      return;
    }
    signal.addEventListener("abort", handleAbort);
    if (isCrossOrigin) image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => {
      clearHandlers();
      resolve(image);
    };
    image.onerror = () => {
      clearHandlers();
      reject(new Error("The cover image could not be loaded"));
    };
    image.src = url;
  });
}

/** Decodes a fetched cover. A bitmap where the browser offers one, else an
 *  image element on an object URL that is revoked once the image has loaded. */
async function decodeCoverBlob(
  blob: Blob,
  signal: AbortSignal,
): Promise<StoryCoverSource> {
  if (typeof createImageBitmap === "function") return createImageBitmap(blob);
  const objectUrl = URL.createObjectURL(blob);
  try {
    return await loadCoverImageElement(objectUrl, signal, false);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/** Fetches the cover with CORS and skips the HTTP cache. The page has often
 *  already shown the photo in an image without CORS, and a cached response
 *  from that load carries no CORS headers. */
async function fetchCoverSource(
  url: string,
  signal: AbortSignal,
): Promise<StoryCoverSource> {
  const response = await fetch(url, {
    mode: "cors",
    credentials: "omit",
    cache: "reload",
    signal,
  });
  if (!response.ok) {
    throw new Error(
      `The cover image request answered with status ${response.status}`,
    );
  }
  const source = await decodeCoverBlob(await response.blob(), signal);
  if (signal.aborted) closeStoryCoverSource(source);
  return source;
}

async function loadCoverWithRetry(
  url: string,
  signal: AbortSignal,
): Promise<StoryCoverSource> {
  try {
    return await loadCoverImageElement(url, signal, true);
  } catch (error) {
    if (signal.aborted) throw error;
    return fetchCoverSource(url, signal);
  }
}

/** Loads a cover for the canvas. The image element asks for CORS headers; if
 *  that load errors, one fetch with CORS and a cache reload follows. One
 *  timeout of `timeoutMs` covers both attempts. Rejects when both fail or the
 *  time runs out. */
export async function loadStoryCover(
  url: string,
  timeoutMs: number,
): Promise<StoryCoverSource> {
  const abortController = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_resolve, reject) => {
    timeoutId = setTimeout(() => {
      abortController.abort();
      reject(describeCoverTimeout(timeoutMs));
    }, timeoutMs);
  });
  try {
    return await Promise.race([
      loadCoverWithRetry(url, abortController.signal),
      timeout,
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
}
