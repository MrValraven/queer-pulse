import type { QueryClient } from "@tanstack/react-query";
import { filterDemoListingQueue } from "../adminListings.data";
import type { ListingStatus } from "../../marketing/listBusiness/listBusiness.data";
import { adminQueue, rowsPage, type QueueSnapshot } from "../queue/adminQueue";
import {
  getListingQueue,
  listingDtoToQueueRow,
  type AdminListingsPageVM,
  type AdminListingsStatusFilter,
  type ListingQueueCounts,
  type ListingQueueRow,
  type ListingQueueSort,
} from "./adminListings.api";

/** The listings queue's key prefix. Other admin listing caches (the editable
 *  listing) key under it too, so a queue invalidation refetches them. */
export const ADMIN_LISTINGS_KEY = "admin-listings";

const EMPTY_COUNTS: ListingQueueCounts = {
  all: 0,
  review: 0,
  question: 0,
  live: 0,
};

export interface UseAdminListingsFilters {
  status?: ListingStatus;
  q?: string;
  sort?: ListingQueueSort;
}

/** Returns the patched row, or `null` to drop the row from the cache. */
export type ListingRowUpdater = (
  row: ListingQueueRow,
) => ListingQueueRow | null;

/** One tab of the listings queue, as its key holds it. */
export interface ListingQueueFilter {
  status: AdminListingsStatusFilter;
  search: string;
  sort: ListingQueueSort;
}

/** The status the endpoint and the demo filter take: none for `"all"`. */
function statusParamOf(
  status: AdminListingsStatusFilter,
): ListingStatus | undefined {
  return status === "all" ? undefined : status;
}

/**
 * The moderation queue of member-submitted listings, filterable by status,
 * free-text search, and sort, with real pagination (`fetchNextPage` and
 * `hasNextPage` accumulate rows across pages). Its key is
 * `[ADMIN_LISTINGS_KEY, demoMode, status, search, sort]`, with status
 * normalized to the literal `"all"` for the unfiltered tab so the key hashes
 * consistently. `counts` reflects the search and spans every status: it is
 * the axis the four status tabs vary across, per `GET /admin/listings/queue`.
 *
 * Demo mode answers from `filterDemoListingQueue` (the colocated fixture with
 * the demo-session mutation overlay, filtered and sorted in memory) as a
 * single full page and never hits the network: this is a Moderator/Admin-only
 * endpoint that 403s for anyone else, so this fabricated data must never
 * appear as platform truth in live mode.
 *
 * A decided row leaves a cached tab by its status alone; the search and sort
 * a tab holds never drop it. `counts` and `total` on an already cached page
 * are left as they are (they go stale by at most one row until the next
 * refetch), the same tradeoff as optimistic patches elsewhere in the app.
 */
export const listingsQueue = adminQueue<
  ListingQueueRow,
  ListingQueueFilter,
  AdminListingsPageVM
>({
  keyPrefix: ADMIN_LISTINGS_KEY,
  filterFields: ["status", "search", "sort"],
  pageShape: rowsPage<ListingQueueRow, AdminListingsPageVM>(),
  rowId: (row) => row.ref,
  fetchPage: async ({ filter, pageParam }) => {
    const listingQueuePage = await getListingQueue({
      status: statusParamOf(filter.status),
      q: filter.search,
      sort: filter.sort,
      page: pageParam,
    });
    return {
      rows: listingQueuePage.items.map(listingDtoToQueueRow),
      total: listingQueuePage.total,
      page: listingQueuePage.page,
      pageSize: listingQueuePage.pageSize,
      counts: listingQueuePage.counts,
    };
  },
  demoPage: ({ status, search, sort }) =>
    filterDemoListingQueue({ status: statusParamOf(status), q: search, sort }),
  matchesFilter: (row, { status }) => status === "all" || row.status === status,
});

type AdminListingsSnapshot = QueueSnapshot<AdminListingsPageVM>;

/**
 * Snapshot every cached admin-listings tab of one mode (every status, search
 * and sort combination the moderator has visited this session) for a
 * mutation's `onMutate` to roll back to on `onError`.
 */
export function snapshotAdminListingsQueries(
  queryClient: QueryClient,
  demoMode: boolean,
): AdminListingsSnapshot {
  return listingsQueue.cacheFor(queryClient, demoMode).snapshot();
}

/** Restore a snapshot taken by `snapshotAdminListingsQueries`, e.g. after a
 *  failed mutation. The snapshot names its own keys, so restoring needs no
 *  mode. */
export function restoreAdminListingsQueries(
  queryClient: QueryClient,
  snapshot: AdminListingsSnapshot,
) {
  for (const [queryKey, data] of snapshot) {
    queryClient.setQueryData(queryKey, data);
  }
}

/**
 * Patches (or drops) one row by `ref` on every cached admin-listings tab of
 * one mode that holds it. The row leaves a tab whenever the `updater`'s
 * result no longer matches that tab's status (`"all"` keeps every status),
 * and leaves every tab when the updater returns `null`. The listing
 * mutations write through `listingsQueue.useCache()`; this stays for callers
 * holding only a query client.
 */
export function patchListingInCache(
  queryClient: QueryClient,
  demoMode: boolean,
  ref: string,
  updater: ListingRowUpdater,
) {
  listingsQueue.cacheFor(queryClient, demoMode).updateRow(ref, updater);
}

/**
 * One tab of the listings moderation queue (see `listingsQueue`). Returns
 * the query, every loaded row, and the first page's `counts`.
 */
export function useAdminListings(filters: UseAdminListingsFilters = {}) {
  const { status, q = "", sort = "newest" } = filters;
  const { query, rows, firstPage } = listingsQueue.useList({
    status: status ?? "all",
    search: q,
    sort,
  });
  const counts = firstPage?.counts ?? EMPTY_COUNTS;

  return { ...query, rows, counts };
}
