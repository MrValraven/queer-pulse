import { QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiGet } from "../../../../shared/api/client";
import type { MemberRefDTO } from "../../../../shared/api/refs";
import type { TFunction } from "../../../../shared/i18n/types";
import { memberProfiles } from "../../../members/data/memberProfiles";
import { alsoIn } from "../../communityConnections";
import type { Person } from "../../communityDetails";
import { getLiving } from "../../livingCommunities.data";
import {
  getRoster,
  removeMember,
  setMemberRole,
  type CommunityRemovalOutcomeDTO,
  type RosterEntryDTO,
} from "../communities.api";
import {
  getCommunityOwnerReview,
  openCommunityOwnerReview,
  withdrawCommunityOwnerReview,
  type CommunityOwnerReviewStateDTO,
} from "../communityOwnerReview.api";
import {
  cancelCommunityOwnershipOffer,
  getCommunityOwnershipOffer,
  getMyCommunityOwnershipOffers,
  offerCommunityOwnership,
  respondToCommunityOwnershipOffer,
  type CommunityOwnershipOfferDTO,
} from "../communityOwnershipOffers.api";
import type { CommunitySession, CommunitySourceEnv } from "../communitySource";
import {
  DEMO_OWNER_REVIEW_STATE,
  demoCommunityRoster,
  httpCommunityRoster,
} from "./roster";

/**
 * The roster slice of the communities port at its interface: what each
 * method answers in both adapters, for the cases the old demo branch and the
 * old live branch of `useRoster`, `useRosterSearch`, the ownership offer
 * hooks, the owner review hooks and the two seat writes covered. The two
 * people view methods are pinned against the registry helpers they wrap.
 */

vi.mock("../../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../shared/api/client")>()),
  apiGet: vi.fn(),
}));
vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getRoster: vi.fn(),
  removeMember: vi.fn(),
  setMemberRole: vi.fn(),
}));
vi.mock("../communityOwnershipOffers.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityOwnershipOffers.api")>()),
  getCommunityOwnershipOffer: vi.fn(),
  offerCommunityOwnership: vi.fn(),
  cancelCommunityOwnershipOffer: vi.fn(),
  getMyCommunityOwnershipOffers: vi.fn(),
  respondToCommunityOwnershipOffer: vi.fn(),
}));
vi.mock("../communityOwnerReview.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityOwnerReview.api")>()),
  getCommunityOwnerReview: vi.fn(),
  openCommunityOwnerReview: vi.fn(),
  withdrawCommunityOwnerReview: vi.fn(),
}));

/** A flagship with a living fixture roster. */
const FLAGSHIP_SLUG = "queer-runners";
const UNKNOWN_SLUG = "nobody-founded-this";

const translateKey: TFunction = (key: string) => key;

function buildEnv(session: Partial<CommunitySession> = {}): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
      ...session,
    },
  };
}

const MEMBER_REF: MemberRefDTO = {
  slug: "lua-martins",
  firstName: "Lua",
  lastName: "Martins",
  avatarUrl: "https://example.org/lua.jpg",
};

const ROSTER_ENTRY: RosterEntryDTO = {
  member: MEMBER_REF,
  role: "mod",
  flair: null,
  hasRecentGift: true,
  joinedAt: "2026-11-01T10:00:00.000Z",
};

/** A roster row whose member ref the server nulled out (an erased account). */
const ROSTER_ENTRY_WITHOUT_MEMBER = {
  ...ROSTER_ENTRY,
  member: null,
} as unknown as RosterEntryDTO;

const REMOVAL_OUTCOME: CommunityRemovalOutcomeDTO = {
  isRemoved: true,
  hasBarredReturn: true,
  barExpiresAt: "2026-12-31T10:00:00.000Z",
  isPendingRatification: true,
  ratificationId: "ratification-1",
  ratificationExpiresAt: "2026-12-07T10:00:00.000Z",
  hasNoSecondSignatory: false,
  message: "Removed and barred while a second moderator signs",
};

const OFFEREE: MemberRefDTO = {
  slug: "ines-rocha",
  firstName: "Inês",
  lastName: "Rocha",
  avatarUrl: null,
};

const OWNERSHIP_OFFER: CommunityOwnershipOfferDTO = {
  id: "offer-1",
  communitySlug: FLAGSHIP_SLUG,
  communityName: "Queer Runners",
  offeree: OFFEREE,
  offeredBy: null,
  status: "offered",
  offeredAt: "2026-12-01T10:00:00.000Z",
  expiresAt: "2026-12-15T10:00:00.000Z",
  respondedAt: null,
};

const OWNER_REVIEW_STATE: CommunityOwnerReviewStateDTO = {
  request: {
    id: "review-1",
    status: "open",
    reason: "The owner has not answered anyone since the summer",
    requestedBy: null,
    createdAt: "2026-11-20T10:00:00.000Z",
    resolvedAt: null,
  },
  needsOwnerReviewAt: "2026-11-20T10:00:00.000Z",
  canOpen: false,
  canWithdraw: true,
};

const PERSON_WITH_AVATAR: Person = {
  initials: "LM",
  name: "Lua Martins",
  tint: "coral",
  slug: "lua-martins",
  avatarUrl: "https://example.org/lua.jpg",
};

/** A registry member with a photo, so the demo fallback has one to read. */
const REGISTRY_SLUG_WITH_PHOTO = Object.keys(memberProfiles).find(
  (memberSlug) => Boolean(memberProfiles[memberSlug]?.photo),
);

const REGISTRY_PERSON_WITHOUT_AVATAR: Person = {
  initials: "RP",
  name: "Registry person",
  tint: "jade",
  slug: REGISTRY_SLUG_WITH_PHOTO,
  avatarUrl: null,
};

/** A member of the flagship's fixture roster, for the "also in" lists. */
const FLAGSHIP_MEMBER_SLUG = getLiving(FLAGSHIP_SLUG)?.roster.find((member) =>
  Boolean(member.slug),
)?.slug;

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("httpCommunityRoster reads", () => {
  it("reads one roster page and maps each row with the translator", async () => {
    vi.mocked(getRoster).mockResolvedValue({
      items: [ROSTER_ENTRY, ROSTER_ENTRY_WITHOUT_MEMBER],
      total: 42,
      page: 2,
      pageSize: 20,
    });
    const source = httpCommunityRoster(buildEnv());
    const page = await source.readRosterPage(FLAGSHIP_SLUG, 2);
    expect(getRoster).toHaveBeenCalledWith(FLAGSHIP_SLUG, 2);
    expect(page.total).toBe(42);
    expect(page.page).toBe(2);
    expect(page.items).toHaveLength(2);
    expect(page.items[0]).toMatchObject({
      name: "Lua Martins",
      slug: "lua-martins",
      avatarUrl: "https://example.org/lua.jpg",
      role: "mod",
      flair: null,
      hasRecentGift: true,
    });
    // A nulled-out member ref reads as the translated placeholder.
    expect(page.items[1]).toMatchObject({
      name: "communities:common.someMember",
      role: "mod",
    });
  });

  it("answers no roster snapshot, so the hook pages from the server", () => {
    const source = httpCommunityRoster(buildEnv());
    expect(source.rosterSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    expect(source.rosterSnapshot(undefined)).toBeUndefined();
  });

  it("searches the roster on the server with the term and the signal", async () => {
    vi.mocked(apiGet).mockResolvedValue({
      items: [ROSTER_ENTRY],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    const source = httpCommunityRoster(buildEnv());
    const abortController = new AbortController();
    const members = await source.searchRoster(
      FLAGSHIP_SLUG,
      "lua m",
      abortController.signal,
    );
    expect(apiGet).toHaveBeenCalledWith(
      `/communities/${FLAGSHIP_SLUG}/roster?q=lua+m`,
      undefined,
      undefined,
      abortController.signal,
    );
    expect(members).toHaveLength(1);
    expect(members[0]).toMatchObject({ name: "Lua Martins", role: "mod" });
  });

  it("reads a bare array answer from an older backend as one page", async () => {
    vi.mocked(apiGet).mockResolvedValue([ROSTER_ENTRY]);
    const source = httpCommunityRoster(buildEnv());
    const members = await source.searchRoster(FLAGSHIP_SLUG, "lua");
    expect(members).toHaveLength(1);
  });

  it("answers no search snapshot, so the hook asks the server", () => {
    const source = httpCommunityRoster(buildEnv());
    expect(source.rosterSearchSnapshot(FLAGSHIP_SLUG, "lua")).toBeUndefined();
  });

  it("reads the open ownership offer and the caller's inbox", async () => {
    vi.mocked(getCommunityOwnershipOffer).mockResolvedValue(OWNERSHIP_OFFER);
    vi.mocked(getMyCommunityOwnershipOffers).mockResolvedValue([
      OWNERSHIP_OFFER,
    ]);
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.readCommunityOwnershipOffer(FLAGSHIP_SLUG),
    ).resolves.toBe(OWNERSHIP_OFFER);
    await expect(source.readMyCommunityOwnershipOffers()).resolves.toEqual([
      OWNERSHIP_OFFER,
    ]);
    expect(getCommunityOwnershipOffer).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });

  it("answers null when the community has no open offer", async () => {
    vi.mocked(getCommunityOwnershipOffer).mockResolvedValue(null);
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.readCommunityOwnershipOffer(FLAGSHIP_SLUG),
    ).resolves.toBeNull();
  });

  it("reads the owner review from the endpoint with no snapshot", async () => {
    vi.mocked(getCommunityOwnerReview).mockResolvedValue(OWNER_REVIEW_STATE);
    const source = httpCommunityRoster(buildEnv());
    expect(source.communityOwnerReviewSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    await expect(source.readCommunityOwnerReview(FLAGSHIP_SLUG)).resolves.toBe(
      OWNER_REVIEW_STATE,
    );
    expect(getCommunityOwnerReview).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });
});

describe("httpCommunityRoster writes", () => {
  it("answers the server's removal outcome", async () => {
    vi.mocked(removeMember).mockResolvedValue(REMOVAL_OUTCOME);
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.removeMember(FLAGSHIP_SLUG, "lua-martins"),
    ).resolves.toBe(REMOVAL_OUTCOME);
    expect(removeMember).toHaveBeenCalledWith(FLAGSHIP_SLUG, "lua-martins");
  });

  it("sets a member's role and resolves with nothing", async () => {
    vi.mocked(setMemberRole).mockResolvedValue({
      slug: FLAGSHIP_SLUG,
      memberSlug: "lua-martins",
      role: "co_owner",
    });
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.setMemberRole(FLAGSHIP_SLUG, "lua-martins", "co_owner"),
    ).resolves.toBeUndefined();
    expect(setMemberRole).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "lua-martins",
      "co_owner",
    );
  });

  it("offers ownership by member slug and answers the stored offer", async () => {
    vi.mocked(offerCommunityOwnership).mockResolvedValue(OWNERSHIP_OFFER);
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.offerCommunityOwnership(FLAGSHIP_SLUG, {
        memberSlug: OFFEREE.slug,
        offeree: OFFEREE,
      }),
    ).resolves.toBe(OWNERSHIP_OFFER);
    expect(offerCommunityOwnership).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      OFFEREE.slug,
    );
  });

  it("cancels the offer and answers an offer with nothing", async () => {
    vi.mocked(cancelCommunityOwnershipOffer).mockResolvedValue({
      ...OWNERSHIP_OFFER,
      status: "cancelled",
    });
    vi.mocked(respondToCommunityOwnershipOffer).mockResolvedValue({
      ...OWNERSHIP_OFFER,
      status: "accepted",
    });
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.cancelCommunityOwnershipOffer(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    await expect(
      source.respondToOwnershipOffer("offer-1", "accept"),
    ).resolves.toBeUndefined();
    expect(cancelCommunityOwnershipOffer).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    expect(respondToCommunityOwnershipOffer).toHaveBeenCalledWith(
      "offer-1",
      "accept",
    );
  });

  it("files and withdraws an owner review and resolves with nothing", async () => {
    vi.mocked(openCommunityOwnerReview).mockResolvedValue(OWNER_REVIEW_STATE);
    vi.mocked(withdrawCommunityOwnerReview).mockResolvedValue(
      OWNER_REVIEW_STATE,
    );
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.openCommunityOwnerReview(FLAGSHIP_SLUG, "A reason long enough"),
    ).resolves.toBeUndefined();
    await expect(
      source.withdrawCommunityOwnerReview(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    expect(openCommunityOwnerReview).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "A reason long enough",
    );
    expect(withdrawCommunityOwnerReview).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });

  it("rejects with the server's error when a write fails", async () => {
    const failure = new Error("OWNERSHIP_OFFER_OPEN");
    vi.mocked(offerCommunityOwnership).mockRejectedValue(failure);
    const source = httpCommunityRoster(buildEnv());
    await expect(
      source.offerCommunityOwnership(FLAGSHIP_SLUG, {
        memberSlug: OFFEREE.slug,
        offeree: OFFEREE,
      }),
    ).rejects.toBe(failure);
  });
});

describe("httpCommunityRoster people view methods", () => {
  it("reads only the person's own avatar", () => {
    const source = httpCommunityRoster(buildEnv());
    expect(source.photoOf(PERSON_WITH_AVATAR)).toBe(
      "https://example.org/lua.jpg",
    );
    expect(source.photoOf(REGISTRY_PERSON_WITHOUT_AVATAR)).toBeUndefined();
  });

  it("answers no other communities for any member", () => {
    const source = httpCommunityRoster(buildEnv());
    expect(source.alsoIn(FLAGSHIP_MEMBER_SLUG, FLAGSHIP_SLUG)).toEqual([]);
    expect(source.alsoIn(undefined, FLAGSHIP_SLUG)).toEqual([]);
  });
});

describe("demoCommunityRoster reads", () => {
  it("answers the flagship's fixture roster, the same array each time", () => {
    const source = demoCommunityRoster(buildEnv());
    const roster = source.rosterSnapshot(FLAGSHIP_SLUG);
    expect(roster).toBe(getLiving(FLAGSHIP_SLUG)?.roster);
    expect(source.rosterSnapshot(FLAGSHIP_SLUG)).toBe(roster);
    expect(getRoster).not.toHaveBeenCalled();
  });

  it("answers an empty roster for an unknown or missing slug", () => {
    const source = demoCommunityRoster(buildEnv());
    expect(source.rosterSnapshot(UNKNOWN_SLUG)).toEqual([]);
    expect(source.rosterSnapshot(undefined)).toEqual([]);
    expect(source.rosterSnapshot(UNKNOWN_SLUG)).toBe(
      source.rosterSnapshot(UNKNOWN_SLUG),
    );
  });

  it("resolves an empty last page if the page read is ever reached", async () => {
    const source = demoCommunityRoster(buildEnv());
    await expect(source.readRosterPage(FLAGSHIP_SLUG, 3)).resolves.toEqual({
      items: [],
      total: 0,
      page: 3,
    });
    expect(getRoster).not.toHaveBeenCalled();
  });

  it("answers no search matches with no request", async () => {
    const source = demoCommunityRoster(buildEnv());
    expect(source.rosterSearchSnapshot(FLAGSHIP_SLUG, "lua")).toEqual([]);
    expect(source.rosterSearchSnapshot(FLAGSHIP_SLUG, "lua")).toBe(
      source.rosterSearchSnapshot(FLAGSHIP_SLUG, "ana"),
    );
    await expect(source.searchRoster(FLAGSHIP_SLUG, "lua")).resolves.toEqual(
      [],
    );
    expect(apiGet).not.toHaveBeenCalled();
  });

  it("starts with no open offer and reads the fixture inbox", async () => {
    const source = demoCommunityRoster(buildEnv());
    await expect(
      source.readCommunityOwnershipOffer(FLAGSHIP_SLUG),
    ).resolves.toBeNull();
    const inbox = await source.readMyCommunityOwnershipOffers();
    expect(inbox).toHaveLength(1);
    expect(inbox[0]).toMatchObject({
      id: "demo-ownership-offer-queer-runners",
      communitySlug: "queer-runners",
      status: "offered",
    });
    expect(getCommunityOwnershipOffer).not.toHaveBeenCalled();
    expect(getMyCommunityOwnershipOffers).not.toHaveBeenCalled();
  });

  it("answers a healthy community's owner review for every slug", async () => {
    const source = demoCommunityRoster(buildEnv());
    expect(source.communityOwnerReviewSnapshot(FLAGSHIP_SLUG)).toBe(
      DEMO_OWNER_REVIEW_STATE,
    );
    expect(source.communityOwnerReviewSnapshot(undefined)).toBe(
      DEMO_OWNER_REVIEW_STATE,
    );
    expect(DEMO_OWNER_REVIEW_STATE).toEqual({
      request: null,
      needsOwnerReviewAt: null,
      canOpen: true,
      canWithdraw: false,
    });
    await expect(source.readCommunityOwnerReview(FLAGSHIP_SLUG)).resolves.toBe(
      DEMO_OWNER_REVIEW_STATE,
    );
    expect(getCommunityOwnerReview).not.toHaveBeenCalled();
  });
});

describe("demoCommunityRoster writes", () => {
  it("answers null for a removal and resolves a role change with no request", async () => {
    const source = demoCommunityRoster(buildEnv());
    await expect(
      source.removeMember(FLAGSHIP_SLUG, "lua-martins"),
    ).resolves.toBeNull();
    await expect(
      source.setMemberRole(FLAGSHIP_SLUG, "lua-martins", "mod"),
    ).resolves.toBeUndefined();
    expect(removeMember).not.toHaveBeenCalled();
    expect(setMemberRole).not.toHaveBeenCalled();
  });

  it("builds the pending offer from the offeree with no request", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-04T12:00:00.000Z"));
    const source = demoCommunityRoster(buildEnv());
    const offer = await source.offerCommunityOwnership(FLAGSHIP_SLUG, {
      memberSlug: OFFEREE.slug,
      offeree: OFFEREE,
    });
    expect(offer).toEqual({
      id: `demo-ownership-offer-${FLAGSHIP_SLUG}`,
      communitySlug: FLAGSHIP_SLUG,
      communityName: "",
      offeree: OFFEREE,
      offeredBy: null,
      status: "offered",
      offeredAt: "2026-12-04T12:00:00.000Z",
      expiresAt: "2026-12-18T12:00:00.000Z",
      respondedAt: null,
    });
    expect(offerCommunityOwnership).not.toHaveBeenCalled();
  });

  it("resolves the cancel, the answer and the owner review writes with no request", async () => {
    const source = demoCommunityRoster(buildEnv());
    await expect(
      source.cancelCommunityOwnershipOffer(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    await expect(
      source.respondToOwnershipOffer("offer-1", "decline"),
    ).resolves.toBeUndefined();
    await expect(
      source.openCommunityOwnerReview(FLAGSHIP_SLUG, "A reason long enough"),
    ).resolves.toBeUndefined();
    await expect(
      source.withdrawCommunityOwnerReview(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    expect(cancelCommunityOwnershipOffer).not.toHaveBeenCalled();
    expect(respondToCommunityOwnershipOffer).not.toHaveBeenCalled();
    expect(openCommunityOwnerReview).not.toHaveBeenCalled();
    expect(withdrawCommunityOwnerReview).not.toHaveBeenCalled();
  });
});

describe("demoCommunityRoster people view methods", () => {
  it("prefers the person's own avatar", () => {
    const source = demoCommunityRoster(buildEnv());
    expect(source.photoOf(PERSON_WITH_AVATAR)).toBe(
      "https://example.org/lua.jpg",
    );
  });

  it("falls back to the registry photo for a registry slug", () => {
    expect(REGISTRY_SLUG_WITH_PHOTO).toBeDefined();
    const source = demoCommunityRoster(buildEnv());
    expect(source.photoOf(REGISTRY_PERSON_WITHOUT_AVATAR)).toBe(
      memberProfiles[REGISTRY_SLUG_WITH_PHOTO!]?.photo,
    );
  });

  it("answers no photo for a person with no avatar and no registry slug", () => {
    const source = demoCommunityRoster(buildEnv());
    expect(
      source.photoOf({ initials: "NA", name: "No avatar", tint: "plum" }),
    ).toBeUndefined();
  });

  it("reads the other living communities a fixture member belongs to", () => {
    expect(FLAGSHIP_MEMBER_SLUG).toBeDefined();
    const source = demoCommunityRoster(buildEnv());
    const otherCommunities = source.alsoIn(FLAGSHIP_MEMBER_SLUG, FLAGSHIP_SLUG);
    expect(otherCommunities).toEqual(
      alsoIn(FLAGSHIP_MEMBER_SLUG, FLAGSHIP_SLUG, true),
    );
    expect(otherCommunities).not.toContain("Queer Runners Lisboa");
  });

  it("answers no other communities for a missing member slug", () => {
    const source = demoCommunityRoster(buildEnv());
    expect(source.alsoIn(undefined, FLAGSHIP_SLUG)).toEqual([]);
  });
});
