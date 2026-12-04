import type { CinemaAdminQueuesPort } from "./queues";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../demo/cinemaAdminDemoQueues");
}

/**
 * Demo: every method answers from the demo queue store, which refuses with
 * the server's codes. Reads and decisions both answer at once: the queue
 * writes never took the demo write pause. The playback session carries no
 * stream, so the player paints the poster still.
 */
export function createDemoCinemaAdminQueuesPort(): CinemaAdminQueuesPort {
  return {
    readSubmissions: async (query) =>
      (await loadDemoStore()).demoGetAdminCinemaSubmissions(query),
    readSubmission: async (submissionId) =>
      (await loadDemoStore()).demoGetAdminCinemaSubmission(submissionId),
    setSubmissionStatus: async (submissionId, body) =>
      (await loadDemoStore()).demoSetAdminCinemaSubmissionStatus(
        submissionId,
        body,
      ),
    acceptSubmission: async (submissionId, body) =>
      (await loadDemoStore()).demoAcceptAdminCinemaSubmission(
        submissionId,
        body,
      ),
    declineSubmission: async (submissionId, body) =>
      (await loadDemoStore()).demoDeclineAdminCinemaSubmission(
        submissionId,
        body,
      ),
    createSubmissionPlayback: async (submissionId) =>
      (await loadDemoStore()).demoCreateAdminCinemaSubmissionPlayback(
        submissionId,
      ),
  };
}
