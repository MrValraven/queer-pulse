import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type {
  CommunitiesPage,
  CommunityCardDTO,
} from "../../communities/api/communities.api";
import { useBookClubs } from "./useBookClubs";

/**
 * Live mode only: demo never calls the listing. `useDemoMode` is mocked to
 * live and `getCommunities` is mocked so the suite never reaches the network.
 */

const getCommunitiesMock = vi.hoisted(() => vi.fn());

vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useDemoMode: () => ({ demoMode: false, setDemoMode: vi.fn() }),
}));
vi.mock("../../communities/api/communities.api", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getCommunities: getCommunitiesMock,
}));

function bookClubCard(index: number): CommunityCardDTO {
  return {
    slug: `club-${index}`,
    name: `Club ${index}`,
    type: "social",
    tagline: "We read together",
    accessTier: "request",
    ref: `QP-C-${index}`,
    memberCount: 4,
    activeThisWeek: 0,
    postsThisWeek: 0,
    myRole: null,
    coverImageUrl: null,
    kind: "book_club",
  };
}

function pageOf(
  firstIndex: number,
  rowCount: number,
  page: number,
  total: number,
): CommunitiesPage {
  return {
    items: Array.from({ length: rowCount }, (_, offset) =>
      bookClubCard(firstIndex + offset),
    ),
    total,
    page,
    pageSize: 20,
  };
}

const wrapper = TestProviders;

describe("useBookClubs (live)", () => {
  beforeEach(() => {
    getCommunitiesMock.mockReset();
  });

  it("asks the listing for book clubs only", async () => {
    getCommunitiesMock.mockResolvedValue(pageOf(0, 2, 1, 2));
    const { result } = renderHook(() => useBookClubs("all"), { wrapper });

    await waitFor(() => expect(result.current.items).toHaveLength(2));
    expect(getCommunitiesMock).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "book_club", sort: "newest", page: 1 }),
    );
    // The "all" chip narrows nothing, so no tag rides along.
    expect(getCommunitiesMock.mock.calls[0]?.[0]).not.toHaveProperty("tags");
  });

  it("maps the format chip to its tag", async () => {
    getCommunitiesMock.mockResolvedValue(pageOf(0, 1, 1, 1));
    const { result } = renderHook(() => useBookClubs("online"), { wrapper });

    await waitFor(() => expect(result.current.items).toHaveLength(1));
    expect(getCommunitiesMock).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "book_club", tags: ["virtual-online"] }),
    );
  });

  it("pages to the server total", async () => {
    getCommunitiesMock
      .mockResolvedValueOnce(pageOf(0, 20, 1, 25))
      .mockResolvedValueOnce(pageOf(20, 5, 2, 25));
    const { result } = renderHook(() => useBookClubs("all"), { wrapper });

    await waitFor(() => expect(result.current.items).toHaveLength(20));
    expect(result.current.total).toBe(25);
    expect(result.current.hasNextPage).toBe(true);

    act(() => {
      result.current.fetchNextPage();
    });

    await waitFor(() => expect(result.current.items).toHaveLength(25));
    expect(getCommunitiesMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
    );
    expect(result.current.hasNextPage).toBe(false);
  });
});
