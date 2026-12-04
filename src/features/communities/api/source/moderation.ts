import type { ModReport } from "../../community.model";
import {
  demoBanEvasionEscalation,
  demoBanEvasionFlags,
  DEMO_BAN_EVASION_ESCALATIONS,
} from "../../communityBanEvasion.data";
import { getLiving } from "../../livingCommunities.data";
import { communityReportToModReport } from "../communities.adapters";
import {
  actOnCommunityReport as requestActOnCommunityReport,
  dismissReport,
  getCommunityReports,
  type CommunityModActionInput,
} from "../communities.api";
import {
  COMMUNITY_BAN_EVASION_MAX_IDS,
  escalateCommunityBanEvasion as requestEscalateCommunityBanEvasion,
  getCommunityBanEvasionEscalations,
  getCommunityBanEvasionFlags,
  type CommunityBanEvasionEscalationDTO,
  type CommunityBanEvasionFlagDTO,
} from "../communityBanEvasion.api";
import {
  decideCommunityBanRatification as requestDecideCommunityBanRatification,
  getCommunityBanRatifications,
  type CommunityBanRatificationDTO,
  type CommunityBanRatificationListDTO,
  type CommunityBanRatificationStatus,
  type DecideCommunityBanRatificationInput,
} from "../communityBanRatifications.api";
import {
  getCommunityBans,
  liftCommunityBan as requestLiftCommunityBan,
  updateCommunityBan as requestUpdateCommunityBan,
  type CommunityBanDTO,
  type CommunityBanListDTO,
  type UpdateCommunityBanInput,
} from "../communityBans.api";
import {
  getCommunityGovernanceLog,
  type CommunityGovernanceLogAction,
  type CommunityGovernanceLogPageDTO,
} from "../communityGovernanceLog.api";
import type { CommunitySourceEnv } from "../communitySource";
import {
  getCommunitySupportOffers,
  respondToCommunitySupportOffer as requestRespondToCommunitySupportOffer,
  type CommunitySupportOfferListDTO,
  type CommunitySupportOfferResponse,
} from "../communitySupportOffers.api";

/** Mirrors the backend's `PAGE_SIZE` (`src/common/pagination.ts`), which the
 *  governance log endpoint paginates by and does not accept as a query param.
 *  The response echoes `pageSize` back, so the pane prefers that and only
 *  falls back here. */
export const COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE = 20;

/** Which page of the governance trail to read, and which action to filter by. */
export interface CommunityGovernanceLogPageInput {
  page: number;
  action: CommunityGovernanceLogAction | undefined;
}

/**
 * The moderation slice of the communities port: the reports queue, bans and
 * their ratification holds, the join queue's ban evasion checks, the
 * governance log and the support offers platform staff send.
 *
 * Reads a demo can answer in render come as a pair (`read*` and `*Snapshot`).
 * Reads that the demo answers through the query too (so the cache entry other
 * writers patch stays the one the screen reads) come as a `read*` alone.
 */
export interface CommunityModerationPort {
  /**
   * The open reports on this community's own posts and replies, mapped to the
   * mod tools rows. Live calls GET /communities/:slug/reports (owner and
   * moderator only). Demo resolves the snapshot.
   */
  readonly readCommunityReports: (slug: string) => Promise<ModReport[]>;
  /**
   * The reports answered in render, or undefined when the adapter has to
   * fetch them (live). Demo answers the flagship's fixture reports, an empty
   * list for any other slug, and the same array for the same slug.
   */
  readonly communityReportsSnapshot: (
    slug: string | undefined,
  ) => ModReport[] | undefined;
  /**
   * Acts on one report: dismiss it, remove the content, or escalate it. Live
   * calls PATCH /mod/reports/:id; demo resolves with no request and the
   * caller reflects the result with its own toast.
   */
  readonly actOnCommunityReport: (
    reportId: string,
    input: CommunityModActionInput,
  ) => Promise<void>;
  /**
   * The plain dismiss ("no rule was broken"). Live calls PATCH
   * /mod/reports/:id through `dismissReport`; demo resolves with no request
   * and the caller keeps its own optimistic removal.
   */
  readonly dismissCommunityReport: (reportId: string) => Promise<void>;

  /**
   * Who is barred from this community, with the house rules the citation
   * picker offers. Live calls GET /communities/:slug/bans. Demo resolves the
   * snapshot.
   */
  readonly readCommunityBans: (slug: string) => Promise<CommunityBanListDTO>;
  /**
   * The ban list answered in render, or undefined when the adapter has to
   * fetch it (live). The demo fixtures carry no bans, so demo answers one
   * empty list for every slug, which renders the panel's real empty state.
   */
  readonly communityBansSnapshot: (
    slug: string | undefined,
  ) => CommunityBanListDTO | undefined;
  /**
   * Revises a ban in place. Live answers the revised ban (it may carry
   * `isPendingRatification`); demo answers null and writes nothing.
   */
  readonly updateCommunityBan: (
    slug: string,
    memberSlug: string,
    input: UpdateCommunityBanInput,
  ) => Promise<CommunityBanDTO | null>;
  /** Lifts a ban. Live calls DELETE /communities/:slug/bans/:memberSlug; demo
   *  resolves with no request. */
  readonly liftCommunityBan: (
    slug: string,
    memberSlug: string,
  ) => Promise<void>;

  /**
   * Permanent bars waiting on a second signature. Live calls
   * GET /communities/:slug/ban-ratifications. Demo answers an empty queue
   * whose window and fallback numbers mirror the server constants.
   */
  readonly readCommunityBanRatifications: (
    slug: string,
    status: CommunityBanRatificationStatus,
  ) => Promise<CommunityBanRatificationListDTO>;
  /** The second signature, or the refusal. Live answers the decided hold;
   *  demo answers null and writes nothing. */
  readonly decideCommunityBanRatification: (
    slug: string,
    ratificationId: string,
    input: DecideCommunityBanRatificationInput,
  ) => Promise<CommunityBanRatificationDTO | null>;

  /**
   * The ban evasion flags for one page of the join queue. Live splits the ids
   * into calls the backend accepts and joins the answers; an id the server
   * could not resolve is left out. Demo answers the fixture flags the same way.
   */
  readonly readCommunityBanEvasionFlags: (
    slug: string,
    joinRequestIds: string[],
    signal?: AbortSignal,
  ) => Promise<CommunityBanEvasionFlagDTO[]>;
  /** This community's ban evasion escalations, newest first. Demo starts with
   *  none, and its escalate write fills the same cache entry. */
  readonly readCommunityBanEvasionEscalations: (
    slug: string,
    signal?: AbortSignal,
  ) => Promise<CommunityBanEvasionEscalationDTO[]>;
  /** Hands a join request to platform staff. Live answers the stored
   *  escalation (an open one answers its first note); demo answers a
   *  synthesized open escalation carrying the typed note. */
  readonly escalateCommunityBanEvasion: (
    slug: string,
    joinRequestId: string,
    note?: string,
  ) => Promise<CommunityBanEvasionEscalationDTO>;

  /**
   * One page of this community's governance trail, newest first. Live calls
   * GET /communities/:slug/governance-log. The demo fixtures carry no
   * governance rows, so demo answers an empty page.
   */
  readonly readCommunityGovernanceLog: (
    slug: string,
    input: CommunityGovernanceLogPageInput,
  ) => Promise<CommunityGovernanceLogPageDTO>;

  /**
   * What platform staff have offered this community. Live calls
   * GET /communities/:slug/support-offers. Demo starts from an empty list,
   * which the admin console's demo offer writes into through the cache.
   */
  readonly readCommunitySupportOffers: (
    slug: string,
  ) => Promise<CommunitySupportOfferListDTO>;
  /** Takes an offer up, or says it is not needed. Live calls POST
   *  /communities/:slug/support-offers/:id/respond; demo resolves with no
   *  request and the hook writes the answer into the demo cache entry. */
  readonly respondToCommunitySupportOffer: (
    slug: string,
    offerId: string,
    response: CommunitySupportOfferResponse,
  ) => Promise<void>;
}

/** The id list split into calls the backend will accept. Its
 *  `BAN_EVASION_MAX_SUBJECTS` is 60 and an oversized list is a 400, so a queue
 *  that has paged past that must not send one request. */
function chunkJoinRequestIds(joinRequestIds: string[]): string[][] {
  const chunks: string[][] = [];
  for (
    let start = 0;
    start < joinRequestIds.length;
    start += COMMUNITY_BAN_EVASION_MAX_IDS
  ) {
    chunks.push(
      joinRequestIds.slice(start, start + COMMUNITY_BAN_EVASION_MAX_IDS),
    );
  }
  return chunks;
}

/** Live adapter: each method calls its communities endpoint. */
export function httpCommunityModeration(
  _env: CommunitySourceEnv,
): CommunityModerationPort {
  return {
    readCommunityReports: async (slug) =>
      (await getCommunityReports(slug)).map(communityReportToModReport),
    communityReportsSnapshot: () => undefined,
    actOnCommunityReport: async (reportId, input) => {
      await requestActOnCommunityReport(reportId, input);
    },
    dismissCommunityReport: async (reportId) => {
      await dismissReport(reportId);
    },

    readCommunityBans: (slug) => getCommunityBans(slug),
    communityBansSnapshot: () => undefined,
    updateCommunityBan: (slug, memberSlug, input) =>
      requestUpdateCommunityBan(slug, memberSlug, input),
    liftCommunityBan: async (slug, memberSlug) => {
      await requestLiftCommunityBan(slug, memberSlug);
    },

    readCommunityBanRatifications: (slug, status) =>
      getCommunityBanRatifications(slug, status),
    decideCommunityBanRatification: (slug, ratificationId, input) =>
      requestDecideCommunityBanRatification(slug, ratificationId, input),

    readCommunityBanEvasionFlags: async (slug, joinRequestIds, signal) => {
      const pages = await Promise.all(
        chunkJoinRequestIds(joinRequestIds).map((chunk) =>
          getCommunityBanEvasionFlags(slug, chunk, signal),
        ),
      );
      return pages.flat();
    },
    readCommunityBanEvasionEscalations: (slug, signal) =>
      getCommunityBanEvasionEscalations(slug, signal),
    escalateCommunityBanEvasion: (slug, joinRequestId, note) =>
      requestEscalateCommunityBanEvasion(slug, joinRequestId, note),

    readCommunityGovernanceLog: (slug, { page, action }) =>
      getCommunityGovernanceLog(slug, { page, action }),

    readCommunitySupportOffers: (slug) => getCommunitySupportOffers(slug),
    respondToCommunitySupportOffer: async (slug, offerId, response) => {
      await requestRespondToCommunitySupportOffer(slug, offerId, response);
    },
  };
}

/** Demo's starting point for support offers: nobody has offered anything yet.
 *  The admin console's demo mutation writes its synthesized offer into the
 *  same cache entry, so sending support in demo actually reaches the pane. */
const DEMO_SUPPORT_OFFERS: CommunitySupportOfferListDTO = {
  offers: [],
  openCount: 0,
};

/** The demo ban list: the fixtures carry no bans, so it is the panel's empty
 *  state with the first rules version. */
const DEMO_BAN_LIST: CommunityBanListDTO = {
  bans: [],
  total: 0,
  rules: [],
  rulesVersion: 1,
};

/** Demo adapter: each method answers from the fixtures with no request. The
 *  report snapshots are memoised per adapter instance, so two renders read
 *  the same array. */
export function demoCommunityModeration(
  _env: CommunitySourceEnv,
): CommunityModerationPort {
  const reportsBySlug = new Map<string | undefined, ModReport[]>();

  function communityReportsSnapshot(slug: string | undefined): ModReport[] {
    const cachedReports = reportsBySlug.get(slug);
    if (cachedReports) return cachedReports;
    const reports = getLiving(slug)?.reports ?? [];
    reportsBySlug.set(slug, reports);
    return reports;
  }

  return {
    readCommunityReports: (slug) =>
      Promise.resolve(communityReportsSnapshot(slug)),
    communityReportsSnapshot,
    actOnCommunityReport: () => Promise.resolve(),
    dismissCommunityReport: () => Promise.resolve(),

    readCommunityBans: () => Promise.resolve(DEMO_BAN_LIST),
    communityBansSnapshot: () => DEMO_BAN_LIST,
    updateCommunityBan: () => Promise.resolve(null),
    liftCommunityBan: () => Promise.resolve(),

    // The prototype's stand-in. The two numbers mirror the server constants
    // so the pane's own copy reads correctly in demo; nothing in a live path
    // ever reads them, because live gets the real ones.
    readCommunityBanRatifications: () =>
      Promise.resolve({
        ratifications: [],
        total: 0,
        windowHours: 72,
        fallbackDays: 30,
      }),
    decideCommunityBanRatification: () => Promise.resolve(null),

    readCommunityBanEvasionFlags: (_slug, joinRequestIds) =>
      Promise.resolve(demoBanEvasionFlags(joinRequestIds)),
    readCommunityBanEvasionEscalations: () =>
      Promise.resolve(DEMO_BAN_EVASION_ESCALATIONS),
    escalateCommunityBanEvasion: (_slug, joinRequestId, note) =>
      Promise.resolve(demoBanEvasionEscalation(joinRequestId, note)),

    readCommunityGovernanceLog: (_slug, { page }) =>
      Promise.resolve({
        items: [],
        total: 0,
        page,
        pageSize: COMMUNITY_GOVERNANCE_LOG_PAGE_SIZE,
      }),

    readCommunitySupportOffers: () => Promise.resolve(DEMO_SUPPORT_OFFERS),
    respondToCommunitySupportOffer: () => Promise.resolve(),
  };
}
