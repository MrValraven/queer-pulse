import { adminQueue } from "../queue/adminQueue";
import {
  getAdminMagazineSubmissions,
  type AdminMagazineSubmissionDTO,
  type MagazineSubmissionStatus,
} from "./adminMagazineSubmissions.api";

export type AdminMagazineSubmissionFilter = MagazineSubmissionStatus | "all";

/**
 * Platform-wide story-submission list for the admin oversight page, paginated
 * and optionally filtered by status. Demo mode returns the colocated fixture
 * (filtered client-side) as a single synthetic page and never hits the network —
 * this is an admin-only endpoint that 403s otherwise, and the fixture is
 * fabricated data that must not surface as platform truth in live mode. Live mode
 * calls `GET /admin/magazine-submissions?page&status`, stopping once
 * `page * pageSize` reaches the server's real `total`.
 *
 * A decided or reopened row stays on every tab that holds it until the next
 * refetch.
 */
export const magazineSubmissionQueue = adminQueue<
  AdminMagazineSubmissionDTO,
  { status: AdminMagazineSubmissionFilter }
>({
  keyPrefix: "admin-magazine-submissions",
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminMagazineSubmissions({
      page: pageParam,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () =>
    (await import("../adminMagazineSubmissions.data"))
      .ADMIN_MAGAZINE_SUBMISSIONS,
  matchesFilter: (submission, { status }) =>
    status === "all" || submission.status === status,
  shouldDropRowsLeavingFilter: false,
});

/** One status tab of the story-submission queue. */
export function useAdminMagazineSubmissions(
  filter: AdminMagazineSubmissionFilter,
) {
  const { query, rows, total } = magazineSubmissionQueue.useList({
    status: filter,
  });
  return { ...query, submissions: rows, total };
}
