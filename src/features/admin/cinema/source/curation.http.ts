import {
  createAdminCinemaCollection,
  createAdminCinemaOpenCall,
  deleteAdminCinemaCollection,
  deleteAdminCinemaOpenCall,
  deleteAdminCinemaProgrammeWeek,
  getAdminCinemaCollections,
  getAdminCinemaOpenCalls,
  getAdminCinemaProgramme,
  publishAdminCinemaCollection,
  publishAdminCinemaOpenCall,
  reorderAdminCinemaCollections,
  replaceAdminCinemaCollectionCurators,
  replaceAdminCinemaCollectionTitles,
  saveAdminCinemaProgrammeWeek,
  unpublishAdminCinemaCollection,
  unpublishAdminCinemaOpenCall,
  updateAdminCinemaCollection,
  updateAdminCinemaOpenCall,
} from "../../api/cinemaAdminCuration.api";
import type { CinemaAdminCurationPort } from "./curation";

/**
 * Live: every method calls the staff curation API. Each call goes through
 * an arrow so a spec that mocks the API module with only the calls it needs
 * still builds the adapter.
 */
export function createHttpCinemaAdminCurationPort(): CinemaAdminCurationPort {
  return {
    readCollections: () => getAdminCinemaCollections(),
    createCollection: (body) => createAdminCinemaCollection(body),
    updateCollection: (collectionId, body) =>
      updateAdminCinemaCollection(collectionId, body),
    replaceCollectionTitles: (collectionId, body) =>
      replaceAdminCinemaCollectionTitles(collectionId, body),
    replaceCollectionCurators: (collectionId, body) =>
      replaceAdminCinemaCollectionCurators(collectionId, body),
    reorderCollections: (body) => reorderAdminCinemaCollections(body),
    publishCollection: (collectionId) =>
      publishAdminCinemaCollection(collectionId),
    unpublishCollection: (collectionId) =>
      unpublishAdminCinemaCollection(collectionId),
    deleteCollection: (collectionId) =>
      deleteAdminCinemaCollection(collectionId),
    readProgramme: (before) => getAdminCinemaProgramme(before),
    saveProgrammeWeek: (weekStartsOn, body) =>
      saveAdminCinemaProgrammeWeek(weekStartsOn, body),
    deleteProgrammeWeek: (weekStartsOn) =>
      deleteAdminCinemaProgrammeWeek(weekStartsOn),
    readOpenCalls: () => getAdminCinemaOpenCalls(),
    createOpenCall: (body) => createAdminCinemaOpenCall(body),
    updateOpenCall: (openCallId, body) =>
      updateAdminCinemaOpenCall(openCallId, body),
    publishOpenCall: (openCallId) => publishAdminCinemaOpenCall(openCallId),
    unpublishOpenCall: (openCallId) => unpublishAdminCinemaOpenCall(openCallId),
    deleteOpenCall: (openCallId) => deleteAdminCinemaOpenCall(openCallId),
  };
}
