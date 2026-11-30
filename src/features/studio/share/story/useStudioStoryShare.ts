import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  useStoryShare,
  type StoryShare,
} from "../../../../shared/storyShare/useStoryShare";
import type {
  StudioPlaylistCardView,
  StudioPlaylistView,
  StudioReleaseView,
  StudioTrackView,
} from "../../api/studio.adapters";
import { useStudioHideExplicit } from "../../api/useStudioPlaybackPreferences";
import {
  studioLinkUrl,
  studioLyricTarget,
  type StudioLinkTarget,
} from "../studioLinkTarget";
import { renderStudioStoryBlob } from "./renderStudioStory";
import {
  isPlaylistStoryShareable,
  isReleaseStoryShareable,
  isTrackStoryShareable,
  studioLyricStory,
  studioPlaylistStory,
  studioReleaseStory,
  studioTrackStory,
  type StudioStoryContent,
  type StudioStoryOptions,
} from "./studioStoryContent";

/** What a Studio surface puts on an Instagram story. */
export type StudioStorySubject =
  | { kind: "track"; track: StudioTrackView }
  | { kind: "release"; release: StudioReleaseView }
  | { kind: "playlist"; playlist: StudioPlaylistView | StudioPlaylistCardView }
  | { kind: "lyric"; track: StudioTrackView; lineIndex: number };

/** One subject read for the story kit: its key, its link, its title and the
 *  printed content. */
interface StudioStoryPlan {
  /** `kind:id`, plus `:lineIndex` for a lyric. */
  keyPart: string;
  linkToCopy: string;
  title: string;
  content: StudioStoryContent;
}

/** Query parameters the printed link leaves out: the start second and the
 *  lyric line. The copied link that goes on the sticker keeps them. */
const PRINTED_LINK_DROPPED_PARAMS = ["t", "line"] as const;

/** The link as the image prints it: the URL without its protocol and
 *  without `t` and `line`, so it stays short enough to read and type. */
export function studioStoryDisplayUrl(url: string): string {
  const withoutProtocol = url.replace(/^https?:\/\//, "");
  const queryStart = withoutProtocol.indexOf("?");
  if (queryStart === -1) return withoutProtocol;
  const params = new URLSearchParams(withoutProtocol.slice(queryStart + 1));
  PRINTED_LINK_DROPPED_PARAMS.forEach((name) => params.delete(name));
  const keptQuery = params.toString();
  const path = withoutProtocol.slice(0, queryStart);
  return keptQuery ? `${path}?${keptQuery}` : path;
}

const linkOf = (target: StudioLinkTarget) => {
  const linkToCopy = studioLinkUrl(target);
  return { linkToCopy, displayUrl: studioStoryDisplayUrl(linkToCopy) };
};

/** A plain file name from a title: "Chosen Family" saves as
 *  "chosen-family-story.png". A title with no Latin letters or digits
 *  falls back to the subject's kind. */
function fileNameStemOf(title: string, kind: StudioStorySubject["kind"]) {
  const stem = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return stem === "" ? `queerpulse-studio-${kind}` : stem;
}

/** A short stable hash (FNV-1a, 32 bits, base 36) of everything the image
 *  prints, so an edit on the same page (a new name, cover or track count)
 *  draws afresh. */
function printedContentHash(content: StudioStoryContent): string {
  const printed = JSON.stringify(content);
  let hash = 0x811c9dc5;
  for (let index = 0; index < printed.length; index += 1) {
    hash ^= printed.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/** The plan for a subject that may go to a story. Null for no subject and
 *  for one its eligibility check refuses, so nothing is formatted for it. */
function studioStoryPlanOf(
  subject: StudioStorySubject | null,
  { t, formatDate }: Pick<StudioStoryOptions, "t" | "formatDate">,
  hideExplicit: boolean,
): StudioStoryPlan | null {
  if (subject === null) return null;
  switch (subject.kind) {
    case "track": {
      const { track } = subject;
      if (!isTrackStoryShareable(track)) return null;
      const link = linkOf({
        kind: "track",
        id: track.id,
        startAtSeconds: null,
        name: track.title,
      });
      return {
        keyPart: `track:${track.id}`,
        linkToCopy: link.linkToCopy,
        title: track.title,
        content: studioTrackStory(track, {
          t,
          displayUrl: link.displayUrl,
          formatDate,
        }),
      };
    }
    case "release": {
      const { release } = subject;
      if (!isReleaseStoryShareable(release)) return null;
      const link = linkOf({
        kind: "release",
        id: release.id,
        startAtSeconds: null,
        name: release.title,
      });
      return {
        keyPart: `release:${release.id}`,
        linkToCopy: link.linkToCopy,
        title: release.title,
        content: studioReleaseStory(release, {
          t,
          displayUrl: link.displayUrl,
          formatDate,
        }),
      };
    }
    case "playlist": {
      const { playlist } = subject;
      if (!isPlaylistStoryShareable(playlist)) return null;
      const link = linkOf({
        kind: "playlist",
        id: playlist.id,
        startAtSeconds: null,
        name: playlist.name,
      });
      return {
        keyPart: `playlist:${playlist.id}`,
        linkToCopy: link.linkToCopy,
        title: playlist.name,
        content: studioPlaylistStory(playlist, {
          t,
          displayUrl: link.displayUrl,
          formatDate,
        }),
      };
    }
    case "lyric": {
      const { track, lineIndex } = subject;
      // A lyric story needs the same live track a track story does.
      if (!isTrackStoryShareable(track)) return null;
      const lineStartMs = track.syncedLyrics?.[lineIndex]?.ms ?? 0;
      const link = linkOf(
        studioLyricTarget(track.id, lineIndex, lineStartMs, track.title),
      );
      const content = studioLyricStory(track, lineIndex, {
        t,
        displayUrl: link.displayUrl,
        hideExplicit,
      });
      if (content === null) return null;
      return {
        keyPart: `lyric:${track.id}:${lineIndex}`,
        linkToCopy: link.linkToCopy,
        title: track.title,
        content,
      };
    }
  }
}

/**
 * The "Instagram story" item of a Studio Share menu, on the shared story kit
 * (`useStoryShare`): a track, a release, a playlist or one lyric line. The
 * cache key names the subject, the language and a hash of the printed
 * content (`studio-story:kind:id:language:hash`), so a hero menu and its
 * folded "..." menu share one render and an edit draws afresh. Pass
 * `prepare` to the Share menu's `onOpen` (and the folded share's), and
 * `menuItem` through `extraItems` (`studioStoryShareProps`), and `preview`
 * to a `StoryShareDialog` that stays mounted when the menu closes.
 *
 * `menuItem` is null for no subject and for one that may not go to a story:
 * a draft or held track, a release read as a preview or not yet published,
 * a playlist that is not public, and a lyric line on such a track or one
 * the lyric card would not show (warned, withheld, hidden by the member's
 * explicit setting, missing).
 */
export function useStudioStoryShare(
  subject: StudioStorySubject | null,
): StoryShare {
  const { t, language } = useTranslation();
  const formatters = useFormat();
  const hideExplicit = useStudioHideExplicit();
  const plan = studioStoryPlanOf(
    subject,
    { t, formatDate: (value) => formatters.date(value) },
    hideExplicit,
  );
  const linkToCopy = plan?.linkToCopy ?? "";
  const title = plan?.title ?? "";
  return useStoryShare({
    cacheKey: plan
      ? `studio-story:${plan.keyPart}:${language}:${printedContentHash(plan.content)}`
      : null,
    render: () =>
      plan
        ? renderStudioStoryBlob(plan.content)
        : Promise.reject(
            new Error("This Studio page is not open for a story image"),
          ),
    fileNameStem: fileNameStemOf(title, subject?.kind ?? "track"),
    subjectTitle: title,
    linkToCopy,
    menuLabel: t("studio:share.story.menuItem"),
    copy: {
      title: t("studio:share.story.previewTitle"),
      sub: t("studio:share.story.previewSub"),
      subWhenDownloadOnly: t("studio:share.story.previewSubDownload"),
      alt: t("studio:share.story.previewAlt", { title }),
      making: t("studio:share.story.making"),
      ready: t("studio:share.story.ready"),
      linkCopiedShared: t("studio:share.story.linkCopiedShared"),
      downloadedLinkCopied: t("studio:share.story.downloadedLinkCopied"),
      linkCopyFailed: t("studio:share.story.linkCopyFailed", {
        url: linkToCopy,
      }),
      renderFailed: t("studio:share.story.renderFailed"),
    },
  });
}
