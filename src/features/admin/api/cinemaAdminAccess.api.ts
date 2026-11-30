import type { InfiniteData } from "@tanstack/react-query";
import {
  apiDelete,
  apiGet,
  apiGetNullable,
  apiPost,
} from "../../../shared/api/client";
import type {
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../cinema/api/cinema.types";

// Member Cinema access (contract 4.1): the drawer line and the Waiting queue.

const requestsPath = "/admin/cinema/access-requests";
const requestPath = (requestId: string) =>
  `${requestsPath}/${encodeURIComponent(requestId)}`;
const memberAccessPath = (memberId: string) =>
  `/admin/members/${encodeURIComponent(memberId)}/cinema-access`;

/** GET /admin/members/:id/cinema-access: the grant, or null (an empty 200). */
export const getAdminMemberCinemaAccess = (memberId: string) =>
  apiGetNullable<CinemaAccessGrant>(memberAccessPath(memberId));

/** POST /admin/members/:id/cinema-access (200, idempotent). */
export const grantAdminMemberCinemaAccess = (memberId: string) =>
  apiPost<CinemaAccessGrant>(memberAccessPath(memberId));

/** DELETE /admin/members/:id/cinema-access (204, idempotent). */
export const revokeAdminMemberCinemaAccess = (memberId: string) =>
  apiDelete<void>(memberAccessPath(memberId));

/** GET /admin/cinema/access-requests?cursor= (30 a page, oldest first). */
export const getAdminCinemaAccessRequests = (cursor: string | null) =>
  apiGet<AdminCinemaAccessRequestPage>(
    cursor
      ? `${requestsPath}?cursor=${encodeURIComponent(cursor)}`
      : requestsPath,
  );

/** POST /admin/cinema/access-requests/:requestId/grant */
export const grantAdminCinemaAccessRequest = (requestId: string) =>
  apiPost<CinemaAccessGrant>(`${requestPath(requestId)}/grant`);

/** DELETE /admin/cinema/access-requests/:requestId: quiet, the member hears
 *  nothing. Idempotent. */
export const dismissAdminCinemaAccessRequest = (requestId: string) =>
  apiDelete<void>(requestPath(requestId));

/** The loaded pages without the rows `isRemoved` picks, each page's
 *  `totalCount` lowered by what left. A pure cache rewrite, so the drawer's
 *  grant can reuse it without loading the hooks module. Returns the same
 *  object when nothing matched. */
export function cinemaAccessRequestPagesWithout(
  data: InfiniteData<AdminCinemaAccessRequestPage> | undefined,
  isRemoved: (request: AdminCinemaAccessRequest) => boolean,
): InfiniteData<AdminCinemaAccessRequestPage> | undefined {
  if (!data) return data;
  const removedCount = data.pages
    .flatMap((page) => page.items)
    .filter(isRemoved).length;
  if (removedCount === 0) return data;
  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      items: page.items.filter((request) => !isRemoved(request)),
      totalCount: Math.max(0, page.totalCount - removedCount),
    })),
  };
}
