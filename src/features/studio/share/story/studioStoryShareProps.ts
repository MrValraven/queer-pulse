import type { StoryShareMenuItem } from "../../../../shared/storyShare/storyShare.types";
import type { StoryShare } from "../../../../shared/storyShare/useStoryShare";
import type { StudioFoldedShare } from "../../useStudioFoldedShareItem";

/** A hero Share menu's story props (`StudioHeroShare`): the item after
 *  WhatsApp, and the image drawing from each open. */
export function heroStoryShareProps(story: StoryShare): {
  extraItems: readonly StoryShareMenuItem[] | undefined;
  onOpen: () => void;
} {
  return {
    extraItems: story.menuItem ? [story.menuItem] : undefined,
    onOpen: story.prepare,
  };
}

/** The same story for a Share folded into the hero's "..." menu: the item,
 *  and the image drawing from each time that menu opens. */
export function foldedStoryShareProps(
  story: StoryShare,
): Pick<StudioFoldedShare, "story" | "onOpen"> {
  return { story: story.menuItem, onOpen: story.prepare };
}
