import type {
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";

/**
 * The access area of the Cinema staff console: a member's Cinema grant (the
 * member drawer line) and the Waiting queue of access requests.
 */
export interface CinemaAdminAccessPort {
  /** The member's Cinema grant, or null when they hold none. */
  readonly readMemberAccess: (
    memberId: string,
  ) => Promise<CinemaAccessGrant | null>;
  /** Grants the member Cinema access (idempotent). The grant also files
   *  away the member's Waiting request. */
  readonly grantMemberAccess: (memberId: string) => Promise<CinemaAccessGrant>;
  /** Takes the member's Cinema access away (idempotent). Answers nothing. */
  readonly revokeMemberAccess: (memberId: string) => Promise<void>;
  /** One page of the Waiting queue, oldest first, after `cursor` (null for
   *  the first page). */
  readonly readAccessRequests: (
    cursor: string | null,
  ) => Promise<AdminCinemaAccessRequestPage>;
  /** Grants the request's member access; refused with
   *  `cinema_access_request_not_found` once another console handled it. */
  readonly grantAccessRequest: (
    requestId: string,
  ) => Promise<CinemaAccessGrant>;
  /** Dismisses the request quietly: the member hears nothing. Answers
   *  nothing. */
  readonly dismissAccessRequest: (requestId: string) => Promise<void>;
}
