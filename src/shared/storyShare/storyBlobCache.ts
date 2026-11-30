import { STORY_BLOB_CACHE_SIZE } from "./storyShare.data";

/**
 * Rendered story images, kept by cache key for the whole page session, so a
 * pre-render started when one Share menu opens serves every menu for the
 * same thing. Entries hold Blobs only: an object URL is made by whoever shows
 * the image and released there, so nothing here needs freeing. The last
 * `STORY_BLOB_CACHE_SIZE` keys stay; the oldest drops first.
 */

interface StoryBlobEntry {
  /** Set once the render resolves. */
  blob: Blob | null;
  render: Promise<Blob>;
}

const storyBlobEntries = new Map<string, StoryBlobEntry>();

/** Moves `cacheKey` to the newest end, so it is the last to drop. */
function markRecentlyUsed(cacheKey: string, entry: StoryBlobEntry) {
  storyBlobEntries.delete(cacheKey);
  storyBlobEntries.set(cacheKey, entry);
}

function dropOldestEntries() {
  while (storyBlobEntries.size > STORY_BLOB_CACHE_SIZE) {
    const oldestKey = storyBlobEntries.keys().next().value;
    if (oldestKey === undefined) return;
    storyBlobEntries.delete(oldestKey);
  }
}

/** The finished image for `cacheKey`, or null while it renders or before
 *  anything asked for it. Reading a key counts as using it. */
export function readyStoryBlob(cacheKey: string): Blob | null {
  const entry = storyBlobEntries.get(cacheKey);
  if (!entry) return null;
  markRecentlyUsed(cacheKey, entry);
  return entry.blob;
}

/**
 * The image for `cacheKey`. The first call starts `render`; every later call
 * for the same key, from any component, shares that one render. A render
 * that fails leaves the cache, so the next call tries again.
 */
export function loadStoryBlob(
  cacheKey: string,
  render: () => Promise<Blob>,
): Promise<Blob> {
  const existingEntry = storyBlobEntries.get(cacheKey);
  if (existingEntry) {
    markRecentlyUsed(cacheKey, existingEntry);
    return existingEntry.render;
  }
  // The async wrapper turns a render that throws at once into a rejection.
  const entry: StoryBlobEntry = {
    blob: null,
    render: (async () => render())(),
  };
  markRecentlyUsed(cacheKey, entry);
  dropOldestEntries();
  void entry.render.then(
    (blob) => {
      entry.blob = blob;
    },
    () => {
      if (storyBlobEntries.get(cacheKey) === entry) {
        storyBlobEntries.delete(cacheKey);
      }
    },
  );
  return entry.render;
}

/** Empties the cache. For tests, which share one module between cases. */
export function clearStoryBlobCache() {
  storyBlobEntries.clear();
}
