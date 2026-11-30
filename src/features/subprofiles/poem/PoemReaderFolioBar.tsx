import type { RefObject } from "react";
import { FiList } from "react-icons/fi";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import { PoemReaderFolioActions } from "./PoemReaderFolioActions";
import { PoemTextSizeControl } from "./PoemTextSizeControl";
import styles from "./PoemReaderFolioBar.module.css";

/** The "All poems" toggle's wiring. Absent when there is no collection to
 *  list (a single poem, or a poem outside the page's list). */
export interface PoemReaderFolioContentsToggleProps {
  isOpen: boolean;
  panelId: string;
  onToggle: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
}

export interface PoemReaderFolioBarProps {
  title: string;
  /** True once the h2 has scrolled away, so the bar carries the title. */
  isTitleShown: boolean;
  /** True once the poem has scrolled at all, which draws the bar's rule. */
  isScrolled: boolean;
  shareUrl: string | null;
  poemPlainText: string;
  onClose: () => void;
  textSize: {
    canDecrease: boolean;
    canIncrease: boolean;
    decrease: () => void;
    increase: () => void;
  };
  contentsToggle: PoemReaderFolioContentsToggleProps | null;
}

/**
 * The reading pane's slim bar, pinned above the scrolling poem. Text size on
 * the leading side (with the "All poems" toggle before it on narrow
 * screens), the title in the centre once the h2 has scrolled away, and the
 * copy and close buttons on the trailing side. The title is a visual echo of
 * the h2, so it is hidden from assistive tech.
 */
export function PoemReaderFolioBar({
  title,
  isTitleShown,
  isScrolled,
  shareUrl,
  poemPlainText,
  onClose,
  textSize,
  contentsToggle,
}: PoemReaderFolioBarProps) {
  return (
    <div className={cx(styles.bar, isScrolled && styles.barScrolled)}>
      <div className={styles.leading}>
        {contentsToggle && (
          <PoemReaderFolioContentsToggle {...contentsToggle} />
        )}
        <PoemTextSizeControl
          canDecrease={textSize.canDecrease}
          canIncrease={textSize.canIncrease}
          onDecrease={textSize.decrease}
          onIncrease={textSize.increase}
        />
      </div>
      <p
        aria-hidden
        className={cx(styles.barTitle, isTitleShown && styles.barTitleShown)}
      >
        {title}
      </p>
      <PoemReaderFolioActions
        title={title}
        shareUrl={shareUrl}
        poemPlainText={poemPlainText}
        onClose={onClose}
      />
    </div>
  );
}

/** Opens and closes the contents panel under the bar on narrow screens,
 *  where the contents rail has no room. Icon only on phones, icon and label
 *  from 600px up. */
function PoemReaderFolioContentsToggle({
  isOpen,
  panelId,
  onToggle,
  toggleRef,
}: PoemReaderFolioContentsToggleProps) {
  const { t } = useTranslation();
  const label = t("subprofiles:poem.reader.allPoems");
  return (
    <button
      ref={toggleRef}
      type="button"
      className={cx(styles.toggle, isOpen && styles.toggleOpen)}
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={panelId}
      aria-label={label}
    >
      <FiList aria-hidden />
      <span aria-hidden className={styles.toggleLabel}>
        {label}
      </span>
    </button>
  );
}
