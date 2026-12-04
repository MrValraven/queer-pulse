import { memberRefToPerson, type Person } from "../../../shared/api/refs";
import type {
  OpportunitySource,
  OpportunitySourceCapabilities,
  OpportunitySourceEnv,
} from "./opportunitySource";
import type { TeamAnswer } from "./opportunitySource";
import {
  acceptTeamInvite,
  closeOpportunity,
  completeSignup,
  createOpportunity,
  decideSignup,
  declineTeamInvite,
  getCommunityOpportunities,
  getMyContribution,
  getMyOpportunities,
  getMyTeamInvites,
  getOpportunities,
  getOpportunity,
  getSignups,
  leaveTeam,
  signUpForOpportunity,
  updateOpportunity,
  withdrawSignup,
} from "./volunteering.api";
import {
  cardToOpportunity,
  detailToOpportunity,
  signupToRow,
  toOpportunityResult,
} from "./volunteering.adapters";

const LIVE_CAPABILITIES = {
  isServerReconciled: true,
  hasPosterRecords: true,
  hasSampleMemberPhotos: false,
} as const satisfies OpportunitySourceCapabilities;

const TEAM_ANSWER_CALLS = {
  accept: acceptTeamInvite,
  decline: declineTeamInvite,
  leave: leaveTeam,
} satisfies Record<TeamAnswer, (slug: string) => Promise<void>>;

/** The live volunteering adapter: every read and write goes to the API and
 *  maps through `volunteering.adapters`. It never imports a fixture. */
export function createHttpOpportunitySource(
  // The live writes refetch through the hooks' invalidations, so nothing here
  // reads the env yet.
  _env: OpportunitySourceEnv,
): OpportunitySource {
  return {
    scope: "live",
    capabilities: LIVE_CAPABILITIES,

    readOpportunity: async (slug) => {
      const dto = await getOpportunity(slug);
      return toOpportunityResult({
        opportunity: detailToOpportunity(dto),
        spotsFilled: dto.spotsFilled,
        spotsTotal: dto.spotsTotal,
        status: dto.status,
        canReviewApplicants: dto.canReviewApplicants,
        canEditOpportunity: dto.canEditOpportunity,
        poster: memberRefToPerson(dto.poster),
        mySignup: dto.mySignup,
        // A backend without `hasTeam` yet keeps the earlier rule: the prompt
        // showed under any team intro.
        hasTeam: dto.hasTeam ?? (dto.team.length > 0 || Boolean(dto.teamIntro)),
        myTeamStatus: dto.myTeamStatus ?? null,
        pendingTeam: (dto.pendingTeam ?? [])
          .map((member) => memberRefToPerson(member))
          .filter((person): person is Person => person !== null),
      });
    },

    readOpportunitiesPage: async (params, page) => {
      const response = await getOpportunities({ ...params, page });
      return {
        items: response.items.map(cardToOpportunity),
        total: response.total,
        page: response.page,
        facets: response.facets,
      };
    },

    readCommunityOpportunities: async (slug) => {
      const response = await getCommunityOpportunities(slug);
      return {
        opportunities: response.items.map(cardToOpportunity),
        total: response.total,
      };
    },

    readMyOpportunities: () => getMyOpportunities(),
    readMyContribution: () => getMyContribution(),
    readMyTeamInvites: () => getMyTeamInvites(),

    readSignups: async (slug) => {
      if (!slug) return [];
      const rows = await getSignups(slug);
      return rows.map(signupToRow);
    },

    createOpportunity: async (dto) => {
      const response = await createOpportunity(dto);
      return { slug: response.slug };
    },
    updateOpportunity: async (slug, dto) => {
      await updateOpportunity(slug, dto);
    },
    closeOpportunity: async (slug) => {
      await closeOpportunity(slug);
    },
    signUp: async (slug, note) => {
      await signUpForOpportunity(slug, note);
    },
    withdrawSignup: async (slug) => {
      await withdrawSignup(slug);
    },
    decideSignup: async (slug, signupId, status) => {
      await decideSignup(slug, signupId, status);
    },
    completeSignup: async (slug, signupId, completion) => {
      await completeSignup(slug, signupId, completion);
    },
    answerTeam: async (slug, answer) => {
      await TEAM_ANSWER_CALLS[answer](slug);
    },
  };
}
