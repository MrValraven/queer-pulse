import { adminQueue } from "../queue/adminQueue";
import {
  getAdminChangemakerNominations,
  type AdminChangemakerNominationDTO,
} from "./adminChangemakerNominations.api";

/** The nomination list has one tab, so its key holds no filter values. */
type ChangemakerNominationQueueFilter = Record<string, never>;

/**
 * Platform-wide changemaker-nomination list for the admin oversight page,
 * paginated, keyed `["admin-changemaker-nominations", demoMode]`. Demo mode
 * returns the colocated fixture as a single synthetic page and never hits the
 * network: this is an admin-only endpoint that 403s otherwise, and the fixture
 * is fabricated data that must not surface as platform truth in live mode.
 * Live mode calls `GET /admin/changemaker-nominations?page`, stopping once
 * `page * pageSize` reaches the server's real `total`.
 */
export const changemakerNominationQueue = adminQueue<
  AdminChangemakerNominationDTO,
  ChangemakerNominationQueueFilter
>({
  keyPrefix: "admin-changemaker-nominations",
  filterFields: [],
  fetchPage: ({ pageParam }) =>
    getAdminChangemakerNominations({ page: pageParam }),
  demoRows: async () =>
    (await import("../adminChangemakerNominations.data"))
      .ADMIN_CHANGEMAKER_NOMINATIONS,
});

/** The changemaker nomination list, every page loaded so far. */
export function useAdminChangemakerNominations() {
  const { query, rows, total } = changemakerNominationQueue.useList({});
  return { ...query, nominations: rows, total };
}
