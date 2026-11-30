import { STORY_IMAGE_MIME_TYPE } from "./storyCanvas.data";

/** File name for the saved or shared story image. */
export function storyImageFileName(fileNameStem: string): string {
  return `${fileNameStem}-story.png`;
}

/** The story image as a PNG file, named after `fileNameStem`. */
export function toStoryImageFile(blob: Blob, fileNameStem: string): File {
  return new File([blob], storyImageFileName(fileNameStem), {
    type: STORY_IMAGE_MIME_TYPE,
  });
}

/** True when this browser can hand `file` to the native share sheet. A
 *  browser that throws while asking counts as unable. */
export function canShareStoryFile(file: File): boolean {
  if (typeof navigator === "undefined") return false;
  if (typeof navigator.canShare !== "function") return false;
  if (typeof navigator.share !== "function") return false;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

const TOUCH_FIRST_QUERY = "(pointer: coarse)";

/** True on a touch-first device (a phone or a tablet), read at the moment it
 *  is asked. A computer keeps the preview, with Download beside Share, even
 *  when its browser can share files. A browser without `matchMedia` counts as
 *  a computer. */
export function isTouchFirstDevice(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function")
    return false;
  return window.matchMedia(TOUCH_FIRST_QUERY).matches;
}

/** True when the user dismissed the native share sheet themselves. */
export function isShareDismissal(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

/**
 * Opens the native share sheet with `data` on the spot, so the call stays
 * inside the tap that asked for it. A browser that throws at once comes back
 * as a rejected promise, so the caller handles every failure in one place.
 */
export function startNativeShare(data: ShareData): Promise<void> {
  try {
    return navigator.share(data);
  } catch (error) {
    return Promise.reject(
      error instanceof Error
        ? error
        : new Error("The share sheet refused to open"),
    );
  }
}
