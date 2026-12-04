import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunitySource } from "../../communities/api/communitySource";
import type { CommunityTierFields } from "../../communities/api/source/directory";
import type { MyCommunityOption } from "../../communities/api/useMyCommunityOptions";
import type { Community } from "../../homepage/data/types";
import { useComposeAudiences } from "./useComposeAudiences";

/**
 * The composer's audience rows read the member's private communities and
 * their roster size through the communities seam: the demo adapter declares
 * `hasDirectoryTierAndCount` and the rows carry both, the live adapter does
 * not and the directory is never read.
 */

interface SeamMocks {
  source: Pick<
    CommunitySource,
    "capabilities" | "allCommunities" | "accessTierOf"
  >;
  options: MyCommunityOption[];
}

const mocks: SeamMocks = vi.hoisted(() => ({
  source: undefined as never,
  options: [],
}));

vi.mock("../../communities/api/useCommunitySource", () => ({
  useCommunitySource: () => mocks.source,
}));
vi.mock("../../communities/api/useMyCommunityOptions", () => ({
  useMyCommunityOptions: () => mocks.options,
}));

function directoryCard(overrides: Partial<Community>): Community {
  return {
    href: "#",
    type: "social",
    typeLabel: "Social",
    name: "Card",
    description: "A card",
    count: "128 members",
    joinLabel: "Join",
    slug: "card",
    ...overrides,
  };
}

function buildSource(
  hasDirectoryTierAndCount: boolean,
  directory: Community[],
): SeamMocks["source"] {
  return {
    capabilities: {
      hasDirectoryTierAndCount,
    } as CommunitySource["capabilities"],
    allCommunities: vi.fn(() => directory),
    accessTierOf: vi.fn(
      (community: CommunityTierFields) =>
        community.accessTier ?? (community.privateBadge ? "private" : "public"),
    ),
  };
}

beforeEach(() => {
  mocks.options = [
    { slug: "coming-out", name: "Coming Out", kind: "community" },
    { slug: "queer-social", name: "Queer Social", kind: "community" },
    { slug: "trans-hub", name: "Trans Hub", kind: "community" },
  ];
});

describe("useComposeAudiences", () => {
  it("marks a private community and carries the count when the adapter has the directory", () => {
    mocks.source = buildSource(true, [
      directoryCard({
        slug: "coming-out",
        count: "Members only",
        privateBadge: true,
      }),
      directoryCard({
        slug: "queer-social",
        count: "340 members",
        accessTier: "public",
      }),
      directoryCard({
        slug: "trans-hub",
        count: "90 members",
        accessTier: "request",
      }),
    ]);

    const { result } = renderHook(() => useComposeAudiences());

    expect(result.current).toEqual([
      {
        slug: "coming-out",
        name: "Coming Out",
        kind: "community",
        isPrivate: true,
      },
      {
        slug: "queer-social",
        name: "Queer Social",
        kind: "community",
        isPrivate: false,
        memberCount: 340,
      },
      {
        slug: "trans-hub",
        name: "Trans Hub",
        kind: "community",
        isPrivate: false,
        memberCount: 90,
      },
    ]);
    expect(mocks.source.accessTierOf).toHaveBeenCalled();
  });

  it("does no directory lookup when the adapter has no directory", () => {
    mocks.source = buildSource(false, [
      directoryCard({ slug: "coming-out", accessTier: "private" }),
    ]);

    const { result } = renderHook(() => useComposeAudiences());

    expect(mocks.source.allCommunities).not.toHaveBeenCalled();
    expect(mocks.source.accessTierOf).not.toHaveBeenCalled();
    expect(result.current.map((audience) => audience.isPrivate)).toEqual([
      false,
      false,
      false,
    ]);
    expect(result.current.some((audience) => "memberCount" in audience)).toBe(
      false,
    );
  });
});
