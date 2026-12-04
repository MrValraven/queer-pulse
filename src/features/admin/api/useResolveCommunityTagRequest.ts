import { resolveCommunityTagRequest } from "./communityTagRequests.api";
import { communityTagRequestQueue } from "./useAdminCommunityTagRequests";

/**
 * Resolve a pending community tag request from the admin review queue.
 * Unlike `useAdminResourceSuggestionMutations` (whose queue is filtered by
 * category, never by the field a decision changes), this queue's tabs ARE a
 * status filter, so a plain in-place status patch would leave a
 * just-resolved row sitting in the "Pending" tab with its Resolve button
 * merely disabled. The queue patches every cached copy of the row and drops
 * it from any tab whose status filter the patched row no longer matches, so
 * resolving moves the row out of "Pending" immediately, while the
 * "Resolved"/"All" tabs (if already fetched) pick it up with its new status.
 * Rolls back to the snapshot on error; live mode also invalidates on settle
 * to reconcile with the server (demo mode's patch IS the source of truth,
 * nothing to reconcile).
 */
export function useResolveCommunityTagRequest() {
  const mutation = communityTagRequestQueue.useDecision<{ id: string }, void>({
    live: async ({ id }) => {
      await resolveCommunityTagRequest(id);
    },
    logLabel: "admin.communityTagRequest.resolve",
    logContext: ({ id }) => ({ id }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (existingRow) => ({
        ...existingRow,
        status: "resolved",
        resolvedAt: existingRow.resolvedAt ?? new Date().toISOString(),
      }),
    },
  });

  return { resolve: mutation.mutate, pending: mutation.isPending };
}
