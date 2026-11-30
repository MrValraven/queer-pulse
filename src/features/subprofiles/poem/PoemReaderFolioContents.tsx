import { useEffect, useId, useRef, type CSSProperties } from "react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import type { SubprofileItemView } from "../api/subprofiles.adapters";
import { usePoemReaderFolioIndicator } from "./PoemReaderFolioIndicator";
import styles from "./PoemReaderFolioContents.module.css";

export interface PoemReaderFolioContentsProps {
  poems: SubprofileItemView[];
  /** Where the open poem sits in `poems`. */
  poemIndex: number;
  authorName: string;
  onPick: (index: number) => void;
  className?: string;
  /** Whether the list is showing. The narrow-screen panel passes its open
   *  state so each opening brings the open poem into view; the wide rail is
   *  always showing and leaves it out. */
  isOpen?: boolean;
}

/** Scrolls `entry` into view inside `scroller` only, the way
 *  `scrollIntoView({ block: "nearest" })` would, without also scrolling the
 *  dialog or the page around it. Returns true when it scrolled, false when
 *  the entry was already in view or the scroller is hidden (no height). */
function scrollEntryIntoView(
  scroller: HTMLElement,
  entry: HTMLElement,
  behavior: ScrollBehavior,
): boolean {
  if (scroller.clientHeight === 0) return false;
  const scrollerBox = scroller.getBoundingClientRect();
  const entryBox = entry.getBoundingClientRect();
  const entryTop = entryBox.top - scrollerBox.top + scroller.scrollTop;
  const entryBottom = entryTop + entryBox.height;
  const visibleBottom = scroller.scrollTop + scroller.clientHeight;
  if (entryTop < scroller.scrollTop) {
    scroller.scrollTo({ top: entryTop, behavior });
    return true;
  }
  if (entryBottom > visibleBottom) {
    scroller.scrollTo({ top: entryBottom - scroller.clientHeight, behavior });
    return true;
  }
  return false;
}

/**
 * The poet's whole collection as a table of contents: a heading naming the
 * poet with the open poem's position under it, then one button per poem.
 * The open poem carries `aria-current` and an accent bar that slides to it
 * on every move. The list is its own scroll box and keeps the open poem in
 * view: at once on open, smoothly after that unless motion is reduced.
 */
export function PoemReaderFolioContents({
  poems,
  poemIndex,
  authorName,
  onPick,
  className,
  isOpen = true,
}: PoemReaderFolioContentsProps) {
  const { t } = useTranslation();
  const { reducedMotion: isMotionReduced } = useMotionPrefs();
  const headingId = useId();
  const scrollerRef = useRef<HTMLElement>(null);
  const listWrapperRef = useRef<HTMLDivElement>(null);
  const hasScrolledOnceRef = useRef(false);
  const indicatorBox = usePoemReaderFolioIndicator(listWrapperRef, poemIndex);

  useEffect(() => {
    // A folded list forgets its last scroll, so the next opening lands on
    // the open poem at once while the panel is still unfolding.
    if (!isOpen) {
      hasScrolledOnceRef.current = false;
      return;
    }
    const scroller = scrollerRef.current;
    const currentEntry = listWrapperRef.current?.querySelector<HTMLElement>(
      '[aria-current="true"]',
    );
    if (!scroller || !currentEntry) return;
    const shouldScrollSmoothly = hasScrolledOnceRef.current && !isMotionReduced;
    const hasScrolled = scrollEntryIntoView(
      scroller,
      currentEntry,
      shouldScrollSmoothly ? "smooth" : "auto",
    );
    // A hidden rail returns without scrolling, so the first real scroll once
    // it shows still lands at once.
    if (hasScrolled) hasScrolledOnceRef.current = true;
  }, [poemIndex, isMotionReduced, isOpen]);

  const indicatorStyle = indicatorBox
    ? ({
        "--indicator-top": `${indicatorBox.top}px`,
        "--indicator-height": `${indicatorBox.height}px`,
      } as CSSProperties)
    : undefined;

  return (
    <nav
      ref={scrollerRef}
      className={cx(styles.contents, className)}
      aria-labelledby={headingId}
    >
      <div className={styles.head}>
        <p id={headingId} className={styles.heading}>
          {t("subprofiles:poem.reader.poemsBy", { name: authorName })}
        </p>
        <p className={styles.position}>
          {t("subprofiles:poem.reader.position", {
            index: poemIndex + 1,
            total: poems.length,
          })}
        </p>
      </div>
      <div ref={listWrapperRef} className={styles.listWrapper}>
        {indicatorBox && (
          <span
            aria-hidden
            className={styles.indicator}
            style={indicatorStyle}
          />
        )}
        <ol className={styles.list}>
          {poems.map((poem, index) => (
            <PoemReaderFolioContentsEntry
              key={poem.id}
              poem={poem}
              isCurrent={index === poemIndex}
              onPick={() => onPick(index)}
            />
          ))}
        </ol>
      </div>
    </nav>
  );
}

interface PoemReaderFolioContentsEntryProps {
  poem: SubprofileItemView;
  isCurrent: boolean;
  onPick: () => void;
}

/** One poem in the contents: its title in serif, its subtitle in italic
 *  under it when it has one. */
function PoemReaderFolioContentsEntry({
  poem,
  isCurrent,
  onPick,
}: PoemReaderFolioContentsEntryProps) {
  return (
    <li className={styles.item}>
      <button
        type="button"
        className={cx(styles.entry, isCurrent && styles.entryCurrent)}
        aria-current={isCurrent ? "true" : undefined}
        onClick={onPick}
      >
        <span className={styles.entryTitle}>{poem.title}</span>
        {poem.subtitle && (
          <span className={styles.entrySubtitle}>{poem.subtitle}</span>
        )}
      </button>
    </li>
  );
}
