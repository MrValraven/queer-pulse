import { ApiError } from "../../../../shared/api/client";
import type { ItemsPage } from "../../../../shared/api/pagination";
import type { MemberSelectPerson } from "../../../../shared/components/ui";
import type { Language } from "../../../../shared/i18n/types";
import { formatDate } from "../../../../shared/lib/date";
import type { ConnectionView } from "../../../connect/connections.data";
import type { ModRequest } from "../../community.model";
import { getCommunityDetail } from "../../communityDetail.lookup";
import { getLiving } from "../../livingCommunities.data";
import type { Membership } from "../../membership.types";
import { buildDemoCommunities } from "../../useAllCommunities";
import {
  getCommunityGateCard,
  getMyCommunities,
  joinCommunity as requestJoinCommunity,
  removeMember,
  reviewJoinRequest as requestReviewJoinRequest,
  type CommunityGateCardDTO,
  type JoinResultDTO,
} from "../communities.api";
import {
  declineMyCommunityInvite,
  getCommunityInviteCandidates,
  getCommunityPendingInvites,
  getMyCommunityInvites,
  inviteCommunityMembers as requestInviteCommunityMembers,
  revokeCommunityInvite as requestRevokeCommunityInvite,
  type CommunityInviteCandidateDTO,
  type CommunityInvitesResponseDTO,
  type CommunityPendingInviteDTO,
  type MyCommunityInviteDTO,
} from "../communityInvites.api";
import {
  getCommunityRules,
  getJoinRequestsForReview,
  joinCommunityWithRules as requestJoinCommunityWithRules,
  triageJoinRequest as requestTriageJoinRequest,
  withdrawMyJoinRequest,
  type CommunityJoinRequestReviewDTO,
  type CommunityRulesDTO,
  type JoinCommunityPayload,
  type JoinResultDTO as JoinWithRulesResultDTO,
  type TriageJoinRequestPayload,
} from "../communityJoin.api";
import type { CommunitySourceEnv } from "../communitySource";
import { demoAccessTierOf } from "./directory";

/** What the join modal sends: the applicant's optional note to the staff. */
export interface JoinCommunityInput {
  note?: string;
}

/** The caller's own standing invitations, as `GET /me/community-invites`
 *  answers them. */
export interface MyCommunityInvitesList {
  items: MyCommunityInviteDTO[];
}

/** The invitations one community is still waiting on, as
 *  `GET /communities/:slug/invites` answers them. */
export interface CommunityPendingInvitesList {
  items: CommunityPendingInviteDTO[];
}

/** One page of the staff invite picker's pool, already mapped to the
 *  picker's rows. */
export interface CommunityInviteCandidatesPage {
  people: MemberSelectPerson[];
  total: number;
  page: number;
}

/** The demo connections the invite picker derives its pool from, and the
 *  block check that keeps blocked people out of it. */
export interface DemoInviteCandidateSource {
  connections: readonly Pick<
    ConnectionView,
    "slug" | "name" | "photo" | "pron"
  >[];
  isBlocked: (memberSlug: string) => boolean;
}

/**
 * The membership slice of the communities port: joining, leaving and
 * withdrawing, the house rules at the door, the gate card, the staff join
 * queue, invitations and the viewer's own membership map.
 *
 * Reads a demo answers in render come as a pair (`read*` and `*Snapshot`).
 * Every demo read resolves its own snapshot, so it never fetches.
 */
export interface CommunityMembershipPort {
  /**
   * Joins a public community or files a join request. Live answers the
   * server's join result; demo answers null, and the join modal keeps its
   * optimistic membership state.
   */
  readonly joinCommunity: (
    slug: string,
    input: JoinCommunityInput,
  ) => Promise<JoinResultDTO | null>;
  /**
   * The join wizard's join: the applicant's words, their involvement answer
   * and the house rules version they agreed to. Live answers the server's
   * join result; demo answers null with no request.
   */
  readonly joinCommunityWithRules: (
    slug: string,
    payload: JoinCommunityPayload,
  ) => Promise<JoinWithRulesResultDTO | null>;
  /** The caller leaves a community they hold a roster row in. Live calls the
   *  self-leave route (DELETE /communities/:slug/members/:memberSlug with the
   *  caller's own slug); demo resolves with no request. */
  readonly leaveCommunity: (slug: string, memberSlug: string) => Promise<void>;
  /** The applicant takes their own pending request back. Live calls DELETE
   *  /communities/:slug/join-requests/mine; demo resolves with no request,
   *  because the demo request lives in the membership store. */
  readonly withdrawJoinRequest: (slug: string) => Promise<void>;
  /** The mod queue's plain approve or decline. Live calls PATCH
   *  /communities/:slug/join-requests/:id; demo resolves with no request. */
  readonly reviewJoinRequest: (
    slug: string,
    joinRequestId: string,
    action: "approve" | "decline",
  ) => Promise<void>;
  /** The mod queue's triage: approve, or decline with its kind and the note
   *  the applicant reads. Live calls PATCH
   *  /communities/:slug/join-requests/:id; demo resolves with no request. */
  readonly triageJoinRequest: (
    slug: string,
    joinRequestId: string,
    payload: TriageJoinRequestPayload,
  ) => Promise<void>;

  /** A community's house rules and the two versions the join flow reads.
   *  Live calls GET /communities/:slug/rules. Demo resolves the snapshot. */
  readonly readCommunityRules: (slug: string) => Promise<CommunityRulesDTO>;
  /**
   * The rules answered in render, or undefined when the adapter has to fetch
   * them (live). Demo answers the registry's authored rules at version 1 with
   * the viewer already agreed to it, so the prototype never asks again, and
   * the same object for the same slug.
   */
  readonly communityRulesSnapshot: (
    slug: string | undefined,
  ) => CommunityRulesDTO | undefined;

  /** What a signed-in outsider may see of a closed community. Live calls GET
   *  /communities/:slug/gate and answers null on a 404. Demo resolves the
   *  snapshot. */
  readonly readCommunityGateCard: (
    slug: string,
  ) => Promise<CommunityGateCardDTO | null>;
  /**
   * The gate card answered in render, or undefined when the adapter has to
   * fetch it (live). Demo assembles the card from the registries and the
   * session stores, answers null for a slug it does not know, and the same
   * card for the same slug while the adapter lives.
   */
  readonly communityGateCardSnapshot: (
    slug: string | undefined,
  ) => CommunityGateCardDTO | null | undefined;

  /** One page of the community's pending join queue (GET
   *  /communities/:slug/join-requests?page=). Demo resolves an empty page. */
  readonly readJoinRequestsPage: (
    slug: string,
    page: number,
    signal?: AbortSignal,
  ) => Promise<ItemsPage<CommunityJoinRequestReviewDTO>>;
  /** The whole queue answered in render, or undefined when the adapter pages
   *  it from the server (live). Demo answers the flagship's fixture requests
   *  as one list, an empty list for any other slug. */
  readonly joinRequestsSnapshot: (
    slug: string | undefined,
  ) => ModRequest[] | undefined;

  /** Sends invitations. Live answers the server's summary of who was invited
   *  and who was skipped; demo answers a summary shaped from the same slugs. */
  readonly inviteCommunityMembers: (
    slug: string,
    memberSlugs: string[],
  ) => Promise<CommunityInvitesResponseDTO>;
  /** The caller's own standing invitations. Live calls GET
   *  /me/community-invites. Demo resolves the snapshot. */
  readonly readMyCommunityInvites: () => Promise<MyCommunityInvitesList>;
  /** The invitations answered in render, or undefined when the adapter has
   *  to fetch them (live). Demo keeps no invitation record and answers one
   *  empty list. */
  readonly myCommunityInvitesSnapshot: () => MyCommunityInvitesList | undefined;
  /** Declines one standing invitation. Live calls DELETE
   *  /me/community-invites/:id; demo resolves with no request. */
  readonly declineCommunityInvite: (inviteId: string) => Promise<void>;
  /** The invitations a community is still waiting on. Live calls GET
   *  /communities/:slug/invites. Demo resolves the snapshot. */
  readonly readCommunityPendingInvites: (
    slug: string,
  ) => Promise<CommunityPendingInvitesList>;
  /** The pending invitations answered in render, or undefined when the
   *  adapter has to fetch them (live). Demo answers one empty list. */
  readonly communityPendingInvitesSnapshot: (
    slug: string | undefined,
  ) => CommunityPendingInvitesList | undefined;
  /** Withdraws a standing invitation. Live calls DELETE
   *  /communities/:slug/invites/:id; demo resolves with no request. */
  readonly revokeCommunityInvite: (
    slug: string,
    inviteId: string,
  ) => Promise<void>;

  /** One page of the staff invite picker's pool, searched on the server
   *  (GET /communities/:slug/invites/candidates?q=&page=). Demo resolves an
   *  empty page. */
  readonly readInviteCandidatesPage: (
    slug: string,
    searchTerm: string,
    page: number,
  ) => Promise<CommunityInviteCandidatesPage>;
  /**
   * The whole pool answered in render, or undefined when the server answers
   * it (live). Demo derives it from the caller's demo connections, leaving out
   * blocked people and the demo roster, as one list. It builds a new list per
   * call, so the hook memoises it.
   */
  readonly inviteCandidatesSnapshot: (
    slug: string,
    demoSource: DemoInviteCandidateSource,
  ) => MemberSelectPerson[] | undefined;

  /** The viewer's whole membership map, keyed by community slug, with each
   *  joined label formatted for `language`. Live calls GET /me/communities.
   *  Demo resolves the snapshot. */
  readonly readMyCommunities: (
    language: Language,
  ) => Promise<Record<string, Membership>>;
  /** The membership map answered in render, or undefined when the adapter
   *  has to fetch it (live). Demo answers the session membership store's own
   *  map object. */
  readonly myCommunitiesSnapshot: () => Record<string, Membership> | undefined;
}

/**
 * `Membership.joinedAt` is a DISPLAY label (no timestamp): the demo store
 * seeds it as `"March 2025"` / `"just now"` and the communities home sidebar
 * renders it verbatim. The API sends a full ISO string, so it is formatted
 * here so a live member never sees `2025-03-14T09:22:31.000Z` in their
 * sidebar. Month and year match the demo shape (a join date needs no day).
 */
function joinedLabel(iso: string, locale: string): string {
  const parsedDate = new Date(iso);
  if (Number.isNaN(parsedDate.getTime())) return iso;
  return formatDate(parsedDate, locale, { month: "short", year: "numeric" });
}

function candidateToPerson(
  candidate: CommunityInviteCandidateDTO,
): MemberSelectPerson {
  return {
    slug: candidate.slug,
    name: `${candidate.firstName} ${candidate.lastName}`.trim(),
    avatarUrl: candidate.avatarUrl ?? undefined,
    pronouns: candidate.pronouns ?? undefined,
  };
}

/** Live adapter: each method calls its communities endpoint. */
export function httpCommunityMembership(
  _env: CommunitySourceEnv,
): CommunityMembershipPort {
  return {
    joinCommunity: (slug, { note }) => requestJoinCommunity(slug, note),
    joinCommunityWithRules: (slug, payload) =>
      requestJoinCommunityWithRules(slug, payload),
    leaveCommunity: async (slug, memberSlug) => {
      await removeMember(slug, memberSlug);
    },
    withdrawJoinRequest: async (slug) => {
      await withdrawMyJoinRequest(slug);
    },
    reviewJoinRequest: async (slug, joinRequestId, action) => {
      await requestReviewJoinRequest(slug, joinRequestId, action);
    },
    triageJoinRequest: async (slug, joinRequestId, payload) => {
      await requestTriageJoinRequest(slug, joinRequestId, payload);
    },

    readCommunityRules: (slug) => getCommunityRules(slug),
    communityRulesSnapshot: () => undefined,

    readCommunityGateCard: async (slug) => {
      try {
        return await getCommunityGateCard(slug);
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
      }
    },
    communityGateCardSnapshot: () => undefined,

    readJoinRequestsPage: (slug, page, signal) =>
      getJoinRequestsForReview(slug, page, signal),
    joinRequestsSnapshot: () => undefined,

    inviteCommunityMembers: (slug, memberSlugs) =>
      requestInviteCommunityMembers(slug, memberSlugs),
    readMyCommunityInvites: () => getMyCommunityInvites(),
    myCommunityInvitesSnapshot: () => undefined,
    declineCommunityInvite: async (inviteId) => {
      await declineMyCommunityInvite(inviteId);
    },
    readCommunityPendingInvites: (slug) => getCommunityPendingInvites(slug),
    communityPendingInvitesSnapshot: () => undefined,
    revokeCommunityInvite: async (slug, inviteId) => {
      await requestRevokeCommunityInvite(slug, inviteId);
    },

    readInviteCandidatesPage: async (slug, searchTerm, page) => {
      const response = await getCommunityInviteCandidates(slug, {
        searchTerm,
        page,
      });
      return {
        people: response.items.map(candidateToPerson),
        total: response.total,
        page: response.page,
      };
    },
    inviteCandidatesSnapshot: () => undefined,

    readMyCommunities: async (language) => {
      const rows = await getMyCommunities();
      return Object.fromEntries(
        rows.map((row) => [
          row.slug,
          {
            role: row.role,
            joinedAt: joinedLabel(row.joinedAt, language),
            name: row.name,
            // Spaces ride in this list too; `/communities` reads this to keep
            // them out of its top-level counts.
            parentSlug: row.parentSlug ?? null,
            // Book clubs ride in this list too; an older backend omits the
            // kind and the row reads as a community.
            kind: row.kind ?? "community",
          },
        ]),
      );
    },
    myCommunitiesSnapshot: () => undefined,
  };
}

/** Demo keeps no invitation record (the session stores hold memberships and
 *  pending requests only), so both invitation lists are empty. */
const NO_MY_INVITES: MyCommunityInvitesList = { items: [] };
const NO_PENDING_INVITES: CommunityPendingInvitesList = { items: [] };

/** The membership map demo answers with no membership provider mounted. */
const NO_MEMBERSHIPS: Record<string, Membership> = {};

/**
 * Demo adapter: each method answers from the fixtures and the session stores
 * with no request. The rules, gate card and join queue snapshots are memoised
 * per adapter instance, so two renders read the same object; the seam builds
 * a new adapter whenever a session store or the language changes.
 */
export function demoCommunityMembership(
  env: CommunitySourceEnv,
): CommunityMembershipPort {
  const { session, t } = env;
  const rulesBySlug = new Map<string | undefined, CommunityRulesDTO>();
  const gateCardsBySlug = new Map<
    string | undefined,
    CommunityGateCardDTO | null
  >();
  const joinRequestsBySlug = new Map<string | undefined, ModRequest[]>();

  function communityRulesSnapshot(slug: string | undefined): CommunityRulesDTO {
    const cachedRules = rulesBySlug.get(slug);
    if (cachedRules) return cachedRules;
    // The viewer reads as up to date at version 1, so the prototype never
    // asks about a version bump that has no backend behind it.
    const rules: CommunityRulesDTO = {
      rules: getLiving(slug)?.rules ?? [],
      rulesVersion: 1,
      rulesAcceptedVersion: 1,
    };
    rulesBySlug.set(slug, rules);
    return rules;
  }

  function assembleGateCard(
    slug: string | undefined,
  ): CommunityGateCardDTO | null {
    const community = buildDemoCommunities(
      session.created,
      session.edits?.overrides ?? {},
      t,
    ).find((candidate) => candidate.slug === slug);
    if (!slug || !community) return null;
    const detail = getCommunityDetail(slug);
    const living = getLiving(slug);
    const memberCount = Number.parseInt(community.count, 10);
    return {
      slug,
      kind: community.kind ?? "community",
      name: community.name,
      tagline: community.description,
      // Demo `purpose` is EMPTY whenever the registry's prose is JSX, and that
      // is accepted as it is. The demo registry (`communityDetails.data.tsx`)
      // stores `about` as React nodes because those paragraphs carry
      // formatting, and `queer-poc`, the demo's one reachable gated community,
      // has every `about` entry as JSX. Live never reaches this code: it
      // reads `purpose` from a real string column on `CommunityGateCardDTO`.
      // `CommunityGateModal` omits the purpose section when the string is
      // empty, so the card degrades to name plus tagline and stays whole.
      //
      // Do NOT "fix" this by flattening the JSX to text (the formatting is the
      // reason it is JSX) or by falling back to the tagline, which is already
      // the modal's subtitle and would just print twice.
      purpose: typeof detail?.about[0] === "string" ? detail.about[0] : "",
      type: community.type,
      accessTier: demoAccessTierOf(community, living),
      tags: community.tags ?? [],
      city: null,
      area: null,
      isOnline: false,
      languages: [],
      memberCount: Number.isNaN(memberCount) ? 0 : memberCount,
      avatarImageUrl: community.avatarImageUrl ?? null,
      coverImageUrl: community.coverImageUrl ?? null,
      nextGathering: null,
      // The demo membership store records a request the moment the wizard
      // files one, so a demo applicant sees their own pending line here.
      myJoinRequestStatus: session.membership?.hasRequested(slug)
        ? "pending"
        : null,
    };
  }

  function communityGateCardSnapshot(
    slug: string | undefined,
  ): CommunityGateCardDTO | null {
    if (gateCardsBySlug.has(slug)) return gateCardsBySlug.get(slug) ?? null;
    const card = assembleGateCard(slug);
    gateCardsBySlug.set(slug, card);
    return card;
  }

  function joinRequestsSnapshot(slug: string | undefined): ModRequest[] {
    const cachedRequests = joinRequestsBySlug.get(slug);
    if (cachedRequests) return cachedRequests;
    // The flagship's mock queue is a fixture: there is never a later page, so
    // its length is its total.
    const requests = getLiving(slug)?.joinRequests ?? [];
    joinRequestsBySlug.set(slug, requests);
    return requests;
  }

  function inviteCandidatesSnapshot(
    slug: string,
    { connections, isBlocked }: DemoInviteCandidateSource,
  ): MemberSelectPerson[] {
    // The demo roster is the flagship mock the roster read serves in demo.
    const rosterSlugs = new Set(
      (getLiving(slug)?.roster ?? []).map((member) => member.slug),
    );
    return connections
      .filter((view) => !isBlocked(view.slug) && !rosterSlugs.has(view.slug))
      .map((view) => ({
        slug: view.slug,
        name: view.name,
        avatarUrl: view.photo,
        pronouns: view.pron,
      }));
  }

  function myCommunitiesSnapshot(): Record<string, Membership> {
    return session.membership?.memberships ?? NO_MEMBERSHIPS;
  }

  return {
    joinCommunity: () => Promise.resolve(null),
    joinCommunityWithRules: () => Promise.resolve(null),
    leaveCommunity: () => Promise.resolve(),
    withdrawJoinRequest: () => Promise.resolve(),
    reviewJoinRequest: () => Promise.resolve(),
    triageJoinRequest: () => Promise.resolve(),

    readCommunityRules: (slug) => Promise.resolve(communityRulesSnapshot(slug)),
    communityRulesSnapshot,

    readCommunityGateCard: (slug) =>
      Promise.resolve(communityGateCardSnapshot(slug)),
    communityGateCardSnapshot,

    readJoinRequestsPage: (_slug, page) =>
      Promise.resolve({ items: [], total: 0, page, pageSize: 0 }),
    joinRequestsSnapshot,

    inviteCommunityMembers: (_slug, memberSlugs) =>
      Promise.resolve({
        invited: memberSlugs,
        skipped: [],
        invitedCount: memberSlugs.length,
        skippedCount: 0,
      }),
    readMyCommunityInvites: () => Promise.resolve(NO_MY_INVITES),
    myCommunityInvitesSnapshot: () => NO_MY_INVITES,
    declineCommunityInvite: () => Promise.resolve(),
    readCommunityPendingInvites: () => Promise.resolve(NO_PENDING_INVITES),
    communityPendingInvitesSnapshot: () => NO_PENDING_INVITES,
    revokeCommunityInvite: () => Promise.resolve(),

    readInviteCandidatesPage: (_slug, _searchTerm, page) =>
      Promise.resolve({ people: [], total: 0, page }),
    inviteCandidatesSnapshot,

    readMyCommunities: () => Promise.resolve(myCommunitiesSnapshot()),
    myCommunitiesSnapshot,
  };
}
