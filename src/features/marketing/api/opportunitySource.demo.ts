import { formatDate } from "../../../shared/lib/date";
import { CAUSES } from "../causes.data";
import { MY_OPPORTUNITIES_DEMO } from "../myOpportunities.data";
import {
  VOLUNTEER_APPLICANTS_DEMO,
  VOLUNTEER_CONTRIBUTION_DEMO,
} from "../volunteerApplicants.data";
import { DEMO_POSTER_OPPORTUNITY_SLUG } from "../volunteerDemoPoster";
import type { VolunteerOpportunity } from "../volunteerOpportunities";
import { VOLUNTEER_TEAM_INVITES_DEMO } from "../volunteerTeamInvites.data";
import { opportunityKeys } from "./opportunityKeys";
import type {
  OpportunitySource,
  OpportunitySourceCapabilities,
  OpportunitySourceEnv,
} from "./opportunitySource";
import {
  signupToRow,
  spotsFromText,
  toOpportunityResult,
  type SignupRow,
} from "./volunteering.adapters";
import type {
  Cause,
  Commit,
  VolunteerFacets,
  VolunteerTeamInviteDTO,
} from "./volunteering.api";

const DEMO_CAPABILITIES = {
  isServerReconciled: false,
  hasPosterRecords: false,
  hasSampleMemberPhotos: true,
} as const satisfies OpportunitySourceCapabilities;

/** The beats the prototype's writes keep: publishing a post, saving an edit,
 *  sending a signup and saving a confirmed session. */
const CREATE_DELAY_MS = 650;
const UPDATE_DELAY_MS = 500;
const SIGN_UP_DELAY_MS = 700;
const COMPLETE_DELAY_MS = 500;

function wait(delayMs: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, delayMs));
}

/**
 * The demo stand-in for the live endpoint's `facets`, with the same rules:
 * each group is counted with its own filter lifted and the other applied, and
 * an opportunity counts once under each of its causes. `includes` matches the
 * API's overlap filter, so a cause listed second or third still counts.
 */
function countDemoFacets(
  items: readonly VolunteerOpportunity[],
  params: { cause?: Cause; commit?: Commit },
): VolunteerFacets {
  const commitCounts: Record<Commit, number> = { low: 0, medium: 0 };
  const causeCounts = Object.fromEntries(
    CAUSES.map((definition) => [definition.value, 0]),
  ) as Record<Cause, number>;
  let allCausesCount = 0;
  for (const opportunity of items) {
    const isUnderCause =
      params.cause === undefined || opportunity.causes.includes(params.cause);
    const isUnderCommit =
      params.commit === undefined || opportunity.commit === params.commit;
    if (isUnderCause) commitCounts[opportunity.commit] += 1;
    if (isUnderCommit) {
      allCausesCount += 1;
      for (const cause of opportunity.causes) causeCounts[cause] += 1;
    }
  }
  return {
    commit: commitCounts,
    cause: causeCounts,
    allCauses: allCausesCount,
  };
}

/** A mock opportunity is full once its filled count reaches a positive
 *  total. A spots string without that pattern counts as open. */
function isMockOpportunityFull(opportunity: VolunteerOpportunity): boolean {
  const spots = spotsFromText(opportunity.spotsFilled);
  return spots.total > 0 && spots.filled >= spots.total;
}

/**
 * The demo volunteering adapter: every read answers from the prototype's
 * registries and every write keeps its beat and never touches the network.
 * The opportunity registries load through dynamic imports so they stay out of
 * the live chunk.
 */
export function createDemoOpportunitySource(
  env: OpportunitySourceEnv,
): OpportunitySource {
  return {
    scope: "demo",
    capabilities: DEMO_CAPABILITIES,

    readOpportunity: async (slug) => {
      const { getOpportunity: getMockOpportunity } =
        await import("../volunteerLookup");
      const opportunity = getMockOpportunity(slug);
      const spots = spotsFromText(opportunity?.spotsFilled ?? "0 / 0");
      const isDemoPoster = opportunity?.slug === DEMO_POSTER_OPPORTUNITY_SLUG;
      return toOpportunityResult({
        opportunity,
        spotsFilled: spots.filled,
        spotsTotal: spots.total,
        status: "open",
        canReviewApplicants: isDemoPoster,
        canEditOpportunity: isDemoPoster,
        // The mock registry has no poster records (see
        // `volunteerDemoPoster.ts`), so there is nobody to address.
        poster: null,
        mySignup: false,
        hasTeam: (opportunity?.team.length ?? 0) > 0,
        myTeamStatus: null,
        pendingTeam: [],
      });
    },

    // The demo board is one synthetic page that ignores the params, so its
    // counts are taken here over the whole registry, the way the server
    // takes them.
    readOpportunitiesPage: async (params) => {
      const { VOLUNTEER_OPPORTUNITIES } =
        await import("../volunteerOpportunities");
      return {
        items: VOLUNTEER_OPPORTUNITIES,
        total: VOLUNTEER_OPPORTUNITIES.length,
        page: 1,
        facets: countDemoFacets(VOLUNTEER_OPPORTUNITIES, params),
      };
    },

    // The same registry the board and the detail page read, so all three
    // agree. The mock view model carries no closed status, so every mock
    // entry attributed to the community that still has a spot counts.
    readCommunityOpportunities: async (slug) => {
      const { VOLUNTEER_OPPORTUNITIES } =
        await import("../volunteerOpportunities");
      const opportunities = VOLUNTEER_OPPORTUNITIES.filter(
        (opportunity) =>
          opportunity.community?.slug === slug &&
          !isMockOpportunityFull(opportunity),
      );
      return { opportunities, total: opportunities.length };
    },

    readMyOpportunities: () => Promise.resolve(MY_OPPORTUNITIES_DEMO),
    readMyContribution: () => Promise.resolve(VOLUNTEER_CONTRIBUTION_DEMO),
    readMyTeamInvites: () => Promise.resolve(VOLUNTEER_TEAM_INVITES_DEMO),

    // The static deck belongs to the one designated demo-poster opportunity;
    // every other slug has nobody on its roster.
    readSignups: (slug) => {
      if (slug !== DEMO_POSTER_OPPORTUNITY_SLUG) return Promise.resolve([]);
      return Promise.resolve(VOLUNTEER_APPLICANTS_DEMO.map(signupToRow));
    },

    createOpportunity: async () => {
      await wait(CREATE_DELAY_MS);
      return {};
    },
    updateOpportunity: async () => {
      await wait(UPDATE_DELAY_MS);
    },
    closeOpportunity: () => Promise.resolve(),
    signUp: async () => {
      await wait(SIGN_UP_DELAY_MS);
    },
    withdrawSignup: () => Promise.resolve(),
    // The hook's optimistic patch is the whole result.
    decideSignup: () => Promise.resolve(),

    // Patches the cached roster row so the prototype reflects the
    // confirmation.
    completeSignup: async (slug, signupId, { attended, hours }) => {
      await wait(COMPLETE_DELAY_MS);
      const completedAt = new Date().toISOString();
      env.queryClient.setQueryData<SignupRow[]>(
        opportunityKeys.signups(slug, true),
        (rows) =>
          rows?.map((row) =>
            row.id === signupId
              ? {
                  ...row,
                  attended,
                  hoursContributed: attended ? hours : 0,
                  completedWhen: formatDate(new Date(completedAt), undefined, {
                    day: "numeric",
                    month: "short",
                  }),
                  isAwaitingCompletion: false,
                }
              : row,
          ),
      );
    },

    // Drops the answered invite from the cached demo list so the card reacts
    // as it would live.
    answerTeam: (slug) => {
      env.queryClient.setQueryData<VolunteerTeamInviteDTO[]>(
        opportunityKeys.teamInvites(true),
        (invites) => invites?.filter((invite) => invite.slug !== slug),
      );
      return Promise.resolve();
    },
  };
}
