import { DEMO_LATENCY_MS } from "../../api/demoAwareMutation";
import { uploadCinemaVideo } from "../../api/cinemaMuxUpload";
import type { CinemaAdminTitlesPort } from "./titles";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../demo/cinemaAdminDemoTitles");
}

/** The pause the demo takes before a film write, as the round trip would. */
function waitForDemoWrite(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
}

/**
 * Demo: every method answers from the demo film store, which refuses with
 * the server's codes. Reads answer at once; each film write waits
 * `DEMO_LATENCY_MS` first. The upload steps its progress without a network
 * call, and the read after it marks the bytes received, since the demo has
 * no Mux webhook.
 */
export function createDemoCinemaAdminTitlesPort(): CinemaAdminTitlesPort {
  return {
    readTitleCounts: async () =>
      (await loadDemoStore()).demoGetAdminCinemaCounts(),
    readTitles: async (query) =>
      (await loadDemoStore()).demoGetAdminCinemaTitles(query),
    readTitle: async (titleId) =>
      (await loadDemoStore()).demoGetAdminCinemaTitle(titleId),
    createTitle: async (body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoCreateAdminCinemaTitle(body);
    },
    updateTitle: async (titleId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoUpdateAdminCinemaTitle(titleId, body);
    },
    publishTitle: async (titleId) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoPublishAdminCinemaTitle(titleId);
    },
    unpublishTitle: async (titleId) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoUnpublishAdminCinemaTitle(titleId);
    },
    takeDownTitle: async (titleId, body) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoTakeDownAdminCinemaTitle(
        titleId,
        body,
      );
    },
    restoreTitle: async (titleId) => {
      await waitForDemoWrite();
      return (await loadDemoStore()).demoRestoreAdminCinemaTitle(titleId);
    },
    deleteTitle: async (titleId) => {
      await waitForDemoWrite();
      (await loadDemoStore()).demoDeleteAdminCinemaTitle(titleId);
    },
    createTitlePreview: async (titleId) =>
      (await loadDemoStore()).demoCreateAdminCinemaPreview(titleId),
    searchListenablePersonas: async (searchTerm, kind) =>
      (await loadDemoStore()).demoSearchAdminCinemaPersonas(searchTerm, kind),
    // Steps 20 percent every 120 ms, then resolves.
    uploadTitleVideo: (request) =>
      uploadCinemaVideo({ ...request, demoMode: true }),
    readTitleAfterUpload: async (titleId) => {
      const store = await loadDemoStore();
      store.demoMarkAdminCinemaUploadReceived(titleId);
      return store.demoRefreshAdminCinemaTitle(titleId);
    },
  };
}
