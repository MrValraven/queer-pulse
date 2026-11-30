/**
 * Static values for sharing a story image: the cover load, the link copy
 * fallback and the blob cache behind one-tap sharing.
 */

/** How long a cover may take to load before a template gives up on it. */
export const STORY_COVER_LOAD_TIMEOUT_MS = 6000;

/** How long the "copy this link yourself" toast stays up when the clipboard
 *  refuses, long enough to select the URL inside it. */
export const COPY_FALLBACK_TOAST_MS = 12000;

/** How many rendered story images stay ready at once, by cache key. A hero's
 *  pre-render then serves a second Share menu on the same page. */
export const STORY_BLOB_CACHE_SIZE = 4;
