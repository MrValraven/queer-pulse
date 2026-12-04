import { adminQueue } from "../queue/adminQueue";
import {
  getAdminReadingGroupProposals,
  type AdminReadingGroupProposalDTO,
  type ReadingGroupFormat,
  type ReadingGroupProposalStatus,
} from "./adminReadingGroupProposals.api";

export type AdminReadingGroupFormatFilter = ReadingGroupFormat | "all";
/** The queue filter the console opens on: `pending` is "what needs a decision". */
export type AdminReadingGroupStatusFilter = ReadingGroupProposalStatus | "all";

interface ReadingGroupProposalQueueFilter {
  format: AdminReadingGroupFormatFilter;
  status: AdminReadingGroupStatusFilter;
}

/**
 * Platform-wide reading-group-proposal list for the admin oversight page,
 * paginated and optionally filtered by format. Demo mode returns the colocated
 * fixture (filtered client-side) as a single synthetic page and never hits the
 * network — this is an admin-only endpoint that 403s otherwise, and the fixture
 * is fabricated data that must not surface as platform truth in live mode. Live
 * mode calls `GET /admin/reading-group-proposals?page&format`, stopping once
 * `page * pageSize` reaches the server's real `total`.
 *
 * A decided row stays on every tab that holds it until the next refetch.
 */
export const readingGroupProposalQueue = adminQueue<
  AdminReadingGroupProposalDTO,
  ReadingGroupProposalQueueFilter
>({
  keyPrefix: "admin-reading-group-proposals",
  filterFields: ["format", "status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminReadingGroupProposals({
      page: pageParam,
      format: filter.format === "all" ? undefined : filter.format,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () =>
    (await import("../adminReadingGroupProposals.data"))
      .ADMIN_READING_GROUP_PROPOSALS,
  matchesFilter: (proposal, { format, status }) =>
    (format === "all" || proposal.format === format) &&
    (status === "all" || proposal.status === status),
  shouldDropRowsLeavingFilter: false,
});

/** One format and status tab of the reading-group-proposal queue. */
export function useAdminReadingGroupProposals(
  filter: AdminReadingGroupFormatFilter,
  statusFilter: AdminReadingGroupStatusFilter = "all",
) {
  const { query, rows, total } = readingGroupProposalQueue.useList({
    format: filter,
    status: statusFilter,
  });
  return { ...query, proposals: rows, total };
}
