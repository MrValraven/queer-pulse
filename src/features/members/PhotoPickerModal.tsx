import { useRef, useState } from "react";
import { FiCamera, FiCrop, FiTrash2 } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import {
  Modal,
  ImageSlot,
  PhotoReframeModal,
  SkeletonLine,
  UploadWaitNote,
} from "../../shared/components/ui";
import type { CropRect } from "../../shared/components/ui/cropGeometry";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useToast } from "../../shared/components/feedback/useToast";
import { ImageProcessingError } from "./api/uploadProcessing";
import { causeErrorKey } from "../../shared/api/causeErrorKey";
import { deleteUploadErrorCopy } from "../settings/settingsActionErrors";
import type { FreeformChoiceKey } from "../../shared/components/ui/useImageReframerState";
import { useUploadImage, type UploadKind } from "./api/useUploadImage";
import {
  useMyMedia,
  useDeleteMyMedia,
  useSaveMyMediaCrop,
} from "../settings/api/useMyMedia";
import {
  isPickablePhoto,
  resolveMyMediaUrl,
  type MyMediaItem,
} from "../settings/api/myMedia.api";
import {
  PastUploadDeleteDialog,
  PastUploadReframeModal,
} from "./PhotoPickerDialogs";
import styles from "./PhotoPickerModal.module.css";

const LOADING_SKELETON_CELLS = 6;

/** A crop is stored once per media item and shared by every place it is used,
 *  so the grid offers to reposition only a past upload of the picker's own
 *  kind: reframing an avatar inside a listing cover picker would silently
 *  reframe that avatar on the profile too. Any past upload can still be picked
 *  with its existing crop. The upload path never reframes a GIF (see
 *  `handleFile`), so the grid never offers to reposition one either. */
function canReframe(item: MyMediaItem, pickerKind: UploadKind): boolean {
  return item.kind === pickerKind && !item.key.toLowerCase().endsWith(".gif");
}

interface PastUploadsSectionProps {
  items: MyMediaItem[];
  isLoading: boolean;
  isError: boolean;
  /** Disabled while a device upload or a crop save is in flight. */
  isBusy: boolean;
  /** False when the picker was opened with `shouldReframe={false}`: the tiles
   *  then offer no reposition button, since that surface stores no crop. */
  isReframeOffered: boolean;
  /** The picker's own upload kind: only past uploads of this kind offer the
   *  reposition button (see `canReframe`). */
  pickerKind: UploadKind;
  onRetry: () => void;
  onSelect: (item: MyMediaItem) => void;
  onRequestEdit: (item: MyMediaItem) => void;
  onRequestDelete: (item: MyMediaItem) => void;
}

/**
 * The "Your photos" grid of the member's own past uploads, with its own loading
 * (skeletons), error (retry), and empty states. Selecting a thumbnail picks it;
 * the crop affordance (on uploads of the picker's own kind) requests a
 * reposition and the trash one a delete (the parent owns both dialogs).
 */
function PastUploadsSection({
  items,
  isLoading,
  isError,
  isBusy,
  isReframeOffered,
  pickerKind,
  onRetry,
  onSelect,
  onRequestEdit,
  onRequestDelete,
}: PastUploadsSectionProps) {
  const { t } = useTranslation();

  return (
    <>
      <h3 className={styles.sectionTitle}>
        {t("members:avatar.picker.yourPhotos")}
      </h3>

      {isLoading && (
        <ul className={styles.grid} aria-busy="true">
          {Array.from({ length: LOADING_SKELETON_CELLS }, (_, index) => (
            <li key={index} className={styles.cell}>
              <SkeletonLine height="100%" style={{ borderRadius: 12 }} />
            </li>
          ))}
        </ul>
      )}

      {isError && (
        <div className={styles.emptyState}>
          <p>{t("members:avatar.picker.loadError")}</p>
          <button type="button" className={styles.sourceBtn} onClick={onRetry}>
            {t("members:avatar.picker.retry")}
          </button>
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && (
        <p className={styles.emptyState}>{t("members:avatar.picker.empty")}</p>
      )}

      {!isLoading && !isError && items.length > 0 && (
        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.key} className={styles.cell}>
              <button
                type="button"
                className={styles.thumbBtn}
                aria-label={t("members:avatar.picker.useThis")}
                onClick={() => onSelect(item)}
                disabled={isBusy}
              >
                <ImageSlot
                  tint="coral"
                  src={resolveMyMediaUrl(item.fileUrl)}
                  initials=""
                  width="100%"
                  height="100%"
                  radius={12}
                  srcSize={220}
                />
              </button>
              {item.references.length > 0 && (
                <span className={styles.inUse}>
                  {t("members:avatar.picker.inUse")}
                </span>
              )}
              <div className={styles.tileActions}>
                {isReframeOffered && canReframe(item, pickerKind) && (
                  <button
                    type="button"
                    className={styles.tileBtn}
                    aria-label={t("members:avatar.picker.edit")}
                    onClick={() => onRequestEdit(item)}
                    disabled={isBusy}
                  >
                    <FiCrop size={14} aria-hidden />
                  </button>
                )}
                <button
                  type="button"
                  className={styles.tileBtn}
                  aria-label={t("members:avatar.picker.delete")}
                  onClick={() => onRequestDelete(item)}
                  disabled={isBusy}
                >
                  <FiTrash2 size={14} aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

interface PhotoSourcesRowProps {
  isUploading: boolean;
  /** Upload percent; 0 during the on-device prep step and before it. */
  progress: number;
  googlePhoto?: string;
  uploadError: string | null;
  onUploadClick: () => void;
  onGoogleClick: (url: string) => void;
}

/**
 * The picker's source buttons (device upload, Google photo), the wait note
 * that folds in under them while a photo uploads, and the upload error. The
 * upload button reads "getting ready" while the photo is prepared on the
 * device and the percent is still 0, then counts the upload itself.
 */
function PhotoSourcesRow({
  isUploading,
  progress,
  googlePhoto,
  uploadError,
  onUploadClick,
  onGoogleClick,
}: PhotoSourcesRowProps) {
  const { t } = useTranslation();
  const uploadLabel = !isUploading
    ? t("members:avatar.picker.upload")
    : progress === 0
      ? t("shared:upload.preparing")
      : t("members:avatar.uploading", { percent: progress });

  return (
    <>
      <div className={styles.sources}>
        <button
          type="button"
          className={styles.sourceBtn}
          onClick={onUploadClick}
          disabled={isUploading}
        >
          <FiCamera size={16} />
          {uploadLabel}
        </button>
        {googlePhoto && (
          <button
            type="button"
            className={styles.sourceBtn}
            onClick={() => onGoogleClick(googlePhoto)}
            disabled={isUploading}
          >
            <FcGoogle size={16} />
            {t("members:avatar.useGoogle")}
          </button>
        )}
      </div>
      <UploadWaitNote isShown={isUploading} className={styles.waitNote} />

      {uploadError && (
        <p className={styles.error} role="alert">
          {uploadError}
        </p>
      )}
    </>
  );
}

interface PhotoPickerModalProps {
  onClose: () => void;
  /** Which upload surface to store under — sets size/dimension limits (avatar
   * vs cover vs work image). Defaults to `"avatar"` for the profile hero. */
  kind?: UploadKind;
  googlePhoto?: string;
  /** The value currently applied in the editor (last thing passed to
   * `onPick`/`onPickGoogle`) — used to tell whether a deleted gallery item is
   * the one currently showing, so the hero can be cleared with it. */
  currentValue?: string;
  /** value = key to persist, previewUrl = absolute/blob URL to show now, crop =
   *  the reframe crop for this photo: the one just applied to a fresh upload or
   *  a repositioned past upload, or a past upload's saved crop (undefined when
   *  it has none, and for a Google pick). */
  onPick: (value: string, previewUrl: string, crop?: CropRect) => void;
  /**
   * Fired only when the picked key came from a FRESH device upload this
   * session — never for a photo chosen out of the library grid, which already
   * existed before this picker opened. An editor that wants to undo the upload
   * when the member backs out (see `useDiscardableUploads`) needs to tell those
   * two apart, and `onPick` alone cannot: both hand back a storage key.
   */
  onUploaded?: (key: string) => void;
  /** Only relevant when a `googlePhoto` is offered; omit for slots (persona
   * avatar/cover/item image) that have no Google source. */
  onPickGoogle?: (url: string) => void;
  /** Called when the deleted photo was the one currently applied — the
   * caller should clear the hero the same way its own Remove action does. */
  onDeletedCurrent?: () => void;
  /** Fired for every past upload deleted successfully from the grid, with its
   *  key. For multi-photo callers (a gallery) that hold several keys at once
   *  and so cannot rely on the single `currentValue` comparison above. */
  onDeleted?: (key: string) => void;
  /** Defaults to true. Pass false for surfaces that store no crop (review
   *  photos, space-listing galleries): framing there would be ignored on
   *  display, so a device upload goes straight up uncropped (the path GIFs
   *  take) and the grid tiles offer no reposition button. When true, only
   *  past uploads of this picker's `kind` offer one. */
  shouldReframe?: boolean;
  /** Ratio chip a freeform kind's reframer opens on (a release cover opens
   *  on "square"). */
  initialFreeformChoice?: FreeformChoiceKey;
}

/**
 * "Choose a photo" modal: upload-from-device, use-Google-photo, and a grid of
 * the member's own past uploads (with delete). A single `onPick(value,
 * previewUrl)` covers both device-upload (value=key, preview=blob) and
 * gallery-selection (value=item.key, preview=item.fileUrl); Google stays
 * separate because its value IS a URL, not a storage key.
 */
export function PhotoPickerModal({
  onClose,
  kind = "avatar",
  googlePhoto,
  currentValue,
  onPick,
  onUploaded,
  onPickGoogle,
  onDeletedCurrent,
  onDeleted,
  shouldReframe = true,
  initialFreeformChoice,
}: PhotoPickerModalProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadImage = useUploadImage(kind);
  const { items, isLoading, isError, refetch } = useMyMedia();
  // Public photo kinds only: no documents, audio, chat, event or menu uploads.
  const pickableItems = items.filter(isPickablePhoto);
  const deleteMedia = useDeleteMyMedia();

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<MyMediaItem | null>(null);
  const [pendingEdit, setPendingEdit] = useState<MyMediaItem | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const saveMediaCrop = useSaveMyMediaCrop();

  /** Shared tail of both upload paths (direct GIF path + post-reframe path):
   * runs the upload, hands the result to the caller's `onPick`, and closes
   * the picker on success; surfaces `ImageProcessingError` via `t()` on
   * failure. */
  async function uploadAndFinish(file: File, crop?: CropRect) {
    setUploadError(null);
    setProgress(0);
    setUploading(true);
    try {
      const {
        key,
        previewUrl,
        crop: appliedCrop,
      } = await uploadImage(file, {
        onProgress: (percent) => setProgress(percent),
        crop,
      });
      onPick(key, previewUrl, appliedCrop);
      // After onPick, so an editor that tracks the key for cleanup has already
      // seen it applied — and only on this path, the device upload.
      onUploaded?.(key);
      onClose();
    } catch (error) {
      setUploadError(
        error instanceof ImageProcessingError
          ? t(error.i18nKey, error.values)
          : t("members:avatar.error.generic"),
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleFile(file: File) {
    // GIFs bypass the reframer entirely (animation would be destroyed by the
    // crop/re-encode path) and upload directly, as before. A surface that
    // stores no crop takes the same direct path for every file.
    if (!shouldReframe || file.type === "image/gif") {
      await uploadAndFinish(file);
      return;
    }
    setPendingFile(file);
  }

  async function handleCropConfirmed(crop: CropRect) {
    if (!pendingFile) return;
    const fileToUpload = pendingFile;
    setPendingFile(null);
    await uploadAndFinish(fileToUpload, crop);
  }

  /** Saves the new framing on the past upload (every place it is used), then
   *  uses it in this slot, the same as tapping its tile. */
  function confirmEdit(crop: CropRect) {
    if (!pendingEdit) return;
    const editedItem = pendingEdit;
    setPendingEdit(null);
    saveMediaCrop.mutate(
      { key: editedItem.key, crop },
      {
        onSuccess: () => {
          onPick(editedItem.key, resolveMyMediaUrl(editedItem.fileUrl), crop);
          onClose();
        },
        onError: (error) => {
          const cause = causeErrorKey(error);
          showToast(t(cause.key, cause.values), "error");
        },
      },
    );
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    const deletedKey = pendingDelete.key;
    deleteMedia.mutate(deletedKey, {
      onSuccess: () => {
        showToast(t("members:avatar.picker.deleted"), "success");
        // If this was the photo currently applied in the editor, clear the
        // hero too — otherwise it'd keep pointing at a deleted upload.
        if (deletedKey === currentValue) onDeletedCurrent?.();
        onDeleted?.(deletedKey);
      },
      onError: (error) => {
        const cause = deleteUploadErrorCopy(error);
        showToast(t(cause.key, cause.values), "error");
      },
    });
    setPendingDelete(null);
  }

  return (
    <Modal title={t("members:avatar.picker.title")} onClose={onClose} wide>
      <PhotoSourcesRow
        isUploading={uploading}
        progress={progress}
        googlePhoto={googlePhoto}
        uploadError={uploadError}
        onUploadClick={() => fileRef.current?.click()}
        onGoogleClick={(url) => {
          onPickGoogle?.(url);
          onClose();
        }}
      />

      <PastUploadsSection
        items={pickableItems}
        isLoading={isLoading}
        isError={isError}
        isBusy={uploading || saveMediaCrop.isPending}
        isReframeOffered={shouldReframe}
        pickerKind={kind}
        onRetry={() => void refetch()}
        onSelect={(item) => {
          onPick(
            item.key,
            resolveMyMediaUrl(item.fileUrl),
            item.crop ?? undefined,
          );
          onClose();
        }}
        onRequestEdit={setPendingEdit}
        onRequestDelete={setPendingDelete}
      />

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        aria-label={t("members:avatar.picker.upload")}
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFile(file);
          event.target.value = "";
        }}
      />

      {pendingFile && (
        <PhotoReframeModal
          file={pendingFile}
          kind={kind}
          initialFreeformChoice={initialFreeformChoice}
          onCancel={() => setPendingFile(null)}
          onConfirm={(crop) => void handleCropConfirmed(crop)}
        />
      )}

      {pendingEdit && (
        <PastUploadReframeModal
          item={pendingEdit}
          kind={kind}
          initialFreeformChoice={initialFreeformChoice}
          onCancel={() => setPendingEdit(null)}
          onConfirm={confirmEdit}
        />
      )}

      {pendingDelete && (
        <PastUploadDeleteDialog
          item={pendingDelete}
          isDeleting={deleteMedia.isPending}
          onClose={() => setPendingDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </Modal>
  );
}
