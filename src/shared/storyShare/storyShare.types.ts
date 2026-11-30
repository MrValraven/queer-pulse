import type { ReactNode } from "react";

/** The toasts that report the link copy beside Share and Download, already
 *  translated. `linkCopyFailed` already holds the link itself, so the member
 *  can select it in the toast. */
export interface StoryLinkCopyMessages {
  linkCopiedShared: string;
  downloadedLinkCopied: string;
  linkCopyFailed: string;
}

/** A link to copy with each action, and the toasts that report it. Both or
 *  neither: the host's published screen copies nothing. */
export type StoryLinkCopyProps =
  | { linkToCopy?: undefined; linkCopyMessages?: undefined }
  | { linkToCopy: string; linkCopyMessages: StoryLinkCopyMessages };

/** Every string a story share shows, already translated by the surface:
 *  events pass `gatherings:headerToolbar.share.story.*`, Studio passes
 *  `studio:share.story.*`. */
export interface StoryShareCopy extends StoryLinkCopyMessages {
  /** Preview dialog heading. */
  title: string;
  /** Preview dialog sub line. */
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
  /** Toast when the browser could not draw the image. */
  renderFailed: string;
}

/** One Share menu entry. Matches `ShareMenuOption` in
 *  features/messages/share, so it goes straight into `extraItems`. */
export interface StoryShareMenuItem {
  key: string;
  icon: ReactNode;
  label: string;
  onSelect: () => void;
}
