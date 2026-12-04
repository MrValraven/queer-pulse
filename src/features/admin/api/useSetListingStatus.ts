import { useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { ListingStatus } from "../../marketing/listBusiness/listBusiness.data";
import { setListingStatus } from "../../marketing/listBusiness/api/listings.api";
import {
  getDemoListingMutation,
  recordDemoListingMutation,
  restoreDemoListingMutation,
  type DemoListingMutation,
} from "../adminListings.data";
import type { QueueSnapshot } from "../queue/adminQueue";
import {
  listingDtoToQueueRow,
  type AdminListingsPageVM,
  type ListingQueueRow,
} from "./adminListings.api";
import { listingsQueue } from "./useAdminListings";
import { listingHistoryQueryKey } from "./useListingHistory";
import { useDemoAwareMutation } from "./demoAwareMutation";

export interface SetListingStatusVars {
  row: ListingQueueRow;
  status: ListingStatus;
  /** Optional moderator note, recorded on the listing's moderation event and
   *  DM'd to the submitter on a send-back (live mode only — see
   *  `listings.service.ts`). */
  reason?: string;
}

interface SetListingStatusContext {
  previousQueries: QueueSnapshot<AdminListingsPageVM>;
  /** The registry's prior entry for this ref (demo mode only, else
   *  `undefined`) — see `onError` below. */
  previousDemoMutation: DemoListingMutation | undefined;
}

/**
 * A moderator moves a listing along its review lifecycle (review → question →
 * live, or back). Optimistically patches the cached queue row on `onMutate`
 * (rolled back on `onError`) so the page reflects the new status immediately
 * with no local override map. The patch goes through `listingsQueue`'s cache,
 * so the row also leaves any cached status tab it no longer matches. In demo
 * mode that patch is the new truth (the fixture never mutates); in live mode
 * it's reconciled by the invalidation in `onLiveSuccess`. Live mode PATCHes
 * `/admin/listings/:ref/status`. The caller (`useListingModeration`) names
 * the failure itself, including the 403 `LISTING_STATUS_SELF_REVIEW` refusal,
 * so the global error toast is silenced.
 */
export function useSetListingStatus() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const listingsCache = listingsQueue.useCache();
  return useDemoAwareMutation<
    ListingQueueRow,
    Error,
    SetListingStatusVars,
    SetListingStatusContext
  >({
    demoMode,
    meta: { silentError: true },
    demoResult: ({ row, status }) => ({ ...row, status }),
    live: async ({ row, status, reason }) =>
      listingDtoToQueueRow(await setListingStatus(row.ref, status, reason)),
    logLabel: "admin.listing.setStatus",
    logContext: ({ row, status, reason }) => ({ ref: row.ref, status, reason }),
    onMutate: async ({ row, status }) => {
      await listingsCache.cancel();
      const previousQueries = listingsCache.snapshot();
      // The cache patch below only reaches queries already cached this
      // session; the registry is what makes a not-yet-visited status tab's
      // fresh fetch agree with this move too (see `applyDemoListingMutations`).
      const previousDemoMutation = demoMode
        ? getDemoListingMutation(row.ref)
        : undefined;
      if (demoMode) recordDemoListingMutation(row.ref, { status });
      listingsCache.updateRow(row.ref, (current) => ({ ...current, status }));
      return { previousQueries, previousDemoMutation };
    },
    onError: (_error, { row }, context) => {
      if (context?.previousQueries) {
        listingsCache.restore(context.previousQueries);
      }
      if (demoMode) {
        restoreDemoListingMutation(row.ref, context?.previousDemoMutation);
      }
    },
    // Demo mode has no server-side history to go stale against — the fixture in
    // `DEMO_LISTING_HISTORY` is static and doesn't model this move, so there's
    // nothing to invalidate/reconcile (hence live-only).
    onLiveSuccess: (_data, { row }) => {
      void listingsCache.invalidate();
      void queryClient.invalidateQueries({
        queryKey: listingHistoryQueryKey(row.ref, false),
      });
    },
  });
}
