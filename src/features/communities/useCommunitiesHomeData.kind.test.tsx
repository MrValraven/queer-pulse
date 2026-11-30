import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CommunityDigestEntryDTO } from "./api/myCommunityDigest.api";
import type { Membership } from "./membership.types";
import { useCommunitiesHomeData } from "./useCommunitiesHomeData";

const mockMemberships = vi.hoisted(
  (): { current: Record<string, Membership> } => ({ current: {} }),
);
const mockDigestEntries = vi.hoisted(() => ({
  current: [] as CommunityDigestEntryDTO[],
}));
const mockDigestEnabled = vi.hoisted(() => ({
  current: undefined as boolean | undefined,
}));

vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("./api/useMyCommunities", () => ({
  useMyCommunities: () => mockMemberships.current,
  useMyCommunitiesResolving: () => false,
}));
vi.mock("./api/useMyCommunityDigest", () => ({
  useMyCommunityDigest: (options: { enabled?: boolean }) => {
    mockDigestEnabled.current = options.enabled;
    return {
      communities: mockDigestEntries.current,
      isLoading: false,
      isError: false,
      error: null,
      refetch: () => {},
    };
  },
}));
vi.mock("./useAllCommunities", () => ({ useAllCommunities: () => [] }));

function digestEntry(
  overrides: Partial<CommunityDigestEntryDTO>,
): CommunityDigestEntryDTO {
  return {
    slug: "night-owls",
    name: "Night Owls",
    avatarImageUrl: null,
    myRole: "member",
    notificationLevel: "all",
    newPostCount: 0,
    newMemberCount: 0,
    upcomingGatheringCount: 0,
    pendingJoinRequestCount: 0,
    openReportCount: 0,
    excerpts: [],
    ...overrides,
  };
}

describe("useCommunitiesHomeData kinds", () => {
  beforeEach(() => {
    mockDigestEnabled.current = undefined;
    mockMemberships.current = {
      "night-owls": {
        role: "member",
        joinedAt: "",
        name: "Night Owls",
        kind: "community",
      },
      "sapphic-readers": {
        role: "owner",
        joinedAt: "",
        name: "Sapphic Readers",
        kind: "book_club",
      },
    };
    mockDigestEntries.current = [
      digestEntry({ kind: "community", newPostCount: 3 }),
      digestEntry({
        slug: "sapphic-readers",
        name: "Sapphic Readers",
        kind: "book_club",
        myRole: "owner",
        newPostCount: 5,
        pendingJoinRequestCount: 2,
      }),
    ];
  });

  it("leaves book clubs out of the band and the digest", () => {
    const { result } = renderHook(() => useCommunitiesHomeData());
    expect(result.current.live?.digest?.posts).toBe(3);
    expect(result.current.myCommunities.map((entry) => entry.slug)).toEqual([
      "night-owls",
    ]);
  });

  it("keeps a book club's to-dos", () => {
    const { result } = renderHook(() => useCommunitiesHomeData());
    expect(result.current.live?.todos).toEqual([
      expect.objectContaining({
        slug: "sapphic-readers",
        kind: "book_club",
        requests: 2,
      }),
    ]);
    expect(result.current.live?.isModeratorSomewhere).toBe(true);
  });

  it("asks for the digest when a member belongs only to book clubs", () => {
    mockMemberships.current = {
      "sapphic-readers": mockMemberships.current["sapphic-readers"]!,
    };
    // What the server returns for a member of book clubs only.
    mockDigestEntries.current = [mockDigestEntries.current[1]!];
    const { result } = renderHook(() => useCommunitiesHomeData());
    expect(mockDigestEnabled.current).toBe(true);
    expect(result.current.myCommunities).toEqual([]);
    expect(result.current.live?.digest).toBeNull();
  });
});
