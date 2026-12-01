import { useLayoutEffect, type CSSProperties, type RefObject } from "react";

/** Engines with `field-sizing: content` grow the textarea in CSS alone. */
const hasFieldSizing =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("field-sizing", "content");

/**
 * Grows a textarea with its text. The stylesheet sets `field-sizing: content`;
 * an engine without it gets the height measured from `scrollHeight` after
 * every change, so the box never shows a scrollbar or a spare empty line.
 */
export function useAutoGrowTextarea(
  textareaRef: RefObject<HTMLTextAreaElement | null>,
  value: string,
): void {
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (textarea === null || hasFieldSizing) return;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [textareaRef, value]);
}

/**
 * The type styles of the text an inline editor replaces, read from the page
 * as rendered. A homepage line often carries its look on its own element (a
 * role line's `<p>`) and the textarea sits beside that element, so it takes
 * these as inline styles and keeps the line's exact face, size and colour.
 * The block margins, measure and wrapping come along, so the swap to the
 * textarea moves nothing around it.
 */
export function readTypeStyle(source: Element): CSSProperties {
  const computed = window.getComputedStyle(source);
  const textWrap = computed.getPropertyValue("text-wrap");
  return {
    marginBlockStart: computed.marginBlockStart,
    marginBlockEnd: computed.marginBlockEnd,
    maxWidth: computed.maxWidth,
    textWrap: textWrap === "" ? undefined : textWrap,
    fontFamily: computed.fontFamily,
    fontSize: computed.fontSize,
    fontStyle: computed.fontStyle,
    fontWeight: computed.fontWeight,
    fontVariationSettings: computed.fontVariationSettings,
    lineHeight: computed.lineHeight,
    letterSpacing: computed.letterSpacing,
    textTransform: computed.textTransform,
    textAlign: computed.textAlign as CSSProperties["textAlign"],
    color: computed.color,
  };
}

/** The textarea's 2px block padding, paid back from the line's own margins. */
const EDIT_INSET_BLOCK = "2px";
/** Both inline paddings together, added back to a line's measure. */
const EDIT_INSET_INLINE_TOTAL = "8px";

/**
 * The line's type style for the editing field: its block margins shrink by
 * the field's padding and its measure grows by it, so the text inside the
 * padded field sits exactly where the line drew it.
 */
export function editFieldStyle(typeStyle: CSSProperties): CSSProperties {
  const {
    marginBlockStart = "0px",
    marginBlockEnd = "0px",
    maxWidth,
  } = typeStyle;
  return {
    ...typeStyle,
    marginBlockStart: `calc(${String(marginBlockStart)} - ${EDIT_INSET_BLOCK})`,
    marginBlockEnd: `calc(${String(marginBlockEnd)} - ${EDIT_INSET_BLOCK})`,
    maxWidth:
      maxWidth === undefined || maxWidth === "none"
        ? undefined
        : `calc(${String(maxWidth)} + ${EDIT_INSET_INLINE_TOTAL})`,
  };
}
