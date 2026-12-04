import type { CinemaAdminCurationPort } from "./curation";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../demo/cinemaAdminDemoCuration");
}

/**
 * Demo: every method answers from the demo curation store, which refuses
 * with the server's codes. Reads and writes both answer at once: the
 * curation writes never took the demo write pause.
 */
export function createDemoCinemaAdminCurationPort(): CinemaAdminCurationPort {
  return {
    readCollections: async () =>
      (await loadDemoStore()).demoGetAdminCinemaCollections(),
    createCollection: async (body) =>
      (await loadDemoStore()).demoCreateAdminCinemaCollection(body),
    updateCollection: async (collectionId, body) =>
      (await loadDemoStore()).demoUpdateAdminCinemaCollection(
        collectionId,
        body,
      ),
    replaceCollectionTitles: async (collectionId, body) =>
      (await loadDemoStore()).demoReplaceAdminCinemaCollectionTitles(
        collectionId,
        body,
      ),
    replaceCollectionCurators: async (collectionId, body) =>
      (await loadDemoStore()).demoReplaceAdminCinemaCollectionCurators(
        collectionId,
        body,
      ),
    reorderCollections: async (body) =>
      (await loadDemoStore()).demoReorderAdminCinemaCollections(body),
    publishCollection: async (collectionId) =>
      (await loadDemoStore()).demoPublishAdminCinemaCollection(collectionId),
    unpublishCollection: async (collectionId) =>
      (await loadDemoStore()).demoUnpublishAdminCinemaCollection(collectionId),
    deleteCollection: async (collectionId) => {
      (await loadDemoStore()).demoDeleteAdminCinemaCollection(collectionId);
    },
    readProgramme: async (before) =>
      (await loadDemoStore()).demoGetAdminCinemaProgramme(before),
    saveProgrammeWeek: async (weekStartsOn, body) =>
      (await loadDemoStore()).demoSaveAdminCinemaProgrammeWeek(
        weekStartsOn,
        body,
      ),
    deleteProgrammeWeek: async (weekStartsOn) => {
      (await loadDemoStore()).demoDeleteAdminCinemaProgrammeWeek(weekStartsOn);
    },
    readOpenCalls: async () =>
      (await loadDemoStore()).demoGetAdminCinemaOpenCalls(),
    createOpenCall: async (body) =>
      (await loadDemoStore()).demoCreateAdminCinemaOpenCall(body),
    updateOpenCall: async (openCallId, body) =>
      (await loadDemoStore()).demoUpdateAdminCinemaOpenCall(openCallId, body),
    publishOpenCall: async (openCallId) =>
      (await loadDemoStore()).demoPublishAdminCinemaOpenCall(openCallId),
    unpublishOpenCall: async (openCallId) =>
      (await loadDemoStore()).demoUnpublishAdminCinemaOpenCall(openCallId),
    deleteOpenCall: async (openCallId) => {
      (await loadDemoStore()).demoDeleteAdminCinemaOpenCall(openCallId);
    },
  };
}
