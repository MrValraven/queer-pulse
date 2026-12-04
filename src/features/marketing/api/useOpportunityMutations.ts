import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateOpportunityDto,
  UpdateOpportunityDto,
} from "./volunteering.api";
import type { SignupRow } from "./volunteering.adapters";
import { opportunityKeys, opportunityKeysFor } from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";

/**
 * Every mutation writes through the volunteering source port. The live source
 * calls the API; the demo source keeps the prototype's beat (the calling
 * component keeps its optimistic local state / shows the success panel exactly
 * as the prototype already does) and never hits the network. Where a write
 * leaves the server to reconcile, the hook refetches only when
 * `capabilities.isServerReconciled` says a server is there to read.
 */

/** POST /volunteering: the "Post an opportunity" create flow submit. */
export function useCreateOpportunity() {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<{ slug?: string }, Error, CreateOpportunityDto>({
    // PostVolunteerOpportunityPage toasts its own error, so silence the global
    // duplicate.
    meta: { silentError: true },
    mutationFn: (dto) => source.createOpportunity(dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.listRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.communityRoot,
      });
      // The community pulse lane lists open opportunities too.
      void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
    },
  });
}

/** PATCH /volunteering/:slug: poster edits an opportunity they posted. The
 * demo source keeps the "saving…" beat with no network; the calling page
 * applies the draft to its own local view of the opportunity either way (the
 * demo source has no store to refetch from), matching how
 * `useCloseOpportunity` reflects its demo result through mutation state. */
export function useUpdateOpportunity(slug: string) {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, UpdateOpportunityDto>({
    // EditOpportunityFlow words the failure itself (the cause line).
    meta: { silentError: true },
    mutationFn: (dto) => source.updateOpportunity(slug, dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.detailRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.listRoot,
      });
      // An edit can move the posting to another community, or change its
      // spots, so both tabs it touches refresh.
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.communityRoot,
      });
      // The community pulse lane lists open opportunities too.
      void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
    },
  });
}

/** POST /volunteering/:slug/close: poster closes the opportunity. */
export function useCloseOpportunity(slug: string) {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: () => source.closeOpportunity(slug),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.detailRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.listRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.communityRoot,
      });
      // The community pulse lane lists open opportunities too.
      void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
    },
  });
}

/**
 * POST /volunteering/:slug/signups: the apply/express-interest action. The
 * server returns 409 when the opportunity is full OR the member already signed
 * up; the calling component reads `ApiError.status` to surface the right copy.
 * The demo source keeps a short "sending…" beat and resolves so the success
 * panel shows.
 */
export function useSignup(slug: string) {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { note?: string }>({
    mutationFn: (vars) => source.signUp(slug, vars.note),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.detailRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.signupsRoot,
      });
    },
  });
}

/** DELETE /volunteering/:slug/signups: withdraw the viewer's own signup. */
export function useWithdrawSignup(slug: string) {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: () => source.withdrawSignup(slug),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.detailRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.signupsRoot,
      });
      // A withdrawal frees a spot, which can put a full opportunity back on
      // the board and on its community's tab.
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.listRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: opportunityKeys.communityRoot,
      });
      // The community pulse lane lists open opportunities too.
      void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
    },
  });
}

export interface DecideSignupVars {
  signupId: string;
  status: "accepted" | "declined";
}

/**
 * PATCH /volunteering/:slug/signups/:signupId: a poster accepts/declines an
 * applicant from the manage-applicants dashboard. Optimistically patches the
 * row's status in the cached signups list and rolls back on failure; the demo
 * source never calls the network (the optimistic patch is its whole result),
 * so only a server-reconciled source refetches once the decision settles.
 */
export function useDecideSignup(slug: string) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const queryClient = useQueryClient();
  const queryKey = keys.signups(slug);

  return useMutation<void, Error, DecideSignupVars, { previous?: SignupRow[] }>(
    {
      // The dashboard names the cause inline (`decideSignupErrorMessage`),
      // so silence the global toast.
      meta: { silentError: true },
      mutationFn: ({ signupId, status }) =>
        source.decideSignup(slug, signupId, status),
      onMutate: ({ signupId, status }) => {
        void queryClient.cancelQueries({ queryKey });
        const previous = queryClient.getQueryData<SignupRow[]>(queryKey);
        queryClient.setQueryData<SignupRow[]>(queryKey, (rows) =>
          rows?.map((row) => (row.id === signupId ? { ...row, status } : row)),
        );
        return { previous };
      },
      onError: (_err, _vars, context) => {
        if (context?.previous) {
          queryClient.setQueryData(queryKey, context.previous);
        }
      },
      onSettled: () => {
        if (source.capabilities.isServerReconciled) {
          void queryClient.invalidateQueries({
            queryKey: keys.signupsRoot,
          });
          void queryClient.invalidateQueries({
            queryKey: keys.myOpportunitiesRoot,
          });
          // An accepted applicant can fill the last spot, which takes the
          // opportunity off the board and off its community's tab.
          void queryClient.invalidateQueries({
            queryKey: keys.listRoot,
          });
          void queryClient.invalidateQueries({
            queryKey: keys.communityRoot,
          });
          // The community pulse lane lists open opportunities too.
          void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
        }
      },
    },
  );
}

export interface CompleteSignupVars {
  signupId: string;
  attended: boolean;
  hours: number;
}

/**
 * POST /volunteering/:slug/signups/:signupId/complete: the poster confirms an
 * accepted volunteer turned up, and for how long.
 *
 * NO OPTIMISTIC PATCH, unlike `useDecideSignup` above. Confirming a session
 * writes attested hours that a funder is eventually shown and that award the
 * volunteer recognition, so the row must only change once the server has
 * actually recorded it. Showing a confirmed state before the write lands would
 * be exactly the fake success this codebase keeps removing. The caller reads
 * `isPending` for the busy state and `error` for the failure, and the cache is
 * refreshed from the server on success.
 *
 * The demo source keeps a short "saving" beat, patches its own cached row so
 * the prototype reflects the confirmation, and never calls the network, so
 * only a server-reconciled source refetches afterwards.
 */
export function useCompleteSignup(slug: string) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const queryClient = useQueryClient();

  return useMutation<void, Error, CompleteSignupVars>({
    // The dashboard renders its own inline error, so silence the global toast.
    meta: { silentError: true },
    mutationFn: ({ signupId, attended, hours }) =>
      source.completeSignup(slug, signupId, { attended, hours }),
    onSuccess: () => {
      if (!source.capabilities.isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.signupsRoot,
      });
      // The confirmer can be the volunteer on another opportunity, and the
      // hours the volunteer sees come from the same write.
      void queryClient.invalidateQueries({
        queryKey: keys.contributionRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: keys.myOpportunitiesRoot,
      });
    },
  });
}
