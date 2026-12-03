import { ApiError } from "../../shared/api/client";
import {
  apiErrorCode,
  causeErrorKey,
  type CauseErrorCopy,
} from "../../shared/api/causeErrorKey";
import { CINEMA_ERROR_CODES, type CinemaErrorCode } from "./api/cinema.types";

/**
 * Each Cinema machine code (contract section 5, plus the cross-plan handoff
 * codes) maps to the catalog line that names its cause. Keys follow
 * `cinema:errors.<code without cinema_ in lowerCamelCase>`. A literal object,
 * never generated at runtime, so a grep finds each key; a total `Record` so a
 * code added to the union without a line fails tsc.
 */
export const CINEMA_ERROR_MESSAGE_KEY: Record<CinemaErrorCode, string> = {
  cinema_access_required: "cinema:errors.accessRequired",
  cinema_access_request_exists: "cinema:errors.accessRequestExists",
  cinema_access_already_granted: "cinema:errors.accessAlreadyGranted",
  cinema_access_request_not_found: "cinema:errors.accessRequestNotFound",
  cinema_member_not_found: "cinema:errors.memberNotFound",
  cinema_title_not_found: "cinema:errors.titleNotFound",
  cinema_title_no_playable_asset: "cinema:errors.titleNoPlayableAsset",
  cinema_progress_beyond_duration: "cinema:errors.progressBeyondDuration",
  cinema_mux_unavailable: "cinema:errors.muxUnavailable",
  cinema_upload_already_processing: "cinema:errors.uploadAlreadyProcessing",
  cinema_publish_not_ready: "cinema:errors.publishNotReady",
  cinema_publish_missing_format: "cinema:errors.publishMissingFormat",
  cinema_title_removed: "cinema:errors.titleRemoved",
  cinema_title_already_removed: "cinema:errors.titleAlreadyRemoved",
  cinema_title_not_removed: "cinema:errors.titleNotRemoved",
  cinema_restore_filmmaker_withdrawn: "cinema:errors.restoreFilmmakerWithdrawn",
  cinema_slug_taken: "cinema:errors.slugTaken",
  cinema_credit_not_found: "cinema:errors.creditNotFound",
  cinema_not_credit_owner: "cinema:errors.notCreditOwner",
  cinema_credit_limit: "cinema:errors.creditLimit",
  cinema_credit_order_mismatch: "cinema:errors.creditOrderMismatch",
  cinema_persona_not_linkable: "cinema:errors.personaNotLinkable",
  cinema_curator_persona_kind: "cinema:errors.curatorPersonaKind",
  cinema_why_curator_not_curating: "cinema:errors.whyCuratorNotCurating",
  cinema_content_note_limit: "cinema:errors.contentNoteLimit",
  cinema_caption_track_not_found: "cinema:errors.captionTrackNotFound",
  cinema_caption_track_exists: "cinema:errors.captionTrackExists",
  cinema_caption_track_limit: "cinema:errors.captionTrackLimit",
  cinema_captions_not_webvtt: "cinema:errors.captionsNotWebvtt",
  cinema_captions_upload_not_maintainer:
    "cinema:errors.captionsUploadNotMaintainer",
  cinema_upload_wrong_kind: "cinema:errors.uploadWrongKind",
  cinema_collection_not_found: "cinema:errors.collectionNotFound",
  cinema_collection_publish_empty: "cinema:errors.collectionPublishEmpty",
  cinema_collection_not_draft: "cinema:errors.collectionNotDraft",
  cinema_collection_order_mismatch: "cinema:errors.collectionOrderMismatch",
  cinema_programme_week_not_found: "cinema:errors.programmeWeekNotFound",
  cinema_programme_week_not_monday: "cinema:errors.programmeWeekNotMonday",
  cinema_programme_title_not_visible: "cinema:errors.programmeTitleNotVisible",
  cinema_filmmaker_not_found: "cinema:errors.filmmakerNotFound",
  cinema_curator_not_found: "cinema:errors.curatorNotFound",
  cinema_open_call_not_found: "cinema:errors.openCallNotFound",
  cinema_open_call_closed: "cinema:errors.openCallClosed",
  cinema_open_call_deadline_past: "cinema:errors.openCallDeadlinePast",
  cinema_open_call_not_draft: "cinema:errors.openCallNotDraft",
  cinema_submission_not_found: "cinema:errors.submissionNotFound",
  cinema_submission_limit: "cinema:errors.submissionLimit",
  cinema_terms_version_outdated: "cinema:errors.termsVersionOutdated",
  cinema_rights_not_confirmed: "cinema:errors.rightsNotConfirmed",
  cinema_not_persona_owner: "cinema:errors.notPersonaOwner",
  cinema_submission_persona_kind: "cinema:errors.submissionPersonaKind",
  cinema_submission_persona_required: "cinema:errors.submissionPersonaRequired",
  cinema_submission_not_open: "cinema:errors.submissionNotOpen",
  cinema_submission_not_withdrawable: "cinema:errors.submissionNotWithdrawable",
  cinema_takedown_report_mismatch: "cinema:errors.takedownReportMismatch",
  cinema_takedown_report_not_open: "cinema:errors.takedownReportNotOpen",
  cinema_captions_file_missing: "cinema:errors.captionsFileMissing",
  cinema_storage_unavailable: "cinema:errors.storageUnavailable",
  cinema_screener_url_required: "cinema:errors.screenerUrlRequired",
  cinema_video_wrong_type: "cinema:errors.videoWrongType",
  cinema_video_not_a_video: "cinema:errors.videoNotAVideo",
  cinema_video_too_large: "cinema:errors.videoTooLarge",
  cinema_video_too_long: "cinema:errors.videoTooLong",
  cinema_video_no_picture: "cinema:errors.videoNoPicture",
  cinema_video_upload_expired: "cinema:errors.videoUploadExpired",
  cinema_video_upload_failed: "cinema:errors.videoUploadFailed",
  cinema_video_processing_failed: "cinema:errors.videoProcessingFailed",
  cinema_submission_video_locked: "cinema:errors.submissionVideoLocked",
  cinema_submission_video_processing: "cinema:errors.submissionVideoProcessing",
  cinema_submission_file_needs_draft: "cinema:errors.submissionFileNeedsDraft",
  cinema_submission_no_film: "cinema:errors.submissionNoFilm",
  cinema_submission_video_not_ready: "cinema:errors.submissionVideoNotReady",
  cinema_submission_self_review: "cinema:errors.submissionSelfReview",
};

const CINEMA_ERROR_CODE_SET: ReadonlySet<string> = new Set(CINEMA_ERROR_CODES);

/** The Cinema code on an `ApiError` body, or null for any other failure or feature's code. */
export function cinemaErrorCodeOf(error: unknown): CinemaErrorCode | null {
  if (!(error instanceof ApiError)) return null;
  const code = apiErrorCode(error);
  if (code === null || !CINEMA_ERROR_CODE_SET.has(code)) return null;
  return code as CinemaErrorCode;
}

export function isCinemaErrorCode(
  error: unknown,
  code: CinemaErrorCode,
): boolean {
  return cinemaErrorCodeOf(error) === code;
}

/**
 * The catalog key naming why a Cinema action failed. Offline, timeout,
 * restriction, inactive membership, CSRF and upload refusals keep their
 * shared lines through `causeErrorKey`.
 */
export function cinemaErrorMessageKeyOf(error: unknown): CauseErrorCopy {
  return causeErrorKey(error, CINEMA_ERROR_MESSAGE_KEY);
}
