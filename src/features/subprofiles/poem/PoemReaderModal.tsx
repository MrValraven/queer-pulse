import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useScrollLock } from "../../../shared/hooks";
import { cx } from "../../../shared/lib/cx";
import type { SubprofileItemView } from "../api/subprofiles.adapters";
import type { SkinFamily } from "../subprofile-skins";
import { useLightboxDialog } from "../useLightboxDialog";
import { PoemReaderFolioContents } from "./PoemReaderFolioContents";
import { PoemReaderFolioPane } from "./PoemReaderFolioPane";
import { usePoemReaderSwipe } from "./usePoemReaderSwipe";
import styles from "./PoemReaderModal.module.css";

/** The leave animation's length. MUST match `scrimOut` and `panelOut` in
 *  PoemReaderModal.module.css. */
const CLOSE_LEAVE_MS = 160;

export interface PoemReaderModalProps {
  item: SubprofileItemView;
  /** The persona's display name, the byline under the title. */
  authorName: string;
  /** The persona's skin family. The page skin dresses the reader in its own
   *  ground and ink so opening a poem keeps the page's colours; every other
   *  skin reads on the app's cream and ink. */
  skin: SkinFamily;
  /** Every poem in page order, and where `item` sits in it (-1 when it is
   *  not in the list, which hides Previous/Next). */
  poems: SubprofileItemView[];
  poemIndex: number;
  /** Swap the reader to `poems[index]`. */
  onGoTo: (index: number) => void;
  /** Absolute, deep-linkable URL for this exact poem (persona share URL +
   *  `?poem=<slug>`), copied by the "Copy link" affordance. `null` when the
   *  persona has no public address yet, which drops the affordance rather
   *  than copying a link that resolves nowhere. */
  shareUrl: string | null;
  onClose: () => void;
}

/**
 * The poem reader: the poem on the right and the poet's whole collection as
 * a contents list on the left, like an open book beside its table of
 * contents. Below 900px it becomes a full-screen sheet and the contents open
 * from an "All poems" toggle in the top bar.
 *
 * A portaled modal dialog with the shared focus trap and keys
 * (`useLightboxDialog`). Escape first folds an open "All poems" list and
 * closes the reader on the next press; the arrow keys and a sideways swipe
 * on the poem move between poems, and every move starts the new poem at its
 * title. Closing from inside plays a short leave animation first.
 */
export function PoemReaderModal({
  item,
  authorName,
  skin,
  poems,
  poemIndex,
  onGoTo,
  shareUrl,
  onClose,
}: PoemReaderModalProps) {
  useScrollLock();
  const { reducedMotion: isMotionReduced } = useMotionPrefs();
  const dialogRef = useRef<HTMLDivElement>(null);
  const paneScrollerRef = useRef<HTMLDivElement>(null);
  const contentsToggleRef = useRef<HTMLButtonElement>(null);
  const [isContentsOpen, setIsContentsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const isClosingRef = useRef(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const hasContents = poemIndex >= 0 && poems.length >= 2;

  // Plays the leave animation, then calls the real `onClose`. The wait is
  // timed rather than driven by `animationend` (see `useExitTransition`). A
  // reader who prefers reduced motion closes at once.
  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    if (isMotionReduced) {
      onClose();
      return;
    }
    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(onClose, CLOSE_LEAVE_MS);
  }, [isMotionReduced, onClose]);
  useEffect(
    () => () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    [],
  );

  // Whether the press that began a click landed on the scrim itself. A text
  // selection dragged from the poem out over the scrim ends in a click on
  // the scrim, which must not close the reader.
  const didPressStartOnScrimRef = useRef(false);

  const move = useCallback(
    (delta: number) => {
      if (poemIndex < 0 || isClosingRef.current) return;
      const targetIndex = poemIndex + delta;
      if (targetIndex >= 0 && targetIndex < poems.length) onGoTo(targetIndex);
    },
    [poemIndex, poems.length, onGoTo],
  );
  // Escape folds an open "All poems" list back to its toggle before it
  // closes the reader. The scrim and the close button still close outright.
  const closeOnEscape = useCallback(() => {
    if (isClosingRef.current) return;
    if (isContentsOpen) {
      setIsContentsOpen(false);
      contentsToggleRef.current?.focus();
      return;
    }
    requestClose();
  }, [isContentsOpen, requestClose]);
  useLightboxDialog(dialogRef, { onClose: closeOnEscape, onMove: move });
  // The shared hook focuses the first control on open, here the small "A"
  // of the text size pair. Opening lands on the dialog itself instead, so the
  // poem opens without a focus ring and Tab still reaches every control.
  useEffect(() => {
    dialogRef.current?.focus();
  }, []);
  usePoemReaderSwipe(paneScrollerRef, move);

  // A new poem starts at its title, before the browser paints it.
  useLayoutEffect(() => {
    paneScrollerRef.current?.scrollTo({ top: 0 });
  }, [item.id]);

  // Moving can unmount the focused control (a version tab of the old poem,
  // or Next on reaching the last poem). Hand focus back to the dialog so the
  // focus trap keeps holding it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.contains(document.activeElement)) dialog.focus();
  }, [item.id]);

  return createPortal(
    <div
      className={cx(styles.scrim, isClosing && styles.isClosing)}
      role="presentation"
      onPointerDown={(event) => {
        didPressStartOnScrimRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        const isClickOnScrim = event.target === event.currentTarget;
        if (isClickOnScrim && didPressStartOnScrimRef.current) requestClose();
        didPressStartOnScrimRef.current = false;
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={cx(
          styles.panel,
          hasContents && styles.panelWithRail,
          isClosing && styles.isClosing,
        )}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        data-persona-skin={skin}
      >
        <PoemReaderFolioPane
          item={item}
          authorName={authorName}
          poems={poems}
          poemIndex={poemIndex}
          onGoTo={onGoTo}
          shareUrl={shareUrl}
          onClose={requestClose}
          hasContents={hasContents}
          scrollerRef={paneScrollerRef}
          isContentsOpen={isContentsOpen}
          onContentsOpenChange={setIsContentsOpen}
          contentsToggleRef={contentsToggleRef}
        />
        {/* After the pane in the DOM, so Tab from the dialog reaches the poem
            controls before the long contents list; the grid draws it on the
            left. */}
        {hasContents && (
          <aside className={styles.rail}>
            <PoemReaderFolioContents
              poems={poems}
              poemIndex={poemIndex}
              authorName={authorName}
              onPick={onGoTo}
            />
          </aside>
        )}
      </div>
    </div>,
    document.body,
  );
}
