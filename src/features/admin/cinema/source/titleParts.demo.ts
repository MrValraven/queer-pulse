import { uploadCinemaCaptionFile } from "../../api/cinemaCaptionUpload";
import { DEMO_LATENCY_MS } from "../../api/demoAwareMutation";
import {
  assertCaptionFileAccepted,
  type CinemaAdminTitlePartsPort,
} from "./titleParts";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../demo/cinemaAdminDemoTitles");
}

/** The pause the demo takes before a credit, note or track edit, as the
 *  round trip would. */
function waitForDemoWrite(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
}

/**
 * Demo: every method answers from the demo film store, which refuses with
 * the server's codes. Each write waits `DEMO_LATENCY_MS` first, except the
 * two that follow a caption file store (adding a track, replacing its
 * file): storing the file already takes its own pause, so they answer at
 * once. The caption file gets the same device check as live and a made-up
 * storage key.
 */
export function createDemoCinemaAdminTitlePartsPort(): CinemaAdminTitlePartsPort {
  return {
    addCredit: async (titleId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoAddAdminCinemaCredit(titleId, body);
    },
    updateCredit: async (creditId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoUpdateAdminCinemaCredit(
        creditId,
        body,
      );
    },
    removeCredit: async (creditId) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoRemoveAdminCinemaCredit(creditId);
    },
    reorderCredits: async (titleId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoReorderAdminCinemaCredits(
        titleId,
        body,
      );
    },
    replaceContentNotes: async (titleId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoReplaceAdminCinemaContentNotes(
        titleId,
        body,
      );
    },
    storeCaptionFile: async (file) => {
      await assertCaptionFileAccepted(file);
      return uploadCinemaCaptionFile(file, true);
    },
    addCaptionTrack: async (titleId, body) =>
      (await loadDemoStore()).demoAddAdminCinemaCaptionTrack(titleId, body),
    updateCaptionTrack: async (trackId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoUpdateAdminCinemaCaptionTrack(
        trackId,
        body,
      );
    },
    replaceCaptionFile: async (trackId, body) =>
      (await loadDemoStore()).demoReplaceAdminCinemaCaptionFile(trackId, body),
    removeCaptionTrack: async (trackId) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoRemoveAdminCinemaCaptionTrack(trackId);
    },
  };
}
