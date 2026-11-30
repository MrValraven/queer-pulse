import { createElement, useEffect, useRef, useState } from "react";
import { FaInstagram } from "react-icons/fa6";
import { useToast } from "../components/feedback/useToast";
import { useClipboard } from "../hooks/useClipboard";
import { useTranslation } from "../i18n/useTranslation";
import { loadStoryBlob, readyStoryBlob } from "./storyBlobCache";
import { COPY_FALLBACK_TOAST_MS } from "./storyShare.data";
import {
  canShareStoryFile,
  isShareDismissal,
  isTouchFirstDevice,
  startNativeShare,
  toStoryImageFile,
} from "./storyShareFile";
import type { StoryShareCopy, StoryShareMenuItem } from "./storyShare.types";

export interface StoryShareOptions {
  /** Names the image's content: two surfaces with the same key share one
   *  render. Null when the thing cannot go to a story, which leaves out the
   *  menu item. */
  cacheKey: string | null;
  /** Draws the image. Called at most once per key while its render lives. */
  render: () => Promise<Blob>;
  /** Names the saved file: `{fileNameStem}-story.png`. */
  fileNameStem: string;
  /** The share sheet's title. */
  subjectTitle: string;
  /** Copied with every share, for an Instagram link sticker. */
  linkToCopy: string;
  /** The menu item's label. */
  menuLabel: string;
  /** Every toast and preview string, already translated. */
  copy: StoryShareCopy;
}

/** The preview dialog's state, plus what `StoryShareDialog` hands it. */
export interface StorySharePreviewState {
  isOpen: boolean;
  /** The drawn PNG, or null while it is still being made. */
  blob: Blob | null;
  close: () => void;
  fileNameStem: string;
  subjectTitle: string;
  linkToCopy: string;
  copy: StoryShareCopy;
}

export interface StoryShare {
  menuItem: StoryShareMenuItem | null;
  /** Starts the render for the current key. Safe to call on every open and
   *  every render: a key renders once while its image lives in the cache. */
  prepare: () => void;
  preview: StorySharePreviewState;
}

/**
 * The "Instagram story" item of a Share menu, and the preview it falls back
 * to. Pass `prepare` as the menu's `onOpen`, so the image is drawing while
 * the member reads the menu.
 *
 * Picking the item with the image ready, on a touch-first device (a phone or
 * a tablet, `isTouchFirstDevice`) whose browser can share files, opens the
 * share sheet in that same tap with the link copy started just before it, so
 * Instagram is the next tap. Both calls run before anything awaits, which
 * keeps the tap's permission for the clipboard and the share sheet. Once the
 * sheet finishes, a toast reports the link copy. A dismissed sheet shows
 * nothing; any other failure says so in a toast and opens the preview.
 *
 * Every other pick opens the preview at once, with the image when it is
 * ready or a skeleton while it draws. A computer always lands here, so
 * Download stays one click away beside Share. Every pick and every close
 * takes a new request number, and a drawing or a share sheet that finishes
 * under an older number (the member closed the preview, picked again, or
 * left the page) sets no blob, opens no preview and shows no failure toast.
 * A drawing that fails closes the preview and names the cause in a toast.
 */
export function useStoryShare({
  cacheKey,
  render,
  fileNameStem,
  subjectTitle,
  linkToCopy,
  menuLabel,
  copy: storyCopy,
}: StoryShareOptions): StoryShare {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { copy } = useClipboard();
  // The open preview remembers which image it belongs to. When the key
  // changes, the old preview drops during that render, so an old image never
  // sits beside new details.
  const [session, setSession] = useState<{
    cacheKey: string;
    blob: Blob | null;
  } | null>(null);
  const latestRequestNumberRef = useRef(0);
  if (session && session.cacheKey !== cacheKey) setSession(null);
  const isOpen = session !== null && session.cacheKey === cacheKey;

  // Leaving the page or changing the key makes any drawing still running stale.
  useEffect(
    () => () => {
      latestRequestNumberRef.current += 1;
    },
    [cacheKey],
  );

  const close = () => {
    latestRequestNumberRef.current += 1;
    setSession(null);
  };

  const openPreview = (key: string) => {
    latestRequestNumberRef.current += 1;
    const requestNumber = latestRequestNumberRef.current;
    const isStale = () => requestNumber !== latestRequestNumberRef.current;
    const readyBlob = readyStoryBlob(key);
    setSession({ cacheKey: key, blob: readyBlob });
    if (readyBlob) return;
    void loadStoryBlob(key, render).then(
      (drawnBlob) => {
        if (!isStale()) setSession({ cacheKey: key, blob: drawnBlob });
      },
      () => {
        if (isStale()) return;
        setSession(null);
        showToast(storyCopy.renderFailed, "error");
      },
    );
  };

  const reportOneTapShare = async (
    key: string,
    requestNumber: number,
    sharePromise: Promise<void>,
    copyPromise: Promise<boolean>,
  ) => {
    try {
      await sharePromise;
    } catch (error) {
      if (isShareDismissal(error)) return;
      // A member who left the page, picked again or changed the key gets no
      // preview for the old image and no toast about it.
      if (requestNumber !== latestRequestNumberRef.current) return;
      // The toast names the failure; the preview keeps Download one tap away.
      showToast(t("shared:storyShare.shareFailed"), "error");
      openPreview(key);
      return;
    }
    // The sheet finished, so the link copy is reported even on a stale
    // number: the link sits on the clipboard either way.
    if (await copyPromise) {
      showToast(storyCopy.linkCopiedShared, "success");
      return;
    }
    showToast(storyCopy.linkCopyFailed, "info", COPY_FALLBACK_TOAST_MS);
  };

  /** Opens the share sheet when the image is ready, the device is touch-first
   *  and the browser can share the file. False leaves the tap to the preview.
   *  The pointer is read here, inside the tap, so the answer is current. */
  const shareInOneTap = (key: string): boolean => {
    const readyBlob = readyStoryBlob(key);
    if (!readyBlob) return false;
    if (!isTouchFirstDevice()) return false;
    const storyFile = toStoryImageFile(readyBlob, fileNameStem);
    if (!canShareStoryFile(storyFile)) return false;
    latestRequestNumberRef.current += 1;
    const requestNumber = latestRequestNumberRef.current;
    const copyPromise = copy(linkToCopy);
    const sharePromise = startNativeShare({
      files: [storyFile],
      title: subjectTitle,
    });
    void reportOneTapShare(key, requestNumber, sharePromise, copyPromise);
    return true;
  };

  const selectItem = () => {
    if (cacheKey === null) return;
    if (shareInOneTap(cacheKey)) return;
    openPreview(cacheKey);
  };

  const prepare = () => {
    if (cacheKey === null) return;
    // A failed pre-render stays quiet: the tap renders again and names the
    // cause there.
    void loadStoryBlob(cacheKey, render).catch(() => {});
  };

  const menuItem: StoryShareMenuItem | null =
    cacheKey === null
      ? null
      : {
          key: "instagramStory",
          icon: createElement(FaInstagram, { "aria-hidden": true }),
          label: menuLabel,
          onSelect: selectItem,
        };

  return {
    menuItem,
    prepare,
    preview: {
      isOpen,
      blob: isOpen ? session.blob : null,
      close,
      fileNameStem,
      subjectTitle,
      linkToCopy,
      copy: storyCopy,
    },
  };
}
