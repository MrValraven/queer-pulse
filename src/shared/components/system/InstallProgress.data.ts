import type { InstallProgressStatus } from "../../hooks";

/** The app icon the manifest lists at 192px (vite.config.ts `manifest.icons`). */
export const INSTALL_PROGRESS_ICON_SRC = "/icons/icon-192-v3.png";

/** How long the minimized run's "finished" toast stays up. */
export const INSTALL_FINISHED_TOAST_MS = 8000;

/** Replaces an earlier finished notice from this flow in the system tray. */
export const INSTALL_FINISHED_NOTIFICATION_TAG = "qp-install-finished";

/** Where a tap on the finished notification lands (passes sw.ts's safeNotificationPath). */
export const INSTALL_FINISHED_NOTIFICATION_URL = "/feed";

export type InstallProgressPhase = Exclude<InstallProgressStatus, "idle">;

interface InstallProgressCopy {
  titleKey: string;
  /** Phone wording: the home screen. */
  bodyKey: string;
  /** Computer wording: the browser's app list. */
  bodyDesktopKey: string;
}

export const INSTALL_PROGRESS_COPY: Record<
  InstallProgressPhase,
  InstallProgressCopy
> = {
  installing: {
    titleKey: "system:installProgress.installing.title",
    bodyKey: "system:installProgress.installing.body",
    bodyDesktopKey: "system:installProgress.installing.bodyDesktop",
  },
  installed: {
    titleKey: "system:installProgress.installed.title",
    bodyKey: "system:installProgress.installed.body",
    bodyDesktopKey: "system:installProgress.installed.bodyDesktop",
  },
  unconfirmed: {
    titleKey: "system:installProgress.unconfirmed.title",
    bodyKey: "system:installProgress.unconfirmed.body",
    bodyDesktopKey: "system:installProgress.unconfirmed.bodyDesktop",
  },
};
