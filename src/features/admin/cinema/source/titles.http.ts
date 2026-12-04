import {
  createAdminCinemaPreview,
  createAdminCinemaTitle,
  deleteAdminCinemaTitle,
  getAdminCinemaCounts,
  getAdminCinemaTitle,
  getAdminCinemaTitles,
  publishAdminCinemaTitle,
  refreshAdminCinemaTitle,
  restoreAdminCinemaTitle,
  searchAdminCinemaPersonas,
  takeDownAdminCinemaTitle,
  unpublishAdminCinemaTitle,
  updateAdminCinemaTitle,
} from "../../api/cinemaAdminTitles.api";
import { uploadCinemaVideo } from "../../api/cinemaMuxUpload";
import type { CinemaAdminTitlesPort } from "./titles";

/**
 * Live: every method calls the staff film API. Each call goes through an
 * arrow so a spec that mocks the API module with only the calls it needs
 * still builds the adapter.
 */
export function createHttpCinemaAdminTitlesPort(): CinemaAdminTitlesPort {
  return {
    readTitleCounts: () => getAdminCinemaCounts(),
    readTitles: (query) => getAdminCinemaTitles(query),
    readTitle: (titleId) => getAdminCinemaTitle(titleId),
    createTitle: (body) => createAdminCinemaTitle(body),
    updateTitle: (titleId, body) => updateAdminCinemaTitle(titleId, body),
    publishTitle: (titleId) => publishAdminCinemaTitle(titleId),
    unpublishTitle: (titleId) => unpublishAdminCinemaTitle(titleId),
    takeDownTitle: (titleId, body) => takeDownAdminCinemaTitle(titleId, body),
    restoreTitle: (titleId) => restoreAdminCinemaTitle(titleId),
    deleteTitle: (titleId) => deleteAdminCinemaTitle(titleId),
    createTitlePreview: (titleId) => createAdminCinemaPreview(titleId),
    searchListenablePersonas: (searchTerm, kind) =>
      searchAdminCinemaPersonas(searchTerm, kind),
    // Mints the one-time Mux URL and PUTs the bytes with progress.
    uploadTitleVideo: (request) =>
      uploadCinemaVideo({ ...request, demoMode: false }),
    // Asks the server to read the Mux ingest state now.
    readTitleAfterUpload: (titleId) => refreshAdminCinemaTitle(titleId),
  };
}
