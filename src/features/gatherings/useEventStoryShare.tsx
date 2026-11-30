import { useMemo } from "react";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  useStoryShare,
  type StoryShare,
} from "../../shared/storyShare/useStoryShare";
import {
  gatheringShareDisplayUrl,
  gatheringShareUrl,
  type GatheringDetail,
} from "./data";
import {
  buildStoryContentFromDetail,
  isStoryShareable,
} from "./shareKit/storyContentFromDetail";
import { renderStoryImageBlob } from "./shareKit/storyImage";

/**
 * The "Instagram story" entry of the event page's Share menu, on the shared
 * story kit (`useStoryShare`). The image prints the event's detail, and its
 * cache key is that printed content, so the hero menu and a folded menu on
 * the same page share one render, and an edit to the event draws afresh.
 * Pass `prepare` to the Share menu's `onOpen` and `preview` to
 * `StoryShareDialog`.
 *
 * `menuItem` is null unless the event is published, upcoming and the browser
 * can draw the image, and the viewer is a host or cohost (any visibility) or
 * the event is public (`isStoryShareable`). It is also null when the
 * event's date cannot be formatted, so a malformed event keeps its page.
 */
export function useEventStoryShare(
  gathering: GatheringDetail,
  isCalendarAvailable: boolean,
): StoryShare {
  const { t, language } = useTranslation();
  const formatters = useFormat();
  const linkToCopy = gatheringShareUrl(gathering.slug);
  // Built only for an event that may go to a story, so a draft or a past
  // event formats nothing. Kept until the event, the language or the loaded
  // strings change, so a toolbar render formats nothing again.
  const isShareable = isStoryShareable(gathering, isCalendarAvailable);
  const { content, cacheKey } = useMemo(() => {
    if (!isShareable) return { content: null, cacheKey: null };
    try {
      const storyContent = buildStoryContentFromDetail(gathering, {
        t,
        fmt: formatters,
        displayUrl: gatheringShareDisplayUrl(gathering.slug),
      });
      return {
        content: storyContent,
        cacheKey: `event-story:${language}:${JSON.stringify(storyContent)}`,
      };
    } catch {
      // This runs during the toolbar's render, so an Intl RangeError from a
      // malformed date or time zone would take the event page down. The menu
      // leaves out the story item for that event and the page keeps working.
      return { content: null, cacheKey: null };
    }
  }, [isShareable, gathering, language, t, formatters]);
  return useStoryShare({
    cacheKey,
    render: () =>
      content
        ? renderStoryImageBlob(content)
        : Promise.reject(new Error("This event is not open for a story image")),
    fileNameStem: gathering.slug,
    subjectTitle: gathering.title,
    linkToCopy,
    menuLabel: t("gatherings:headerToolbar.share.story.menuItem"),
    copy: {
      title: t("gatherings:headerToolbar.share.story.previewTitle"),
      sub: t("gatherings:headerToolbar.share.story.previewSub"),
      subWhenDownloadOnly: t(
        "gatherings:headerToolbar.share.story.previewSubDownload",
      ),
      alt: t("gatherings:headerToolbar.share.story.previewAlt", {
        title: gathering.title,
      }),
      making: t("gatherings:headerToolbar.share.story.making"),
      ready: t("gatherings:headerToolbar.share.story.ready"),
      linkCopiedShared: t(
        "gatherings:headerToolbar.share.story.linkCopiedShared",
      ),
      downloadedLinkCopied: t(
        "gatherings:headerToolbar.share.story.downloadedLinkCopied",
      ),
      linkCopyFailed: t("gatherings:headerToolbar.share.story.linkCopyFailed", {
        url: linkToCopy,
      }),
      renderFailed: t("gatherings:headerToolbar.share.story.renderFailed"),
    },
  });
}
