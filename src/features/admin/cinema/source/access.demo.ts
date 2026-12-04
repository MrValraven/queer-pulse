import type { CinemaAdminAccessPort } from "./access";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../demo/cinemaAdminDemoQueues");
}

/**
 * Demo: every method answers from the demo access store, which refuses with
 * the server's codes. Reads and writes both answer at once: the access
 * writes never took the demo write pause.
 */
export function createDemoCinemaAdminAccessPort(): CinemaAdminAccessPort {
  return {
    readMemberAccess: async (memberId) =>
      (await loadDemoStore()).demoGetAdminMemberCinemaAccess(memberId),
    grantMemberAccess: async (memberId) =>
      (await loadDemoStore()).demoGrantAdminMemberCinemaAccess(memberId),
    revokeMemberAccess: async (memberId) => {
      (await loadDemoStore()).demoRevokeAdminMemberCinemaAccess(memberId);
    },
    readAccessRequests: async (cursor) =>
      (await loadDemoStore()).demoGetAdminCinemaAccessRequests(cursor),
    grantAccessRequest: async (requestId) =>
      (await loadDemoStore()).demoGrantAdminCinemaAccessRequest(requestId),
    dismissAccessRequest: async (requestId) => {
      (await loadDemoStore()).demoDismissAdminCinemaAccessRequest(requestId);
    },
  };
}
