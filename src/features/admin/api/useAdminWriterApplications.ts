import { adminQueue } from "../queue/adminQueue";
import {
  getAdminWriterApplications,
  type AdminWriterApplicationDTO,
  type AdminWriterApplicationsPageDTO,
} from "./adminWriterApplications.api";
import type { WriterApplicationStatus } from "../../magazine/api/writerApplications.api";

export type AdminWriterApplicationFilter = WriterApplicationStatus | "all";

/**
 * Magazine writer applications for the admin queue, keyed
 * `["admin-writer-applications", demoMode, filter]`. Demo mode serves the
 * colocated fixture, filtered by status, as one synthetic page and never
 * touches the network; live mode pages through
 * `GET /admin/magazine-writer-applications?page&status`. A triaged row stays
 * on every tab that holds it until the next refetch.
 */
export const writerApplicationQueue = adminQueue<
  AdminWriterApplicationDTO,
  { status: AdminWriterApplicationFilter },
  AdminWriterApplicationsPageDTO
>({
  keyPrefix: "admin-writer-applications",
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminWriterApplications({
      page: pageParam,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoRows: async () =>
    (await import("../adminWriterApplications.data")).ADMIN_WRITER_APPLICATIONS,
  matchesFilter: (application, { status }) =>
    status === "all" || application.status === status,
  shouldDropRowsLeavingFilter: false,
});

export function useAdminWriterApplications(
  filter: AdminWriterApplicationFilter,
) {
  const { query, rows, total } = writerApplicationQueue.useList({
    status: filter,
  });
  return { ...query, applications: rows, total };
}
