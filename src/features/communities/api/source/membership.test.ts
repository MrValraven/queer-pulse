import { QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import { ApiError } from "../../../../shared/api/client";
import type { TFunction } from "../../../../shared/i18n/types";
import { getLiving } from "../../livingCommunities.data";
import type { Membership } from "../../membership.types";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../../startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../../startCommunity/useCommunityForm";
import {
  getCommunityGateCard,
  getMyCommunities,
  joinCommunity,
  removeMember,
  reviewJoinRequest,
  type CommunityGateCardDTO,
  type CommunityRemovalOutcomeDTO,
  type MyCommunityDTO,
} from "../communities.api";
import {
  declineMyCommunityInvite,
  getCommunityInviteCandidates,
  getCommunityPendingInvites,
  getMyCommunityInvites,
  inviteCommunityMembers,
  revokeCommunityInvite,
  type CommunityInvitesResponseDTO,
} from "../communityInvites.api";
import {
  getCommunityRules,
  getJoinRequestsForReview,
  joinCommunityWithRules,
  triageJoinRequest,
  withdrawMyJoinRequest,
  type CommunityJoinRequestReviewDTO,
  type CommunityRulesDTO,
} from "../communityJoin.api";
import type { CommunitySourceEnv } from "../communitySource";
import { demoCommunityDirectory } from "./directory";
import { demoCommunityMembership, httpCommunityMembership } from "./membership";

/**
 * The membership slice of the communities port at its interface: what each
 * method answers in both adapters, for the cases the old demo branch and the
 * old live branch of each hook covered.
 */

vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getCommunityGateCard: vi.fn(),
  getMyCommunities: vi.fn(),
  joinCommunity: vi.fn(),
  removeMember: vi.fn(),
  reviewJoinRequest: vi.fn(),
}));
vi.mock("../communityJoin.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityJoin.api")>()),
  getCommunityRules: vi.fn(),
  getJoinRequestsForReview: vi.fn(),
  joinCommunityWithRules: vi.fn(),
  triageJoinRequest: vi.fn(),
  withdrawMyJoinRequest: vi.fn(),
}));
vi.mock("../communityInvites.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityInvites.api")>()),
  declineMyCommunityInvite: vi.fn(),
  getCommunityInviteCandidates: vi.fn(),
  getCommunityPendingInvites: vi.fn(),
  getMyCommunityInvites: vi.fn(),
  inviteCommunityMembers: vi.fn(),
  revokeCommunityInvite: vi.fn(),
}));

/** The flagship fixture: it carries house rules, a join queue and a roster. */
const SLUG = "trans-hub";
const UNKNOWN_SLUG = "no-such-community";

const translateKey: TFunction = (key: string) => key;

const SESSION_MEMBERSHIPS: Record<string, Membership> = {
  [SLUG]: { role: "member", joinedAt: "March 2025" },
};

function buildMembership(
  requestedSlugs: readonly string[] = [],
): CommunityMembershipContextValue {
  return {
    memberships: SESSION_MEMBERSHIPS,
    pendingRequests: [...requestedSlugs],
    isMember: (slug) => slug in SESSION_MEMBERSHIPS,
    hasRequested: (slug) => requestedSlugs.includes(slug),
    roleIn: (slug) => SESSION_MEMBERSHIPS[slug]?.role ?? null,
    join: vi.fn(),
    requestToJoin: vi.fn(),
    withdrawRequest: vi.fn(),
    createOwned: vi.fn(),
    leave: vi.fn(),
  };
}

function buildEnv(
  membership: CommunityMembershipContextValue | null = null,
): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  };
}

const RULES: CommunityRulesDTO = {
  rules: ["communities:rules.preset.kindness"],
  rulesVersion: 3,
  rulesAcceptedVersion: 2,
};

const GATE_CARD: CommunityGateCardDTO = {
  slug: SLUG,
  name: "Trans Hub",
  tagline: "A tagline",
  purpose: "A purpose",
  type: "support",
  accessTier: "request",
  tags: [],
  city: null,
  area: null,
  isOnline: true,
  languages: ["en"],
  memberCount: 12,
  avatarImageUrl: null,
  coverImageUrl: null,
  nextGathering: null,
  myJoinRequestStatus: null,
};

const REVIEW_ROW: CommunityJoinRequestReviewDTO = {
  id: "request-1",
  member: { slug: "bea", firstName: "Bea", lastName: "Silva" },
  note: null,
  involvement: null,
  status: "pending",
  declineKind: null,
  declineReason: null,
  reapplyAfter: null,
  accountCreatedAt: null,
  sharedConnectionCount: null,
  sharedCommunityCount: null,
  createdAt: "2026-12-01T10:00:00.000Z",
};

const INVITE_SUMMARY: CommunityInvitesResponseDTO = {
  invited: ["bea"],
  skipped: [],
  invitedCount: 1,
  skippedCount: 0,
};

const REMOVAL_OUTCOME: CommunityRemovalOutcomeDTO = {
  isRemoved: true,
  hasBarredReturn: false,
  barExpiresAt: null,
  isPendingRatification: false,
  ratificationId: null,
  ratificationExpiresAt: null,
  hasNoSecondSignatory: false,
  message: "Removed.",
};

beforeEach(() => {
  vi.clearAllMocks();
  resetCreatedCommunities();
});

describe("httpCommunityMembership", () => {
  const port = httpCommunityMembership(buildEnv());

  it("answers undefined from every snapshot, so the hooks fetch", () => {
    expect(port.communityRulesSnapshot(SLUG)).toBeUndefined();
    expect(port.communityGateCardSnapshot(SLUG)).toBeUndefined();
    expect(port.joinRequestsSnapshot(SLUG)).toBeUndefined();
    expect(port.myCommunityInvitesSnapshot()).toBeUndefined();
    expect(port.communityPendingInvitesSnapshot(SLUG)).toBeUndefined();
    expect(
      port.inviteCandidatesSnapshot(SLUG, {
        connections: [{ slug: "bea", name: "Bea" }],
        isBlocked: () => false,
      }),
    ).toBeUndefined();
    expect(port.myCommunitiesSnapshot()).toBeUndefined();
  });

  it("joins through the join routes", async () => {
    vi.mocked(joinCommunity).mockResolvedValue({
      role: "member",
      request: null,
    } as Awaited<ReturnType<typeof joinCommunity>>);
    await port.joinCommunity(SLUG, { note: "hello" });
    expect(joinCommunity).toHaveBeenCalledWith(SLUG, "hello");

    const payload = { acceptedRulesVersion: 3 } as Parameters<
      typeof joinCommunityWithRules
    >[1];
    vi.mocked(joinCommunityWithRules).mockResolvedValue(
      {} as Awaited<ReturnType<typeof joinCommunityWithRules>>,
    );
    await port.joinCommunityWithRules(SLUG, payload);
    expect(joinCommunityWithRules).toHaveBeenCalledWith(SLUG, payload);
  });

  it("leaves through the self-leave route and answers nothing", async () => {
    vi.mocked(removeMember).mockResolvedValue(REMOVAL_OUTCOME);
    await expect(port.leaveCommunity(SLUG, "me")).resolves.toBeUndefined();
    expect(removeMember).toHaveBeenCalledWith(SLUG, "me");
  });

  it("withdraws, reviews and triages through their routes", async () => {
    vi.mocked(withdrawMyJoinRequest).mockResolvedValue(undefined);
    vi.mocked(reviewJoinRequest).mockResolvedValue(
      {} as Awaited<ReturnType<typeof reviewJoinRequest>>,
    );
    vi.mocked(triageJoinRequest).mockResolvedValue(REVIEW_ROW);
    await port.withdrawJoinRequest(SLUG);
    await port.reviewJoinRequest(SLUG, "request-1", "approve");
    await port.triageJoinRequest(SLUG, "request-1", {
      action: "decline",
      declineKind: "not_now",
    });
    expect(withdrawMyJoinRequest).toHaveBeenCalledWith(SLUG);
    expect(reviewJoinRequest).toHaveBeenCalledWith(
      SLUG,
      "request-1",
      "approve",
    );
    expect(triageJoinRequest).toHaveBeenCalledWith(SLUG, "request-1", {
      action: "decline",
      declineKind: "not_now",
    });
  });

  it("reads the rules route", async () => {
    vi.mocked(getCommunityRules).mockResolvedValue(RULES);
    await expect(port.readCommunityRules(SLUG)).resolves.toBe(RULES);
  });

  it("reads the gate card and answers null on a 404", async () => {
    vi.mocked(getCommunityGateCard).mockResolvedValueOnce(GATE_CARD);
    await expect(port.readCommunityGateCard(SLUG)).resolves.toBe(GATE_CARD);

    vi.mocked(getCommunityGateCard).mockRejectedValueOnce(
      new ApiError(404, "Not found"),
    );
    await expect(port.readCommunityGateCard(SLUG)).resolves.toBeNull();
  });

  it("lets any other gate card failure through", async () => {
    const failure = new ApiError(500, "Server error");
    vi.mocked(getCommunityGateCard).mockRejectedValueOnce(failure);
    await expect(port.readCommunityGateCard(SLUG)).rejects.toBe(failure);
  });

  it("reads a join queue page with the signal", async () => {
    const page = { items: [REVIEW_ROW], total: 1, page: 2, pageSize: 20 };
    vi.mocked(getJoinRequestsForReview).mockResolvedValue(page);
    const controller = new AbortController();
    await expect(
      port.readJoinRequestsPage(SLUG, 2, controller.signal),
    ).resolves.toBe(page);
    expect(getJoinRequestsForReview).toHaveBeenCalledWith(
      SLUG,
      2,
      controller.signal,
    );
  });

  it("sends, lists, declines and withdraws invitations", async () => {
    vi.mocked(inviteCommunityMembers).mockResolvedValue(INVITE_SUMMARY);
    vi.mocked(getMyCommunityInvites).mockResolvedValue({ items: [] });
    vi.mocked(getCommunityPendingInvites).mockResolvedValue({ items: [] });
    vi.mocked(declineMyCommunityInvite).mockResolvedValue(undefined);
    vi.mocked(revokeCommunityInvite).mockResolvedValue(undefined);

    await expect(port.inviteCommunityMembers(SLUG, ["bea"])).resolves.toBe(
      INVITE_SUMMARY,
    );
    await expect(port.readMyCommunityInvites()).resolves.toEqual({
      items: [],
    });
    await expect(port.readCommunityPendingInvites(SLUG)).resolves.toEqual({
      items: [],
    });
    await port.declineCommunityInvite("invite-1");
    await port.revokeCommunityInvite(SLUG, "invite-2");
    expect(inviteCommunityMembers).toHaveBeenCalledWith(SLUG, ["bea"]);
    expect(declineMyCommunityInvite).toHaveBeenCalledWith("invite-1");
    expect(revokeCommunityInvite).toHaveBeenCalledWith(SLUG, "invite-2");
  });

  it("maps a candidates page to the picker's rows", async () => {
    vi.mocked(getCommunityInviteCandidates).mockResolvedValue({
      items: [
        {
          slug: "bea",
          firstName: "Bea",
          lastName: "Silva",
          avatarUrl: null,
          pronouns: "she/her",
        },
      ],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    await expect(port.readInviteCandidatesPage(SLUG, "be", 1)).resolves.toEqual(
      {
        people: [
          {
            slug: "bea",
            name: "Bea Silva",
            avatarUrl: undefined,
            pronouns: "she/her",
          },
        ],
        total: 1,
        page: 1,
      },
    );
    expect(getCommunityInviteCandidates).toHaveBeenCalledWith(SLUG, {
      searchTerm: "be",
      page: 1,
    });
  });

  it("maps the membership rows to a map keyed by slug", async () => {
    const rows: MyCommunityDTO[] = [
      {
        slug: SLUG,
        name: "Trans Hub",
        role: "mod",
        joinedAt: "not a date",
      },
    ];
    vi.mocked(getMyCommunities).mockResolvedValue(rows);
    await expect(port.readMyCommunities("en")).resolves.toEqual({
      [SLUG]: {
        role: "mod",
        // An unparseable instant passes through as it came.
        joinedAt: "not a date",
        name: "Trans Hub",
        parentSlug: null,
        kind: "community",
      },
    });
  });
});

describe("demoCommunityMembership", () => {
  it("resolves every write with no request", async () => {
    const port = demoCommunityMembership(buildEnv());
    await expect(port.joinCommunity(SLUG, {})).resolves.toBeNull();
    await expect(port.joinCommunityWithRules(SLUG, {})).resolves.toBeNull();
    await expect(port.leaveCommunity(SLUG, "me")).resolves.toBeUndefined();
    await expect(port.withdrawJoinRequest(SLUG)).resolves.toBeUndefined();
    await expect(
      port.reviewJoinRequest(SLUG, "request-1", "approve"),
    ).resolves.toBeUndefined();
    await expect(
      port.triageJoinRequest(SLUG, "request-1", { action: "approve" }),
    ).resolves.toBeUndefined();
    await port.declineCommunityInvite("invite-1");
    await port.revokeCommunityInvite(SLUG, "invite-2");
    expect(joinCommunity).not.toHaveBeenCalled();
    expect(joinCommunityWithRules).not.toHaveBeenCalled();
    expect(removeMember).not.toHaveBeenCalled();
    expect(withdrawMyJoinRequest).not.toHaveBeenCalled();
    expect(reviewJoinRequest).not.toHaveBeenCalled();
    expect(triageJoinRequest).not.toHaveBeenCalled();
    expect(declineMyCommunityInvite).not.toHaveBeenCalled();
    expect(revokeCommunityInvite).not.toHaveBeenCalled();
  });

  it("answers the registry's rules at version 1, already agreed", () => {
    const port = demoCommunityMembership(buildEnv());
    const rules = port.communityRulesSnapshot(SLUG);
    expect(rules).toEqual({
      rules: getLiving(SLUG)?.rules ?? [],
      rulesVersion: 1,
      rulesAcceptedVersion: 1,
    });
    expect(port.communityRulesSnapshot(SLUG)).toBe(rules);
    expect(port.communityRulesSnapshot(UNKNOWN_SLUG)?.rules).toEqual([]);
  });

  it("assembles the gate card with the session's pending request", () => {
    const port = demoCommunityMembership(buildEnv(buildMembership([SLUG])));
    const card = port.communityGateCardSnapshot(SLUG);
    expect(card?.slug).toBe(SLUG);
    expect(card?.myJoinRequestStatus).toBe("pending");
    expect(card?.city).toBeNull();
    expect(card?.languages).toEqual([]);
    expect(card?.nextGathering).toBeNull();
    expect(port.communityGateCardSnapshot(SLUG)).toBe(card);
  });

  it("gives the gate card the tier the directory's accessTierOf gives, living entry first", () => {
    // The registry card asks people to request a place; the living fixture is
    // public, so the two sources differ and the living entry has to win.
    const registryTierSlug = "rainbow-arts";
    const env = buildEnv();
    const living = getLiving(registryTierSlug);
    const directory = demoCommunityDirectory(env);
    const registryCard = directory
      .allCommunities()
      .find((candidate) => candidate.slug === registryTierSlug);

    const card =
      demoCommunityMembership(env).communityGateCardSnapshot(registryTierSlug);

    expect(registryCard?.accessTier).not.toBe(living?.accessTier);
    expect(card?.accessTier).toBe(
      directory.accessTierOf(registryCard ?? {}, living),
    );
    expect(card?.accessTier).toBe(living?.accessTier);
  });

  it("gives a founded private community's gate card the private tier", () => {
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Private Readers",
        handle: "private-readers",
        accessTier: "private",
      },
      "me",
    );
    const env: CommunitySourceEnv = {
      ...buildEnv(),
      session: { ...buildEnv().session, created: [record] },
    };

    expect(
      demoCommunityMembership(env).communityGateCardSnapshot(record.slug)
        ?.accessTier,
    ).toBe("private");
  });

  it("answers a gate card with no pending line when nothing was asked", () => {
    const port = demoCommunityMembership(buildEnv(buildMembership()));
    expect(port.communityGateCardSnapshot(SLUG)?.myJoinRequestStatus).toBe(
      null,
    );
  });

  it("answers null for a gate card it does not know, and for no slug", () => {
    const port = demoCommunityMembership(buildEnv());
    expect(port.communityGateCardSnapshot(UNKNOWN_SLUG)).toBeNull();
    expect(port.communityGateCardSnapshot(undefined)).toBeNull();
  });

  it("answers the flagship's fixture queue as one list", async () => {
    const port = demoCommunityMembership(buildEnv());
    const requests = port.joinRequestsSnapshot(SLUG);
    expect(requests).toBe(getLiving(SLUG)?.joinRequests);
    expect(port.joinRequestsSnapshot(SLUG)).toBe(requests);
    expect(port.joinRequestsSnapshot(UNKNOWN_SLUG)).toEqual([]);
    await expect(port.readJoinRequestsPage(SLUG, 1)).resolves.toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 0,
    });
    expect(getJoinRequestsForReview).not.toHaveBeenCalled();
  });

  it("answers a summary shaped from the slugs it was sent", async () => {
    const port = demoCommunityMembership(buildEnv());
    await expect(
      port.inviteCommunityMembers(SLUG, ["bea", "kai"]),
    ).resolves.toEqual({
      invited: ["bea", "kai"],
      skipped: [],
      invitedCount: 2,
      skippedCount: 0,
    });
    expect(inviteCommunityMembers).not.toHaveBeenCalled();
  });

  it("keeps no invitation record", async () => {
    const port = demoCommunityMembership(buildEnv());
    expect(port.myCommunityInvitesSnapshot()).toEqual({ items: [] });
    expect(port.communityPendingInvitesSnapshot(SLUG)).toEqual({ items: [] });
    await expect(port.readMyCommunityInvites()).resolves.toEqual({
      items: [],
    });
    expect(getMyCommunityInvites).not.toHaveBeenCalled();
    expect(getCommunityPendingInvites).not.toHaveBeenCalled();
  });

  it("derives the invite pool from the demo connections", () => {
    const port = demoCommunityMembership(buildEnv());
    const rosterSlug = getLiving(SLUG)?.roster[0]?.slug ?? "";
    const people = port.inviteCandidatesSnapshot(SLUG, {
      connections: [
        { slug: "bea", name: "Bea", photo: "/bea.svg", pron: "she/her" },
        { slug: "blocked-one", name: "Blocked" },
        { slug: rosterSlug, name: "On the roster" },
      ],
      isBlocked: (memberSlug) => memberSlug === "blocked-one",
    });
    expect(people).toEqual([
      { slug: "bea", name: "Bea", avatarUrl: "/bea.svg", pronouns: "she/her" },
    ]);
    expect(getCommunityInviteCandidates).not.toHaveBeenCalled();
  });

  it("answers the session membership store's own map", async () => {
    const membership = buildMembership();
    const port = demoCommunityMembership(buildEnv(membership));
    expect(port.myCommunitiesSnapshot()).toBe(membership.memberships);
    await expect(port.readMyCommunities("en")).resolves.toBe(
      membership.memberships,
    );
    expect(getMyCommunities).not.toHaveBeenCalled();
  });

  it("answers an empty map with no membership provider", () => {
    const port = demoCommunityMembership(buildEnv());
    expect(port.myCommunitiesSnapshot()).toEqual({});
  });
});
