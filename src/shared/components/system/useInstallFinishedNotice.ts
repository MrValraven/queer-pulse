import { useEffect, useRef } from "react";
import type { InstallProgressStatus } from "../../hooks";
import { readInstallProgressStatus } from "../../hooks/installProgressStore";
import { useTranslation } from "../../i18n/useTranslation";
import { useToast } from "../feedback/useToast";
import {
  INSTALL_FINISHED_NOTIFICATION_TAG,
  INSTALL_FINISHED_NOTIFICATION_URL,
  INSTALL_FINISHED_TOAST_MS,
  INSTALL_PROGRESS_COPY,
  INSTALL_PROGRESS_ICON_SRC,
} from "./InstallProgress.data";

function isFinishedStatus(
  status: InstallProgressStatus,
): status is "installed" | "unconfirmed" {
  return status === "installed" || status === "unconfirmed";
}

/**
 * A system notification for a member who left the tab while the app was being
 * built. Only with permission already granted (this flow never asks for it),
 * only while the tab is hidden, and only through the service worker, which
 * routes the tap (sw.ts `notificationclick`). Any failure here stays quiet:
 * the in-app notice still reaches the member when they come back.
 */
async function showInstallFinishedNotification(
  title: string,
  body: string,
): Promise<void> {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }
  if (document.visibilityState !== "hidden") return;
  if (!("serviceWorker" in navigator)) return;
  try {
    // `ready` waits forever on a page with no worker, so the registration is
    // checked first.
    const existingRegistration =
      await navigator.serviceWorker.getRegistration();
    if (!existingRegistration) return;
    const readyRegistration = await navigator.serviceWorker.ready;
    await readyRegistration.showNotification(title, {
      body,
      icon: INSTALL_PROGRESS_ICON_SRC,
      tag: INSTALL_FINISHED_NOTIFICATION_TAG,
      data: { url: INSTALL_FINISHED_NOTIFICATION_URL },
    });
  } catch {
    // The in-app notice covers it.
  }
}

/**
 * The notices for a finished install. A minimized run gets a toast (held until
 * the tab is visible again, so the member sees it) and is then cleared. Any
 * run that finishes while the tab is hidden also gets a system notification,
 * at most once per run.
 */
export function useInstallFinishedNotice(
  status: InstallProgressStatus,
  isMinimized: boolean,
  isDesktop: boolean,
  clearInstallProgress: () => void,
): void {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const hasNotifiedThisRunRef = useRef(false);

  useEffect(() => {
    if (status === "installing") {
      hasNotifiedThisRunRef.current = false;
      return;
    }
    if (!isFinishedStatus(status) || hasNotifiedThisRunRef.current) return;
    hasNotifiedThisRunRef.current = true;
    const copy = INSTALL_PROGRESS_COPY[status];
    void showInstallFinishedNotification(
      t(copy.titleKey),
      t(isDesktop ? copy.bodyDesktopKey : copy.bodyKey),
    );
  }, [status, isDesktop, t]);

  useEffect(() => {
    if (!isMinimized || !isFinishedStatus(status)) return;
    const finishedStatus = status;
    function announceFinished() {
      // Already announced (a repeated effect run) or cleared elsewhere.
      if (readInstallProgressStatus() !== finishedStatus) return;
      const copy = INSTALL_PROGRESS_COPY[finishedStatus];
      showToast(
        {
          title: t(copy.titleKey),
          detail: t(isDesktop ? copy.bodyDesktopKey : copy.bodyKey),
        },
        finishedStatus === "installed" ? "success" : "info",
        INSTALL_FINISHED_TOAST_MS,
      );
      clearInstallProgress();
    }
    if (document.visibilityState !== "hidden") {
      announceFinished();
      return;
    }
    function handleVisibilityChange() {
      if (document.visibilityState === "visible") announceFinished();
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [status, isMinimized, isDesktop, t, showToast, clearInstallProgress]);
}
