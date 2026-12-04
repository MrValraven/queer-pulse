import {
  acceptAdminCinemaSubmission,
  createAdminCinemaSubmissionPlayback,
  declineAdminCinemaSubmission,
  getAdminCinemaSubmission,
  getAdminCinemaSubmissions,
  setAdminCinemaSubmissionStatus,
} from "../../api/cinemaAdminSubmissions.api";
import type { CinemaAdminQueuesPort } from "./queues";

/**
 * Live: every method calls the staff submissions API. Each call goes
 * through an arrow so a spec that mocks the API module with only the calls
 * it needs still builds the adapter.
 */
export function createHttpCinemaAdminQueuesPort(): CinemaAdminQueuesPort {
  return {
    readSubmissions: (query) => getAdminCinemaSubmissions(query),
    readSubmission: (submissionId) => getAdminCinemaSubmission(submissionId),
    setSubmissionStatus: (submissionId, body) =>
      setAdminCinemaSubmissionStatus(submissionId, body),
    acceptSubmission: (submissionId, body) =>
      acceptAdminCinemaSubmission(submissionId, body),
    declineSubmission: (submissionId, body) =>
      declineAdminCinemaSubmission(submissionId, body),
    createSubmissionPlayback: (submissionId) =>
      createAdminCinemaSubmissionPlayback(submissionId),
  };
}
