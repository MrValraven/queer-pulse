import type {
  AcceptCinemaSubmissionBody,
  AdminCinemaSubmission,
  AdminCinemaSubmissionRow,
  AdminCinemaSubmissionsQuery,
  CinemaPlaybackSession,
  DeclineCinemaSubmissionBody,
  Paginated,
  SetCinemaSubmissionStatusBody,
} from "../../../cinema/api/cinema.types";

/**
 * The submissions queue of the Cinema staff console: the list, one
 * submission in full, the three decisions and the screener playback. Every
 * decision answers the submission as it now stands. Screener links and
 * notes travel in these answers only and never reach a log.
 */
export interface CinemaAdminQueuesPort {
  /** One page of the submissions list for a status filter and a page. */
  readonly readSubmissions: (
    query: AdminCinemaSubmissionsQuery,
  ) => Promise<Paginated<AdminCinemaSubmissionRow>>;
  /** One submission in full, for the sheet. */
  readonly readSubmission: (
    submissionId: string,
  ) => Promise<AdminCinemaSubmission>;
  /** Moves an open submission between received and in review. */
  readonly setSubmissionStatus: (
    submissionId: string,
    body: SetCinemaSubmissionStatusBody,
  ) => Promise<AdminCinemaSubmission>;
  /** Accepts the submission, with a draft film when the body asks for one. */
  readonly acceptSubmission: (
    submissionId: string,
    body: AcceptCinemaSubmissionBody,
  ) => Promise<AdminCinemaSubmission>;
  /** Declines the submission; the note reaches the submitter. */
  readonly declineSubmission: (
    submissionId: string,
    body: DeclineCinemaSubmissionBody,
  ) => Promise<AdminCinemaSubmission>;
  /** A staff playback session of the submission's uploaded file, signed and
   *  short lived, that records no progress and no view. */
  readonly createSubmissionPlayback: (
    submissionId: string,
  ) => Promise<CinemaPlaybackSession>;
}
