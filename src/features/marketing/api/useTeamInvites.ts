import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import type { TeamAnswer } from "./opportunitySource";
import type { VolunteerTeamInviteDTO } from "./volunteering.api";
import { opportunityKeys, opportunityKeysFor } from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";

/**
 * SEC-112. The viewer's pending team invites
 * (GET /volunteering/me/team-invites), read through the volunteering source
 * port. `enabled` exists because the endpoint sits behind `ActiveMemberGuard`,
 * the same reason `useMyContribution` takes it. The demo source serves a
 * static stand-in and never touches the network.
 */
export function useMyTeamInvites(options: { enabled?: boolean } = {}) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  return useQuery<VolunteerTeamInviteDTO[]>({
    queryKey: keys.teamInvites(),
    enabled: options.enabled ?? true,
    queryFn: () => source.readMyTeamInvites(),
  });
}

export type { TeamAnswer };

/** After any answer, the invite list and every cached detail (its team and
 *  `myTeamStatus`) are stale. */
function invalidateTeamReads(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({
    queryKey: opportunityKeys.teamInvitesRoot,
  });
  void queryClient.invalidateQueries({ queryKey: opportunityKeys.detailRoot });
}

/**
 * SEC-112. Accept or decline an invite, or leave a team, through the
 * volunteering source port. Only a server-reconciled source refetches the
 * invites and details afterwards; the demo source drops the answered invite
 * from its cached list itself so the card reacts as it would live, and never
 * calls the network. The caller renders its own inline error through
 * `teamInviteErrorMessage`, so the global toast stays silent.
 */
export function useTeamAnswer() {
  const source = useOpportunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { slug: string; answer: TeamAnswer }>({
    meta: { silentError: true },
    mutationFn: ({ slug, answer }) => source.answerTeam(slug, answer),
    onSuccess: () => {
      if (source.capabilities.isServerReconciled) {
        invalidateTeamReads(queryClient);
      }
    },
  });
}
