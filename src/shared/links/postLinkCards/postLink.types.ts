import type {
  CinemaLinkMatch,
  CinemaLinkTarget,
} from "../../../features/cinema/share/cinemaLinkTarget";
import type {
  StudioLinkMatch,
  StudioLinkTarget,
} from "../../../features/studio/share/studioLinkTarget";

/** A Studio track, release, playlist, lyric or milestone link: its card. */
export interface StudioPostLink {
  kind: "studio";
  target: StudioLinkTarget;
}

/** A Cinema film link: its card, which also shows the link as written. */
export interface CinemaPostLink {
  kind: "cinema";
  target: CinemaLinkTarget;
  /** The link as written (or the server's path for a summary). */
  url: string;
}

/** A link that becomes a card under a post's words, one variant per kind. */
export type PostLink = StudioPostLink | CinemaPostLink;

/** Every kind of link a post can carry as a card. */
export type PostLinkKind = PostLink["kind"];

/** A link found in free text, with the grammar's own match (chat reads the
 *  matched URL and takes the link out of the caption with it). */
export type PostLinkMatch =
  | { kind: "studio"; match: StudioLinkMatch }
  | { kind: "cinema"; match: CinemaLinkMatch };

/** One kind's reading of a text: its first link and the words without it. */
export interface PostLinkSplitOfKind<Kind extends PostLinkKind> {
  link: Extract<PostLink, { kind: Kind }> | null;
  visibleText: string;
}

/**
 * One link kind at the seam: its grammar, its own-URL test and its card
 * label. Each kind keeps its own text rules behind `split` (Studio keeps a
 * markdown link whole on a markdown surface; Cinema always collapses one to
 * its label).
 */
export interface PostLinkAdapter<Kind extends PostLinkKind> {
  kind: Kind;
  /** The first link of this kind in a whole text, and the text without it.
   *  Text with no such link comes back as given. */
  split(text: string, isMarkdown: boolean): PostLinkSplitOfKind<Kind>;
  /** The same for a summary the server cut, with the server's path of the
   *  first link of this kind in the full body: null for none, undefined from
   *  an older backend (the summary is read itself). */
  splitSummary(
    summary: string,
    serverPath: string | null | undefined,
  ): PostLinkSplitOfKind<Kind>;
  /** The first link of this kind in free text, as the grammar matched it. */
  find(text: string): Extract<PostLinkMatch, { kind: Kind }> | null;
  /** The card one URL becomes, or null for anything else. */
  linkForUrl(url: string): Extract<PostLink, { kind: Kind }> | null;
  /** Whether `href` points anywhere in this kind's area on this deployment,
   *  card or no card (such a link is never unfurled). */
  isOwnUrl(href: string): boolean;
  /** The i18n key of the card's label ("Studio release", "Film"). */
  labelKey(link: Extract<PostLink, { kind: Kind }>): string;
}
