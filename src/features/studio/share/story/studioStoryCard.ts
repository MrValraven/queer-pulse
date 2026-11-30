import type {
  StoryPalette,
  StoryTextSpec,
} from "../../../../shared/storyShare/storyCanvas";
import type { StoryCoverSource } from "../../../../shared/storyShare/storyCoverLoader";
import { canvasFont, drawText } from "../../../../shared/storyShare/storyDraw";
import { fitLine } from "../../../../shared/storyShare/storyTextFit";
import {
  STUDIO_STORY_CARD_TEXT,
  STUDIO_STORY_CONTENT_WIDTH,
  STUDIO_STORY_COVER,
  STUDIO_STORY_TITLE_FIT,
} from "./studioStory.data";
import type { StudioStoryContent } from "./studioStoryContent";
import {
  drawStudioStoryCover,
  drawStudioStoryGround,
  drawStudioStoryUrl,
  studioStoryGlowTone,
} from "./studioStoryPaint";
import { fitBlockShrinking } from "./studioStoryTextFit";

/** The track, release and playlist story content. */
export type StudioStoryCardContent = Extract<
  StudioStoryContent,
  { kind: "track" | "release" | "playlist" }
>;

/** The title, byline and kind line under the cover. The title shrinks to
 *  fit two lines; the two lines under it follow its last baseline, and the
 *  kind line moves up into the byline's place when there is no byline. */
function drawCardText(
  context: CanvasRenderingContext2D,
  content: StudioStoryCardContent,
  palette: StoryPalette,
) {
  const titleSpec = STUDIO_STORY_CARD_TEXT.title;
  const title = fitBlockShrinking(
    content.title,
    titleSpec.size,
    STUDIO_STORY_TITLE_FIT,
    (line, size) => {
      context.font = canvasFont({ ...titleSpec, size }, palette);
      return context.measureText(line).width;
    },
  );
  const lineHeight = Math.round(
    title.size * STUDIO_STORY_TITLE_FIT.lineHeightRatio,
  );
  title.lines.forEach((line, index) =>
    drawText(
      context,
      line,
      { ...titleSpec, size: title.size },
      palette,
      titleSpec.y + index * lineHeight,
    ),
  );
  const lastTitleBaseline =
    titleSpec.y + Math.max(title.lines.length - 1, 0) * lineHeight;

  const fittedLine = (text: string, spec: StoryTextSpec) => {
    context.font = canvasFont(spec, palette);
    return fitLine(
      text,
      STUDIO_STORY_CONTENT_WIDTH,
      (line) => context.measureText(line).width,
    );
  };
  drawText(
    context,
    fittedLine(content.byline, STUDIO_STORY_CARD_TEXT.byline),
    STUDIO_STORY_CARD_TEXT.byline,
    palette,
    lastTitleBaseline + STUDIO_STORY_TITLE_FIT.bylineOffsetY,
  );
  const kindLineOffsetY = content.byline
    ? STUDIO_STORY_TITLE_FIT.kindLineOffsetY
    : STUDIO_STORY_TITLE_FIT.bylineOffsetY;
  drawText(
    context,
    fittedLine(content.kindLine, STUDIO_STORY_CARD_TEXT.kindLine),
    STUDIO_STORY_CARD_TEXT.kindLine,
    palette,
    lastTitleBaseline + kindLineOffsetY,
  );
  drawStudioStoryUrl(
    context,
    content.displayUrl,
    STUDIO_STORY_CARD_TEXT.url,
    palette,
  );
}

/** Paint the track, release or playlist story onto a 1080x1920 context.
 *  `covers` holds the loaded covers: four draw the mosaic, one draws the
 *  cover, none draws the tinted initial square. The caller closes them. */
export function drawStudioStoryCard(
  context: CanvasRenderingContext2D,
  content: StudioStoryCardContent,
  palette: StoryPalette,
  covers: readonly StoryCoverSource[],
) {
  const tone = studioStoryGlowTone(content.tint);
  drawStudioStoryGround(context, palette, tone);
  drawStudioStoryCover(
    context,
    STUDIO_STORY_COVER,
    covers,
    palette,
    tone,
    content.title,
  );
  drawCardText(context, content, palette);
}
