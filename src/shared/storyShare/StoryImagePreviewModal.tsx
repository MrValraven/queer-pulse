import { useCallback, useRef, useState } from "react";
import { FiDownload, FiShare2 } from "react-icons/fi";
import { Button, FadeIn, Modal, SkeletonBlock } from "../components/ui";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useTranslation } from "../i18n/useTranslation";
import { mediaMax } from "../theme/breakpoints";
import { STORY_CANVAS_HEIGHT, STORY_CANVAS_WIDTH } from "./storyCanvas.data";
import type { StoryLinkCopyProps } from "./storyShare.types";
import { useStoryImageShareActions } from "./useStoryImageShareActions";
import styles from "./StoryImagePreviewModal.module.css";

/**
 * Points an <img> at an object URL of `blob` for as long as the element is
 * mounted. The URL is made and revoked inside one ref callback, so React 19
 * StrictMode's mount, unmount and mount again leaves a live URL on the image
 * and releases every earlier one.
 */
function useObjectUrlImageRef(blob: Blob) {
  return useCallback(
    (image: HTMLImageElement | null) => {
      if (!image) return;
      const objectUrl = URL.createObjectURL(blob);
      image.src = objectUrl;
      return () => URL.revokeObjectURL(objectUrl);
    },
    [blob],
  );
}

/** The rendered PNG. It fades in only when it arrives after the dialog
 *  opened; an image that is there from the start rides the Modal's own
 *  entrance. */
function StoryImage({
  blob,
  alt,
  isFadedIn,
}: {
  blob: Blob;
  alt: string;
  isFadedIn: boolean;
}) {
  const imageRef = useObjectUrlImageRef(blob);
  const image = (
    <img
      ref={imageRef}
      className={styles.image}
      alt={alt}
      width={STORY_CANVAS_WIDTH}
      height={STORY_CANVAS_HEIGHT}
    />
  );
  return isFadedIn ? <FadeIn>{image}</FadeIn> : image;
}

/** The Modal turns into a bottom sheet below this width (Modal.module.css). */
const SHEET_QUERY = mediaMax(719.98);

/** What the preview dialog takes. Every string comes already translated by
 *  the surface that opens it. */
export type StoryImagePreviewModalProps = {
  /** The rendered PNG, or null while it is still drawing. */
  blob: Blob | null;
  /** Names the saved file: `{fileNameStem}-story.png`. */
  fileNameStem: string;
  /** The share sheet's title: the event's or the track's name. */
  subjectTitle: string;
  /** Dialog heading. */
  title: string;
  /** Dialog sub line. */
  sub: string;
  /** Sub line for browsers that cannot share files, where only Download
   *  shows. Without it `sub` is used everywhere. */
  subWhenDownloadOnly?: string;
  /** Alt text for the image. */
  alt: string;
  /** Announced while the image is being made. */
  making: string;
  /** Announced when the image arrives after the dialog opened. */
  ready: string;
  onClose: () => void;
} & StoryLinkCopyProps;

/**
 * Shows the story image before it leaves the page, on the host's published
 * screen, the event page and Studio. It opens at once: while `blob` is null
 * the image box is a skeleton and a polite live region says the image is
 * being made, then the image fades in and the region says it is ready. The
 * member downloads it or hands it to the native share sheet where the
 * browser can share files; Share stays hidden on browsers that cannot. Share
 * is the primary button on the end edge when it shows, with Download as a
 * ghost beside it; on its own, Download is the primary. With `linkToCopy`,
 * both actions also copy that link for an Instagram link sticker.
 *
 * Below the sheet breakpoint the footer Close button is left out while Share
 * shows, so Download and Share share one row and the image stays as tall as
 * the sheet allows. The head's X closes the dialog there.
 */
export function StoryImagePreviewModal({
  blob,
  fileNameStem,
  subjectTitle,
  title,
  sub,
  subWhenDownloadOnly,
  alt,
  making,
  ready,
  onClose,
  ...linkCopy
}: StoryImagePreviewModalProps) {
  const { t } = useTranslation();
  // Share when the browser can share files, since it is the step that reaches
  // Instagram; Download everywhere else. It takes the coral primary style
  // and the dialog's first focus.
  const primaryButtonRef = useRef<HTMLButtonElement>(null);
  const { isFileShareable, isSharing, downloadImage, shareImage } =
    useStoryImageShareActions({
      blob,
      fileNameStem,
      subjectTitle,
      onClose,
      ...linkCopy,
    });
  const isDrawing = blob === null;
  // Fixed at mount: a late image fades in, an early one does not.
  const [wasDrawingAtMount] = useState(isDrawing);
  const isSheet = useMediaQuery(SHEET_QUERY);
  const shouldShowClose = !(isSheet && isFileShareable);
  // Only an image that arrives after the dialog opened is announced; one that
  // was there from the start has nothing to announce.
  const liveMessage = isDrawing ? making : wasDrawingAtMount ? ready : "";

  return (
    <Modal
      title={title}
      sub={isFileShareable ? sub : (subWhenDownloadOnly ?? sub)}
      onClose={onClose}
      initialFocusRef={primaryButtonRef}
      footer={
        <>
          {shouldShowClose && (
            <Button
              variant="ghost"
              className={`${styles.footerButton} ${styles.closeButton}`}
              onClick={onClose}
            >
              {t("shared:storyShare.close")}
            </Button>
          )}
          <Button
            ref={isFileShareable ? undefined : primaryButtonRef}
            variant={isFileShareable ? "ghost" : "primary"}
            className={styles.footerButton}
            onClick={downloadImage}
            aria-disabled={isDrawing}
          >
            <FiDownload aria-hidden /> {t("shared:storyShare.download")}
          </Button>
          {isFileShareable && (
            <Button
              ref={primaryButtonRef}
              className={styles.footerButton}
              onClick={() => void shareImage()}
              aria-disabled={isSharing || isDrawing}
            >
              <FiShare2 aria-hidden /> {t("shared:storyShare.share")}
            </Button>
          )}
        </>
      }
    >
      <p className="visuallyHidden" role="status" aria-live="polite">
        {liveMessage}
      </p>
      {blob ? (
        <StoryImage blob={blob} alt={alt} isFadedIn={wasDrawingAtMount} />
      ) : (
        <div className={styles.skeletonFrame} aria-hidden>
          <SkeletonBlock className={styles.skeletonFill} />
        </div>
      )}
    </Modal>
  );
}
