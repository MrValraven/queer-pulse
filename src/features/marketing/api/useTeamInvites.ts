import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  acceptTeamInvite,
  declineTeamInvite,
  getMyTeamInvites,
  leaveTeam,
  type VolunteerTeamInviteDTO,
} from "./volunteering.api";
import { opportunityKeys } from "./opportunityKeys";
import { VOLUNTEER_TEAM_INVITES_DEMO } from "../volunteerTeamInvites.data";

/**
 * SEC-112. The viewer's pending team invites
 * (GET /volunteering/me/team-invites). `enabled` exists because the endpoint
 * sits behind `ActiveMemberGuard`, the same reason `useMyContribution` takes
 * it. Demo mode serves a static stand-in and never touches the network.
 */
export function useMyTeamInvites(options: { enabled?: boolean } = {}) {
  const { demoMode } = useDemoMode();
  return useQuery<VolunteerTeamInviteDTO[]>({
    queryKey: opportunityKeys.teamInvites(demoMode),
    enabled: options.enabled ?? true,
    queryFn: async () => {
      if (demoMode) return VOLUNTEER_TEAM_INVITES_DEMO;
      return getMyTeamInvites();
    },
  });
}

export type TeamAnswer = "accept" | "decline" | "leave";

const TEAM_ANSWER_CALLS: Record<TeamAnswer, (slug: string) => Promise<void>> = {
  accept: acceptTeamInvite,
  decline: declineTeamInvite,
  leave: leaveTeam,
};

/** After any answer, the invite list and every cached detail (its team and
 *  `myTeamStatus`) are stale. */
function invalidateTeamReads(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({
    queryKey: opportunityKeys.teamInvitesRoot,
  });
  void queryClient.invalidateQueries({ queryKey: opportunityKeys.detailRoot });
}

/**
 * SEC-112. Accept or decline an invite, or leave a team. Demo mode drops an
 * answered invite from the cached demo list so the card reacts as it would
 * live, and never calls the network. The caller renders its own inline error
 * through `teamInviteErrorMessage`, so the global toast stays silent.
 */
export function useTeamAnswer() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { slug: string; answer: TeamAnswer }>({
    meta: { silentError: true },
    mutationFn: async ({ slug, answer }) => {
      if (demoMode) {
        queryClient.setQueryData<VolunteerTeamInviteDTO[]>(
          opportunityKeys.teamInvites(true),
          (invites) => invites?.filter((invite) => invite.slug !== slug),
        );
        return;
      }
      await TEAM_ANSWER_CALLS[answer](slug);
    },
    onSuccess: () => {
      if (!demoMode) invalidateTeamReads(queryClient);
    },
  });
}
