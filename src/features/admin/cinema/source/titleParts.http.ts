import {
  addAdminCinemaCaptionTrack,
  addAdminCinemaCredit,
  removeAdminCinemaCaptionTrack,
  removeAdminCinemaCredit,
  reorderAdminCinemaCredits,
  replaceAdminCinemaCaptionFile,
  replaceAdminCinemaContentNotes,
  updateAdminCinemaCaptionTrack,
  updateAdminCinemaCredit,
} from "../../api/cinemaAdminTitles.api";
import { uploadCinemaCaptionFile } from "../../api/cinemaCaptionUpload";
import {
  assertCaptionFileAccepted,
  type CinemaAdminTitlePartsPort,
} from "./titleParts";

/**
 * Live: every method calls the staff film API, and a caption file is
 * presigned and PUT to storage. Each call goes through an arrow so a spec
 * that mocks the API module with only the calls it needs still builds the
 * adapter.
 */
export function createHttpCinemaAdminTitlePartsPort(): CinemaAdminTitlePartsPort {
  return {
    addCredit: (titleId, body) => addAdminCinemaCredit(titleId, body),
    updateCredit: (creditId, body) => updateAdminCinemaCredit(creditId, body),
    removeCredit: (creditId) => removeAdminCinemaCredit(creditId),
    reorderCredits: (titleId, body) => reorderAdminCinemaCredits(titleId, body),
    replaceContentNotes: (titleId, body) =>
      replaceAdminCinemaContentNotes(titleId, body),
    storeCaptionFile: async (file) => {
      await assertCaptionFileAccepted(file);
      return uploadCinemaCaptionFile(file, false);
    },
    addCaptionTrack: (titleId, body) =>
      addAdminCinemaCaptionTrack(titleId, body),
    updateCaptionTrack: (trackId, body) =>
      updateAdminCinemaCaptionTrack(trackId, body),
    replaceCaptionFile: (trackId, body) =>
      replaceAdminCinemaCaptionFile(trackId, body),
    removeCaptionTrack: (trackId) => removeAdminCinemaCaptionTrack(trackId),
  };
}
