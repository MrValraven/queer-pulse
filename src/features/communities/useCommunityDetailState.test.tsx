import { QueryClient } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../shared/i18n/types";
import type { Community } from "../homepage/data/types";
import type {
  CommunitySource,
  CommunitySourceEnv,
} from "./api/communitySource";
import { createDemoCommunitySource } from "./api/communitySource.demo";
import { createHttpCommunitySource } from "./api/communitySource.http";
import type { LivingCommunity } from "./community.model";
import { getCommunityDetail } from "./communityDetail.lookup";
import { getLiving } from "./livingCommunities.data";
import { useCommunityDetailState } from "./useCommunityDetailState";

/**
 * The detail page's access tier goes through the seam's one rule
 * (`accessTierOf`), so the detail and a card handed the same community and
 * living entry answer the same tier, in both adapters.
 */

/** A flagship whose living fixture is public while its registry card asks
 *  people to request a place. */
const TIER_MISMATCH_SLUG = "rainbow-arts";

const mocks = vi.hoisted(() => ({
  source: { current: undefined } as { current: unknown },
  communityResult: { current: undefined } as { current: unknown },
}));

vi.mock("react-router-dom", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router-dom")>()),
  useParams: () => ({ slug: TIER_MISMATCH_SLUG }),
}));
vi.mock("./api/useCommunitySource", () => ({
  useCommunitySource: () => mocks.source.current,
}));
vi.mock("./api/useCommunity", () => ({
  useCommunity: () => mocks.communityResult.current,
}));
vi.mock("./api/useRoster", () => ({ useRoster: () => ({ roster: [] }) }));
vi.mock("./api/useCommunityPosts", () => ({
  useCommunityPosts: () => ({ pinned: [], pulse: [] }),
}));
vi.mock("./api/useCommunityDiscussions", () => ({
  useCommunityDiscussions: () => ({ threads: [], paging: {} }),
}));
vi.mock("./api/useCommunityPulse", () => ({
  useCommunityPulse: () => ({
    events: [],
    isLoading: false,
    isError: false,
    refetch: () => {},
  }),
}));
vi.mock("./api/useCommunityUpcomingGatherings", () => ({
  useCommunityUpcomingGatherings: () => ({
    events: [],
    isLoading: false,
    isError: false,
    refetch: () => {},
  }),
}));
vi.mock("./api/useCommunityInvites", () => ({
  useMyCommunityInvites: () => ({ invites: [] }),
}));
vi.mock("./api/useRelatedCommunities", () => ({
  useRelatedCommunities: () => [],
}));
vi.mock("./useCommunityDetailActions", () => ({
  useCommunityDetailActions: () => ({
    onJoined: () => {},
    onRequested: () => {},
  }),
}));
vi.mock("./useCommunityCopy", () => ({
  useCommunityCopy: () => ({ t: (key: string) => key }),
}));
vi.mock("./communitySetupChecklist.model", () => ({
  buildSetupChecklist: () => null,
}));

const translateKey: TFunction = (key: string) => key;

function buildEnv(): CommunitySourceEnv {
  return {
    queryClient: new QueryClient(),
    t: translateKey,
    language: "en",
    session: {
      membership: null,
      edits: null,
      created: [],
      sharedPostsBySlug: {},
    },
  };
}

/** The registry card for the slug, asking people to request a place. */
const CARD: Community = {
  href: "#",
  type: "arts",
  typeLabel: "Arts",
  name: "Rainbow Arts Collective",
  description: "An open studio collective",
  count: "128 members",
  joinLabel: "Request",
  slug: TIER_MISMATCH_SLUG,
  accessTier: "request",
};

function fixtureLiving(): LivingCommunity {
  const living = getLiving(TIER_MISMATCH_SLUG);
  if (!living) throw new Error("the living fixture is missing");
  return living;
}

/** A loaded detail result for the card and a living entry, viewer on the
 *  roster so the browser gate never redirects. */
function seedCommunity(living: LivingCommunity) {
  const detail = getCommunityDetail(TIER_MISMATCH_SLUG);
  if (!detail) throw new Error("the detail fixture is missing");
  mocks.communityResult.current = {
    community: CARD,
    detail,
    living,
    myRole: "member",
    isRosterMember: true,
    myJoinRequestStatus: null,
    invitedAt: null,
    editable: null,
    setupChecklist: null,
    notFound: false,
    gated: false,
    isLoading: false,
    isError: false,
    refetch: () => {},
  };
}

function injectSource(source: CommunitySource) {
  mocks.source.current = source;
  return source;
}

function readyTier() {
  const { result } = renderHook(() => useCommunityDetailState());
  if (result.current.status !== "ready") {
    throw new Error(`the detail is ${result.current.status}`);
  }
  return result.current.tier;
}

beforeEach(() => {
  mocks.source.current = undefined;
  mocks.communityResult.current = undefined;
});

describe("useCommunityDetailState access tier", () => {
  it("live: reads the loaded hub's tier where the card's tier differs, as a card handed the same hub does", () => {
    const source = injectSource(createHttpCommunitySource(buildEnv()));
    const living: LivingCommunity = {
      ...fixtureLiving(),
      accessTier: "invite",
    };
    seedCommunity(living);

    const tier = readyTier();
    expect(tier).toBe("invite");
    expect(tier).toBe(source.accessTierOf(CARD, living));
  });

  it("demo: answers the card's tier for the same community", () => {
    const source = injectSource(createDemoCommunitySource(buildEnv()));
    seedCommunity(fixtureLiving());

    const tier = readyTier();
    // The card reads the fixture, which differs from the card's own tier.
    expect(tier).toBe(source.accessTierOf(CARD));
    expect(tier).not.toBe(CARD.accessTier);
  });

  it("asks the seam's rule with the community and the loaded hub", () => {
    const liveSource = createHttpCommunitySource(buildEnv());
    const accessTierOf = vi.fn<CommunitySource["accessTierOf"]>(
      () => "private",
    );
    injectSource({ ...liveSource, accessTierOf });
    const living = fixtureLiving();
    seedCommunity(living);

    expect(readyTier()).toBe("private");
    expect(accessTierOf).toHaveBeenCalledWith(
      CARD,
      expect.objectContaining({ slug: TIER_MISMATCH_SLUG }),
    );
  });
});
