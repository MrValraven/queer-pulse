import {
  setQueerOwnedVerified,
  type ListingQueueRow,
} from "./adminListings.api";
import { listingsQueue } from "./useAdminListings";

export interface SetQueerOwnedVerifiedVars {
  row: ListingQueueRow;
  verified: boolean;
}

/** The row with its badge confirmation set. */
function withQueerOwnedVerified(
  row: ListingQueueRow,
  verified: boolean,
): ListingQueueRow {
  return { ...row, detail: { ...row.detail, queerOwnedVerified: verified } };
}

/**
 * A moderator confirms (or removes confirmation of) the "queer-owned" badge —
 * distinct from the submitter's own self-reported `linkToProfile` claim.
 * An optimistic update on `listingsQueue`: every cached copy of the row
 * (across every status, search and sort combination) is patched on
 * `onMutate` and rolled back on failure, so no local override map is needed.
 * Live mode refetches the queue after success. Unlike a status move,
 * verification never changes which status tab a row belongs to, so there's
 * no per-ref demo-mutation registry to keep in sync (mirrors
 * `useSetListingStatus`'s doc comment on why that registry exists at all).
 * Live mode PATCHes `/admin/listings/:ref/queer-owned-verified`. The caller
 * (`useQueerOwnedToggle`) names the failure itself, including the 403
 * `LISTING_BADGE_SELF_REVIEW` refusal, so the global error toast is silenced.
 */
export function useSetQueerOwnedVerified() {
  return listingsQueue.useDecision<SetQueerOwnedVerifiedVars, ListingQueueRow>({
    demoResult: ({ row, verified }) => withQueerOwnedVerified(row, verified),
    live: async ({ row, verified }) => ({
      ...row,
      detail: await setQueerOwnedVerified(row.ref, verified),
    }),
    logLabel: "admin.listing.setQueerOwnedVerified",
    logContext: ({ row, verified }) => ({ ref: row.ref, verified }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ row }) => row.ref,
      update: (current, { verified }) =>
        withQueerOwnedVerified(current, verified),
    },
    invalidateWhen: "liveSuccess",
  });
}
