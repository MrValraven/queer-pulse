import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import type { TFunction } from "../../../../shared/i18n/types";
import type { SpaceCardModel } from "../../community.model";
import {
  DEMO_SPACE_FLINTA_SLUG,
  DEMO_SPACE_PARENTS_SLUG,
  DEMO_SPACES_BY_PARENT,
  DEMO_SPACES_PARENT_SLUG,
} from "../../spaces.data";
import {
  getSubcommunities,
  type SubcommunityCardDTO,
} from "../communities.api";
import type { CommunitySession, CommunitySourceEnv } from "../communitySource";
import {
  getMyCommunityDigest,
  type CommunityDigestDTO,
} from "../myCommunityDigest.api";
import { demoCommunityHub, httpCommunityHub } from "./hub";

/**
 * The hub slice of the communities port at its interface: what each method
 * answers in both adapters, for the cases the old demo branches and the old
 * live branches of `useSubcommunities` and `useMyCommunityDigest` covered.
 */

vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getSubcommunities: vi.fn(),
}));
vi.mock("../myCommunityDigest.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../myCommunityDigest.api")>()),
  getMyCommunityDigest: vi.fn(),
}));

const translateKey: TFunction = (key: string) => key;

function buildMembershipStub(
  memberSlugs: string[] = [],
): CommunityMembershipContextValue {
  return {
    memberships: {},
    pendingRequests: [],
    isMember: (slug) => memberSlugs.includes(slug),
    hasRequested: () => false,
    roleIn: () => null,
    join: vi.fn(),
    requestToJoin: vi.fn(),
    withdrawRequest: vi.fn(),
    createOwned: vi.fn(),
    leave: vi.fn(),
  };
}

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

const SPACE_CARD: SubcommunityCardDTO = {
  slug: "lisbon-runners-dawn",
  name: "Dawn runs",
  type: "sports",
  tagline: "Before work",
  accessTier: "public",
  ref: "QP-C-0050",
  memberCount: 6,
  activeThisWeek: 2,
  postsThisWeek: 1,
  myRole: "member",
  coverImageUrl: null,
  isMember: true,
};

const DIGEST: CommunityDigestDTO = {
  since: "2026-11-27T00:00:00.000Z",
  communities: [
    {
      slug: "lisbon-runners",
      name: "Lisbon Runners",
      avatarImageUrl: null,
      myRole: "mod",
      notificationLevel: "all",
      newPostCount: 3,
      newMemberCount: 1,
      upcomingGatheringCount: 2,
      pendingJoinRequestCount: 1,
      openReportCount: 0,
      excerpts: [],
    },
  ],
};

afterEach(() => {
  vi.clearAllMocks();
});

describe("httpCommunityHub", () => {
  it("reads the spaces under a community and maps every card", async () => {
    vi.mocked(getSubcommunities).mockResolvedValue({ items: [SPACE_CARD] });
    const source = httpCommunityHub(buildEnv());

    const spaces = await source.readSubcommunities("lisbon-runners");

    expect(getSubcommunities).toHaveBeenCalledWith("lisbon-runners");
    expect(spaces.map((space) => space.slug)).toEqual([SPACE_CARD.slug]);
  });

  it("hands live cards back as they are", () => {
    const source = httpCommunityHub(buildEnv());
    const spaces: SpaceCardModel[] =
      DEMO_SPACES_BY_PARENT[DEMO_SPACES_PARENT_SLUG] ?? [];
    expect(source.withSpaceStanding(spaces)).toBe(spaces);
  });

  it("fetches the digest and answers no snapshot", async () => {
    vi.mocked(getMyCommunityDigest).mockResolvedValue(DIGEST);
    const source = httpCommunityHub(buildEnv());

    expect(source.myCommunityDigestSnapshot()).toBeUndefined();
    expect(await source.readMyCommunityDigest()).toBe(DIGEST);
  });
});

describe("demoCommunityHub", () => {
  it("resolves the spaces fixtures with no request", async () => {
    const source = demoCommunityHub(buildEnv());

    const spaces = await source.readSubcommunities(DEMO_SPACES_PARENT_SLUG);

    expect(spaces.map((space) => space.slug)).toEqual([
      DEMO_SPACE_PARENTS_SLUG,
      DEMO_SPACE_FLINTA_SLUG,
    ]);
    expect(await source.readSubcommunities("hosts-no-spaces")).toEqual([]);
    expect(getSubcommunities).not.toHaveBeenCalled();
  });

  it("marks the spaces joined this session", async () => {
    const source = demoCommunityHub(
      buildEnv({ membership: buildMembershipStub([DEMO_SPACE_FLINTA_SLUG]) }),
    );
    const spaces = await source.readSubcommunities(DEMO_SPACES_PARENT_SLUG);

    const standing = source.withSpaceStanding(spaces);

    expect(standing.map((space) => [space.slug, space.isMember])).toEqual([
      [DEMO_SPACE_PARENTS_SLUG, false],
      [DEMO_SPACE_FLINTA_SLUG, true],
    ]);
  });

  it("answers an empty digest in render and never fetches", async () => {
    const source = demoCommunityHub(buildEnv());

    const snapshot = source.myCommunityDigestSnapshot();
    expect(snapshot?.communities).toEqual([]);
    expect(source.myCommunityDigestSnapshot()).toBe(snapshot);
    expect(await source.readMyCommunityDigest()).toBe(snapshot);
    expect(getMyCommunityDigest).not.toHaveBeenCalled();
  });
});
