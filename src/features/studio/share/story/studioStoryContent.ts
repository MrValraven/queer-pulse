import type { ImageSlotTint } from "../../../../shared/components/ui/ImageSlot";
import type { TFunction } from "../../../../shared/i18n/types";
import type {
  StudioPlaylistCardView,
  StudioReleaseCardView,
  StudioReleaseView,
  StudioTrackView,
} from "../../api/studio.adapters";
import type { StudioReleaseType } from "../../api/studio.types";
import { studioLyricCredit, studioLyricLineOf } from "../studioShareLyricModel";

/** Everything a Studio story prints, already translated. The track, release
 *  and playlist stories share one template; the lyric story has its own. */
export type StudioStoryContent =
  | {
      kind: "track" | "release" | "playlist";
      title: string;
      /** The artist or curator name, exactly as the page shows it. Empty
       *  when it repeats the title (a show named like its host). */
      byline: string;
      kindLine: string;
      /** Four covers draw the playlist mosaic; else the first is drawn. */
      coverUrls: string[];
      tint: ImageSlotTint | null;
      displayUrl: string;
    }
  | {
      kind: "lyric";
      line: string;
      trackTitle: string;
      byline: string;
      coverUrl: string | null;
      tint: ImageSlotTint | null;
      displayUrl: string;
    };

export interface StudioStoryOptions {
  t: TFunction;
  /** The link as printed on the image, from the caller's link builder. */
  displayUrl: string;
  /** A date in the reader's language (`useFormat().date`). */
  formatDate: (value: Date) => string;
}

export interface StudioLyricStoryOptions extends Pick<
  StudioStoryOptions,
  "t" | "displayUrl"
> {
  hideExplicit: boolean;
}

/** The byline, or "" when it only repeats the title: a show whose host
 *  persona carries the show's own name prints its name once. */
export function studioStoryBylineOf(byline: string, title: string): string {
  const isRepeat =
    byline.trim().toLocaleLowerCase() === title.trim().toLocaleLowerCase();
  return isRepeat ? "" : byline;
}

/** Commas, semicolons and colons a lyric line trails into its next line,
 *  with any space after them. Stops, "!", "?" and "…" stay. */
const TRAILING_LYRIC_JOINERS = /[\s,;:]+$/u;

/** A lyric line as the story prints it, standing alone: without the comma,
 *  semicolon or colon that led into the next line. A line made only of
 *  those characters stays as written. */
export function printedLyricLine(text: string): string {
  const trimmed = text.replace(TRAILING_LYRIC_JOINERS, "");
  return trimmed === "" ? text : trimmed;
}

/** The kind line key with the year in it, by release type. */
const KIND_WITH_YEAR_KEY: Readonly<Record<StudioReleaseType, string>> = {
  album: "studio:share.story.kind.album",
  ep: "studio:share.story.kind.ep",
  single: "studio:share.story.kind.single",
  mix: "studio:share.story.kind.mix",
  podcast: "studio:share.story.kind.podcast",
  edit: "studio:share.story.kind.edit",
  lip_sync: "studio:share.story.kind.lip_sync",
};

/** Types with more than one track print the count after the year. */
const COUNTED_TYPES: ReadonlySet<StudioReleaseType> = new Set([
  "album",
  "ep",
  "mix",
  "podcast",
]);

/** "Album · 2026 · 12 tracks", "Single · 2026", "Podcast · 8 episodes". A
 *  release with no date prints its type label alone. */
export function studioReleaseKindLine(
  release: StudioReleaseCardView,
  t: TFunction,
): string {
  const typePart = release.releaseYear
    ? t(KIND_WITH_YEAR_KEY[release.type], { year: release.releaseYear })
    : t(release.typeLabelKey);
  if (!COUNTED_TYPES.has(release.type)) return typePart;
  const countKey = release.isShow
    ? "studio:share.story.episodeCount"
    : "studio:share.story.trackCount";
  return [typePart, t(countKey, { count: release.trackCount })].join(" · ");
}

/** The date an episode prints, or null. Only an episode whose host carries
 *  the show's own name gets one, since that host's byline already names the
 *  show; null too for no date or an unreadable one. */
function episodeDateOf(track: StudioTrackView): Date | null {
  if (!track.release.isShow || !track.publishedAt) return null;
  const { artist, title: showTitle } = track.release;
  if (studioStoryBylineOf(artist.name, showTitle) !== "") return null;
  const publishedAt = new Date(track.publishedAt);
  return Number.isNaN(publishedAt.getTime()) ? null : publishedAt;
}

/** An episode whose host carries the show's own name prints the day it
 *  went live ("Episode · 12 March 2026"); any other episode names its show.
 *  A track of a single prints the single's kind line; any other track names
 *  its release. */
function studioTrackKindLine(
  track: StudioTrackView,
  { t, formatDate }: Pick<StudioStoryOptions, "t" | "formatDate">,
): string {
  const episodeDate = episodeDateOf(track);
  if (episodeDate) {
    return t("studio:share.story.episodeOn", { date: formatDate(episodeDate) });
  }
  if (track.release.type === "single") {
    return studioReleaseKindLine(track.release, t);
  }
  const key = track.release.isShow
    ? "studio:share.story.episodeFrom"
    : "studio:share.story.trackFrom";
  return t(key, { release: track.release.title });
}

const coverUrlsOf = (coverUrl: string | null) => (coverUrl ? [coverUrl] : []);

export function studioTrackStory(
  track: StudioTrackView,
  { t, displayUrl, formatDate }: StudioStoryOptions,
): StudioStoryContent {
  return {
    kind: "track",
    title: track.title,
    byline: studioStoryBylineOf(track.release.artist.name, track.title),
    kindLine: studioTrackKindLine(track, { t, formatDate }),
    coverUrls: coverUrlsOf(track.release.coverUrl),
    tint: track.release.tint,
    displayUrl,
  };
}

export function studioReleaseStory(
  release: StudioReleaseCardView,
  { t, displayUrl }: StudioStoryOptions,
): StudioStoryContent {
  return {
    kind: "release",
    title: release.title,
    byline: studioStoryBylineOf(release.artist.name, release.title),
    kindLine: studioReleaseKindLine(release, t),
    coverUrls: coverUrlsOf(release.coverUrl),
    tint: release.tint,
    displayUrl,
  };
}

export function studioPlaylistStory(
  playlist: StudioPlaylistCardView,
  { t, displayUrl }: StudioStoryOptions,
): StudioStoryContent {
  return {
    kind: "playlist",
    title: playlist.name,
    byline: studioStoryBylineOf(playlist.credit.name, playlist.name),
    kindLine: t("studio:share.story.playlist", { count: playlist.trackCount }),
    coverUrls: [...playlist.coverUrls],
    tint: playlist.tint,
    displayUrl,
  };
}

/** The lyric story, only for a line the lyric card shows. Warned, withheld,
 *  hidden and missing lines get no story, so this returns null for them. */
export function studioLyricStory(
  track: StudioTrackView,
  lineIndex: number | undefined,
  { displayUrl, hideExplicit }: StudioLyricStoryOptions,
): StudioStoryContent | null {
  const lyricLine = studioLyricLineOf(track, lineIndex, hideExplicit);
  if (lyricLine.state !== "shown" || lyricLine.text === null) return null;
  return {
    kind: "lyric",
    line: printedLyricLine(lyricLine.text),
    trackTitle: track.title,
    byline: studioLyricCredit(track),
    coverUrl: track.release.coverUrl,
    tint: track.release.tint,
    displayUrl,
  };
}

/** A track story needs a live track on a published release: a release
 *  with a publish date, still up, and a track that is neither held by a
 *  claim nor a draft episode. */
export function isTrackStoryShareable(track: StudioTrackView): boolean {
  return (
    track.release.publishedAt !== null &&
    track.isReleaseWithdrawn !== true &&
    track.isWithheld !== true &&
    track.isDraft !== true
  );
}

/** A release story needs a published release read on its public page. */
export function isReleaseStoryShareable(
  release: Pick<StudioReleaseView, "status" | "isPreview">,
): boolean {
  return release.status === "published" && !release.isPreview;
}

/** A playlist story needs a public playlist. */
export function isPlaylistStoryShareable(
  playlist: Pick<StudioPlaylistCardView, "isPublic">,
): boolean {
  return playlist.isPublic;
}
