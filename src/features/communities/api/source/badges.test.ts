import { QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import { ApiError } from "../../../../shared/api/client";
import type { TFunction } from "../../../../shared/i18n/types";
import type { CommunityFlairDTO } from "../../badges/api/communityBadges.api";
import { resetCommunityBadgesDemo } from "../../badges/communityBadgesDemoStore";
import type { CommunityRole } from "../../membership.types";
import { DEMO_SPACE_PARENTS_SLUG } from "../../spaces.data";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../../startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../../startCommunity/useCommunityForm";
import type { CommunitySourceEnv } from "../communitySource";
import { demoCommunityBadges, httpCommunityBadges } from "./badges";

/**
 * The badges slice of the communities port: the live adapter calls the badge
 * and gift routes, the demo adapter answers from the badge store for the
 * viewer the session membership holds, and the name-line decor follows the
 * rows live and the store in demo.
 */

const mocks = vi.hoisted(() => ({
  getCommunityBadges: vi.fn(),
  putCommunityFlair: vi.fn(),
  getMyCommunityGifts: vi.fn(),
}));

vi.mock("../../badges/api/communityBadges.api", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getCommunityBadges: mocks.getCommunityBadges,
  putCommunityFlair: mocks.putCommunityFlair,
  getMyCommunityGifts: mocks.getMyCommunityGifts,
}));

const RUNNERS = "queer-runners";
const REGULAR_ID = "demo-badge-queer-runners-regular";

const translateKey: TFunction = (key: string) => key;

const carriedFlair: CommunityFlairDTO = {
  name: "Trail crew",
  starterKey: null,
  iconKey: "star",
  tint: "coral",
};

/** A session membership store where the viewer holds `role` in every
 *  community, or none at all when `role` is null. */
function membershipWith(
  role: CommunityRole | null,
): CommunityMembershipContextValue {
  return {
    memberships: {},
    pendingRequests: [],
    isMember: () => role !== null,
    hasRequested: () => false,
    roleIn: () => role,
    join: vi.fn(),
    requestToJoin: vi.fn(),
    withdrawRequest: vi.fn(),
    createOwned: vi.fn(),
    leave: vi.fn(),
  };
}

function envWith(
  membership: CommunityMembershipContextValue | null,
  created: CommunitySourceEnv["session"]["created"] = [],
): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: { membership, edits: null, created, sharedPostsBySlug: {} },
  };
}

beforeEach(() => {
  resetCommunityBadgesDemo();
  resetCreatedCommunities();
  mocks.getCommunityBadges.mockReset();
  mocks.putCommunityFlair.mockReset();
  mocks.getMyCommunityGifts.mockReset();
});

describe("httpCommunityBadges", () => {
  it("calls the badge, flair and gift routes", async () => {
    mocks.getCommunityBadges.mockResolvedValue({
      isMember: true,
      wornBadgeId: null,
      badges: [],
    });
    mocks.putCommunityFlair.mockResolvedValue({
      wornBadgeId: "b1",
      flair: null,
    });
    mocks.getMyCommunityGifts.mockResolvedValue({
      items: [],
      total: 0,
      page: 2,
      pageSize: 20,
    });
    const badges = httpCommunityBadges(envWith(null));

    await badges.readCommunityBadges("club");
    await badges.wearCommunityBadge("club", "b1");
    await badges.readMyCommunityGifts("club", 2);

    expect(mocks.getCommunityBadges).toHaveBeenCalledWith("club");
    expect(mocks.putCommunityFlair).toHaveBeenCalledWith("club", "b1");
    expect(mocks.getMyCommunityGifts).toHaveBeenCalledWith("club", 2);
  });

  it("adds no viewer part to the keys", () => {
    const badges = httpCommunityBadges(envWith(membershipWith("mod")));
    expect(badges.badgeViewerKeyPart("club")).toEqual([]);
  });

  it("answers the decor the row carried and never notifies", () => {
    const badges = httpCommunityBadges(envWith(null));
    const onChange = vi.fn();
    const unsubscribe = badges.subscribeMemberDecor(onChange);

    expect(
      badges.memberDecorOf("club", {
        slug: "ana",
        flair: carriedFlair,
        hasRecentGift: true,
      }),
    ).toEqual({ flair: carriedFlair, hasRecentGift: true });
    expect(badges.memberDecorVersion()).toBe(badges.memberDecorVersion());
    unsubscribe();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("demoCommunityBadges", () => {
  it("keys by the viewer's membership and seat from the session", () => {
    expect(
      demoCommunityBadges(envWith(membershipWith("mod"))).badgeViewerKeyPart(
        RUNNERS,
      ),
    ).toEqual([true, "mod"]);
    expect(
      demoCommunityBadges(envWith(null)).badgeViewerKeyPart(RUNNERS),
    ).toEqual([false, null]);
  });

  it("answers the badges from the store with no request", async () => {
    const memberBadges = await demoCommunityBadges(
      envWith(membershipWith("member")),
    ).readCommunityBadges(RUNNERS);
    const visitorBadges = await demoCommunityBadges(
      envWith(null),
    ).readCommunityBadges(RUNNERS);

    expect(memberBadges.isMember).toBe(true);
    expect(visitorBadges.isMember).toBe(false);
    expect(mocks.getCommunityBadges).not.toHaveBeenCalled();
  });

  it("refuses a non-member's board read in a community founded this session as private", async () => {
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Private Readers",
        handle: "private-readers",
        accessTier: "private",
      },
      "me",
    );
    const nonMemberRead = demoCommunityBadges(
      envWith(null, [record]),
    ).readCommunityBadges(record.slug);
    const memberRead = demoCommunityBadges(
      envWith(membershipWith("owner"), [record]),
    ).readCommunityBadges(record.slug);

    await expect(nonMemberRead).rejects.toMatchObject({
      data: { code: "COMMUNITY_MEMBERS_ONLY" },
    });
    await expect(memberRead).resolves.toMatchObject({ isMember: true });
  });

  it("reads a founded public community's board for a non-member", async () => {
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Open Readers",
        handle: "open-readers",
        accessTier: "public",
      },
      "me",
    );

    await expect(
      demoCommunityBadges(envWith(null, [record])).readCommunityBadges(
        record.slug,
      ),
    ).resolves.toMatchObject({ isMember: false });
  });

  it("rejects a read inside a space with the space refusal", async () => {
    const read = demoCommunityBadges(
      envWith(membershipWith("member")),
    ).readCommunityBadges(DEMO_SPACE_PARENTS_SLUG);

    await expect(read).rejects.toBeInstanceOf(ApiError);
    await expect(read).rejects.toMatchObject({
      data: { code: "SUBCOMMUNITY_FEATURE_UNAVAILABLE" },
    });
  });

  it("joins the store for the decor and ignores what the row carried", () => {
    const badges = demoCommunityBadges(envWith(membershipWith("member")));

    const decor = badges.memberDecorOf(RUNNERS, {
      slug: "monica",
      flair: carriedFlair,
      hasRecentGift: false,
    });

    expect(decor.flair?.starterKey).toBe("old_friend");
  });

  it("notifies the decor subscribers after a wear", async () => {
    const badges = demoCommunityBadges(envWith(membershipWith("member")));
    const onChange = vi.fn();
    const versionBefore = badges.memberDecorVersion();
    const unsubscribe = badges.subscribeMemberDecor(onChange);

    await badges.wearCommunityBadge(RUNNERS, REGULAR_ID);
    unsubscribe();

    expect(onChange).toHaveBeenCalled();
    expect(badges.memberDecorVersion()).toBeGreaterThan(versionBefore);
    expect(mocks.putCommunityFlair).not.toHaveBeenCalled();
  });
});
