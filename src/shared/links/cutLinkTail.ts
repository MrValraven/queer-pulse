import { isStudioLinkBoundary } from "../../features/studio/share/studioLinkTarget";

/** The character a server-cut summary ends with (the feed's `truncate`). */
export const SUMMARY_ELLIPSIS = "…";

/** A cut that stops inside a URL start counts once this much of it shows
 *  (`http`, `/stu`, `/cin`), so a short word like `/s` stays as written. */
const MIN_CUT_PREFIX_LENGTH = 4;

/** Openers a link may sit right after, dropped with a cut link. */
const TRAILING_OPENERS = /[([{<«'"]+$/u;

/** A markdown link the cut ran through: `[label](` and any URL characters. */
const CUT_MARKDOWN_LINK = /(\s*)\[([^\]\n]*)\]\([^\s)]*$/u;

/** Brackets, punctuation and spaces only (the note-text leftover rule). */
const LEFTOVER_ONLY = /^[\s.,;:!?()[\]{}<>«»'"]*$/u;

/** True when a cut piece is a URL start, or enough of one to read as the
 *  cut link (`https:/`, `/stud`). */
function isCutLinkStart(piece: string, linkStarts: readonly string[]): boolean {
  const loweredPiece = piece.toLowerCase();
  return linkStarts.some(
    (linkStart) =>
      loweredPiece.startsWith(linkStart) ||
      (loweredPiece.length >= MIN_CUT_PREFIX_LENGTH &&
        linkStart.startsWith(loweredPiece)),
  );
}

/** Where a cut link starts inside the summary's last word, at a grammar
 *  boundary, or -1. */
function cutLinkStartIn(word: string, linkStarts: readonly string[]): number {
  for (let position = 0; position < word.length; position += 1) {
    const isAtBoundary =
      position === 0 || isStudioLinkBoundary(word.charAt(position - 1));
    if (isAtBoundary && isCutLinkStart(word.slice(position), linkStarts)) {
      return position;
    }
  }
  return -1;
}

/** The kept words, with the ellipsis that says the summary goes on. */
function withEllipsis(keptText: string): string {
  const trimmedText = keptText.trimEnd();
  return LEFTOVER_ONLY.test(trimmedText)
    ? ""
    : `${trimmedText}${SUMMARY_ELLIPSIS}`;
}

/**
 * A summary the server cut short (it ends with `SUMMARY_ELLIPSIS`), without
 * the URL the cut ran through, so no partial slug shows. `linkStarts` are the
 * lower-cased URL starts of one link kind's grammar (`https://`, `http://`
 * and the kind's own path, such as `/studio/` or `/cinema/`). A markdown link
 * the cut ran through keeps its label as plain words. A last word that starts
 * no link of the kind comes back as written.
 */
export function withoutCutLinkTail(
  summary: string,
  linkStarts: readonly string[],
): string {
  const uncutText = summary.slice(0, -SUMMARY_ELLIPSIS.length);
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
  const linkStart = cutLinkStartIn(lastWord, linkStarts);
  if (linkStart === -1) return summary;
  const keptWord = lastWord.slice(0, linkStart).replace(TRAILING_OPENERS, "");
  return withEllipsis(`${uncutText.slice(0, lastWordStart)}${keptWord}`);
}
