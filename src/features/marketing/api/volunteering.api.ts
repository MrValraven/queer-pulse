import {
  apiGet,
  apiPost,
  apiPatch,
  apiDelete,
} from "../../../shared/api/client";
import { toItemsPage } from "../../../shared/api/pagination";
import type { MemberRefDTO, Paginated } from "../../../shared/api/refs";

// ── Backend DTOs ─────────────────────────────────────────────────────────────
// Shapes the NestJS volunteering domain returns. Causes are lowercase on the
// wire and labelled for display from `causes.data.ts`. Prototype-only display
// fields (colours, eyebrow, urgency copy, stat tiles) aren't part of the API and
// are derived / defaulted gracefully in volunteering.adapters.tsx.

/** The wire values of the cause taxonomy, mirroring the backend's
 *  `OpportunityCause`. Labels, order and tints live in `causes.data.ts`, which
 *  is the one place to touch when a cause is added. */
export type Cause =
  | "rights"
  | "health"
  | "youth"
  | "housing"
  | "arts"
  | "trans_care"
  | "elders"
  | "mental_health"
  | "migration"
  | "education"
  | "sport"
  | "community_events"
  | "fundraising";
export type Commit = "low" | "medium";

/** A card as returned by GET /volunteering (list) — the thin listing shape. */
export interface OpportunityCardDTO {
  slug: string;
  org: string;
  /** `logo` is the partner's own short text mark, shown in the card's badge. */
  partner: { slug: string; name: string; logo: string } | null;
  /** `avatarUrl` is a resolved, fetchable image URL, or null when the
   *  community has no avatar (the card badge then shows initials). */
  community: { slug: string; name: string; avatarUrl: string | null } | null;
  role: string;
  /** One to three, poster-ordered. `causes[0]` is the one the card leads with
   *  and takes its avatar tint from, so never sort this for display. */
  causes: Cause[];
  commit: Commit;
  time: string;
  location: string;
  skills: string[];
  desc: string;
  /** filled/pct are derived server-side from spotsTotal. */
  spotsTotal: number;
  spotsFilled: number;
  spotsPct: number;
  status: "open" | "closed";
  createdAt: string;
}

export interface OpportunityTask {
  title: string;
  desc: string;
}
export interface OpportunityCommitment {
  label: string;
  detail: string;
}

/** Full opportunity detail from GET /volunteering/:slug. */
export interface OpportunityDetailDTO extends OpportunityCardDTO {
  why: string[];
  tasks: OpportunityTask[];
  commitments: OpportunityCommitment[];
  goodFor: string[];
  teamIntro: string | null;
  team: MemberRefDTO[];
  /** True when the opportunity has a team on record, for every reader (an
   *  anonymous reader's `team` is empty). Optional until every backend
   *  sends it. */
  hasTeam?: boolean;
  /** SEC-112. Poster-only: members invited onto the team who have not
   *  answered. Empty for everyone else. Optional until every backend sends it. */
  pendingTeam?: MemberRefDTO[];
  /** SEC-112. The viewer's own place on the team: `invited` offers accept and
   *  decline, `accepted` offers "Leave team". Optional until every backend
   *  sends it. */
  myTeamStatus?: MyTeamStatus;
  applyRole: string;
  poster: MemberRefDTO | null;
  /**
   * The applicant-review tier: the poster, OR an owner/mod of the community
   * this opportunity is attributed to. Reveals the signups roster and the
   * manage-applicants entry point, and withdraws the "apply" offer — an
   * organiser reviewing their own community's posting is not an applicant to
   * it. Resolved server-side by the same predicate the roster and
   * accept/decline routes guard on, so the sidebar can never offer a control
   * the API would refuse.
   */
  canReviewApplicants: boolean;
  /** Poster-only: edit and close speak for the posting itself, so a community
   *  organiser reviews applicants without inheriting either. */
  canEditOpportunity: boolean;
  /** True when the viewer has already signed up (drives the "on the list" state). */
  mySignup: boolean;
}

export type SignupStatus = "pending" | "accepted" | "declined";

/** SEC-112. Where the viewer stands on an opportunity's team. */
export type MyTeamStatus = "invited" | "accepted" | null;

/** SEC-112. A row of GET /volunteering/me/team-invites: an opportunity whose
 *  poster invited the viewer onto its team, still waiting on an answer. */
export interface VolunteerTeamInviteDTO {
  slug: string;
  role: string;
  org: string;
  poster: MemberRefDTO | null;
}

/** A single signup, as GET /volunteering/:slug/signups returns (review tier:
 *  the poster, or an owner/mod of the attributed community). */
export interface VolunteerSignupDTO {
  id: string;
  member: MemberRefDTO | null;
  note: string | null;
  status: SignupStatus;
  decidedAt: string | null;
  createdAt: string;
  /**
   * The completion record. All three are null until the poster confirms the
   * session, then all three are set. `attended: false` is a recorded no-show,
   * which is a confirmed state, not an unconfirmed one.
   */
  attended: boolean | null;
  hoursContributed: number | null;
  completedAt: string | null;
}

/** GET /volunteering/me/contribution: the viewer's own confirmed sessions and
 *  hours. Only ever about the caller themselves. */
export interface MyVolunteerContributionDTO {
  sessionCount: number;
  hoursContributed: number;
  lastCompletedAt: string | null;
  /** Accepted signups nobody has confirmed a session for yet. */
  awaitingConfirmationCount: number;
}

/** A row of GET /volunteering/mine — an opportunity the viewer posted, with
 *  pending/accepted applicant counts for the manage-applicants dashboard. */
export interface MyOpportunitySummaryDTO {
  slug: string;
  role: string;
  org: string;
  status: "open" | "closed";
  pendingCount: number;
  acceptedCount: number;
  spotsTotal: number;
  createdAt: string;
}

// ── Create / update payloads ─────────────────────────────────────────────────

export interface CreateOpportunityDto {
  org: string;
  partnerSlug?: string;
  communitySlug?: string;
  role: string;
  /** One to three, poster-ordered. The backend rejects an empty array or a
   *  fourth entry; the picker caps it at `MAX_CAUSES` before it gets there. */
  causes: Cause[];
  commit: Commit;
  time: string;
  location: string;
  skills?: string[];
  desc: string;
  spotsTotal: number;
  applyRole: string;
  why?: string[];
  tasks?: OpportunityTask[];
  commitments?: OpportunityCommitment[];
  goodFor?: string[];
  teamIntro?: string;
  /** `team` references members by slug. Each one gets an invite and is named
   *  publicly only once they accept (SEC-112). */
  team?: string[];
  handle?: string;
}

/** PATCH /volunteering/:slug body — everything from create except the
 * creation-only `handle`/`team` fields (mirrors the backend's
 * `UpdateOpportunityDto`). Every field is optional: absent leaves it
 * unchanged, present (including `""` for `partnerSlug`/`communitySlug`)
 * replaces/clears it. */
export type UpdateOpportunityDto = Partial<
  Omit<CreateOpportunityDto, "handle" | "team">
>;

// ── List facets ──────────────────────────────────────────────────────────────

/** The board sidebar's availability counts, sent with GET /volunteering. Each
 *  group is counted with its own filter lifted and the other one applied, so
 *  a row says how many opportunities picking it would leave. */
export interface VolunteerFacets {
  /** Opportunities per commitment, under the request's `cause` filter. */
  commit: Record<Commit, number>;
  /** Opportunities per cause, under the request's `commit` filter. An
   *  opportunity counts once under each of its causes, so these do not sum
   *  to a total. */
  cause: Record<Cause, number>;
  /** Opportunities under the request's `commit` filter with the `cause`
   *  filter lifted, each counted once: the "Any cause" row's count. Undefined
   *  on a server that predates it, which must render as no count. */
  allCauses?: number;
}

/** A GET /volunteering page. `facets` is undefined on a server that predates
 *  them, and every row then draws no count. */
export interface OpportunitiesPage extends Paginated<OpportunityCardDTO> {
  facets?: VolunteerFacets;
}

// ── Raw calls (one per endpoint) ─────────────────────────────────────────────

export async function getOpportunities(
  params: { cause?: Cause; commit?: Commit; page?: number } = {},
): Promise<OpportunitiesPage> {
  const q = new URLSearchParams();
  if (params.cause) q.set("cause", params.cause);
  if (params.commit) q.set("commit", params.commit);
  if (params.page) q.set("page", String(params.page));
  const qs = q.toString();
  const res = await apiGet<
    | OpportunityCardDTO[]
    | (Paginated<OpportunityCardDTO> & { facets?: VolunteerFacets })
  >(`/volunteering${qs ? `?${qs}` : ""}`);
  // `toItemsPage` normalises the envelope (and a bare-array response) but only
  // knows the four page fields, so the facets are carried across by hand.
  return {
    ...toItemsPage(res),
    facets: Array.isArray(res) ? undefined : res?.facets,
  };
}

/** GET /communities/:slug/volunteering: one community's open opportunities,
 *  newest first. `items` is capped server-side; `total` counts every open
 *  one, so a page can say it is showing the newest few. */
export interface CommunityOpportunitiesDTO {
  items: OpportunityCardDTO[];
  total: number;
}

export const getCommunityOpportunities = (slug: string) =>
  apiGet<CommunityOpportunitiesDTO>(
    `/communities/${encodeURIComponent(slug)}/volunteering`,
  );

export const getOpportunity = (slug: string) =>
  apiGet<OpportunityDetailDTO>(`/volunteering/${slug}`);

export const createOpportunity = (dto: CreateOpportunityDto) =>
  apiPost<OpportunityDetailDTO>("/volunteering", dto);

export const updateOpportunity = (slug: string, dto: UpdateOpportunityDto) =>
  apiPatch<OpportunityDetailDTO>(`/volunteering/${slug}`, dto);

export const closeOpportunity = (slug: string) =>
  apiPost<OpportunityDetailDTO>(`/volunteering/${slug}/close`);

/**
 * Sign the viewer up for an opportunity. Throws ApiError with status 409 when
 * the opportunity is full OR the member has already signed up — the caller
 * distinguishes the two from the message where possible.
 */
export const signUpForOpportunity = (slug: string, note?: string) =>
  apiPost<VolunteerSignupDTO>(
    `/volunteering/${slug}/signups`,
    note ? { note } : {},
  );

/** Withdraw the viewer's OWN signup (204 No Content). */
export const withdrawSignup = (slug: string) =>
  apiDelete<void>(`/volunteering/${slug}/signups`);

/** The applicant roster, readable by the review tier (poster or community
 *  owner/mod) — see `OpportunityDetailDTO.canReviewApplicants`. */
export const getSignups = (slug: string) =>
  apiGet<VolunteerSignupDTO[]>(`/volunteering/${slug}/signups`);

/** Review tier only: accept or decline an applicant. */
export const decideSignup = (
  slug: string,
  signupId: string,
  status: "accepted" | "declined",
) =>
  apiPatch<VolunteerSignupDTO>(`/volunteering/${slug}/signups/${signupId}`, {
    status,
  });

/**
 * Poster-only: confirm an accepted volunteer turned up, and for how long.
 * Idempotent server-side, so a second call for the same signup returns 409
 * rather than double-counting the hours.
 */
export const completeSignup = (
  slug: string,
  signupId: string,
  body: { attended: boolean; hours: number },
) =>
  apiPost<VolunteerSignupDTO>(
    `/volunteering/${slug}/signups/${signupId}/complete`,
    body,
  );

/** Opportunities the viewer has posted, with pending/accepted counts. */
export const getMyOpportunities = () =>
  apiGet<MyOpportunitySummaryDTO[]>(`/volunteering/mine`);

/** The viewer's own confirmed volunteer sessions and hours. */
export const getMyContribution = () =>
  apiGet<MyVolunteerContributionDTO>(`/volunteering/me/contribution`);

/** SEC-112. Team invites waiting on the viewer's answer. */
export const getMyTeamInvites = () =>
  apiGet<VolunteerTeamInviteDTO[]>(`/volunteering/me/team-invites`);

/** SEC-112. Accept a team invite (204). A 404 with `TEAM_INVITE_NOT_FOUND`
 *  means there is no pending invite left to accept. */
export const acceptTeamInvite = (slug: string) =>
  apiPost<void>(`/volunteering/${slug}/team/accept`);

/** SEC-112. Decline a team invite (204, a no-op when there is none). */
export const declineTeamInvite = (slug: string) =>
  apiPost<void>(`/volunteering/${slug}/team/decline`);

/** SEC-112. Leave a team the viewer accepted (204, a no-op when not on it). */
export const leaveTeam = (slug: string) =>
  apiDelete<void>(`/volunteering/${slug}/team`);
