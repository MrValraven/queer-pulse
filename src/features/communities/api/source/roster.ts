import { apiGet } from "../../../../shared/api/client";
import { toItemsPage } from "../../../../shared/api/pagination";
import type { MemberRefDTO, Paginated } from "../../../../shared/api/refs";
import type { RosterMember } from "../../community.model";
import { alsoIn as registryAlsoIn } from "../../communityConnections";
import type { Person } from "../../communityDetails";
import {
  demoIncomingOwnershipOffers,
  demoSentOwnershipOffer,
} from "../../communityOwnershipOffers.data";
import { photoOf as registryPhotoOf } from "../../communityPeople";
import { getLiving } from "../../livingCommunities.data";
import { rosterEntryToRosterMember } from "../communities.adapters";
import {
  getRoster,
  removeMember as requestRemoveMember,
  setMemberRole as requestSetMemberRole,
  type AssignableRole,
  type CommunityRemovalOutcomeDTO,
  type RosterEntryDTO,
} from "../communities.api";
import {
  getCommunityOwnerReview,
  openCommunityOwnerReview as requestOpenCommunityOwnerReview,
  withdrawCommunityOwnerReview as requestWithdrawCommunityOwnerReview,
  type CommunityOwnerReviewStateDTO,
} from "../communityOwnerReview.api";
import {
  cancelCommunityOwnershipOffer as requestCancelCommunityOwnershipOffer,
  getCommunityOwnershipOffer,
  getMyCommunityOwnershipOffers,
  offerCommunityOwnership as requestOfferCommunityOwnership,
  respondToCommunityOwnershipOffer,
  type CommunityOwnershipOfferDTO,
} from "../communityOwnershipOffers.api";
import type { CommunitySourceEnv } from "../communitySource";

/** One page of a community's roster, each row already mapped to the view
 *  model. The key carries the language, so a language switch reads a fresh
 *  page with the translated "A member" placeholder. */
export interface CommunityRosterPage {
  items: RosterMember[];
  total: number;
  page: number;
}

/** Who the owner offers the community to: the member's slug for the server,
 *  and the member's ref, which the demo adapter builds the pending offer
 *  from. */
export interface OwnershipOfferInput {
  memberSlug: string;
  offeree: MemberRefDTO;
}

/** The offered member's two answers to an ownership offer. */
export type OwnershipOfferAnswer = "accept" | "decline";

/** The roster slice of the communities port: the members list and its server
 *  search, the two seat writes, the ownership offers, the owner review, and
 *  the two people view methods. */
export interface CommunityRosterPort {
  /** One page of the roster (GET /communities/:slug/roster?page=). Demo never
   *  reaches it (the snapshot answers) and resolves an empty last page. */
  readonly readRosterPage: (
    slug: string,
    page: number,
  ) => Promise<CommunityRosterPage>;
  /**
   * The whole roster answered in render, or undefined when the adapter pages
   * it from the server (live). Demo answers the flagship's fixture roster,
   * an empty roster for any other slug, and the same array for the same slug
   * for as long as the adapter lives.
   */
  readonly rosterSnapshot: (
    slug: string | undefined,
  ) => RosterMember[] | undefined;
  /**
   * One page of the roster filtered on the server by `q`, matching first
   * name, last name, full name and handle across every member. The signal
   * lets a superseded term drop its request on the wire. Demo resolves no
   * matches with no request.
   */
  readonly searchRoster: (
    slug: string,
    searchTerm: string,
    signal?: AbortSignal,
  ) => Promise<RosterMember[]>;
  /** The search answered in render, or undefined when the server searches
   *  (live). Demo has no server search and answers no matches: the caller
   *  filters the fixture roster it already holds. */
  readonly rosterSearchSnapshot: (
    slug: string | undefined,
    searchTerm: string,
  ) => RosterMember[] | undefined;

  /** A moderator removes a member (DELETE
   *  /communities/:slug/members/:memberSlug) and the server answers what the
   *  removal did. Demo answers null: there is no server sentence to show. */
  readonly removeMember: (
    slug: string,
    memberSlug: string,
  ) => Promise<CommunityRemovalOutcomeDTO | null>;
  /** Sets a roster member's role (PATCH
   *  /communities/:slug/members/:memberSlug). Demo resolves with no request
   *  and the caller keeps its optimistic row. */
  readonly setMemberRole: (
    slug: string,
    memberSlug: string,
    role: AssignableRole,
  ) => Promise<void>;

  /** The owner's open ownership offer, or null when there is none (GET
   *  /communities/:slug/ownership-offer). Demo starts with none. */
  readonly readCommunityOwnershipOffer: (
    slug: string,
  ) => Promise<CommunityOwnershipOfferDTO | null>;
  /** Offers the community to a member (POST
   *  /communities/:slug/ownership-offer). Demo answers a pending offer built
   *  from `offeree`, shaped like the server's answer. */
  readonly offerCommunityOwnership: (
    slug: string,
    input: OwnershipOfferInput,
  ) => Promise<CommunityOwnershipOfferDTO>;
  /** Cancels the open offer (DELETE /communities/:slug/ownership-offer).
   *  Demo resolves with no request. */
  readonly cancelCommunityOwnershipOffer: (slug: string) => Promise<void>;
  /** The open offers addressed to the caller (GET
   *  /me/community-ownership-offers). Demo answers the fixture inbox, built
   *  per call so its dates stay relative to today. */
  readonly readMyCommunityOwnershipOffers: () => Promise<
    CommunityOwnershipOfferDTO[]
  >;
  /** Accepts or declines an offer (POST
   *  /me/community-ownership-offers/:offerId/accept|decline). Demo resolves
   *  with no request. */
  readonly respondToOwnershipOffer: (
    offerId: string,
    answer: OwnershipOfferAnswer,
  ) => Promise<void>;

  /** The open owner review request, the community's own review flag and what
   *  this viewer may do about it (GET /communities/:slug/owner-review). Demo
   *  resolves the snapshot. */
  readonly readCommunityOwnerReview: (
    slug: string,
  ) => Promise<CommunityOwnerReviewStateDTO>;
  /** The owner review answered in render, or undefined when the adapter has
   *  to fetch it (live). The fixtures hold no review rows, so demo answers a
   *  healthy community's state for every slug. */
  readonly communityOwnerReviewSnapshot: (
    slug: string | undefined,
  ) => CommunityOwnerReviewStateDTO | undefined;
  /** Files an owner review request with its reason (POST
   *  /communities/:slug/owner-review). Demo resolves with no request. */
  readonly openCommunityOwnerReview: (
    slug: string,
    reason: string,
  ) => Promise<void>;
  /** Withdraws the open request (DELETE /communities/:slug/owner-review).
   *  Demo resolves with no request. */
  readonly withdrawCommunityOwnerReview: (slug: string) => Promise<void>;

  /** A person's photo. Live reads the person's own avatar; demo falls back
   *  to the member registry's photo for a registry slug. */
  readonly photoOf: (person: Person) => string | undefined;
  /** The other communities a member also belongs to, by name. Live answers
   *  none: a real slug colliding with a fixture slug must never show made up
   *  relationships. Demo reads the living fixtures. */
  readonly alsoIn: (
    memberSlug: string | undefined,
    excludeSlug: string,
  ) => string[];
}

/** Nothing filed and nothing flagged: the state a healthy community sits in,
 *  and what demo answers (the fixtures have no review rows). */
export const DEMO_OWNER_REVIEW_STATE: CommunityOwnerReviewStateDTO = {
  request: null,
  needsOwnerReviewAt: null,
  canOpen: true,
  canWithdraw: false,
};

/** The demo search answer: one shared empty list, so two renders read the
 *  same reference. */
const NO_ROSTER_MATCHES: RosterMember[] = [];

/** Live adapter: each method calls the communities API, and roster rows are
 *  mapped to view models with `env.t`. */
export function httpCommunityRoster(
  env: CommunitySourceEnv,
): CommunityRosterPort {
  return {
    readRosterPage: async (slug, page) => {
      const response = await getRoster(slug, page);
      return {
        items: response.items.map((entry) =>
          rosterEntryToRosterMember(entry, env.t),
        ),
        total: response.total,
        page: response.page,
      };
    },
    rosterSnapshot: () => undefined,
    searchRoster: async (slug, searchTerm, signal) => {
      const searchParams = new URLSearchParams({ q: searchTerm });
      const response = await apiGet<
        RosterEntryDTO[] | Paginated<RosterEntryDTO>
      >(
        `/communities/${slug}/roster?${searchParams.toString()}`,
        undefined,
        undefined,
        signal,
      );
      return toItemsPage(response).items.map((entry) =>
        rosterEntryToRosterMember(entry, env.t),
      );
    },
    rosterSearchSnapshot: () => undefined,

    removeMember: (slug, memberSlug) => requestRemoveMember(slug, memberSlug),
    setMemberRole: async (slug, memberSlug, role) => {
      await requestSetMemberRole(slug, memberSlug, role);
    },

    readCommunityOwnershipOffer: (slug) => getCommunityOwnershipOffer(slug),
    offerCommunityOwnership: (slug, { memberSlug }) =>
      requestOfferCommunityOwnership(slug, memberSlug),
    cancelCommunityOwnershipOffer: async (slug) => {
      await requestCancelCommunityOwnershipOffer(slug);
    },
    readMyCommunityOwnershipOffers: () => getMyCommunityOwnershipOffers(),
    respondToOwnershipOffer: async (offerId, answer) => {
      await respondToCommunityOwnershipOffer(offerId, answer);
    },

    readCommunityOwnerReview: (slug) => getCommunityOwnerReview(slug),
    communityOwnerReviewSnapshot: () => undefined,
    openCommunityOwnerReview: async (slug, reason) => {
      await requestOpenCommunityOwnerReview(slug, reason);
    },
    withdrawCommunityOwnerReview: async (slug) => {
      await requestWithdrawCommunityOwnerReview(slug);
    },

    photoOf: (person) => person.avatarUrl ?? undefined,
    alsoIn: () => [],
  };
}

/** Demo adapter: each method answers from the fixtures and the member
 *  registry, with no request. The roster snapshot is memoised per adapter
 *  instance, so two renders read the same array. */
export function demoCommunityRoster(
  _env: CommunitySourceEnv,
): CommunityRosterPort {
  const rostersBySlug = new Map<string | undefined, RosterMember[]>();

  function rosterSnapshot(slug: string | undefined): RosterMember[] {
    const cachedRoster = rostersBySlug.get(slug);
    if (cachedRoster) return cachedRoster;
    const roster = getLiving(slug)?.roster ?? [];
    rostersBySlug.set(slug, roster);
    return roster;
  }

  return {
    readRosterPage: (_slug, page) =>
      Promise.resolve({ items: [], total: 0, page }),
    rosterSnapshot,
    searchRoster: () => Promise.resolve(NO_ROSTER_MATCHES),
    rosterSearchSnapshot: () => NO_ROSTER_MATCHES,

    removeMember: () => Promise.resolve(null),
    setMemberRole: () => Promise.resolve(),

    readCommunityOwnershipOffer: () => Promise.resolve(null),
    offerCommunityOwnership: (slug, { offeree }) =>
      Promise.resolve(demoSentOwnershipOffer(slug, offeree)),
    cancelCommunityOwnershipOffer: () => Promise.resolve(),
    readMyCommunityOwnershipOffers: () =>
      Promise.resolve(demoIncomingOwnershipOffers()),
    respondToOwnershipOffer: () => Promise.resolve(),

    readCommunityOwnerReview: () => Promise.resolve(DEMO_OWNER_REVIEW_STATE),
    communityOwnerReviewSnapshot: () => DEMO_OWNER_REVIEW_STATE,
    openCommunityOwnerReview: () => Promise.resolve(),
    withdrawCommunityOwnerReview: () => Promise.resolve(),

    photoOf: (person) => registryPhotoOf(person, true),
    alsoIn: (memberSlug, excludeSlug) =>
      registryAlsoIn(memberSlug, excludeSlug, true),
  };
}
