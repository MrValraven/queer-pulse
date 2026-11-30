import {
  useId,
  useRef,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react";
import { Collapse } from "../../../shared/components/ui";
import type { SubprofileItemView } from "../api/subprofiles.adapters";
import { PoemReaderFolioBar } from "./PoemReaderFolioBar";
import { PoemReaderFolioContent } from "./PoemReaderFolioContent";
import { PoemReaderFolioContents } from "./PoemReaderFolioContents";
import { usePoemReaderFolioVersions } from "./PoemReaderFolioVersions";
import { PoemReaderPager } from "./PoemReaderPager";
import { poemToPlainText } from "./poemModel";
import { useIsScrolledOutOfView } from "./useIsScrolledOutOfView";
import { usePoemTextSize } from "./usePoemTextSize";
import styles from "./PoemReaderModal.module.css";

export interface PoemReaderFolioPaneProps {
  item: SubprofileItemView;
  authorName: string;
  poems: SubprofileItemView[];
  poemIndex: number;
  onGoTo: (index: number) => void;
  shareUrl: string | null;
  onClose: () => void;
  /** True when the poem belongs to a collection of two or more. */
  hasContents: boolean;
  /** The scrolling poem, owned by the dialog for its swipe and scroll reset. */
  scrollerRef: RefObject<HTMLDivElement | null>;
  /** Whether the narrow-screen "All poems" list is open, owned by the dialog
   *  so Escape can fold it before closing the reader. */
  isContentsOpen: boolean;
  onContentsOpenChange: Dispatch<SetStateAction<boolean>>;
  /** The "All poems" toggle, focused again when the list folds. */
  contentsToggleRef: RefObject<HTMLButtonElement | null>;
}

/**
 * The reading pane: the pinned bar, the narrow-screen contents panel that
 * folds open under it, and the scrolling poem with the pager at its foot.
 */
export function PoemReaderFolioPane({
  item,
  authorName,
  poems,
  poemIndex,
  onGoTo,
  shareUrl,
  onClose,
  hasContents,
  scrollerRef,
  isContentsOpen,
  onContentsOpenChange,
  contentsToggleRef,
}: PoemReaderFolioPaneProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentsPanelId = useId();
  const [isScrolled, setIsScrolled] = useState(false);
  const textSize = usePoemTextSize();
  const versionState = usePoemReaderFolioVersions(item);
  const isTitleScrolledAway = useIsScrolledOutOfView(
    titleRef,
    scrollerRef,
    item.id,
  );
  // The description stands in for the original only, matching the verse.
  const poemPlainText =
    poemToPlainText(versionState.activeVersion.blocks) ||
    (versionState.activeIndex === 0 ? item.description : "") ||
    "";

  // Picking from the narrow-screen panel folds it away. Focus goes back to
  // the toggle first, since the picked entry is on its way out.
  function pickFromPanel(index: number) {
    contentsToggleRef.current?.focus();
    onContentsOpenChange(false);
    onGoTo(index);
  }

  return (
    <div className={styles.pane}>
      <PoemReaderFolioBar
        title={item.title}
        isTitleShown={isTitleScrolledAway}
        isScrolled={isScrolled}
        shareUrl={shareUrl}
        poemPlainText={poemPlainText}
        onClose={onClose}
        textSize={textSize}
        contentsToggle={
          hasContents
            ? {
                isOpen: isContentsOpen,
                panelId: contentsPanelId,
                onToggle: () => onContentsOpenChange((isOpen) => !isOpen),
                toggleRef: contentsToggleRef,
              }
            : null
        }
      />
      {hasContents && (
        <div id={contentsPanelId} className={styles.contentsSlot}>
          <Collapse isOpen={isContentsOpen} className={styles.contentsFold}>
            <PoemReaderFolioContents
              className={styles.contentsPanel}
              poems={poems}
              poemIndex={poemIndex}
              authorName={authorName}
              onPick={pickFromPanel}
              isOpen={isContentsOpen}
            />
          </Collapse>
        </div>
      )}
      <div
        ref={scrollerRef}
        className={styles.scroller}
        onScroll={(event) => setIsScrolled(event.currentTarget.scrollTop > 0)}
      >
        <div className={styles.column}>
          <div key={item.id} className={styles.poemFade}>
            <PoemReaderFolioContent
              item={item}
              authorName={authorName}
              hasContentsRail={hasContents}
              versionState={versionState}
              textScale={textSize.scale}
              titleRef={titleRef}
            />
          </div>
          <PoemReaderPager
            poems={poems}
            poemIndex={poemIndex}
            onGoTo={onGoTo}
            className={styles.pager}
          />
        </div>
      </div>
    </div>
  );
}
