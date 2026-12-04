import type { Paginated } from "../../../../shared/api/refs";
import { currentUserSlug } from "../../../members/data/members";
import {
  createCommunityBadge as requestCreateCommunityBadge,
  deleteCommunityBadge as requestDeleteCommunityBadge,
  getCommunityBadgeAdmin,
  getCommunityBadges,
  getCommunityGiftAllowance,
  getCommunityMemberGifts,
  getMyCommunityGifts,
  putCommunityFlair,
  removeCommunityGift as requestRemoveCommunityGift,
  sendCommunityGift as requestSendCommunityGift,
  updateCommunityBadge as requestUpdateCommunityBadge,
  updateCommunityGift,
  type CommunityBadgeAdminDTO,
  type CommunityBadgeAdminResponse,
  type CommunityBadgesResponse,
  type CommunityFlairDTO,
  type CommunityFlairResponse,
  type CommunityGiftAllowanceDTO,
  type CommunityMemberGiftsResponse,
  type CommunitySentGiftDTO,
  type CommunityShelfGiftDTO,
  type CreateCommunityBadgeBody,
  type DeleteCommunityBadgeResult,
  type SendCommunityGiftBody,
  type UpdateCommunityBadgeBody,
} from "../../badges/api/communityBadges.api";
import { demoViewerKeyPart } from "../../badges/api/communityBadgeKeys";
import {
  demoCreateBadge,
  demoDeleteBadge,
  demoGetBadgeAdmin,
  demoGetBadges,
  demoGetGiftAllowance,
  demoListShelf,
  demoMemberDecor,
  demoMemberGifts,
  demoRemoveGift,
  demoSendGift,
  demoSetFlair,
  demoSetGiftHidden,
  demoUpdateBadge,
  getCommunityBadgesDemoVersion,
  isDemoSpaceSlug,
  subscribeCommunityBadgesDemo,
  type CommunityBadgesDemoViewer,
} from "../../badges/communityBadgesDemoStore";
import type { CommunitySourceEnv } from "../communitySource";
import { demoAccessTierForSlug } from "./directory";

/** What a member's name line shows in a community: the worn badge and
 *  whether a gift mark is showing. */
export interface CommunityMemberDecor {
  flair: CommunityFlairDTO | null;
  hasRecentGift: boolean;
}

/** The member a name line belongs to, with the decor fields the roster, post
 *  and reply rows carried for them (null and false when a row sent none). */
export interface CommunityDecorMember {
  slug: string;
  flair: CommunityFlairDTO | null;
  hasRecentGift: boolean;
}

/**
 * The badges slice of the communities port: a community's badges, the
 * staff pane's list and its writes, the worn badge, the gifts staff send and
 * the decor every name line shows.
 *
 * Reads come as a `read*` alone: the demo answers through the query too, so
 * the badge writes invalidate the same cache entry the screen reads. Every
 * read and write in a space is refused with `SUBCOMMUNITY_FEATURE_UNAVAILABLE`
 * by either adapter, so the refusal is the query's error the same way.
 */
export interface CommunityBadgesPort {
  /**
   * What the badge and gift keys append after the language. Live appends
   * nothing. Demo appends what its store reads off the viewer (member or
   * not, and the seat), so a demo join, leave or role change reads under a
   * fresh key even while its answers never go stale.
   */
  readonly badgeViewerKeyPart: (slug: string) => readonly unknown[];

  /** GET /communities/:slug/badges: the enabled badges and the viewer's
   *  progress. */
  readonly readCommunityBadges: (
    slug: string,
  ) => Promise<CommunityBadgesResponse>;
  /** GET /communities/:slug/badges/manage: every badge, for the staff pane. */
  readonly readCommunityBadgeAdmin: (
    slug: string,
  ) => Promise<CommunityBadgeAdminResponse>;
  /** POST /communities/:slug/badges. */
  readonly createCommunityBadge: (
    slug: string,
    body: CreateCommunityBadgeBody,
  ) => Promise<CommunityBadgeAdminDTO>;
  /** PATCH /communities/:slug/badges/:badgeId: rename, restyle, switch on or
   *  off. */
  readonly updateCommunityBadge: (
    slug: string,
    badgeId: string,
    body: UpdateCommunityBadgeBody,
  ) => Promise<CommunityBadgeAdminDTO>;
  /** DELETE /communities/:slug/badges/:badgeId: the awards go with it. */
  readonly deleteCommunityBadge: (
    slug: string,
    badgeId: string,
  ) => Promise<DeleteCommunityBadgeResult>;
  /** PUT /communities/:slug/flair: wear a badge, or stop wearing with a null
   *  id. */
  readonly wearCommunityBadge: (
    slug: string,
    badgeId: string | null,
  ) => Promise<CommunityFlairResponse>;

  /** The staff caller's gifts sent in the last 7 days against the weekly
   *  cap. */
  readonly readCommunityGiftAllowance: (
    slug: string,
  ) => Promise<CommunityGiftAllowanceDTO>;
  /** One page of the viewer's own received gifts, newest first, hidden ones
   *  included. */
  readonly readMyCommunityGifts: (
    slug: string,
    page: number,
  ) => Promise<Paginated<CommunityShelfGiftDTO>>;
  /** The visible gift marks on one member, with whether the viewer may
   *  remove each. */
  readonly readCommunityMemberGifts: (
    slug: string,
    memberSlug: string,
  ) => Promise<CommunityMemberGiftsResponse>;
  /** Sends a gift; the answer carries the fresh allowance. */
  readonly sendCommunityGift: (
    slug: string,
    body: SendCommunityGiftBody,
  ) => Promise<CommunitySentGiftDTO>;
  /** The recipient hides or shows one gift's mark on their name line. */
  readonly setCommunityGiftHidden: (
    slug: string,
    giftId: string,
    isHidden: boolean,
  ) => Promise<CommunityShelfGiftDTO>;
  /** The sender, or an owner-level member, takes a gift back. */
  readonly removeCommunityGift: (
    slug: string,
    giftId: string,
  ) => Promise<{ id: string }>;

  /**
   * The decor a member's name line shows, answered in render. Live answers
   * the fields the roster, post and reply rows carried, so an older backend
   * renders nothing. Demo joins the badge store by member slug, because the
   * demo mocks carry no such fields; the viewer's own name line follows
   * their demo membership, so it shows no decor once they leave.
   */
  readonly memberDecorOf: (
    communitySlug: string,
    member: CommunityDecorMember,
  ) => CommunityMemberDecor;
  /** Subscribes to the changes `memberDecorOf` answers differently after
   *  (wearing, switching a badge off, sending a gift). Live answers change
   *  only with the rows, so live never calls the listener. */
  readonly subscribeMemberDecor: (onChange: () => void) => () => void;
  /** The version `subscribeMemberDecor` moves, read by
   *  `useSyncExternalStore`. */
  readonly memberDecorVersion: () => number;
}

/** Live decor changes only with the rows, so there is nothing to listen to. */
const subscribeToNothing = () => () => {};
const LIVE_DECOR_VERSION = 0;
const NO_VIEWER_KEY_PART: readonly unknown[] = [];

/** Live adapter: each method calls its badge or gift route. */
export function httpCommunityBadges(
  _env: CommunitySourceEnv,
): CommunityBadgesPort {
  return {
    badgeViewerKeyPart: () => NO_VIEWER_KEY_PART,

    readCommunityBadges: (slug) => getCommunityBadges(slug),
    readCommunityBadgeAdmin: (slug) => getCommunityBadgeAdmin(slug),
    createCommunityBadge: (slug, body) =>
      requestCreateCommunityBadge(slug, body),
    updateCommunityBadge: (slug, badgeId, body) =>
      requestUpdateCommunityBadge(slug, badgeId, body),
    deleteCommunityBadge: (slug, badgeId) =>
      requestDeleteCommunityBadge(slug, badgeId),
    wearCommunityBadge: (slug, badgeId) => putCommunityFlair(slug, badgeId),

    readCommunityGiftAllowance: (slug) => getCommunityGiftAllowance(slug),
    readMyCommunityGifts: (slug, page) => getMyCommunityGifts(slug, page),
    readCommunityMemberGifts: (slug, memberSlug) =>
      getCommunityMemberGifts(slug, memberSlug),
    sendCommunityGift: (slug, body) => requestSendCommunityGift(slug, body),
    setCommunityGiftHidden: (slug, giftId, isHidden) =>
      updateCommunityGift(slug, giftId, isHidden),
    removeCommunityGift: (slug, giftId) =>
      requestRemoveCommunityGift(slug, giftId),

    memberDecorOf: (_communitySlug, member) => ({
      flair: member.flair,
      hasRecentGift: member.hasRecentGift,
    }),
    subscribeMemberDecor: subscribeToNothing,
    memberDecorVersion: () => LIVE_DECOR_VERSION,
  };
}

/** Runs a store call as a promise: a refusal the store throws rejects it,
 *  the way a live 4xx rejects the request. */
function answerFromStore<Answer>(storeCall: () => Answer): Promise<Answer> {
  return new Promise<Answer>((resolve) => resolve(storeCall()));
}

/**
 * Demo adapter: every method answers from the badge demo store with no
 * request, for the viewer the session holds: the prototype's member, their
 * seat in the community from the session membership store, and whether the
 * community is a space. A refusal the store throws rejects the promise, the
 * same as a live 4xx. The seam rebuilds this adapter when the membership
 * store changes, so the viewer is always the current one.
 */
export function demoCommunityBadges(
  env: CommunitySourceEnv,
): CommunityBadgesPort {
  function viewerOf(slug: string): CommunityBadgesDemoViewer {
    const membership = env.session.membership;
    return {
      viewerSlug: currentUserSlug,
      role: membership?.roleIn(slug) ?? null,
      isMember: membership?.isMember(slug) ?? false,
      isSpace: isDemoSpaceSlug(slug),
      accessTier: demoAccessTierForSlug(env, slug),
    };
  }

  return {
    badgeViewerKeyPart: (slug) => demoViewerKeyPart(viewerOf(slug)),

    readCommunityBadges: (slug) =>
      answerFromStore(() => demoGetBadges(slug, viewerOf(slug))),
    readCommunityBadgeAdmin: (slug) =>
      answerFromStore(() => demoGetBadgeAdmin(slug, viewerOf(slug))),
    createCommunityBadge: (slug, body) =>
      answerFromStore(() => demoCreateBadge(slug, viewerOf(slug), body)),
    updateCommunityBadge: (slug, badgeId, body) =>
      answerFromStore(() =>
        demoUpdateBadge(slug, viewerOf(slug), badgeId, body),
      ),
    deleteCommunityBadge: (slug, badgeId) =>
      answerFromStore(() => demoDeleteBadge(slug, viewerOf(slug), badgeId)),
    wearCommunityBadge: (slug, badgeId) =>
      answerFromStore(() => demoSetFlair(slug, viewerOf(slug), badgeId)),

    readCommunityGiftAllowance: (slug) =>
      answerFromStore(() => demoGetGiftAllowance(slug, viewerOf(slug))),
    readMyCommunityGifts: (slug, page) =>
      answerFromStore(() => demoListShelf(slug, viewerOf(slug), page)),
    readCommunityMemberGifts: (slug, memberSlug) =>
      answerFromStore(() => demoMemberGifts(slug, viewerOf(slug), memberSlug)),
    sendCommunityGift: (slug, body) =>
      answerFromStore(() => demoSendGift(slug, viewerOf(slug), body)),
    setCommunityGiftHidden: (slug, giftId, isHidden) =>
      answerFromStore(() =>
        demoSetGiftHidden(slug, viewerOf(slug), giftId, isHidden),
      ),
    removeCommunityGift: (slug, giftId) =>
      answerFromStore(() => demoRemoveGift(slug, viewerOf(slug), giftId)),

    memberDecorOf: (communitySlug, member) =>
      demoMemberDecor(communitySlug, member.slug, viewerOf(communitySlug)),
    subscribeMemberDecor: subscribeCommunityBadgesDemo,
    memberDecorVersion: getCommunityBadgesDemoVersion,
  };
}
