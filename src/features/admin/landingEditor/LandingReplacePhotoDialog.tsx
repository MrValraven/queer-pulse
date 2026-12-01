import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import {
  Button,
  CheckLine,
  Collapse,
  Modal,
  Spinner,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { LandingPhotoDropZone } from "./LandingPhotoDropZone";
import { useLandingPickedPhoto } from "./useLandingPickedPhoto";
import { useLandingEditorState } from "./landingEditorState";
import styles from "./LandingReplacePhotoDialog.module.css";

export interface LandingReplacePhotoDialogProps {
  featureId: string;
  name: string;
  /** The slot showed no photo when the dialog opened ("Add photo"). */
  isAdding: boolean;
  /** The photo the slot shows now, shown in the frame until a new pick. */
  currentPhotoUrl: string | null;
  onClose: () => void;
}

/**
 * Picks a homepage-only photo for a member slot: drop a file or choose one,
 * see it in the portrait's 4:5 frame, tick the consent line, then "Use this
 * photo" puts it in the draft. Nothing reaches the homepage until the save.
 */
export function LandingReplacePhotoDialog({
  featureId,
  name,
  isAdding,
  currentPhotoUrl,
  onClose,
}: LandingReplacePhotoDialogProps) {
  const { t } = useTranslation();
  const { draft } = useLandingEditorState();
  const photo = useLandingPickedPhoto();
  const [hasConsent, setHasConsent] = useState(false);
  const [isConsentMissingShown, setIsConsentMissingShown] = useState(false);
  const [isPhotoMissingShown, setIsPhotoMissingShown] = useState(false);
  const isReady = photo.picked !== null && !photo.isUploading && hasConsent;

  function pickFile(file: File | undefined) {
    if (file === undefined || photo.isUploading) return;
    setIsPhotoMissingShown(false);
    void photo.uploadFile(file);
  }

  function toggleConsent(isTicked: boolean) {
    setHasConsent(isTicked);
    if (isTicked) setIsConsentMissingShown(false);
  }

  function confirm() {
    if (photo.isUploading) return;
    if (photo.picked === null) {
      setIsPhotoMissingShown(true);
      return;
    }
    if (!hasConsent) {
      setIsConsentMissingShown(true);
      return;
    }
    const handedOver = photo.handOver();
    if (handedOver === null) return;
    draft.replacePhoto(featureId, {
      imageKey: handedOver.key,
      previewUrl: handedOver.previewUrl,
    });
    onClose();
  }

  return (
    <Modal
      title={
        isAdding
          ? t("admin:landing.photoDialog.titleAdd", { name })
          : t("admin:landing.photoDialog.title", { name })
      }
      sub={t("admin:landing.photoDialog.intro", { name })}
      wide
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={!isReady || undefined}
            onClick={confirm}
          >
            <FiCheck aria-hidden="true" />
            {t("admin:landing.photoDialog.confirmCta")}
          </Button>
        </>
      }
    >
      <div className={styles.layout}>
        <LandingPhotoDropZone
          photoUrl={photo.picked?.previewUrl ?? currentPhotoUrl}
          hasPickedPhoto={photo.picked !== null}
          isUploading={photo.isUploading}
          onPickFile={pickFile}
        />
        <div className={styles.side}>
          <div role="status">
            <Collapse isOpen={photo.isUploading}>
              <p className={styles.status}>
                <Spinner />
                {t("admin:landing.photoDialog.uploading")}
              </p>
            </Collapse>
          </div>
          <Collapse isOpen={photo.uploadErrorText !== null}>
            <p className={styles.error} role="alert">
              {photo.uploadErrorText}
            </p>
          </Collapse>
          <Collapse isOpen={isPhotoMissingShown}>
            <p className={styles.error} role="alert">
              {t("admin:landing.photoDialog.photoMissing")}
            </p>
          </Collapse>
          <p className={styles.note}>
            {t("admin:landing.photoDialog.pendingNote")}
          </p>
        </div>
        <div className={styles.consent}>
          <CheckLine
            checked={hasConsent}
            onChange={toggleConsent}
            title={t("admin:landing.photoDialog.consent")}
          />
          <Collapse isOpen={isConsentMissingShown}>
            <p className={styles.error} role="alert">
              {t("admin:landing.photoDialog.consentMissing")}
            </p>
          </Collapse>
        </div>
      </div>
    </Modal>
  );
}
