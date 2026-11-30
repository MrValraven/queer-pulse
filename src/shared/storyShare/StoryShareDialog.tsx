import { AnimatePresence } from "motion/react";
import { StoryImagePreviewModal } from "./StoryImagePreviewModal";
import type { StorySharePreviewState } from "./useStoryShare";

/**
 * The preview dialog a `useStoryShare` item opens, with its enter and exit
 * animation. Render it once beside the Share menu and hand it the hook's
 * `preview`.
 */
export function StoryShareDialog({
  preview,
}: {
  preview: StorySharePreviewState;
}) {
  return (
    <AnimatePresence>
      {preview.isOpen && (
        <StoryImagePreviewModal
          key="instagram-story-preview"
          blob={preview.blob}
          fileNameStem={preview.fileNameStem}
          subjectTitle={preview.subjectTitle}
          title={preview.copy.title}
          sub={preview.copy.sub}
          subWhenDownloadOnly={preview.copy.subWhenDownloadOnly}
          alt={preview.copy.alt}
          making={preview.copy.making}
          ready={preview.copy.ready}
          linkToCopy={preview.linkToCopy}
          linkCopyMessages={preview.copy}
          onClose={preview.close}
        />
      )}
    </AnimatePresence>
  );
}
