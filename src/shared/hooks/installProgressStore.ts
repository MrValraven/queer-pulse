import { useSyncExternalStore } from "react";

/**
 * Where an accepted install stands. "installing" runs from the moment the
 * member accepts the browser's dialog; "installed" means the browser confirmed
 * the app is on the device; "unconfirmed" means the wait ended before any
 * confirmation arrived (or this browser cannot report one).
 */
export type InstallProgressStatus =
  "idle" | "installing" | "installed" | "unconfirmed";

/**
 * Chrome's `navigator.getInstalledRelatedApps()`. Not in lib.dom, so it is
 * declared here with only the fields this module reads.
 */
interface InstalledRelatedApplication {
  platform: string;
  url?: string;
  id?: string;
}

interface NavigatorWithInstalledRelatedApps extends Navigator {
  getInstalledRelatedApps?: () => Promise<InstalledRelatedApplication[]>;
}

/** How often the browser is asked whether the install has finished. */
const POLL_INTERVAL_MS = 2500;
/** The longest a run waits for a confirmation before settling on "unconfirmed". */
const POLL_TIMEOUT_MS = 120_000;
/** The wait used when the browser cannot report installed apps at all. */
const UNSUPPORTED_SETTLE_MS = 20_000;
/** How long the deadline's last check may take before the run gives up. */
const FINAL_CHECK_TIMEOUT_MS = 5000;

/*
 * Module scope, like the install prompt store in useInstallPrompt.ts: the run
 * starts inside `requestInstall()`, which every install button calls, and the
 * screen that shows it is mounted once at the app root, so the two meet here.
 */
let installProgressStatus: InstallProgressStatus = "idle";
/** Ends the active run's timers and listeners; null while nothing is running. */
let stopActiveRun: (() => void) | null = null;
const installProgressSubscribers = new Set<() => void>();

function setInstallProgressStatus(nextStatus: InstallProgressStatus): void {
  if (installProgressStatus === nextStatus) return;
  installProgressStatus = nextStatus;
  for (const notifySubscriber of installProgressSubscribers) notifySubscriber();
}

function hasInstalledWebApp(
  relatedApplications: InstalledRelatedApplication[],
): boolean {
  return relatedApplications.some(
    (relatedApplication) => relatedApplication.platform === "webapp",
  );
}

interface InstallTrackingOptions {
  /**
   * Desktop browsers fire `appinstalled` once the app is actually installed
   * (on Android it fires at the accept, before the build), so only a desktop
   * run counts it, together with the page itself turning standalone.
   */
  isDesktop: boolean;
}

/**
 * Starts watching for an accepted install to finish. Called by
 * `requestInstall()` when the member accepts the browser's dialog. A second
 * call while a run is active does nothing.
 */
export function startInstallTracking({
  isDesktop,
}: InstallTrackingOptions): void {
  if (typeof window === "undefined" || stopActiveRun) return;
  const acceptedAt = Date.now();
  const navigatorWithRelatedApps =
    navigator as NavigatorWithInstalledRelatedApps;
  // Held on one object so every helper below clears the same handles.
  const runTimers: {
    pollIntervalId?: number;
    settleTimeoutId?: number;
    finalCheckTimeoutId?: number;
  } = {};
  const standaloneQuery =
    isDesktop && typeof window.matchMedia === "function"
      ? window.matchMedia("(display-mode: standalone)")
      : null;
  let canReportInstalledApps =
    typeof navigatorWithRelatedApps.getInstalledRelatedApps === "function";
  let isCheckInFlight = false;
  let isFinalCheckStarted = false;
  let isRunActive = true;

  function stopRun(): void {
    isRunActive = false;
    window.clearInterval(runTimers.pollIntervalId);
    window.clearTimeout(runTimers.settleTimeoutId);
    window.clearTimeout(runTimers.finalCheckTimeoutId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("appinstalled", handleDesktopAppInstalled);
    standaloneQuery?.removeEventListener("change", handleStandaloneChange);
    stopActiveRun = null;
  }

  function settle(finalStatus: InstallProgressStatus): void {
    if (!isRunActive) return;
    stopRun();
    setInstallProgressStatus(finalStatus);
  }

  async function readIsInstalled(): Promise<boolean> {
    const relatedApplications =
      await navigatorWithRelatedApps.getInstalledRelatedApps?.();
    return Boolean(
      relatedApplications && hasInstalledWebApp(relatedApplications),
    );
  }

  // Settles "unconfirmed" if the last check has not answered in time, so a
  // call that never resolves cannot hold the run open.
  function startFinalCheckTimeout(): void {
    runTimers.finalCheckTimeoutId = window.setTimeout(
      () => settle("unconfirmed"),
      FINAL_CHECK_TIMEOUT_MS,
    );
  }

  // The deadline asks one last time before giving up, so a check that was
  // still pending when a frozen tab woke up never loses a finished install.
  // From here on the last check alone decides; earlier checks still in flight
  // can only confirm the install.
  async function settleAtDeadline(): Promise<void> {
    if (!isRunActive) return;
    isFinalCheckStarted = true;
    window.clearInterval(runTimers.pollIntervalId);
    if (!canReportInstalledApps) {
      settle("unconfirmed");
      return;
    }
    startFinalCheckTimeout();
    try {
      settle((await readIsInstalled()) ? "installed" : "unconfirmed");
    } catch {
      settle("unconfirmed");
    }
  }

  function scheduleDeadlineAfter(delayMs: number): void {
    window.clearTimeout(runTimers.settleTimeoutId);
    runTimers.settleTimeoutId = window.setTimeout(
      () => void settleAtDeadline(),
      Math.max(0, delayMs),
    );
  }

  // The browser cannot report installed apps: polling stops for good and the
  // run settles on the shorter wait, counted from the accept.
  function stopPollingAfterFailure(): void {
    canReportInstalledApps = false;
    window.clearInterval(runTimers.pollIntervalId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    scheduleDeadlineAfter(acceptedAt + UNSUPPORTED_SETTLE_MS - Date.now());
  }

  async function checkInstalled(): Promise<void> {
    if (
      !isRunActive ||
      isCheckInFlight ||
      isFinalCheckStarted ||
      !canReportInstalledApps
    ) {
      return;
    }
    isCheckInFlight = true;
    try {
      if (await readIsInstalled()) settle("installed");
    } catch {
      if (isRunActive && !isFinalCheckStarted) stopPollingAfterFailure();
    } finally {
      isCheckInFlight = false;
    }
  }

  // The member may have gone to the home screen to look for the icon; asking
  // again the moment they come back keeps the answer current.
  function handleVisibilityChange(): void {
    if (document.visibilityState === "visible") void checkInstalled();
  }

  function handleDesktopAppInstalled(): void {
    settle("installed");
  }

  function handleStandaloneChange(event: MediaQueryListEvent): void {
    if (event.matches) settle("installed");
  }

  stopActiveRun = stopRun;
  setInstallProgressStatus("installing");

  if (isDesktop) {
    window.addEventListener("appinstalled", handleDesktopAppInstalled);
    standaloneQuery?.addEventListener("change", handleStandaloneChange);
  }
  if (!canReportInstalledApps) {
    scheduleDeadlineAfter(UNSUPPORTED_SETTLE_MS);
    return;
  }
  scheduleDeadlineAfter(POLL_TIMEOUT_MS);
  runTimers.pollIntervalId = window.setInterval(
    () => void checkInstalled(),
    POLL_INTERVAL_MS,
  );
  document.addEventListener("visibilitychange", handleVisibilityChange);
  // One check straight away, so a browser that rejects the call is found out
  // at the accept and its shorter wait starts from there.
  void checkInstalled();
}

/** Returns the status to "idle" and ends any run still in progress. */
function clearInstallProgress(): void {
  stopActiveRun?.();
  setInstallProgressStatus("idle");
}

/** The current status, read outside render (an effect checking it is still current). */
export function readInstallProgressStatus(): InstallProgressStatus {
  return installProgressStatus;
}

function subscribeToInstallProgress(onStoreChange: () => void): () => void {
  installProgressSubscribers.add(onStoreChange);
  return () => {
    installProgressSubscribers.delete(onStoreChange);
  };
}

function getInstallProgressSnapshot(): InstallProgressStatus {
  return installProgressStatus;
}

// Server / prerender: no install can be under way.
function getInstallProgressServerSnapshot(): InstallProgressStatus {
  return "idle";
}

/**
 * Reads where an accepted install stands. Every caller shares one store, so
 * the screen mounted at the app root sees a run started from any install
 * button on any route.
 */
export function useInstallProgress(): {
  status: InstallProgressStatus;
  clearInstallProgress: () => void;
} {
  const status = useSyncExternalStore(
    subscribeToInstallProgress,
    getInstallProgressSnapshot,
    getInstallProgressServerSnapshot,
  );
  return { status, clearInstallProgress };
}
