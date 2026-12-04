import {
  approveResourceSuggestion,
  archiveResourceSuggestion,
  declineResourceSuggestion,
  type ResourceListingWriteBody,
  type ResourceSuggestionDecision,
  type ResourceSuggestionStatus,
} from "./adminResourceSuggestions.api";
import { resourceSuggestionQueue } from "./useAdminResourceSuggestions";

const STATUS_BY_DECISION: Record<
  ResourceSuggestionDecision,
  ResourceSuggestionStatus
> = {
  approve: "approved",
  decline: "declined",
  archive: "archived",
};

// Thin passthrough wrappers, deliberately NOT `{ approve: approveResourceSuggestion }`
// (a direct reference): an object literal captures the imported binding's
// VALUE once, at module-evaluation time — before any `vi.spyOn` in a test
// ever runs — so a later spy on the named export would never be seen through
// a stale captured reference. Wrapping in a function defers the name lookup
// to call time, which reads the current (possibly spied) live binding, same
// as calling the export directly inline.
const LIVE_CALL: Record<
  ResourceSuggestionDecision,
  (vars: DecideResourceSuggestionVars) => Promise<unknown>
> = {
  approve: ({ id, listing, note }) => {
    // Guarded rather than assumed: `listing` is optional on the vars because
    // decline and archive never carry one, and an approve that reached here
    // without it would otherwise POST a body the endpoint rejects with a
    // validation error the reviewer cannot act on. The page never opens the
    // approve path without a draft, so this is a contract statement.
    if (!listing) {
      throw new Error(
        "Approving a resource suggestion needs the reviewed listing body.",
      );
    }
    return approveResourceSuggestion(id, listing, note);
  },
  decline: ({ id, note }) => declineResourceSuggestion(id, note),
  archive: ({ id, note }) => archiveResourceSuggestion(id, note),
};

export interface DecideResourceSuggestionVars {
  id: string;
  decision: ResourceSuggestionDecision;
  note?: string;
  /**
   * The reviewed directory listing an APPROVAL publishes (PRD-269). Absent on
   * decline and archive, which produce nothing public.
   */
  listing?: ResourceListingWriteBody;
}

/**
 * Approve / decline / archive a resource suggestion from the admin review
 * queue. Dual-mode: in demo mode the optimistic cache patch IS the source of
 * truth (no network, no invalidation — the fixture never goes stale); in live
 * mode it calls `POST /admin/resource-suggestions/:id/{approve|decline|archive}`
 * and reconciles by invalidating on settle. Both modes patch the row's
 * `status` across every cached filter tab optimistically and roll back on
 * error.
 *
 * Approving carries the reviewed listing body (PRD-269): the endpoint
 * publishes the organisation to the public directory in the same transaction
 * as the decision, so the row comes back with a `createdListingId` and can
 * never be approved a second time. The optimistic patch stamps that field too,
 * which is what keeps the console's approve action off a row that is already
 * live in demo mode, where nothing is ever re-fetched to correct it.
 */
export function useAdminResourceSuggestionMutations() {
  const mutation = resourceSuggestionQueue.useDecision<
    DecideResourceSuggestionVars,
    ResourceSuggestionStatus
  >({
    live: async (variables) => {
      await LIVE_CALL[variables.decision](variables);
      return STATUS_BY_DECISION[variables.decision];
    },
    demoResult: ({ decision }) => STATUS_BY_DECISION[decision],
    logLabel: "admin.resourceSuggestion.decide",
    logContext: ({ id, decision }) => ({ id, decision }),
    rowChange: {
      kind: "optimisticUpdate",
      rowId: ({ id }) => id,
      update: (item, { decision }) => {
        const status = STATUS_BY_DECISION[decision];
        return {
          ...item,
          status,
          decidedAt: item.decidedAt ?? new Date().toISOString(),
          // An approval publishes a listing, so the row is now live. The id
          // is a placeholder until the invalidation brings the real one back;
          // in demo mode there is no invalidation and the placeholder IS the
          // record, which is the same contract the rest of this patch keeps.
          createdListingId:
            status === "approved"
              ? (item.createdListingId ?? "pending")
              : item.createdListingId,
        };
      },
    },
  });

  return { decide: mutation.mutate, pending: mutation.isPending };
}
