import {
  SUMMARY_ELLIPSIS,
  withoutCutLinkTail,
} from "../../../shared/links/cutLinkTail";
import {
  findCinemaLink,
  parseCinemaLink,
  textWithoutCinemaLink,
  type CinemaLinkMatch,
  type CinemaLinkTarget,
} from "./cinemaLinkTarget";

/** What a post surface renders from its text: the card's target and the
 *  words a reader sees. One card per post, the first Cinema link. */
export interface CinemaPostText {
  /** The first Cinema link in the text, or null when it holds none. */
  target: CinemaLinkTarget | null;
  /** The link as matched (or the backend's path for a summary), null with no
   *  target. */
  url: string | null;
  /** The text with that link taken out. A markdown link around it collapses
   *  to its label. */
  visibleText: string;
}

/** How the surface shows the words. Both readings collapse a markdown link to
 *  its label, so a reader never sees `[label](url)` as written. */
export interface CinemaPostTextOptions {
  isMarkdown?: boolean;
}

/** How a Cinema link candidate starts (the link grammar's URL starts). */
const LINK_STARTS: readonly string[] = ["https://", "http://", "/cinema/"];

/** Brackets, punctuation and spaces only (the note-text leftover rule). */
const LEFTOVER_ONLY = /^[\s.,;:!?()[\]{}<>«»'"]*$/u;

function withLineFeeds(text: string): string {
  return text.replace(/\r\n/g, "\n");
}

/** Where the `[` of `[label](url)` sits when the link is its target, or -1. */
function markdownLinkStart(text: string, urlIndex: number): number {
  if (urlIndex < 2 || text.slice(urlIndex - 2, urlIndex) !== "](") return -1;
  const labelStart = text.lastIndexOf("[", urlIndex - 2);
  if (labelStart === -1) return -1;
  const label = text.slice(labelStart + 1, urlIndex - 2);
  return label.includes("]") || label.includes("\n") ? -1 : labelStart;
}

/** The text with a markdown link collapsed to its label, so no empty
 *  `[label]()` is left behind, also while its closing `)` is unwritten. */
function withMarkdownLinkCollapsed(
  text: string,
  match: CinemaLinkMatch,
  labelStart: number,
): string {
  const label = text.slice(labelStart + 1, match.index - 2);
  const urlEnd = match.index + match.url.length;
  // The closing `)` belongs to the link only inside the URL's own run.
  const runRest = /^\S*/u.exec(text.slice(urlEnd))?.[0] ?? "";
  const parenOffset = runRest.indexOf(")");
  const linkEnd = parenOffset === -1 ? urlEnd : urlEnd + parenOffset + 1;
  const collapsedText =
    `${text.slice(0, labelStart)}${label}${text.slice(linkEnd)}`.trim();
  return LEFTOVER_ONLY.test(collapsedText) ? "" : collapsedText;
}

/** The words around a found link: a markdown link collapses to its label, a
 *  bare link goes through the note-text removal rule. */
function visibleTextAround(text: string, match: CinemaLinkMatch): string {
  const labelStart = markdownLinkStart(text, match.index);
  return labelStart === -1
    ? textWithoutCinemaLink(text, match)
    : withMarkdownLinkCollapsed(text, match, labelStart);
}

/** A whole post, reply or draft: the card and the words without its URL. */
export function splitCinemaPostText(
  text: string,
  _options: CinemaPostTextOptions = {},
): CinemaPostText {
  const normalizedText = withLineFeeds(text);
  const match = findCinemaLink(normalizedText);
  if (!match) return { target: null, url: null, visibleText: text };
  return {
    target: match.target,
    url: match.url,
    visibleText: visibleTextAround(normalizedText, match),
  };
}

/**
 * A summary the server cut short (the feed's 220 characters). `cinemaLink`
 * is the backend's path of the first Cinema link in the full body: null when
 * there is none or the body was blanked, undefined from an older backend,
 * which falls back to reading the summary itself. A link is taken out of the
 * summary only when it is the card's own target.
 */
export function splitCinemaSummaryText(
  summary: string,
  cinemaLink: string | null | undefined,
): CinemaPostText {
  if (cinemaLink === undefined) return splitCinemaPostText(summary);
  const target = cinemaLink === null ? null : parseCinemaLink(cinemaLink);
  if (!target) return { target: null, url: null, visibleText: summary };
  const normalizedSummary = withLineFeeds(summary);
  const match = findCinemaLink(normalizedSummary);
  if (match) {
    return {
      target,
      url: cinemaLink,
      visibleText:
        match.target.slug === target.slug
          ? visibleTextAround(normalizedSummary, match)
          : summary,
    };
  }
  return {
    target,
    url: cinemaLink,
    visibleText: summary.endsWith(SUMMARY_ELLIPSIS)
      ? withoutCutLinkTail(normalizedSummary, LINK_STARTS)
      : summary,
  };
}
