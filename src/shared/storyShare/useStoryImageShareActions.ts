import { useMemo, useState } from "react";
import { useToast } from "../components/feedback/useToast";
import { useClipboard } from "../hooks/useClipboard";
import { useTranslation } from "../i18n/useTranslation";
import { downloadBlobFile } from "../lib/downloadBlob";
import { STORY_IMAGE_MIME_TYPE } from "./storyCanvas.data";
import { COPY_FALLBACK_TOAST_MS } from "./storyShare.data";
import {
  canShareStoryFile,
  isShareDismissal,
  storyImageFileName,
} from "./storyShareFile";
import type { StoryLinkCopyProps } from "./storyShare.types";

/**
 * Share and Download for the story image preview. When `linkToCopy` is set
 * (the event page, Studio), each action also copies that link so the member
 * can paste it into an Instagram link sticker, and `linkCopyMessages` reports
 * the copy.
 *
 * Safari lets a page use the clipboard and the share sheet only inside the
 * click that asked for them. Both handlers therefore start `copy()` as their
 * first statement and await its result later, so neither the clipboard write
 * nor `navigator.share` loses the gesture. Without `linkToCopy` the handlers
 * behave as the host's published screen always did.
 */
export function useStoryImageShareActions({
  blob,
  fileNameStem,
  subjectTitle,
  linkToCopy,
  linkCopyMessages,
  onClose,
}: {
  /** Null while the image is still drawing; both actions then do nothing. */
  blob: Blob | null;
  /** Names the saved file: `{fileNameStem}-story.png`. */
  fileNameStem: string;
  /** The share sheet's title. */
  subjectTitle: string;
  onClose: () => void;
} & StoryLinkCopyProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { copy } = useClipboard();
  const [isSharing, setIsSharing] = useState(false);
  const fileName = storyImageFileName(fileNameStem);
  const storyFile = useMemo(
    () =>
      blob ? new File([blob], fileName, { type: STORY_IMAGE_MIME_TYPE }) : null,
    [blob, fileName],
  );
  // Once the image exists the real file is asked, as the host's screen always
  // did. While it is still drawing, an empty file of the same name and type
  // stands in, so the Share button is known before the image arrives.
  const isFileShareable = useMemo(
    () =>
      canShareStoryFile(
        storyFile ?? new File([], fileName, { type: STORY_IMAGE_MIME_TYPE }),
      ),
    [storyFile, fileName],
  );

  /** Called synchronously at the top of a click handler; resolves later. */
  const startLinkCopy = (): Promise<boolean> | null =>
    linkToCopy ? copy(linkToCopy) : null;

  const showLinkCopyFailed = () =>
    showToast(
      linkCopyMessages?.linkCopyFailed ?? "",
      "info",
      COPY_FALLBACK_TOAST_MS,
    );

  /** Toasts the success text when the copy worked, the link itself when the
   *  browser refused it. */
  const announceLinkCopy = async (
    copyPromise: Promise<boolean>,
    successMessage: string,
  ) => {
    if (await copyPromise) {
      showToast(successMessage, "success");
      return;
    }
    showLinkCopyFailed();
  };

  const downloadImage = () => {
    if (!blob) return;
    const copyPromise = startLinkCopy();
    downloadBlobFile(fileName, blob);
    if (!copyPromise) {
      showToast(t("shared:storyShare.downloaded"), "success");
      onClose();
      return;
    }
    onClose();
    void announceLinkCopy(
      copyPromise,
      linkCopyMessages?.downloadedLinkCopied ?? "",
    );
  };

  const shareImage = async () => {
    if (isSharing || !storyFile) return;
    const copyPromise = startLinkCopy();
    setIsSharing(true);
    try {
      await navigator.share({ files: [storyFile], title: subjectTitle });
    } catch (error) {
      // A dismissed share sheet already told the member what happened. Any
      // other failure keeps the dialog up so Download is one tap away.
      if (!isShareDismissal(error)) {
        showToast(t("shared:storyShare.shareFailed"), "error");
      }
      setIsSharing(false);
      if (copyPromise && !(await copyPromise)) showLinkCopyFailed();
      return;
    }
    onClose();
    if (copyPromise) {
      await announceLinkCopy(
        copyPromise,
        linkCopyMessages?.linkCopiedShared ?? "",
      );
    }
  };

  return { isFileShareable, isSharing, downloadImage, shareImage };
}
