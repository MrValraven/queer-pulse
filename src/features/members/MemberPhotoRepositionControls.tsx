import { useEffect, useRef, type KeyboardEvent } from "react";
import { FiCheck, FiMove } from "react-icons/fi";
import { useMotionPrefs } from "../../app/providers/motionPrefs";
import { Button, Collapse } from "../../shared/components/ui";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { DirectoryGalleryZoomStrip } from "../marketing/DirectoryGalleryZoomStrip";
import {
  MEMBER_PHOTO_FRAMING_ERROR_KEYS,
  type MemberPhotoFramingError,
} from "./api/memberPhotoFraming.api";
import { resolvePortraitFraming } from "./memberPhotoFraming";
import styles from "./MemberPhotoRepositionControls.module.css";

/** The fold of the entry button and the toolbar: the shared Collapse's own
 *  default timing, passed explicitly so the scroll below waits exactly as
 *  long as the toolbar takes to open. */
const TOOLBAR_FOLD = { duration: 0.28, ease: [0.22, 0.68, 0.16, 1] } as const;

export interface MemberPhotoRepositionControlsProps {
  /** True when the saved photo on the preview can be framed. */
  isRepositionAvailable: boolean;
  /** True while the draft holds a new photo the profile save has not stored yet. */
  hasUnsavedNewPhoto: boolean;
  isEditing: boolean;
  /** True once the photo moved since editing started. */
  isDirty: boolean;
  isSaving: boolean;
  /** The cause of the last failed save, or null. */
  error: MemberPhotoFramingError | null;
  /** The framing on screen, shared with the frame; null is the fixed placement. */
  framing: PhotoFraming | null;
  onFramingChange: (framing: PhotoFraming) => void;
  onStart: () => void;
  onSave: () => void;
  onCancel: () => void;
}

/**
 * Save and Cancel fold away with the toolbar when edit mode ends, which would
 * drop focus to the page body. The "Reposition photo" button mounts again in
 * the same commit, so it takes focus back on that switch. The first render is
 * skipped, so the page never pulls focus on load.
 */
function useFocusEntryOnEditEnd(isEditing: boolean) {
  const entryButtonRef = useRef<HTMLButtonElement>(null);
  const isPreviouslyEditingRef = useRef(isEditing);
  useEffect(() => {
    const isPreviouslyEditing = isPreviouslyEditingRef.current;
    isPreviouslyEditingRef.current = isEditing;
    if (isPreviouslyEditing && !isEditing) entryButtonRef.current?.focus();
  }, [isEditing]);
  return entryButtonRef;
}

/**
 * On desktop the toolbar can open under the profile's sticky save bar. Once
 * the fold has finished, the toolbar scrolls to the nearest edge that shows
 * it whole, and its scroll margin keeps it clear of that bar. Reduced motion
 * jumps at once.
 */
function useScrollToolbarIntoViewOnEditStart(isEditing: boolean) {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPrefs();
  useEffect(() => {
    if (!isEditing) return;
    const timer = window.setTimeout(
      () => {
        toolbarRef.current?.scrollIntoView({
          block: "nearest",
          behavior: reducedMotion ? "auto" : "smooth",
        });
      },
      reducedMotion ? 0 : TOOLBAR_FOLD.duration * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [isEditing, reducedMotion]);
  return toolbarRef;
}

/**
 * A failed save keeps edit mode open, so focus must still sit inside the
 * editor when the error line appears. Save keeps focus through the save (it is
 * only aria-disabled), so this only steps in when focus has fallen to the page
 * body, where the next Escape would discard the whole profile edit, and puts
 * it back on Save.
 */
function useFocusSaveOnError(hasError: boolean) {
  const saveButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!hasError) return;
    const activeElement = document.activeElement;
    if (activeElement === null || activeElement === document.body)
      saveButtonRef.current?.focus({ preventScroll: true });
  }, [hasError]);
  return saveButtonRef;
}

/**
 * The controls under the directory card preview: the "Reposition photo"
 * entry button, a note while a new photo waits for the profile save, and,
 * once editing, a toolbar with the hint, the zoom slider at full width, Cancel,
 * Save position and a line naming why a save failed. Every part folds in and
 * out through `Collapse`. The slider and the frame read and write the same
 * framing, so a zoom from either shows on both.
 *
 * Escape inside the toolbar cancels the framing and stops there, so it never
 * reaches the profile editor's window listener, which would discard the whole
 * profile edit. It is caught on the capture pass, because the zoom strip keeps
 * its own key events from bubbling.
 *
 * While a save runs, Cancel and Save carry aria-disabled, so the focused Save
 * keeps focus and a click does nothing until the save ends.
 */
export function MemberPhotoRepositionControls({
  isRepositionAvailable,
  hasUnsavedNewPhoto,
  isEditing,
  isDirty,
  isSaving,
  error,
  framing,
  onFramingChange,
  onStart,
  onSave,
  onCancel,
}: MemberPhotoRepositionControlsProps) {
  const { t } = useTranslation();
  const entryButtonRef = useFocusEntryOnEditEnd(isEditing);
  const saveButtonRef = useFocusSaveOnError(isEditing && error !== null);
  const toolbarRef = useScrollToolbarIntoViewOnEditStart(isEditing);
  const zoomFraming = resolvePortraitFraming(framing);

  function handleCancelClick() {
    if (!isSaving) onCancel();
  }

  function handleSaveClick() {
    if (!isSaving && isDirty) onSave();
  }

  function handleToolbarKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (!isSaving) onCancel();
  }

  return (
    <div className={styles.controls}>
      <Collapse
        isOpen={isRepositionAvailable && !isEditing}
        transition={TOOLBAR_FOLD}
      >
        <div className={styles.entry}>
          <Button
            ref={entryButtonRef}
            variant="soft"
            size="sm"
            onClick={onStart}
          >
            <FiMove aria-hidden="true" />
            {t("members:directory.preview.reposition.open")}
          </Button>
        </div>
      </Collapse>
      <Collapse isOpen={hasUnsavedNewPhoto}>
        <p className={styles.note}>
          {t("members:directory.preview.reposition.unsavedPhotoNote")}
        </p>
      </Collapse>
      <Collapse isOpen={isEditing} transition={TOOLBAR_FOLD}>
        {/* The group only catches Escape on its way to its own controls;
            it takes no focus and no clicks of its own. */}
        <div
          ref={toolbarRef}
          className={styles.toolbar}
          role="group"
          aria-label={t("members:directory.preview.reposition.toolbarAria")}
          onKeyDownCapture={handleToolbarKeyDown}
        >
          <p className={styles.hint}>
            {t("members:directory.preview.reposition.hint")}
          </p>
          <DirectoryGalleryZoomStrip
            isVisible={isEditing}
            isLocked={isSaving}
            index={0}
            framing={zoomFraming}
            onFramingChange={onFramingChange}
            className={styles.zoomStrip}
            ariaLabel={t("members:directory.preview.reposition.zoomAria")}
            valueText={t("members:directory.preview.reposition.zoomValue", {
              zoom: zoomFraming.zoom.toFixed(1),
            })}
          />
          <div className={styles.actions}>
            <Button
              variant="quiet"
              aria-disabled={isSaving || undefined}
              onClick={handleCancelClick}
            >
              {t("members:directory.preview.reposition.cancel")}
            </Button>
            {/* The optimistic write clears isDirty while the save runs, so a
                save in flight marks Save with aria-disabled alone. */}
            <Button
              ref={saveButtonRef}
              variant="primary"
              disabled={!isDirty && !isSaving}
              aria-disabled={isSaving || undefined}
              onClick={handleSaveClick}
            >
              <FiCheck aria-hidden="true" />
              {isSaving
                ? t("members:directory.preview.reposition.saving")
                : t("members:directory.preview.reposition.save")}
            </Button>
          </div>
          <Collapse isOpen={error !== null}>
            <p className={styles.error} role="alert">
              {error !== null
                ? t(MEMBER_PHOTO_FRAMING_ERROR_KEYS[error.reason], {
                    status: error.status ?? "",
                  })
                : null}
            </p>
          </Collapse>
        </div>
      </Collapse>
    </div>
  );
}
