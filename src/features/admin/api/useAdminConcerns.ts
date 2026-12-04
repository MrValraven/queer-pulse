import { adminQueue } from "../queue/adminQueue";
import {
  getAdminConcerns,
  type AdminConcernDTO,
  type ConcernStatus,
} from "./adminConcerns.api";

export type AdminConcernStatusFilter = ConcernStatus | "all";

/**
 * Platform-wide governance-concern list for the admin dashboard, paginated and
 * optionally filtered by triage status (server-side). Keys are
 * `["admin-concerns", demoMode, filter]`, so a triage updates the row's status
 * on every filter tab at once. Demo mode returns the colocated fixture
 * (filtered client-side) as one synthetic page and never hits the network:
 * this endpoint is admin-only and 403s otherwise, and the fixture is
 * fabricated data that must not surface as platform truth in live mode. Live
 * mode calls `GET /intakes?kind=governance_concern&status&page`, stopping once
 * `page * pageSize` reaches the server's real `total`. A triaged row stays on
 * every tab that holds it until the next refetch.
 */
export const concernQueue = adminQueue<
  AdminConcernDTO,
  { status: AdminConcernStatusFilter }
>({
  keyPrefix: "admin-concerns",
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminConcerns({
      page: pageParam,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () => (await import("../adminConcerns.data")).ADMIN_CONCERNS,
  matchesFilter: (concern, { status }) =>
    status === "all" || concern.status === status,
  shouldDropRowsLeavingFilter: false,
});

/** One status tab of the governance-concern list. */
export function useAdminConcerns(filter: AdminConcernStatusFilter) {
  const { query, rows, total } = concernQueue.useList({ status: filter });
  return { ...query, concerns: rows, total };
}
