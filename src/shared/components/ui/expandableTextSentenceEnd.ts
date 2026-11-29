/**
 * Sentence-end detection for `ExpandableText` in `clampMode="lines"`.
 *
 * `-webkit-line-clamp` appends its own "…" to the last visible line. When that
 * line already closes a sentence ("...my ears.") the reader sees "ears.…", four
 * dots in a row. The component asks `syncEndsSentenceMarker` after every
 * measure; when the last visible character ends a sentence the block gets
 * `data-ends-sentence`, and the stylesheet swaps the ellipsis clamp for the
 * plain height clip on that block alone. The Read more toggle underneath stays
 * the cue that more text follows.
 */

/** The attribute the stylesheet keys the ellipsis-free clamp on. */
export const ENDS_SENTENCE_ATTRIBUTE = "data-ends-sentence";

/** Punctuation that closes a sentence, including the CJK full-width forms. */
const SENTENCE_TERMINALS = new Set([
  ".",
  "!",
  "?",
  "…", // horizontal ellipsis
  "‽", // interrobang
  "。", // ideographic full stop
  "！", // full-width exclamation mark
  "？", // full-width question mark
]);

/** Marks that may follow the terminal and still end the sentence: straight and
 *  curly quotes (the German closing quote is the curly opening glyph), the
 *  Portuguese and French guillemets, and closing brackets. */
const CLOSING_MARKS = new Set([
  '"',
  "'",
  "”", // right double quotation mark
  "’", // right single quotation mark
  "“", // left double quotation mark, the German closer
  "‘", // left single quotation mark, the German single closer
  "»", // right guillemet
  // Single right guillemet, built from its code point: the source lint bans
  // the literal glyph because the app once used it as an arrow icon, and here
  // it is only matched in what a member typed.
  String.fromCodePoint(0x203a),
  ")",
  "]",
  "}",
  "）", // full-width right parenthesis
  "」", // right corner bracket
  "』", // right white corner bracket
]);

const WHITESPACE_PATTERN = /\s/;

function isWhitespace(character: string) {
  return WHITESPACE_PATTERN.test(character);
}

/**
 * Whether the text visibly stops at the end of a sentence when
 * `lastVisibleIndex` is the last character the reader can see.
 *
 * Walks back over closing quotes and brackets (and the no-break space French
 * sets before "»") to the punctuation underneath. The character right after
 * the cut has to be whitespace or the end of the text: `overflow-wrap:
 * anywhere` can break a pasted URL straight after its dot, and that dot ends
 * no sentence.
 */
export function endsSentenceAt(text: string, lastVisibleIndex: number) {
  if (lastVisibleIndex < 0 || lastVisibleIndex >= text.length) return false;
  const nextCharacter = text.charAt(lastVisibleIndex + 1);
  if (nextCharacter !== "" && !isWhitespace(nextCharacter)) return false;

  let cursor = lastVisibleIndex;
  while (
    cursor >= 0 &&
    (CLOSING_MARKS.has(text.charAt(cursor)) ||
      isWhitespace(text.charAt(cursor)))
  ) {
    cursor -= 1;
  }
  return cursor >= 0 && SENTENCE_TERMINALS.has(text.charAt(cursor));
}

interface VisibleTextEnd {
  /** Every text node under the block, joined in document order. */
  text: string;
  /** Index into `text` of the last non-whitespace character inside the box. */
  lastVisibleIndex: number;
}

/**
 * The last character the clamped block still shows, or `null` where the
 * environment lays nothing out (jsdom has no Range rects and reports a
 * zero-height box), in which case the browser ellipsis stays.
 *
 * Both clamps keep the clipped lines in layout below the box, so a
 * character's rect says which line it sits on. A character counts as visible
 * when the vertical middle of its rect is inside the box, which tolerates a
 * line box a pixel taller than its neighbours. Lines only ever run downward in
 * document order, so the visible characters form one prefix of the text and a
 * binary search over the non-whitespace positions finds its end in about a
 * dozen rect reads, however long the bio is.
 */
function findVisibleTextEnd(node: HTMLElement): VisibleTextEnd | null {
  if (typeof document.createRange !== "function") return null;
  const range = document.createRange();
  if (typeof range.getBoundingClientRect !== "function") return null;
  const box = node.getBoundingClientRect();
  if (box.height === 0) return null;
  const visibleBottom = box.top + node.clientTop + node.clientHeight;

  const textSegments: { textNode: Text; start: number }[] = [];
  let text = "";
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  for (let current = walker.nextNode(); current; current = walker.nextNode()) {
    const textNode = current as Text;
    textSegments.push({ textNode, start: text.length });
    text += textNode.data;
  }

  const glyphIndexes: number[] = [];
  for (let index = 0; index < text.length; index += 1) {
    if (!isWhitespace(text.charAt(index))) glyphIndexes.push(index);
  }
  if (glyphIndexes.length === 0) return null;

  const isCharacterVisible = (textIndex: number) => {
    const segment = textSegments.findLast(
      (candidate) => candidate.start <= textIndex,
    );
    if (!segment) return false;
    const offset = textIndex - segment.start;
    range.setStart(segment.textNode, offset);
    range.setEnd(segment.textNode, offset + 1);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    return (rect.top + rect.bottom) / 2 <= visibleBottom;
  };

  let low = 0;
  let high = glyphIndexes.length - 1;
  let lastVisibleGlyph = -1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const glyphIndex = glyphIndexes[middle];
    if (glyphIndex !== undefined && isCharacterVisible(glyphIndex)) {
      lastVisibleGlyph = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  const lastVisibleIndex = glyphIndexes[lastVisibleGlyph];
  if (lastVisibleIndex === undefined) return null;
  return { text, lastVisibleIndex };
}

/**
 * Adds or removes `data-ends-sentence` on a collapsed block.
 *
 * `isEligible` is true only for a clamped, overflowing block in lines mode;
 * everywhere else the marker comes off. The decision is always read from the
 * ellipsis geometry: a block that already carries the marker drops it for the
 * duration of the reads and gets it back in the same synchronous step, so
 * nothing is painted in between and both clamps always reach the same answer.
 * That keeps the marker from flipping the layout back and forth under its own
 * ResizeObserver. The attribute is written straight to the DOM, so no React
 * render is involved either way.
 */
export function syncEndsSentenceMarker(node: HTMLElement, isEligible: boolean) {
  const hadMarker = node.hasAttribute(ENDS_SENTENCE_ATTRIBUTE);
  if (hadMarker) node.removeAttribute(ENDS_SENTENCE_ATTRIBUTE);
  if (!isEligible) return;

  const visibleTextEnd = findVisibleTextEnd(node);
  const shouldMark =
    visibleTextEnd !== null &&
    endsSentenceAt(visibleTextEnd.text, visibleTextEnd.lastVisibleIndex);
  if (shouldMark) node.setAttribute(ENDS_SENTENCE_ATTRIBUTE, "");
}
