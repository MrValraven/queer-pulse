import {
  dismissAdminCinemaAccessRequest,
  getAdminCinemaAccessRequests,
  getAdminMemberCinemaAccess,
  grantAdminCinemaAccessRequest,
  grantAdminMemberCinemaAccess,
  revokeAdminMemberCinemaAccess,
} from "../../api/cinemaAdminAccess.api";
import type { CinemaAdminAccessPort } from "./access";

/**
 * Live: every method calls the staff access API. Each call goes through an
 * arrow so a spec that mocks the API module with only the calls it needs
 * still builds the adapter.
 */
export function createHttpCinemaAdminAccessPort(): CinemaAdminAccessPort {
  return {
    // No grant is an empty 200 that the client reads as undefined, so
    // undefined and null both answer "no grant".
    readMemberAccess: async (memberId) =>
      (await getAdminMemberCinemaAccess(memberId)) ?? null,
    grantMemberAccess: (memberId) => grantAdminMemberCinemaAccess(memberId),
    revokeMemberAccess: (memberId) => revokeAdminMemberCinemaAccess(memberId),
    readAccessRequests: (cursor) => getAdminCinemaAccessRequests(cursor),
    grantAccessRequest: (requestId) => grantAdminCinemaAccessRequest(requestId),
    dismissAccessRequest: (requestId) =>
      dismissAdminCinemaAccessRequest(requestId),
  };
}
