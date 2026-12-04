import type { QueryClient } from "@tanstack/react-query";
import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type { VolunteerOpportunity } from "../volunteerOpportunities";
import type { OpportunityResult, SignupRow } from "./volunteering.adapters";
import type {
  Cause,
  Commit,
  CreateOpportunityDto,
  MyOpportunitySummaryDTO,
  MyVolunteerContributionDTO,
  UpdateOpportunityDto,
  VolunteerFacets,
  VolunteerTeamInviteDTO,
} from "./volunteering.api";

/**
 * What a volunteering adapter needs at runtime. `useOpportunitySource`
 * builds it from hooks, so adapters stay plain functions with no React
 * inside. The demo writes patch the cached rows they change.
 */
export interface OpportunitySourceEnv {
  readonly queryClient: QueryClient;
}

/**
 * What the adapter behind the port can do, named after the UI each flag
 * enables. Hooks and screens read these to decide what to run and show.
 */
export interface OpportunitySourceCapabilities {
  /**
   * Writes land on a server that reconciles them: after a decision, a
   * confirmed session or a team answer the hook refetches what it touched,
   * and a saved edit yields to the first server copy read after it. Without
   * it nothing persists: the demo write's own cache patch and the page's
   * remembered edit are the only record, so nothing refetches over them.
   */
  readonly isServerReconciled: boolean;
  /**
   * Each opportunity names the member who posted it, so the detail sidebar
   * offers to message or connect with them. Without it there is nobody to
   * address, and the sidebar's message button opens the inbox.
   */
  readonly hasPosterRecords: boolean;
  /**
   * An applicant without an uploaded photo shows the sample member
   * profile's photo, read by their slug. Without it they show initials.
   */
  readonly hasSampleMemberPhotos: boolean;
}

/** One page of the volunteer board. */
export interface OpportunitiesPage {
  items: VolunteerOpportunity[];
  /** Every opportunity the filter matches, across all pages. */
  total: number;
  page: number;
  /** The sidebar's counts. Undefined on a server that predates them. */
  facets?: VolunteerFacets;
}

/** A community's Volunteering tab. */
export interface CommunityOpportunitiesPage {
  /** The newest open opportunities attributed to the community. */
  opportunities: VolunteerOpportunity[];
  /** Every open one the community has, which can exceed the list. */
  total: number;
}

/** The volunteering reads. */
export interface OpportunityReadsPort {
  /** The detail page's view model, viewer flags included. Both adapters
   *  build it through `toOpportunityResult`. */
  readonly readOpportunity: (slug: string) => Promise<OpportunityResult>;
  readonly readOpportunitiesPage: (
    params: { cause?: Cause; commit?: Commit },
    page: number,
  ) => Promise<OpportunitiesPage>;
  readonly readCommunityOpportunities: (
    slug: string,
  ) => Promise<CommunityOpportunitiesPage>;
  readonly readMyOpportunities: () => Promise<MyOpportunitySummaryDTO[]>;
  readonly readMyContribution: () => Promise<MyVolunteerContributionDTO>;
  readonly readMyTeamInvites: () => Promise<VolunteerTeamInviteDTO[]>;
  /** The applicant roster. Rows keep an empty name for a nulled-out member;
   *  the hook names them at read time. */
  readonly readSignups: (slug: string | undefined) => Promise<SignupRow[]>;
}

/** A member's answer about their place on an opportunity's team. */
export type TeamAnswer = "accept" | "decline" | "leave";

/** The volunteering writes. Demo never touches the network. */
export interface OpportunityWritesPort {
  readonly createOpportunity: (
    dto: CreateOpportunityDto,
  ) => Promise<{ slug?: string }>;
  readonly updateOpportunity: (
    slug: string,
    dto: UpdateOpportunityDto,
  ) => Promise<void>;
  readonly closeOpportunity: (slug: string) => Promise<void>;
  readonly signUp: (slug: string, note: string | undefined) => Promise<void>;
  readonly withdrawSignup: (slug: string) => Promise<void>;
  readonly decideSignup: (
    slug: string,
    signupId: string,
    status: "accepted" | "declined",
  ) => Promise<void>;
  readonly completeSignup: (
    slug: string,
    signupId: string,
    completion: { attended: boolean; hours: number },
  ) => Promise<void>;
  readonly answerTeam: (slug: string, answer: TeamAnswer) => Promise<void>;
}

/**
 * Volunteering's data port (ADR 0002). `useOpportunitySource` picks the HTTP
 * or the demo adapter once; `opportunitySource.http.ts` and
 * `opportunitySource.demo.ts` hold them.
 */
export interface OpportunitySource
  extends FeatureSourceBase, OpportunityReadsPort, OpportunityWritesPort {
  readonly capabilities: OpportunitySourceCapabilities;
}
