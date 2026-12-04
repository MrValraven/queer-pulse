import { adminQueue } from "../queue/adminQueue";
import {
  getAdminIntakes,
  type AdminIntakeDTO,
  type AdminIntakeKind,
  type AdminIntakeListDTO,
  type AdminIntakeStatus,
} from "./adminIntakes.api";

/** "all" is the console's own idea, not a server value: it just omits the
 *  matching query parameter. */
export type AdminIntakeKindFilter = AdminIntakeKind | "all";
export type AdminIntakeStatusFilter = AdminIntakeStatus | "all";

export interface AdminIntakeFilters {
  kind: AdminIntakeKindFilter;
  status: AdminIntakeStatusFilter;
}

/**
 * The platform-wide intake list behind `/admin/intakes`, paginated and
 * optionally narrowed by kind and triage status (both server-side). Keys are
 * `["admin-intakes", demoMode, kind, status]`, so a triage can patch and
 * invalidate every filter tab at once.
 *
 * Demo mode returns the colocated fixture, filtered client-side, as one
 * synthetic page and never touches the network: the endpoint is admin-only and
 * 403s otherwise, and the fixture is fabricated data that must never read as
 * platform truth. Live mode calls `GET /intakes?kind&status&page`, stopping once
 * `page * pageSize` reaches the server's real `total`. A triaged row stays on
 * every tab that holds it until the next refetch.
 */
export const intakeQueue = adminQueue<
  AdminIntakeDTO,
  AdminIntakeFilters,
  AdminIntakeListDTO
>({
  keyPrefix: "admin-intakes",
  filterFields: ["kind", "status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminIntakes({
      page: pageParam,
      kind: filter.kind === "all" ? undefined : filter.kind,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () => (await import("../adminIntakes.data")).ADMIN_INTAKES,
  matchesFilter: (intake, { kind, status }) =>
    (kind === "all" || intake.kind === kind) &&
    (status === "all" || intake.status === status),
  shouldDropRowsLeavingFilter: false,
});

/** One kind and status tab of the intake list. */
export function useAdminIntakes(filters: AdminIntakeFilters) {
  const { query, rows, total } = intakeQueue.useList({
    kind: filters.kind,
    status: filters.status,
  });
  return { ...query, intakes: rows, total };
}
