import { QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityEditsContextValue } from "../../../../app/providers/useCommunityEdits";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import { ApiError, apiGet } from "../../../../shared/api/client";
import type { TFunction } from "../../../../shared/i18n/types";
import { DEMO_COMMUNITY_GIVING } from "../../giving/communityGiving.data";
import { getLiving } from "../../livingCommunities.data";
import { DEMO_SPACES_BY_PARENT } from "../../spaces.data";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../../startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../../startCommunity/useCommunityForm";
import {
  archiveCommunity,
  createCommunity,
  createSubcommunity,
  freezeCommunity,
  getCommunity,
  suggestCommunityTag,
  unfreezeCommunity,
  updateCommunity,
  type CommunityDetailDTO,
  type CreateCommunityDto,
  type CreateSubcommunityBody,
  type SuggestCommunityTagDto,
  type UpdateCommunityDto,
} from "../communities.api";
import {
  getCommunityGiving,
  putCommunityGiving,
  type CommunityGivingDTO,
  type UpdateCommunityGivingBody,
} from "../communityGiving.api";
import {
  getCommunityInsightsWithTrend,
  INSIGHTS_TREND_WEEKS,
  type CommunityInsightsTrendDTO,
} from "../communityInsightsTrend.api";
import {
  acceptCommunityRules,
  getCommunityPreferences,
  markCommunityWelcomeSeen,
  setCommunityNotificationLevel,
  type CommunityPreferencesDTO,
} from "../communityPreferences.api";
import {
  createCommunityResource,
  deleteCommunityResource,
  getCommunityResources,
  reorderCommunityResources,
  updateCommunityResource,
  type CommunityResourceDTO,
  type CommunityResourceShelfDTO,
} from "../communityResources.api";
import type { CommunitySession, CommunitySourceEnv } from "../communitySource";
import {
  createSpaceRequest,
  getLatestSpaceRequest,
  withdrawSpaceRequest,
  type SpaceRequestDTO,
} from "../communitySpaceRequests.api";
import {
  getCommunityTagRequests,
  type CommunityTagRequestsResponseDTO,
} from "../communityTagRequests.api";
import { demoCommunityDirectory } from "./directory";
import {
  DEFAULT_NOTIFICATION_LEVEL,
  demoCommunityDetail,
  httpCommunityDetail,
  NO_FREEZE_DETAIL,
} from "./detail";

/**
 * The detail slice of the communities port at its interface, for the extras
 * around the community detail: what each method answers in both adapters,
 * for the cases the old demo branch and the old live branch of each hook
 * covered. `readCommunity` and `communitySnapshot` are pinned through the
 * seam in `useCommunitySource.test.tsx`.
 */

vi.mock("../../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../shared/api/client")>()),
  apiGet: vi.fn(),
}));
vi.mock("../communities.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communities.api")>()),
  createSubcommunity: vi.fn(),
  updateCommunity: vi.fn(),
  createCommunity: vi.fn(),
  getCommunity: vi.fn(),
  archiveCommunity: vi.fn(),
  unfreezeCommunity: vi.fn(),
  freezeCommunity: vi.fn(),
  suggestCommunityTag: vi.fn(),
}));
vi.mock("../communityGiving.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityGiving.api")>()),
  getCommunityGiving: vi.fn(),
  putCommunityGiving: vi.fn(),
}));
vi.mock("../communityInsightsTrend.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityInsightsTrend.api")>()),
  getCommunityInsightsWithTrend: vi.fn(),
}));
vi.mock("../communityPreferences.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityPreferences.api")>()),
  getCommunityPreferences: vi.fn(),
  setCommunityNotificationLevel: vi.fn(),
  markCommunityWelcomeSeen: vi.fn(),
  acceptCommunityRules: vi.fn(),
}));
vi.mock("../communityResources.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityResources.api")>()),
  getCommunityResources: vi.fn(),
  createCommunityResource: vi.fn(),
  updateCommunityResource: vi.fn(),
  deleteCommunityResource: vi.fn(),
  reorderCommunityResources: vi.fn(),
}));
vi.mock("../communitySpaceRequests.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communitySpaceRequests.api")>()),
  getLatestSpaceRequest: vi.fn(),
  createSpaceRequest: vi.fn(),
  withdrawSpaceRequest: vi.fn(),
}));
vi.mock("../communityTagRequests.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../communityTagRequests.api")>()),
  getCommunityTagRequests: vi.fn(),
}));

/** A flagship with living fixtures (stats, moments, a resource shelf) and a
 *  seeded support section. */
const FLAGSHIP_SLUG = "queer-runners";
const UNKNOWN_SLUG = "nobody-founded-this";

const translateKey: TFunction = (key: string) => key;

function buildMembershipStub(): CommunityMembershipContextValue {
  return {
    memberships: {},
    pendingRequests: [],
    isMember: () => false,
    hasRequested: () => false,
    roleIn: () => null,
    join: vi.fn(),
    requestToJoin: vi.fn(),
    withdrawRequest: vi.fn(),
    createOwned: vi.fn(),
    leave: vi.fn(),
  };
}

function buildEditsStub(
  givingOverrides: Record<string, CommunityGivingDTO> = {},
): CommunityEditsContextValue {
  return {
    overrides: {},
    overrideFor: () => undefined,
    applyOverride: vi.fn(),
    givingOverrides,
    givingOverrideFor: (slug) => givingOverrides[slug],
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

const INSIGHTS: CommunityInsightsTrendDTO = {
  memberCount: 40,
  newMembersThisWeek: 2,
  newMembersThisMonth: 5,
  postCount: 12,
  postsThisWeek: 3,
  activeMemberCount7d: 9,
  newMembersByWeek: [{ weekStart: "2026-11-30", count: 2 }],
  postsByWeek: [{ weekStart: "2026-11-30", count: 3 }],
};

const PREFERENCES: CommunityPreferencesDTO = {
  communitySlug: FLAGSHIP_SLUG,
  notificationLevel: "all",
  welcomeMessage: "Welcome in",
  shouldShowWelcome: true,
  welcomeSeenAt: null,
  rulesVersion: 3,
  rulesAcceptedVersion: 2,
  shouldReacceptRules: true,
};

const RESOURCE_ROW: CommunityResourceDTO = {
  id: "resource-1",
  title: "Running guide",
  url: "https://example.org/guide",
  note: "Start here",
  kind: "guide",
  position: 0,
  addedBy: null,
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z",
};

const RESOURCE_ROW_WITHOUT_NOTE: CommunityResourceDTO = {
  ...RESOURCE_ROW,
  id: "resource-2",
  note: null,
  kind: "link",
  position: 1,
};

const SHELF: CommunityResourceShelfDTO = {
  resources: [RESOURCE_ROW, RESOURCE_ROW_WITHOUT_NOTE],
  maxResources: 20,
};

const GIVING: CommunityGivingDTO = {
  intro: "Help us cover race fees",
  methods: [
    {
      id: "method-1",
      kind: "link",
      label: null,
      value: "https://example.org/give",
      note: null,
      position: 0,
    },
  ],
  updatedAt: "2026-12-01T10:00:00.000Z",
};

const GIVING_BODY: UpdateCommunityGivingBody = {
  intro: "Kit for every runner",
  methods: [
    {
      kind: "mbway",
      label: null,
      value: "912345678",
      note: null,
    },
  ],
};

const SPACE_REQUEST: SpaceRequestDTO = {
  id: "space-request-1",
  status: "open",
  note: "We would like spaces",
  createdAt: "2026-12-01T10:00:00.000Z",
  decidedAt: null,
  declineReason: null,
  requestedBy: null,
};

const TAG_REQUESTS: CommunityTagRequestsResponseDTO = {
  items: [
    {
      id: "tag-request-1",
      label: "polyamory",
      note: null,
      status: "pending",
      createdAt: "2026-12-01T10:00:00.000Z",
      resolvedAt: null,
      requestedBy: null,
    },
  ],
};

const SUBCOMMUNITY_BODY: CreateSubcommunityBody = {
  handle: "queer-runners-trail",
  name: "Trail runners",
  tagline: "Off road on weekends",
  purpose: "Trail runs around Lisbon",
  whoFor: "Anyone who likes mud",
  accessTier: "public",
  rules: ["Wait at every junction"],
};

const SPACE_DETAIL: CommunityDetailDTO = {
  slug: SUBCOMMUNITY_BODY.handle,
  name: SUBCOMMUNITY_BODY.name,
  type: "sports",
  tagline: SUBCOMMUNITY_BODY.tagline,
  accessTier: "public",
  ref: "QP-C-1",
  memberCount: 1,
  activeThisWeek: 1,
  postsThisWeek: 0,
  myRole: "owner",
  coverImageUrl: null,
  avatarImageUrl: null,
  tags: [],
  purpose: SUBCOMMUNITY_BODY.purpose,
  whoFor: "Anyone who likes mud",
  rosterVisible: true,
  features: ["discussion"],
  rules: SUBCOMMUNITY_BODY.rules,
  owner: null,
  createdAt: "2026-12-01T10:00:00.000Z",
  myJoinRequestStatus: null,
  parent: {
    slug: FLAGSHIP_SLUG,
    name: "Queer Runners",
    avatarImageUrl: null,
    isMember: true,
  },
  inheritedRules: null,
  allowsSubcommunities: false,
  subcommunityCount: 0,
  isRosterMember: true,
};

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("httpCommunityDetail", () => {
  it("reads the three pause columns and fills the missing ones with null", async () => {
    vi.mocked(apiGet).mockResolvedValue({
      frozenAt: "2026-12-01T10:00:00.000Z",
      frozenReason: "manual",
    });
    const source = httpCommunityDetail(buildEnv());
    await expect(
      source.readCommunityFreezeDetail(FLAGSHIP_SLUG),
    ).resolves.toEqual({
      frozenAt: "2026-12-01T10:00:00.000Z",
      frozenReason: "manual",
      frozenNote: null,
    });
    expect(apiGet).toHaveBeenCalledWith(`/communities/${FLAGSHIP_SLUG}`);
    expect(source.communityFreezeDetailSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
  });

  it("reads the insights from the endpoint", async () => {
    vi.mocked(getCommunityInsightsWithTrend).mockResolvedValue(INSIGHTS);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.readCommunityInsights(FLAGSHIP_SLUG)).resolves.toBe(
      INSIGHTS,
    );
    expect(getCommunityInsightsWithTrend).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    expect(source.communityInsightsSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
  });

  it("reads the preferences and passes the three writes through", async () => {
    vi.mocked(getCommunityPreferences).mockResolvedValue(PREFERENCES);
    vi.mocked(setCommunityNotificationLevel).mockResolvedValue(PREFERENCES);
    vi.mocked(markCommunityWelcomeSeen).mockResolvedValue(PREFERENCES);
    vi.mocked(acceptCommunityRules).mockResolvedValue(PREFERENCES);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.readCommunityPreferences(FLAGSHIP_SLUG)).resolves.toBe(
      PREFERENCES,
    );
    expect(source.communityPreferencesSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    await expect(
      source.setCommunityNotificationLevel(FLAGSHIP_SLUG, "muted"),
    ).resolves.toBeUndefined();
    expect(setCommunityNotificationLevel).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "muted",
    );
    await expect(
      source.markCommunityWelcomeSeen(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    expect(markCommunityWelcomeSeen).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    await expect(
      source.acceptCommunityRules(FLAGSHIP_SLUG, 3),
    ).resolves.toBeUndefined();
    expect(acceptCommunityRules).toHaveBeenCalledWith(FLAGSHIP_SLUG, 3);
  });

  it("reads the shelf, maps each row and carries the server's ceiling", async () => {
    vi.mocked(getCommunityResources).mockResolvedValue(SHELF);
    const source = httpCommunityDetail(buildEnv());
    const shelf = await source.readCommunityResources(FLAGSHIP_SLUG);
    expect(shelf).toEqual({
      resources: [
        {
          id: "resource-1",
          title: "Running guide",
          href: "https://example.org/guide",
          kind: "guide",
          note: "Start here",
        },
        {
          id: "resource-2",
          title: "Running guide",
          href: "https://example.org/guide",
          kind: "link",
        },
      ],
      maxResources: 20,
    });
    expect(getCommunityResources).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    expect(source.communityResourcesSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
  });

  it("passes the four shelf writes through", async () => {
    vi.mocked(createCommunityResource).mockResolvedValue(RESOURCE_ROW);
    vi.mocked(updateCommunityResource).mockResolvedValue(RESOURCE_ROW);
    vi.mocked(deleteCommunityResource).mockResolvedValue({ ok: true });
    vi.mocked(reorderCommunityResources).mockResolvedValue(SHELF);
    const source = httpCommunityDetail(buildEnv());
    const createInput = {
      title: "Running guide",
      url: "https://example.org/guide",
      kind: "guide" as const,
    };
    await expect(
      source.createCommunityResource(FLAGSHIP_SLUG, createInput),
    ).resolves.toBeUndefined();
    expect(createCommunityResource).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      createInput,
    );
    await expect(
      source.updateCommunityResource(FLAGSHIP_SLUG, "resource-1", {
        title: "Renamed",
      }),
    ).resolves.toBeUndefined();
    expect(updateCommunityResource).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "resource-1",
      { title: "Renamed" },
    );
    await expect(
      source.deleteCommunityResource(FLAGSHIP_SLUG, "resource-1"),
    ).resolves.toBeUndefined();
    expect(deleteCommunityResource).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      "resource-1",
    );
    await expect(
      source.reorderCommunityResources(FLAGSHIP_SLUG, [
        "resource-2",
        "resource-1",
      ]),
    ).resolves.toBeUndefined();
    expect(reorderCommunityResources).toHaveBeenCalledWith(FLAGSHIP_SLUG, [
      "resource-2",
      "resource-1",
    ]);
  });

  it("reads and saves the support section through the endpoint", async () => {
    vi.mocked(getCommunityGiving).mockResolvedValue(GIVING);
    vi.mocked(putCommunityGiving).mockResolvedValue(GIVING);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.readCommunityGiving(FLAGSHIP_SLUG)).resolves.toBe(
      GIVING,
    );
    expect(source.communityGivingSnapshot(FLAGSHIP_SLUG)).toBeUndefined();
    await expect(
      source.saveCommunityGiving(FLAGSHIP_SLUG, GIVING_BODY),
    ).resolves.toBe(GIVING);
    expect(putCommunityGiving).toHaveBeenCalledWith(FLAGSHIP_SLUG, GIVING_BODY);
  });

  it("unwraps the latest space request and passes the writes through", async () => {
    vi.mocked(getLatestSpaceRequest).mockResolvedValue({
      request: SPACE_REQUEST,
    });
    vi.mocked(createSpaceRequest).mockResolvedValue(SPACE_REQUEST);
    vi.mocked(withdrawSpaceRequest).mockResolvedValue({
      ...SPACE_REQUEST,
      status: "withdrawn",
    });
    const source = httpCommunityDetail(buildEnv());
    await expect(source.readLatestSpaceRequest(FLAGSHIP_SLUG)).resolves.toBe(
      SPACE_REQUEST,
    );
    await expect(
      source.createSpaceRequest(FLAGSHIP_SLUG, { note: "please" }),
    ).resolves.toBe(SPACE_REQUEST);
    expect(createSpaceRequest).toHaveBeenCalledWith(FLAGSHIP_SLUG, {
      note: "please",
    });
    await expect(
      source.withdrawSpaceRequest(FLAGSHIP_SLUG),
    ).resolves.toMatchObject({ status: "withdrawn" });
    expect(withdrawSpaceRequest).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });

  it("answers null when the community never asked for spaces", async () => {
    vi.mocked(getLatestSpaceRequest).mockResolvedValue({ request: null });
    const source = httpCommunityDetail(buildEnv());
    await expect(
      source.readLatestSpaceRequest(FLAGSHIP_SLUG),
    ).resolves.toBeNull();
  });

  it("reads the tag suggestion log from the endpoint", async () => {
    vi.mocked(getCommunityTagRequests).mockResolvedValue(TAG_REQUESTS);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.readCommunityTagRequests(FLAGSHIP_SLUG)).resolves.toBe(
      TAG_REQUESTS,
    );
    expect(getCommunityTagRequests).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });

  it("dismisses the checklist through the detail PATCH", async () => {
    vi.mocked(updateCommunity).mockResolvedValue(SPACE_DETAIL);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.dismissSetupChecklist(FLAGSHIP_SLUG)).resolves.toBe(
      SPACE_DETAIL,
    );
    expect(updateCommunity).toHaveBeenCalledWith(FLAGSHIP_SLUG, {
      setupChecklistDismissed: true,
    });
  });

  it("founds a space through the subcommunities endpoint", async () => {
    vi.mocked(createSubcommunity).mockResolvedValue(SPACE_DETAIL);
    const source = httpCommunityDetail(buildEnv());
    await expect(
      source.createSubcommunity(FLAGSHIP_SLUG, SUBCOMMUNITY_BODY),
    ).resolves.toBe(SPACE_DETAIL);
    expect(createSubcommunity).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      SUBCOMMUNITY_BODY,
    );
  });
});

describe("demoCommunityDetail edit form tier", () => {
  it("gives the edit form the tier the directory's accessTierOf gives, living entry first", () => {
    // The registry card asks people to request a place; the living fixture is
    // public, so the two sources differ and the living entry has to win.
    const registryTierSlug = "rainbow-arts";
    const env = buildEnv();
    const directory = demoCommunityDirectory(env);
    const registryCard = directory
      .allCommunities()
      .find((candidate) => candidate.slug === registryTierSlug);
    const living = getLiving(registryTierSlug);

    const result = demoCommunityDetail(env).communitySnapshot(registryTierSlug);

    expect(registryCard?.accessTier).not.toBe(living?.accessTier);
    expect(result?.editable?.accessTier).toBe(
      directory.accessTierOf(registryCard ?? {}, living),
    );
    expect(result?.editable?.accessTier).toBe(living?.accessTier);
  });

  it("gives a founded private community's edit form the private tier", () => {
    resetCreatedCommunities();
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Private Readers",
        handle: "private-readers",
        accessTier: "private",
      },
      "me",
    );
    const env = buildEnv({ created: [record] });

    const result = demoCommunityDetail(env).communitySnapshot(record.slug);

    expect(result?.editable?.accessTier).toBe("private");
  });
});

describe("demoCommunityDetail reads", () => {
  it("answers the neutral pause facts with no request", async () => {
    const source = demoCommunityDetail(buildEnv());
    expect(source.communityFreezeDetailSnapshot(FLAGSHIP_SLUG)).toBe(
      NO_FREEZE_DETAIL,
    );
    await expect(source.readCommunityFreezeDetail(FLAGSHIP_SLUG)).resolves.toBe(
      NO_FREEZE_DETAIL,
    );
    expect(apiGet).not.toHaveBeenCalled();
  });

  it("derives the flagship's insights from its fixtures, the same object each time", async () => {
    const living = getLiving(FLAGSHIP_SLUG)!;
    const newlyJoined = living.moments.filter(
      (moment) => moment.kind === "joined",
    ).length;
    const source = demoCommunityDetail(buildEnv());
    const insights = source.communityInsightsSnapshot(FLAGSHIP_SLUG)!;
    expect(insights).toMatchObject({
      memberCount: living.stats.members,
      newMembersThisWeek: newlyJoined,
      newMembersThisMonth: newlyJoined,
      postCount: living.pinned.length + living.pulse.length,
      postsThisWeek: living.stats.postsThisWeek,
      activeMemberCount7d: living.stats.activeThisWeek,
    });
    expect(insights.newMembersByWeek).toHaveLength(INSIGHTS_TREND_WEEKS);
    expect(insights.postsByWeek).toHaveLength(INSIGHTS_TREND_WEEKS);
    expect(source.communityInsightsSnapshot(FLAGSHIP_SLUG)).toBe(insights);
    await expect(source.readCommunityInsights(FLAGSHIP_SLUG)).resolves.toBe(
      insights,
    );
    expect(getCommunityInsightsWithTrend).not.toHaveBeenCalled();
  });

  it("answers all zero insights with flat series for a community with no fixtures", () => {
    const source = demoCommunityDetail(buildEnv());
    const insights = source.communityInsightsSnapshot(UNKNOWN_SLUG)!;
    expect(insights).toMatchObject({
      memberCount: 0,
      newMembersThisWeek: 0,
      newMembersThisMonth: 0,
      postCount: 0,
      postsThisWeek: 0,
      activeMemberCount7d: 0,
    });
    const isFlat = insights.newMembersByWeek.every(
      (point) => point.count === 0,
    );
    expect(isFlat).toBe(true);
    expect(insights.postsByWeek).toHaveLength(INSIGHTS_TREND_WEEKS);
  });

  it("answers the default preferences and resolves the writes with no request", async () => {
    const source = demoCommunityDetail(buildEnv());
    const preferences = source.communityPreferencesSnapshot(FLAGSHIP_SLUG)!;
    expect(preferences).toMatchObject({
      notificationLevel: DEFAULT_NOTIFICATION_LEVEL,
      welcomeMessage: null,
      shouldShowWelcome: false,
      rulesVersion: 1,
      shouldReacceptRules: false,
    });
    expect(source.communityPreferencesSnapshot(FLAGSHIP_SLUG)).toBe(
      preferences,
    );
    await expect(
      source.setCommunityNotificationLevel(FLAGSHIP_SLUG, "muted"),
    ).resolves.toBeUndefined();
    await expect(
      source.markCommunityWelcomeSeen(FLAGSHIP_SLUG),
    ).resolves.toBeUndefined();
    await expect(
      source.acceptCommunityRules(FLAGSHIP_SLUG, 2),
    ).resolves.toBeUndefined();
    expect(getCommunityPreferences).not.toHaveBeenCalled();
    expect(setCommunityNotificationLevel).not.toHaveBeenCalled();
    expect(markCommunityWelcomeSeen).not.toHaveBeenCalled();
    expect(acceptCommunityRules).not.toHaveBeenCalled();
  });

  it("answers the flagship's fixture shelf with no ceiling and an empty one elsewhere", async () => {
    const source = demoCommunityDetail(buildEnv());
    const shelf = source.communityResourcesSnapshot(FLAGSHIP_SLUG)!;
    expect(shelf).toEqual({
      resources: getLiving(FLAGSHIP_SLUG)?.resources ?? [],
      maxResources: null,
    });
    expect(source.communityResourcesSnapshot(FLAGSHIP_SLUG)).toBe(shelf);
    expect(source.communityResourcesSnapshot(UNKNOWN_SLUG)).toEqual({
      resources: [],
      maxResources: null,
    });
    await expect(
      source.createCommunityResource(FLAGSHIP_SLUG, {
        title: "Guide",
        url: "https://example.org",
        kind: "link",
      }),
    ).resolves.toBeUndefined();
    await expect(
      source.updateCommunityResource(FLAGSHIP_SLUG, "resource-1", {}),
    ).resolves.toBeUndefined();
    await expect(
      source.deleteCommunityResource(FLAGSHIP_SLUG, "resource-1"),
    ).resolves.toBeUndefined();
    await expect(
      source.reorderCommunityResources(FLAGSHIP_SLUG, []),
    ).resolves.toBeUndefined();
    expect(getCommunityResources).not.toHaveBeenCalled();
    expect(createCommunityResource).not.toHaveBeenCalled();
    expect(updateCommunityResource).not.toHaveBeenCalled();
    expect(deleteCommunityResource).not.toHaveBeenCalled();
    expect(reorderCommunityResources).not.toHaveBeenCalled();
  });
});

describe("demoCommunityDetail session writes", () => {
  it("answers the saved support section, then the seeded fixture, then null", () => {
    const source = demoCommunityDetail(
      buildEnv({ edits: buildEditsStub({ "saved-community": GIVING }) }),
    );
    expect(source.communityGivingSnapshot("saved-community")).toBe(GIVING);
    expect(source.communityGivingSnapshot(FLAGSHIP_SLUG)).toBe(
      DEMO_COMMUNITY_GIVING[FLAGSHIP_SLUG],
    );
    expect(source.communityGivingSnapshot(UNKNOWN_SLUG)).toBeNull();
    expect(source.communityGivingSnapshot(undefined)).toBeNull();
    expect(getCommunityGiving).not.toHaveBeenCalled();
  });

  it("keeps a saved support section in the session edits store", async () => {
    const edits = buildEditsStub();
    const source = demoCommunityDetail(buildEnv({ edits }));
    const saved = await source.saveCommunityGiving(FLAGSHIP_SLUG, GIVING_BODY);
    expect(saved).toMatchObject({
      intro: GIVING_BODY.intro,
      methods: [
        {
          id: "demo-giving-saved-0",
          kind: "mbway",
          value: "912345678",
          position: 0,
        },
      ],
    });
    expect(saved.updatedAt).not.toBeNull();
    expect(edits.applyGivingOverride).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      saved,
    );
    expect(putCommunityGiving).not.toHaveBeenCalled();
  });

  it("names the missing edits provider when the support section has no store", async () => {
    const source = demoCommunityDetail(buildEnv());
    expect(() => source.communityGivingSnapshot(FLAGSHIP_SLUG)).toThrow(
      /CommunityEditsProvider/,
    );
    await expect(
      source.saveCommunityGiving(FLAGSHIP_SLUG, GIVING_BODY),
    ).rejects.toThrow(/CommunityEditsProvider/);
  });

  it("keeps a filed space request until reload and marks it withdrawn", async () => {
    vi.useFakeTimers();
    const slug = "demo-space-request-community";
    const source = demoCommunityDetail(buildEnv());
    await expect(source.readLatestSpaceRequest(slug)).resolves.toBeNull();

    const created = source.createSpaceRequest(slug, { note: "please" });
    await vi.advanceTimersByTimeAsync(400);
    const request = await created;
    expect(request).toMatchObject({
      status: "open",
      note: "please",
      decidedAt: null,
      declineReason: null,
      requestedBy: null,
    });
    // A rebuilt adapter still finds the request filed this session.
    await expect(
      demoCommunityDetail(buildEnv()).readLatestSpaceRequest(slug),
    ).resolves.toBe(request);

    const withdrawn = source.withdrawSpaceRequest(slug);
    await vi.advanceTimersByTimeAsync(400);
    const withdrawnRequest = await withdrawn;
    expect(withdrawnRequest).toMatchObject({
      id: request.id,
      status: "withdrawn",
    });
    expect(withdrawnRequest?.decidedAt).not.toBeNull();
    await expect(source.readLatestSpaceRequest(slug)).resolves.toBe(
      withdrawnRequest,
    );
    expect(createSpaceRequest).not.toHaveBeenCalled();
    expect(withdrawSpaceRequest).not.toHaveBeenCalled();
  });

  it("answers null when withdrawing with nothing filed", async () => {
    vi.useFakeTimers();
    const source = demoCommunityDetail(buildEnv());
    const withdrawn = source.withdrawSpaceRequest("demo-never-asked");
    await vi.advanceTimersByTimeAsync(400);
    await expect(withdrawn).resolves.toBeNull();
  });

  it("answers an empty tag suggestion log with no request", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(
      source.readCommunityTagRequests(FLAGSHIP_SLUG),
    ).resolves.toEqual({ items: [] });
    expect(getCommunityTagRequests).not.toHaveBeenCalled();
  });

  it("dismisses the checklist in the session edits store and answers null", async () => {
    const edits = buildEditsStub();
    const source = demoCommunityDetail(buildEnv({ edits }));
    await expect(
      source.dismissSetupChecklist(FLAGSHIP_SLUG),
    ).resolves.toBeNull();
    expect(edits.applyOverride).toHaveBeenCalledWith(FLAGSHIP_SLUG, {
      setupChecklistDismissed: true,
    });
    expect(updateCommunity).not.toHaveBeenCalled();
  });

  it("names the missing edits provider when dismissing with no store", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(source.dismissSetupChecklist(FLAGSHIP_SLUG)).rejects.toThrow(
      /CommunityEditsProvider/,
    );
  });

  it("founds a space in the fixtures and makes the founder its owner", async () => {
    const membership = buildMembershipStub();
    const source = demoCommunityDetail(
      buildEnv({ membership, edits: buildEditsStub() }),
    );
    const detail = await source.createSubcommunity(
      FLAGSHIP_SLUG,
      SUBCOMMUNITY_BODY,
    );
    expect(detail).toMatchObject({
      slug: SUBCOMMUNITY_BODY.handle,
      name: SUBCOMMUNITY_BODY.name,
      ref: "QP-C-DEMO",
      memberCount: 1,
      myRole: "owner",
      isRosterMember: true,
      parent: { slug: FLAGSHIP_SLUG, isMember: true },
    });
    expect(membership.createOwned).toHaveBeenCalledWith(
      SUBCOMMUNITY_BODY.handle,
    );
    expect(
      DEMO_SPACES_BY_PARENT[FLAGSHIP_SLUG]?.some(
        (space) => space.slug === SUBCOMMUNITY_BODY.handle,
      ),
    ).toBe(true);
    expect(createSubcommunity).not.toHaveBeenCalled();
  });

  it("names the missing membership provider when founding a space with no store", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(
      source.createSubcommunity(FLAGSHIP_SLUG, SUBCOMMUNITY_BODY),
    ).rejects.toThrow(/CommunityMembershipProvider/);
  });
});

const CREATE_COMMUNITY_BODY: CreateCommunityDto = {
  name: "Queer Climbers",
  purpose: "Climbing together on weekends",
  type: "sports",
  whoFor: "Anyone who wants to learn to climb",
  accessTier: "public",
  rosterVisible: true,
  features: ["discussion"],
  rules: ["Check your partner's knot"],
  tagline: "Up the wall together",
  handle: "queer-climbers",
};

const UPDATE_COMMUNITY_BODY: UpdateCommunityDto = {
  tagline: "Faster on Sundays",
};

const TAG_SUGGESTION: SuggestCommunityTagDto = {
  label: "trail running",
  note: "Half our runs are off road",
};

describe("httpCommunityDetail community writes", () => {
  it("founds a community through POST /communities and answers its detail", async () => {
    vi.mocked(createCommunity).mockResolvedValue(SPACE_DETAIL);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.createCommunity(CREATE_COMMUNITY_BODY)).resolves.toBe(
      SPACE_DETAIL,
    );
    expect(createCommunity).toHaveBeenCalledWith(CREATE_COMMUNITY_BODY);
  });

  it("edits the community through the detail PATCH and answers the detail", async () => {
    vi.mocked(updateCommunity).mockResolvedValue(SPACE_DETAIL);
    const source = httpCommunityDetail(buildEnv());
    await expect(
      source.updateCommunity(FLAGSHIP_SLUG, UPDATE_COMMUNITY_BODY),
    ).resolves.toBe(SPACE_DETAIL);
    expect(updateCommunity).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      UPDATE_COMMUNITY_BODY,
    );
  });

  it("archives, unfreezes and freezes through their endpoints", async () => {
    vi.mocked(archiveCommunity).mockResolvedValue(SPACE_DETAIL);
    vi.mocked(unfreezeCommunity).mockResolvedValue(SPACE_DETAIL);
    vi.mocked(freezeCommunity).mockResolvedValue(SPACE_DETAIL);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.archiveCommunity(FLAGSHIP_SLUG)).resolves.toBe(
      SPACE_DETAIL,
    );
    await expect(source.unfreezeCommunity(FLAGSHIP_SLUG)).resolves.toBe(
      SPACE_DETAIL,
    );
    await expect(source.freezeCommunity(FLAGSHIP_SLUG)).resolves.toBe(
      SPACE_DETAIL,
    );
    expect(archiveCommunity).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    expect(unfreezeCommunity).toHaveBeenCalledWith(FLAGSHIP_SLUG);
    expect(freezeCommunity).toHaveBeenCalledWith(FLAGSHIP_SLUG);
  });

  it("sends a tag suggestion and resolves with nothing", async () => {
    vi.mocked(suggestCommunityTag).mockResolvedValue(undefined);
    const source = httpCommunityDetail(buildEnv());
    await expect(
      source.suggestCommunityTag(FLAGSHIP_SLUG, TAG_SUGGESTION),
    ).resolves.toBeUndefined();
    expect(suggestCommunityTag).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      TAG_SUGGESTION,
    );
  });

  it("answers a handle as taken only when the community read succeeds", async () => {
    const source = httpCommunityDetail(buildEnv());
    vi.mocked(getCommunity).mockResolvedValueOnce(SPACE_DETAIL);
    await expect(source.readHandleTaken("sunday-swim")).resolves.toBe(true);
    expect(getCommunity).toHaveBeenCalledWith("sunday-swim");

    // A 404 can hide a private community and a 500 says nothing, so both
    // leave the handle unclaimed.
    vi.mocked(getCommunity).mockRejectedValueOnce(new ApiError(404, "x"));
    await expect(source.readHandleTaken("sunday-swim")).resolves.toBe(false);
    vi.mocked(getCommunity).mockRejectedValueOnce(new ApiError(500, "x"));
    await expect(source.readHandleTaken("sunday-swim")).resolves.toBe(false);
  });

  it("rejects with the server's error when a write fails", async () => {
    const failure = new Error("COMMUNITY_FROZEN");
    vi.mocked(freezeCommunity).mockRejectedValue(failure);
    const source = httpCommunityDetail(buildEnv());
    await expect(source.freezeCommunity(FLAGSHIP_SLUG)).rejects.toBe(failure);
  });
});

describe("demoCommunityDetail community writes", () => {
  it("answers null for a founded community with no request", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(
      source.createCommunity(CREATE_COMMUNITY_BODY),
    ).resolves.toBeNull();
    expect(createCommunity).not.toHaveBeenCalled();
  });

  it("never probes a handle and answers it as free", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(source.readHandleTaken("sunday-swim")).resolves.toBe(false);
    expect(getCommunity).not.toHaveBeenCalled();
  });

  it("keeps an edit in the session edits store at call time and answers null", async () => {
    const edits = buildEditsStub();
    const source = demoCommunityDetail(buildEnv({ edits }));
    const pendingUpdate = source.updateCommunity(
      FLAGSHIP_SLUG,
      UPDATE_COMMUNITY_BODY,
    );
    // The override lands before the promise settles, as the old write did.
    expect(edits.applyOverride).toHaveBeenCalledWith(
      FLAGSHIP_SLUG,
      UPDATE_COMMUNITY_BODY,
    );
    await expect(pendingUpdate).resolves.toBeNull();
    expect(updateCommunity).not.toHaveBeenCalled();
  });

  it("names the missing edits provider when editing with no store", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(
      source.updateCommunity(FLAGSHIP_SLUG, UPDATE_COMMUNITY_BODY),
    ).rejects.toThrow(/CommunityEditsProvider/);
  });

  it("answers null for archive, unfreeze and freeze with no request", async () => {
    const source = demoCommunityDetail(buildEnv());
    await expect(source.archiveCommunity(FLAGSHIP_SLUG)).resolves.toBeNull();
    await expect(source.unfreezeCommunity(FLAGSHIP_SLUG)).resolves.toBeNull();
    await expect(source.freezeCommunity(FLAGSHIP_SLUG)).resolves.toBeNull();
    expect(archiveCommunity).not.toHaveBeenCalled();
    expect(unfreezeCommunity).not.toHaveBeenCalled();
    expect(freezeCommunity).not.toHaveBeenCalled();
  });

  it("waits a short beat on a tag suggestion and resolves with no request", async () => {
    vi.useFakeTimers();
    const source = demoCommunityDetail(buildEnv());
    let isSettled = false;
    const pendingSuggestion = source
      .suggestCommunityTag(FLAGSHIP_SLUG, TAG_SUGGESTION)
      .then(() => {
        isSettled = true;
      });
    await vi.advanceTimersByTimeAsync(399);
    expect(isSettled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await pendingSuggestion;
    expect(isSettled).toBe(true);
    expect(suggestCommunityTag).not.toHaveBeenCalled();
  });
});
