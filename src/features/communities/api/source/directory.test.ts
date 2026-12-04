import { QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityEditsContextValue } from "../../../../app/providers/useCommunityEdits";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import type { TFunction } from "../../../../shared/i18n/types";
import { setDemoFeaturedSlug } from "../../featuredCommunity.demo";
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
  getCommunities,
  getFeaturedCommunity,
  getRelatedCommunities,
  getSuggestedCommunities,
  type CommunitiesPage,
  type CommunityCardDTO,
} from "../communities.api";
import type { CommunitySession, CommunitySourceEnv } from "../communitySource";
import {
  demoAccessTierForSlug,
  demoAccessTierOf,
  demoCommunityDirectory,
  httpCommunityDirectory,
} from "./directory";

/**
 * The directory slice of the communities port at its interface: what each
 * method answers in both adapters, for the cases the old demo branches and
 * the old live branches of `useCommunities`, `useFeaturedCommunity`,
 * `useSuggestedCommunities`, `useSimilarCommunities`, `useAllCommunities`,
 * `useTopLevelMemberships` and `useDiscoverCommunities` covered.
 */

vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  getCommunities: vi.fn(),
  getFeaturedCommunity: vi.fn(),
  getSuggestedCommunities: vi.fn(),
  getRelatedCommunities: vi.fn(),
}));

/** A flagship whose living fixture is public while its registry card asks
 *  people to request a place. */
const TIER_MISMATCH_SLUG = "rainbow-arts";
/** The registry's one private community. */
const PRIVATE_SLUG = "coming-out";
const FEATURED_DEFAULT_SLUG = "queer-social";

const translateKey: TFunction = (key: string) => key;

function buildMembershipStub(
  memberSlugs: string[] = [],
): CommunityMembershipContextValue {
  const memberships: Record<string, Membership> = Object.fromEntries(
    memberSlugs.map((slug): [string, Membership] => [
      slug,
      { role: "member", joinedAt: "" },
    ]),
  );
  return {
    memberships,
    pendingRequests: [],
    isMember: (slug) => slug in memberships,
    hasRequested: () => false,
    roleIn: (slug) => memberships[slug]?.role ?? null,
    join: vi.fn(),
    requestToJoin: vi.fn(),
    withdrawRequest: vi.fn(),
    createOwned: vi.fn(),
    leave: vi.fn(),
  };
}

function buildEditsStub(
  overrides: CommunityEditsContextValue["overrides"] = {},
): CommunityEditsContextValue {
  return {
    overrides,
    overrideFor: (slug) => overrides[slug],
    applyOverride: vi.fn(),
    givingOverrides: {},
    givingOverrideFor: () => undefined,
    applyGivingOverride: vi.fn(),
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

const CARD: CommunityCardDTO = {
  slug: "lisbon-runners",
  name: "Lisbon Runners",
  type: "sports",
  tagline: "Runs by the river",
  accessTier: "request",
  ref: "QP-C-0042",
  memberCount: 12,
  activeThisWeek: 4,
  postsThisWeek: 2,
  myRole: "member",
  coverImageUrl: null,
};

const draft = {
  ...emptyDraft(ownerStewardFrom(null)),
  name: "Lisbon Readers",
  handle: "lisbon-readers",
};

beforeEach(() => {
  resetCreatedCommunities();
  setDemoFeaturedSlug(FEATURED_DEFAULT_SLUG);
});

afterEach(() => {
  vi.clearAllMocks();
  setDemoFeaturedSlug(FEATURED_DEFAULT_SLUG);
});

describe("httpCommunityDirectory", () => {
  it("reads one directory page, maps every card and keeps the facets", async () => {
    const page: CommunitiesPage = {
      items: [CARD],
      total: 1,
      page: 2,
      pageSize: 20,
      facets: { openToAll: 3 },
    };
    vi.mocked(getCommunities).mockResolvedValue(page);
    const source = httpCommunityDirectory(buildEnv());

    const answer = await source.readDirectoryPage(
      { filter: "mine", sort: "active" },
      2,
    );

    expect(getCommunities).toHaveBeenCalledWith({
      filter: "mine",
      sort: "active",
      page: 2,
    });
    expect(answer.items.map((community) => community.slug)).toEqual([
      CARD.slug,
    ]);
    expect(answer).toMatchObject({
      total: 1,
      page: 2,
      facets: { openToAll: 3 },
    });
  });

  it("keeps no demo source key and no fixture directory", () => {
    const source = httpCommunityDirectory(buildEnv());
    expect(source.directorySourceKey({})).toBeNull();
    expect(source.allCommunities()).toEqual([]);
    expect(source.allCommunities()).toBe(source.allCommunities());
  });

  it("fetches the featured card and maps it, or answers null", async () => {
    const source = httpCommunityDirectory(buildEnv());
    expect(source.featuredSnapshot()).toBeUndefined();

    vi.mocked(getFeaturedCommunity).mockResolvedValueOnce(CARD);
    expect((await source.readFeatured())?.slug).toBe(CARD.slug);

    vi.mocked(getFeaturedCommunity).mockResolvedValueOnce(null);
    expect(await source.readFeatured()).toBeNull();
  });

  it("asks the server for the suggested band and the similar strip", async () => {
    vi.mocked(getSuggestedCommunities).mockResolvedValue([CARD]);
    vi.mocked(getRelatedCommunities).mockResolvedValue([CARD]);
    const source = httpCommunityDirectory(buildEnv());

    expect(source.suggestedSnapshot(["someone"])).toBeUndefined();
    expect(await source.readSuggested()).toEqual([CARD]);
    expect(source.similarSnapshot(CARD.slug)).toBeUndefined();
    expect(await source.readSimilar(CARD.slug)).toEqual([CARD]);
    expect(getRelatedCommunities).toHaveBeenCalledWith(CARD.slug);
  });

  it("answers the view methods from the card alone", () => {
    const source = httpCommunityDirectory(buildEnv());

    expect(source.livingFor(TIER_MISMATCH_SLUG)).toBeUndefined();
    expect(
      source.accessTierOf({ slug: TIER_MISMATCH_SLUG, accessTier: "request" }),
    ).toBe("request");
    expect(source.accessTierOf({ privateBadge: true })).toBe("private");
    expect(source.accessTierOf({})).toBe("public");
    expect(source.isJoined({ slug: "x", myRole: "member" })).toBe(true);
    expect(source.isJoined({ slug: "x", myRole: null })).toBe(false);
    expect(source.hasPendingJoinRequest({ slug: "x" })).toBe(false);
  });

  it("reads the living entry the caller passes ahead of the card's tier", () => {
    const source = httpCommunityDirectory(buildEnv());
    const card = { slug: "x", accessTier: "public" as const };

    // The detail's loaded hub says request while the cached card says public:
    // the detail and a card handed the same entry answer the same tier.
    expect(source.accessTierOf(card, { accessTier: "request" })).toBe(
      "request",
    );
    expect(source.accessTierOf(card, null)).toBe("public");
    expect(source.accessTierOf(card)).toBe("public");
    expect(
      source.accessTierOf({ privateBadge: true }, { accessTier: undefined }),
    ).toBe("private");
  });

  it("trusts the membership's own kind and never reads the founded store", () => {
    const record = createCommunityRecord(draft, "me", "book_club");
    const source = httpCommunityDirectory(buildEnv());

    expect(
      source.membershipKindOf(record.slug, { role: "owner", joinedAt: "" }),
    ).toBe("community");
    expect(
      source.membershipKindOf("x", {
        role: "member",
        joinedAt: "",
        kind: "book_club",
      }),
    ).toBe("book_club");
  });
});

describe("demoCommunityDirectory", () => {
  it("lists the registry without the private community the viewer is not on", async () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub() }),
    );

    const page = await source.readDirectoryPage({}, 1);
    const slugs = page.items.map((community) => community.slug);

    expect(slugs).not.toContain(PRIVATE_SLUG);
    expect(page.total).toBe(page.items.length);
    expect(page.page).toBe(1);
    expect(page.facets?.allTypes).toBe(page.items.length);
    expect(getCommunities).not.toHaveBeenCalled();
  });

  it("lists a private community to its member and drops joined ones from not_joined", async () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub([PRIVATE_SLUG]) }),
    );

    const all = await source.readDirectoryPage({}, 1);
    const notJoined = await source.readDirectoryPage(
      { filter: "not_joined" },
      1,
    );
    const mine = await source.readDirectoryPage({ filter: "mine" }, 1);

    expect(all.items.map((community) => community.slug)).toContain(
      PRIVATE_SLUG,
    );
    expect(notJoined.items.map((community) => community.slug)).not.toContain(
      PRIVATE_SLUG,
    );
    expect(mine.items.map((community) => community.slug)).toEqual([
      PRIVATE_SLUG,
    ]);
  });

  it("sorts by name and narrows by search", async () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub() }),
    );

    const byName = await source.readDirectoryPage({ sort: "name" }, 1);
    const names = byName.items.map((community) => community.name);
    expect(names).toEqual(
      [...names].sort((first, second) => first.localeCompare(second)),
    );

    const searched = await source.readDirectoryPage({ q: "zzzz-nothing" }, 1);
    expect(searched.items).toEqual([]);
    expect(searched.total).toBe(0);
  });

  it("keys the pool by its contents, stable for one adapter", () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub() }),
    );
    const joinedSource = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub([PRIVATE_SLUG]) }),
    );

    const sourceKey = source.directorySourceKey({});
    expect(sourceKey).toBe(source.directorySourceKey({ sort: "name" }));
    expect(sourceKey).not.toContain(PRIVATE_SLUG);
    expect(joinedSource.directorySourceKey({})).toContain(PRIVATE_SLUG);
  });

  it("builds the demo directory with founded communities first and keeps one array", () => {
    const record = createCommunityRecord(draft, "me");
    const created = [record];
    const edits = buildEditsStub();
    const firstSource = demoCommunityDirectory(buildEnv({ created, edits }));
    const rebuiltSource = demoCommunityDirectory(
      buildEnv({ created, edits, membership: buildMembershipStub() }),
    );

    const directory = firstSource.allCommunities();
    expect(directory[0]?.slug).toBe(record.slug);
    // A membership change rebuilds the adapter and hands back the same list.
    expect(rebuiltSource.allCommunities()).toBe(directory);
  });

  it("answers the featured pick in render and follows the store", () => {
    const source = demoCommunityDirectory(buildEnv());
    const onChange = vi.fn();
    const unsubscribe = source.subscribeToFeatured(onChange);

    const featured = source.featuredSnapshot();
    expect(featured?.slug).toBe(FEATURED_DEFAULT_SLUG);
    expect(source.featuredSnapshot()).toBe(featured);

    setDemoFeaturedSlug("no-such-slug");
    expect(onChange).toHaveBeenCalled();
    expect(source.featuredSnapshot()).toBeNull();
    unsubscribe();
    expect(getFeaturedCommunity).not.toHaveBeenCalled();
  });

  it("ranks the suggested band locally and answers no similar communities", async () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub() }),
    );
    const connected: string[] = [];

    const suggestions = source.suggestedSnapshot(connected);
    expect(suggestions).toEqual(expect.any(Array));
    expect(source.suggestedSnapshot(connected)).toBe(suggestions);
    expect(await source.readSuggested()).toEqual([]);
    expect(source.similarSnapshot("queer-runners")).toEqual([]);
    expect(await source.readSimilar("queer-runners")).toEqual([]);
    expect(getSuggestedCommunities).not.toHaveBeenCalled();
    expect(getRelatedCommunities).not.toHaveBeenCalled();
  });

  it("reads the living fixture first for the tier", () => {
    const source = demoCommunityDirectory(buildEnv());

    expect(source.livingFor(TIER_MISMATCH_SLUG)).toBe(
      getLiving(TIER_MISMATCH_SLUG),
    );
    expect(source.livingFor(undefined)).toBeUndefined();
    expect(
      source.accessTierOf({ slug: TIER_MISMATCH_SLUG, accessTier: "request" }),
    ).toBe(getLiving(TIER_MISMATCH_SLUG)?.accessTier);
    expect(
      source.accessTierOf({ slug: "no-fixture", accessTier: "invite" }),
    ).toBe("invite");
    expect(source.accessTierOf({ privateBadge: true })).toBe("private");
  });

  it("reads the living entry the caller passes ahead of the fixture", () => {
    const source = demoCommunityDirectory(buildEnv());
    const card = { slug: TIER_MISMATCH_SLUG, accessTier: "request" as const };
    const fixtureTier = getLiving(TIER_MISMATCH_SLUG)?.accessTier;

    // The card reads the fixture; the detail hands its edited hub, whose tier
    // differs from both, and wins.
    expect(source.accessTierOf(card)).toBe(fixtureTier);
    expect(
      source.accessTierOf(card, source.livingFor(TIER_MISMATCH_SLUG)),
    ).toBe(fixtureTier);
    expect(source.accessTierOf(card, { accessTier: "invite" })).toBe("invite");
    expect(
      source.accessTierOf(
        { slug: "no-fixture", accessTier: "request" },
        { accessTier: "private" },
      ),
    ).toBe("private");
  });

  it("exports the demo tier rule so every slice calls the same function", () => {
    const source = demoCommunityDirectory(buildEnv());
    const card = { slug: TIER_MISMATCH_SLUG, accessTier: "request" as const };

    expect(demoAccessTierOf(card)).toBe(source.accessTierOf(card));
    expect(demoAccessTierOf(card, { accessTier: "invite" })).toBe(
      source.accessTierOf(card, { accessTier: "invite" }),
    );
    expect(demoAccessTierOf({ privateBadge: true })).toBe("private");
  });

  it("answers the tier of a community founded this session by its slug", () => {
    const record = createCommunityRecord(
      { ...draft, accessTier: "private" },
      "me",
    );
    const env = buildEnv({ created: [record] });

    expect(demoAccessTierForSlug(env, record.slug)).toBe("private");
  });

  it("answers the registry tier by slug and public for an unknown slug", () => {
    const env = buildEnv();

    expect(demoAccessTierForSlug(env, PRIVATE_SLUG)).toBe("private");
    expect(demoAccessTierForSlug(env, TIER_MISMATCH_SLUG)).toBe(
      getLiving(TIER_MISMATCH_SLUG)?.accessTier,
    );
    expect(demoAccessTierForSlug(env, "nobody-founded-this")).toBe("public");
  });

  it("lets the session's edit override win over the founded and fixture tier", () => {
    const record = createCommunityRecord(
      { ...draft, accessTier: "private" },
      "me",
    );
    const edits = buildEditsStub({
      [record.slug]: { accessTier: "request" },
      [TIER_MISMATCH_SLUG]: { accessTier: "invite" },
    });
    const env = buildEnv({ created: [record], edits });

    expect(demoAccessTierForSlug(env, record.slug)).toBe("request");
    expect(demoAccessTierForSlug(env, TIER_MISMATCH_SLUG)).toBe("invite");
  });

  it("reads a pending join request off the session store", () => {
    const membership: CommunityMembershipContextValue = {
      ...buildMembershipStub(),
      hasRequested: (slug) => slug === "trans-hub",
    };
    const source = demoCommunityDirectory(buildEnv({ membership }));

    expect(source.hasPendingJoinRequest({ slug: "trans-hub" })).toBe(true);
    expect(source.hasPendingJoinRequest({ slug: "queer-runners" })).toBe(false);
    expect(source.hasPendingJoinRequest({})).toBe(false);
  });

  it("reads the joined state off the session store", () => {
    const source = demoCommunityDirectory(
      buildEnv({ membership: buildMembershipStub(["queer-runners"]) }),
    );

    expect(source.isJoined({ slug: "queer-runners", myRole: null })).toBe(true);
    expect(source.isJoined({ slug: "trans-hub", myRole: "member" })).toBe(
      false,
    );
    expect(source.isJoined({ myRole: "member" })).toBe(false);
  });

  it("reads a founded book club's kind from the store", () => {
    const record = createCommunityRecord(draft, "me", "book_club");
    const source = demoCommunityDirectory(buildEnv());

    expect(
      source.membershipKindOf(record.slug, { role: "owner", joinedAt: "" }),
    ).toBe("book_club");
    expect(
      source.membershipKindOf("queer-runners", {
        role: "member",
        joinedAt: "",
      }),
    ).toBe("community");
  });
});
