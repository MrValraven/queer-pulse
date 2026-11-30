import {
  createStoryCanvas,
  encodeStoryCanvas,
  readStoryPalette,
  type StoryPalette,
} from "../../../../shared/storyShare/storyCanvas";
import {
  closeStoryCoverSource,
  loadStoryCover,
  STORY_COVER_LOAD_TIMEOUT_MS,
  type StoryCoverSource,
} from "../../../../shared/storyShare/storyCoverLoader";
import { loadStoryFonts } from "../../../../shared/storyShare/storyDraw";
import { drawStudioLyricStory } from "./studioLyricStory";
import {
  STUDIO_STORY_FONT_SPECS,
  STUDIO_STORY_MOSAIC_COUNT,
} from "./studioStory.data";
import { drawStudioStoryCard } from "./studioStoryCard";
import type { StudioStoryContent } from "./studioStoryContent";

/** The cover URLs a story asks for: four for a playlist mosaic, else the
 *  first one, else none. */
export function studioStoryCoverUrls(content: StudioStoryContent): string[] {
  if (content.kind === "lyric")
    return content.coverUrl ? [content.coverUrl] : [];
  if (content.coverUrls.length >= STUDIO_STORY_MOSAIC_COUNT) {
    return content.coverUrls.slice(0, STUDIO_STORY_MOSAIC_COUNT);
  }
  return content.coverUrls.slice(0, 1);
}

/** Loads every cover at once. A cover that fails or runs out of time is
 *  left out, and a mosaic missing any tile falls back to its first cover
 *  that loaded. */
async function loadCovers(
  urls: readonly string[],
): Promise<StoryCoverSource[]> {
  const results = await Promise.allSettled(
    urls.map((url) => loadStoryCover(url, STORY_COVER_LOAD_TIMEOUT_MS)),
  );
  const loaded = results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : [],
  );
  if (loaded.length === urls.length || loaded.length <= 1) return loaded;
  loaded.slice(1).forEach(closeStoryCoverSource);
  return loaded.slice(0, 1);
}

function drawStory(
  context: CanvasRenderingContext2D,
  content: StudioStoryContent,
  palette: StoryPalette,
  covers: readonly StoryCoverSource[],
) {
  if (content.kind === "lyric") {
    drawStudioLyricStory(context, content, palette, covers[0] ?? null);
    return;
  }
  drawStudioStoryCard(context, content, palette, covers);
}

async function renderOnce(
  content: StudioStoryContent,
  palette: StoryPalette,
  covers: readonly StoryCoverSource[],
): Promise<Blob> {
  const { canvas, context } = createStoryCanvas();
  drawStory(context, content, palette, covers);
  return encodeStoryCanvas(canvas);
}

/** Render a Studio story and hand it back as a PNG blob. Covers that fail
 *  to load draw the tinted initial square. When a cover taints the canvas
 *  (served without CORS headers) and encoding fails, the story renders
 *  again on a fresh canvas with the initial square, so the member always
 *  gets an image. */
export async function renderStudioStoryBlob(
  content: StudioStoryContent,
): Promise<Blob> {
  const palette = readStoryPalette();
  await loadStoryFonts(palette, STUDIO_STORY_FONT_SPECS);
  const covers = await loadCovers(studioStoryCoverUrls(content));
  if (covers.length === 0) return renderOnce(content, palette, []);
  try {
    return await renderOnce(content, palette, covers);
  } catch {
    // The initial square below answers a tainted or failed cover canvas.
  } finally {
    covers.forEach(closeStoryCoverSource);
  }
  return renderOnce(content, palette, []);
}
