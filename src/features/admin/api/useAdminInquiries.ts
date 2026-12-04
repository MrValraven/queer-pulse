import { adminQueue, itemsPage } from "../queue/adminQueue";
import {
  getAdminInquiries,
  type AdminInquiryDTO,
  type AdminInquiryListDTO,
  type InquiryKind,
  type InquiryStatus,
} from "./adminInquiries.api";

export type AdminInquiryKindFilter = InquiryKind | "all";
export type AdminInquiryStatusFilter = InquiryStatus | "all";

export interface AdminInquiryFilters {
  kind: AdminInquiryKindFilter;
  status: AdminInquiryStatusFilter;
}

/** A safety concern still waiting comes first, then newest first: the order
 *  `InquiriesService.list` gives the live list (RES-F6), so the demo inbox
 *  reads the same way. */
function isWaitingPriority(inquiry: AdminInquiryDTO): boolean {
  return inquiry.isPriority && inquiry.status === "new";
}

function compareInquiriesForTriage(
  first: AdminInquiryDTO,
  second: AdminInquiryDTO,
): number {
  const priorityOrder =
    Number(isWaitingPriority(second)) - Number(isWaitingPriority(first));
  if (priorityOrder !== 0) return priorityOrder;
  return second.createdAt.localeCompare(first.createdAt);
}

/**
 * The public contact + partnership inbox behind `/admin/intakes`, paginated and
 * optionally narrowed by kind and status (both server-side). Keys are
 * `["admin-inquiries", demoMode, kind, status]`, so marking one handled
 * patches and invalidates every filter tab at once.
 *
 * `unhandledCount` comes straight off the server and counts every row still
 * waiting, honouring the kind filter and ignoring the status one, so it is the
 * badge, and the loaded page is never counted client-side. Demo mode serves the
 * colocated fixture as one synthetic page and computes the same count from the
 * fixture narrowed by kind alone. A handled row stays on every tab that holds
 * it until the next refetch.
 */
export const inquiryQueue = adminQueue<
  AdminInquiryDTO,
  AdminInquiryFilters,
  AdminInquiryListDTO
>({
  keyPrefix: "admin-inquiries",
  filterFields: ["kind", "status"],
  pageShape: itemsPage<AdminInquiryDTO, AdminInquiryListDTO>(),
  fetchPage: ({ filter, pageParam }) =>
    getAdminInquiries({
      page: pageParam,
      kind: filter.kind === "all" ? undefined : filter.kind,
      status: filter.status === "all" ? undefined : filter.status,
    }),
  demoPage: async ({ kind, status }) => {
    const { ADMIN_INQUIRIES } = await import("../adminInquiries.data");
    const ofKind = ADMIN_INQUIRIES.filter(
      (inquiry) => kind === "all" || inquiry.kind === kind,
    );
    const filtered = ofKind
      .filter((inquiry) => status === "all" || inquiry.status === status)
      .sort(compareInquiriesForTriage);
    return {
      items: filtered,
      total: filtered.length,
      page: 1,
      pageSize: filtered.length || 1,
      unhandledCount: ofKind.filter((inquiry) => inquiry.status === "new")
        .length,
    };
  },
  shouldDropRowsLeavingFilter: false,
  // The badge moves with the row: a page holding a row whose status really
  // changes counts one fewer waiting (handled) or one more (reopened).
  adjustPageAfterRowChange: (page, change) => {
    const nextStatus = change.nextRow?.status;
    const wasWaiting =
      change.isPageHoldingRow &&
      nextStatus !== undefined &&
      change.previousRow.status !== nextStatus;
    const delta = wasWaiting ? (nextStatus === "handled" ? -1 : 1) : 0;
    return {
      ...page,
      unhandledCount: Math.max(0, page.unhandledCount + delta),
    };
  },
});

/** One kind and status tab of the inquiry inbox, with its waiting count. */
export function useAdminInquiries(filters: AdminInquiryFilters) {
  const { query, rows, total, firstPage } = inquiryQueue.useList({
    kind: filters.kind,
    status: filters.status,
  });
  return {
    ...query,
    inquiries: rows,
    total,
    unhandledCount: firstPage?.unhandledCount ?? 0,
  };
}
