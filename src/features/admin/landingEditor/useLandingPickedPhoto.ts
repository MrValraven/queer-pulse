import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { ImageProcessingError } from "../../members/api/uploadProcessing";
import { useUploadImage } from "../../members/api/useUploadImage";
import { resolveLandingErrorText } from "../api/landingErrors";

export interface PickedPhoto {
  key: string;
  previewUrl: string;
}

/**
 * Uploads the picked file as the admin's own work image and owns its local
 * preview until the dialog hands it to the draft: a preview replaced by
 * another pick, or left behind by a cancel, is revoked; a handed-over one
 * belongs to the draft store from then on. A failed upload is named by the
 * pipeline's own catalog key, or by its request cause.
 */
export function useLandingPickedPhoto() {
  const { t } = useTranslation();
  const upload = useUploadImage("work-image");
  const [picked, setPicked] = useState<PickedPhoto | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<unknown>(null);
  const pickedRef = useRef<PickedPhoto | null>(null);
  const isMountedRef = useRef(true);
  const isHandedOverRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (!isHandedOverRef.current && pickedRef.current) {
        URL.revokeObjectURL(pickedRef.current.previewUrl);
      }
    };
  }, []);

  async function uploadFile(file: File) {
    setIsUploading(true);
    setUploadError(null);
    try {
      const result = await upload(file);
      // A dialog closed mid-upload has nobody left to show the preview.
      if (!isMountedRef.current) {
        URL.revokeObjectURL(result.previewUrl);
        return;
      }
      if (pickedRef.current) URL.revokeObjectURL(pickedRef.current.previewUrl);
      pickedRef.current = { key: result.key, previewUrl: result.previewUrl };
      setPicked(pickedRef.current);
    } catch (error) {
      if (isMountedRef.current) setUploadError(error);
    } finally {
      if (isMountedRef.current) setIsUploading(false);
    }
  }

  function handOver(): PickedPhoto | null {
    isHandedOverRef.current = true;
    return pickedRef.current;
  }

  const uploadErrorText =
    uploadError === null
      ? null
      : uploadError instanceof ImageProcessingError
        ? t(uploadError.i18nKey, uploadError.values)
        : resolveLandingErrorText(uploadError, t);

  return { picked, isUploading, uploadErrorText, uploadFile, handOver };
}
