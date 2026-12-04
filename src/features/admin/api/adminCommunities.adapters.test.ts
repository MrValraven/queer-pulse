import { beforeAll, describe, expect, it } from "vitest";
import {
  cardDtoToCommunity,
  detailDtoToCommunity,
} from "./adminCommunities.adapters";
import { catalogs, loadNamespace } from "../../../shared/i18n/catalogs";
import { createFormatters } from "../../../shared/i18n/format";
import type { Catalog, TFunction } from "../../../shared/i18n/types";
import type {
  AdminCommunityCardDTO,
  AdminCommunityDetailDTO,
  AdminCommunityModeratorDTO,
  AdminCommunityQueueItemDTO,
} from "./adminCommunities.api";

/**
 * A minimal `translate` over the real `en` catalog — asserts against the
 * shipped copy rather than a fixture, so a key that goes missing fails here
 * too. Mirrors `src/features/economy/api/jobs.adapters.test.ts`'s `t`, just
 * renamed (this task's binding constraint bans single-letter identifiers).
 */
// `admin` and `safety` are both lazily loaded; `beforeAll` swaps in the real
// catalogs (empty placeholders are present until their chunks resolve).
// `safety` is needed because the queue adapter resolves a report's reason
// through `REASON_LABEL_KEYS` (`safety:reason.*`), not a baked English table.
const loadedCatalogs: Partial<Record<"admin" | "safety", Catalog>> = {
  admin: catalogs.en.admin,
  safety: catalogs.en.safety,
};
beforeAll(async () => {
  loadedCatalogs.admin = await loadNamespace("en", "admin");
  loadedCatalogs.safety = await loadNamespace("en", "safety");
});

const translate: TFunction = (key, options) => {
  const [namespace, path] = key.split(":");
  const catalog =
    namespace === "safety" ? loadedCatalogs.safety : loadedCatalogs.admin;
  const value = catalog?.[path ?? ""] ?? key;
  return Object.entries(options ?? {}).reduce(
    (accumulated, [token, tokenValue]) =>
      accumulated.replace(`{${token}}`, String(tokenValue)),
    value,
  );
};

/** Mirrors `jobs.adapters.test.ts`'s `fmt` — an EN formatter, so the existing
 *  assertions ("3,180", "Mar 2023") stay exact. */
const fmt = createFormatters("en");

const baseCardDto: AdminCommunityCardDTO = {
  slug: "trans-friends",
  name: "Trans & Friends",
  initials: "TR",
  tone: "jade",
  tag: "Peer support · private",
  memberCount: 1204,
  activityLabel: "High",
  activePercentage: 68,
  openReportCount: 1,
  healthScore: 94,
  healthBreakdown: {
    memberActivity: 91,
    reportResolution: 100,
    memberSentiment: null,
    safetyLoad: 90,
  },
  activitySparkline: [5, 6, 5, 7, 6, 8, 7, 9],
  needsSupport: false,
};

const baseModeratorDto: AdminCommunityModeratorDTO = {
  userId: "00000000-0000-0000-0000-0000000000a1",
  slug: "ines-martins",
  name: "Inês Martins",
  initials: "IM",
  avatarUrl: null,
  role: "owner",
  joinedAt: "2023-03-15T00:00:00.000Z",
};

const baseQueueItemDto: AdminCommunityQueueItemDTO = {
  id: "queue-item-1",
  severity: "high",
  reasonCode: "harassment",
  detail: "Repeated unwanted DMs after being asked to stop",
  status: "open",
  overdue: true,
  createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
};

const baseDetailDto: AdminCommunityDetailDTO = {
  ...baseCardDto,
  description:
    "A peer-support and friendship space for trans, non-binary and questioning members.",
  foundedAt: "2023-03-15T00:00:00.000Z",
  visibility: "private",
  requiresSecondVouch: true,
  autoFreezeOnReports: false,
  isFeatured: false,
  frozen: false,
  archived: false,
  resolvedPercentage: 100,
  moderators: [baseModeratorDto],
  scopedQueue: [baseQueueItemDto],
  truncated: false,
};

describe("cardDtoToCommunity", () => {
  it("formats the member count with thousands separators", () => {
    const community = cardDtoToCommunity(
      { ...baseCardDto, memberCount: 3180 },
      translate,
      fmt,
    );
    expect(community.members).toBe("3,180");
  });

  it("passes the health score and breakdown through positionally as breakdown", () => {
    const community = cardDtoToCommunity(
      {
        ...baseCardDto,
        healthScore: 88,
        healthBreakdown: {
          memberActivity: 82,
          reportResolution: 96,
          memberSentiment: null,
          safetyLoad: 84,
        },
      },
      translate,
      fmt,
    );
    expect(community.health).toBe(88);
    expect(community.breakdown).toEqual([82, 96, null, 84]);
  });

  it("carries a null sentiment through to breakdown[2] rather than defaulting it to 0", () => {
    const community = cardDtoToCommunity(baseCardDto, translate, fmt);
    expect(community.breakdown[2]).toBeNull();
  });

  it("substitutes an eight-zero sparkline when the API returns an empty one", () => {
    const community = cardDtoToCommunity(
      { ...baseCardDto, activitySparkline: [] },
      translate,
      fmt,
    );
    expect(community.spark).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("substitutes an eight-zero sparkline when the API returns a single point (would otherwise divide by zero)", () => {
    const community = cardDtoToCommunity(
      { ...baseCardDto, activitySparkline: [7] },
      translate,
      fmt,
    );
    expect(community.spark).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("marks a community needing support so the card shows the warning", () => {
    const community = cardDtoToCommunity(
      { ...baseCardDto, needsSupport: true },
      translate,
      fmt,
    );
    expect(community.support).toBe(true);
  });

  it("defaults mods and queue to empty arrays on the card path", () => {
    const community = cardDtoToCommunity(baseCardDto, translate, fmt);
    expect(community.moderators).toEqual([]);
    expect(community.queue).toEqual([]);
  });
});

describe("detailDtoToCommunity", () => {
  it("formats foundedAt as a month and year", () => {
    const community = detailDtoToCommunity(baseDetailDto, translate, fmt);
    expect(community.founded).toBe("Mar 2023");
  });

  it("maps moderators onto the Moderator view shape", () => {
    const community = detailDtoToCommunity(
      {
        ...baseDetailDto,
        moderators: [
          baseModeratorDto,
          {
            userId: "00000000-0000-0000-0000-0000000000a2",
            slug: "sofia-almeida",
            name: "Sofia Almeida",
            initials: "SA",
            avatarUrl: null,
            role: "mod",
            joinedAt: "2024-06-01T00:00:00.000Z",
          },
        ],
      },
      translate,
      fmt,
    );
    expect(community.moderators).toHaveLength(2);
    const founder = community.moderators[0];
    expect(founder).toMatchObject({
      initials: "IM",
      name: "Inês Martins",
      pronouns: "",
      role: "Founded the community",
      memberId: "00000000-0000-0000-0000-0000000000a1",
      isOwner: true,
    });
    expect(typeof founder?.tone).toBe("string");
    expect(community.moderators[1]?.role).toBe("Moderator since Jun 2024");
    expect(community.moderators[1]?.memberId).toBe(
      "00000000-0000-0000-0000-0000000000a2",
    );
    expect(community.moderators[1]?.isOwner).toBe(false);
  });

  it("maps a co_owner moderator entry onto a co-owner seat", () => {
    const community = detailDtoToCommunity(
      {
        ...baseDetailDto,
        moderators: [
          {
            ...baseModeratorDto,
            userId: "00000000-0000-0000-0000-0000000000a3",
            slug: "mara-costa",
            name: "Mara Costa",
            initials: "MC",
            role: "co_owner",
            joinedAt: "2024-06-01T00:00:00.000Z",
          },
        ],
      },
      translate,
      fmt,
    );
    expect(community.moderators[0]).toMatchObject({
      role: "Co-owner since Jun 2024",
      isOwner: false,
      isCoOwner: true,
    });
  });

  it("maps the scoped queue onto the QueueItem view shape", () => {
    const community = detailDtoToCommunity(
      {
        ...baseDetailDto,
        scopedQueue: [
          {
            id: "queue-item-2",
            severity: "low",
            reasonCode: "spam",
            detail: null,
            status: "open",
            overdue: false,
            createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          },
        ],
      },
      translate,
      fmt,
    );
    expect(community.queue).toHaveLength(1);
    const queueItem = community.queue[0]!;
    expect(queueItem.severity).toBe("jade");
    expect(queueItem.categoryTone).toBe("jade");
    expect(queueItem.categoryLabel).toBe("Spam");
    // No `detail` text on this fixture, so the title falls back to the
    // reason's human label.
    expect(queueItem.title).toBe("Spam or self-promotion");
    expect(queueItem.meta).toBe("Open · 5 hours ago");
  });

  it("resolves an overdue queue item's status, SLA flag and age through the catalog", () => {
    const community = detailDtoToCommunity(baseDetailDto, translate, fmt);
    const queueItem = community.queue[0]!;
    expect(queueItem.severity).toBe("coral");
    expect(queueItem.title).toBe(
      "Repeated unwanted DMs after being asked to stop",
    );
    expect(queueItem.meta).toBe("Open · Overdue · 3 hours ago");
  });

  it("carries the detail endpoint's truncated flag through", () => {
    const untruncated = detailDtoToCommunity(baseDetailDto, translate, fmt);
    expect(untruncated.truncated).toBe(false);

    const truncated = detailDtoToCommunity(
      { ...baseDetailDto, truncated: true },
      translate,
      fmt,
    );
    expect(truncated.truncated).toBe(true);
  });

  // F7: an older backend that predates spaces omits allowsSubcommunities,
  // parent and subcommunities entirely (all three are optional on the DTO),
  // so the toggle/list they feed must safely default to "off".
  it("defaults allowsSubcommunities, parent and subcommunities when the DTO omits them", () => {
    const community = detailDtoToCommunity(baseDetailDto, translate, fmt);
    expect(community.allowsSubcommunities).toBe(false);
    expect(community.parent).toBeNull();
    expect(community.subcommunities).toEqual([]);
  });

  it("maps allowsSubcommunities, parent and subcommunities when the DTO carries them", () => {
    const community = detailDtoToCommunity(
      {
        ...baseDetailDto,
        allowsSubcommunities: true,
        parent: { slug: "trans-friends", name: "Trans & Friends" },
        subcommunities: [
          {
            slug: "trans-friends-parents",
            name: "Parents Circle",
            accessTier: "public",
            memberCount: 42,
          },
        ],
      },
      translate,
      fmt,
    );
    expect(community.allowsSubcommunities).toBe(true);
    expect(community.parent).toEqual({
      slug: "trans-friends",
      name: "Trans & Friends",
    });
    expect(community.subcommunities).toEqual([
      {
        slug: "trans-friends-parents",
        name: "Parents Circle",
        accessTier: "public",
        memberCount: 42,
      },
    ]);
  });
});
