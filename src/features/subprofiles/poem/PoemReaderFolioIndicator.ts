import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

export interface PoemReaderFolioIndicatorBox {
  top: number;
  height: number;
}

const CURRENT_ENTRY_SELECTOR = '[aria-current="true"]';

/** Where the current entry sits inside the list wrapper, or null while the
 *  wrapper is hidden (a contents list kept in the DOM under `display: none`). */
function measureCurrentEntry(
  wrapper: HTMLElement,
): PoemReaderFolioIndicatorBox | null {
  const currentEntry = wrapper.querySelector<HTMLElement>(
    CURRENT_ENTRY_SELECTOR,
  );
  if (!currentEntry || wrapper.offsetHeight === 0) return null;
  const wrapperBox = wrapper.getBoundingClientRect();
  const entryBox = currentEntry.getBoundingClientRect();
  return { top: entryBox.top - wrapperBox.top, height: entryBox.height };
}

/** Same box twice, so a resize that changes nothing skips a render. */
function isSameBox(
  first: PoemReaderFolioIndicatorBox | null,
  second: PoemReaderFolioIndicatorBox | null,
): boolean {
  if (first === null || second === null) return first === second;
  return first.top === second.top && first.height === second.height;
}

/**
 * The box of the accent bar that marks the current poem in the contents
 * list. It is measured from the entry carrying `aria-current`, before paint
 * on every move, and again whenever the list changes size (a title that
 * wraps differently, or a hidden list shown at a new width). The CSS slides
 * the bar from box to box.
 */
export function usePoemReaderFolioIndicator(
  wrapperRef: RefObject<HTMLElement | null>,
  poemIndex: number,
): PoemReaderFolioIndicatorBox | null {
  const [indicatorBox, setIndicatorBox] =
    useState<PoemReaderFolioIndicatorBox | null>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const measuredBox = measureCurrentEntry(wrapper);
    setIndicatorBox((previousBox) =>
      isSameBox(previousBox, measuredBox) ? previousBox : measuredBox,
    );
  }, [wrapperRef, poemIndex]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const measuredBox = measureCurrentEntry(wrapper);
      setIndicatorBox((previousBox) =>
        isSameBox(previousBox, measuredBox) ? previousBox : measuredBox,
      );
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [wrapperRef]);

  return indicatorBox;
}
