import { isStudioLinkBoundary } from "../../studio/share/studioLinkTarget";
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

/** The character a server-cut summary ends with (the feed's `truncate`). */
const ELLIPSIS = "…";

/** How a Cinema link candidate starts (the link grammar's URL starts). */
const LINK_STARTS: readonly string[] = ["https://", "http://", "/cinema/"];

/** A cut that stops inside a URL start counts once this much of it shows
 *  (`http`, `/cin`), so a short word like `/c` stays as written. */
const MIN_CUT_PREFIX_LENGTH = 4;

/** Openers a link may sit right after, dropped with a cut link. */
const TRAILING_OPENERS = /[([{<«'"]+$/u;

/** A markdown link the cut ran through: `[label](` and any URL characters. */
const CUT_MARKDOWN_LINK = /(\s*)\[([^\]\n]*)\]\([^\s)]*$/u;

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

/** True when a cut piece is a URL start, or enough of one to read as the
 *  cut link (`https:/`, `/cine`). */
function isCutLinkStart(piece: string): boolean {
  const loweredPiece = piece.toLowerCase();
  return LINK_STARTS.some(
    (linkStart) =>
      loweredPiece.startsWith(linkStart) ||
      (loweredPiece.length >= MIN_CUT_PREFIX_LENGTH &&
        linkStart.startsWith(loweredPiece)),
  );
}

/** Where a cut link starts inside the summary's last word, at a grammar
 *  boundary, or -1. */
function cutLinkStartIn(word: string): number {
  for (let position = 0; position < word.length; position += 1) {
    const isAtBoundary =
      position === 0 || isStudioLinkBoundary(word.charAt(position - 1));
    if (isAtBoundary && isCutLinkStart(word.slice(position))) return position;
  }
  return -1;
}

/** The kept words, with the ellipsis that says the summary goes on. */
function withEllipsis(keptText: string): string {
  const trimmedText = keptText.trimEnd();
  return LEFTOVER_ONLY.test(trimmedText) ? "" : `${trimmedText}${ELLIPSIS}`;
}

/** A cut summary without the URL the cut ran through, so no partial slug
 *  shows. A markdown link the cut ran through keeps its label as plain
 *  words. */
function withoutCutLinkTail(summary: string): string {
  const uncutText = summary.slice(0, -ELLIPSIS.length);
  const markdownTail = CUT_MARKDOWN_LINK.exec(uncutText);
  if (markdownTail) {
    const leadingSpace = markdownTail[1] ?? "";
    const label = markdownTail[2] ?? "";
    return withEllipsis(
      `${uncutText.slice(0, markdownTail.index)}${leadingSpace}${label}`,
    );
  }
  const lastWordStart = uncutText.search(/\S*$/u);
  const lastWord = uncutText.slice(lastWordStart);
  const linkStart = cutLinkStartIn(lastWord);
  if (linkStart === -1) return summary;
  const keptWord = lastWord.slice(0, linkStart).replace(TRAILING_OPENERS, "");
  return withEllipsis(`${uncutText.slice(0, lastWordStart)}${keptWord}`);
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
    visibleText: summary.endsWith(ELLIPSIS)
      ? withoutCutLinkTail(normalizedSummary)
      : summary,
  };
}
