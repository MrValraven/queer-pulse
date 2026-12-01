import { useState, type DragEvent } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cx } from "../../../shared/lib/cx";
import styles from "./LandingReplacePhotoDialog.module.css";

export interface LandingPhotoDropZoneProps {
  /** The picked photo's preview, else the photo the slot shows now, else null. */
  photoUrl: string | null;
  hasPickedPhoto: boolean;
  isUploading: boolean;
  onPickFile: (file: File | undefined) => void;
}

/**
 * The portrait's 4:5 frame in the replace dialog and its only Choose control:
 * a label around the file input, so a click, Enter or Space on it opens the
 * picker, and a dropped file lands in the same place. It shows the picked
 * photo, or the current one, under a choose overlay.
 */
export function LandingPhotoDropZone({
  photoUrl,
  hasPickedPhoto,
  isUploading,
  onPickFile,
}: LandingPhotoDropZoneProps) {
  const { t } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsDragOver(true);
  }

  // Moving between the zone's own children fires dragleave too; only a
  // pointer that left the zone itself drops the highlight.
  function handleDragLeave(event: DragEvent<HTMLLabelElement>) {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget))
      return;
    setIsDragOver(false);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragOver(false);
    onPickFile(event.dataTransfer.files[0]);
  }

  return (
    <label
      className={cx(
        styles.dropZone,
        photoUrl !== null && styles.dropZoneFilled,
        isDragOver && styles.dropZoneActive,
        isUploading && styles.dropZoneBusy,
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        className="visuallyHidden"
        disabled={isUploading}
        onChange={(event) => {
          onPickFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {photoUrl !== null && (
        <img className={styles.preview} src={photoUrl} alt="" />
      )}
      <span className={styles.dropOverlay}>
        <FiUploadCloud className={styles.dropIcon} aria-hidden="true" />
        <span className={styles.dropHint}>
          {t("admin:landing.photoDialog.dropZone")}
        </span>
        <span className={styles.chooseChip}>
          {hasPickedPhoto
            ? t("admin:landing.photoDialog.chooseAnotherCta")
            : t("admin:landing.photoDialog.chooseCta")}
        </span>
      </span>
    </label>
  );
}
