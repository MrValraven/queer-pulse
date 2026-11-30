import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import { TestProviders } from "../../test/TestProviders";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../communities/startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../communities/startCommunity/useCommunityForm";
import { useMyBookClubs } from "./useMyBookClubs";

/**
 * `modeState.isDemoModeOn` flips the mocked `useDemoMode` per suite, and
 * `getMyCommunities` is mocked so the live suite never reaches the network.
 */

const modeState = vi.hoisted(() => ({ isDemoModeOn: true }));
const getMyCommunitiesMock = vi.hoisted(() => vi.fn());

vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useDemoMode: () => ({
    demoMode: modeState.isDemoModeOn,
    setDemoMode: vi.fn(),
  }),
}));
vi.mock("../communities/api/communities.api", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getMyCommunities: getMyCommunitiesMock,
}));

const wrapper = TestProviders;

describe("useMyBookClubs", () => {
  beforeEach(() => {
    resetCreatedCommunities();
    getMyCommunitiesMock.mockReset();
  });

  it("keeps only book club memberships live", async () => {
    modeState.isDemoModeOn = false;
    getMyCommunitiesMock.mockResolvedValue([
      {
        slug: "lisbon-runners",
        name: "Lisbon Runners",
        role: "member",
        joinedAt: "2026-01-01T00:00:00.000Z",
        kind: "community",
      },
      {
        slug: "sapphic-readers",
        name: "Sapphic Readers",
        role: "member",
        joinedAt: "2026-01-01T00:00:00.000Z",
        kind: "book_club",
      },
    ]);
    const { result } = renderHook(() => useMyBookClubs(), { wrapper });

    await waitFor(() => expect(result.current.isResolving).toBe(false));
    await waitFor(() =>
      expect(result.current.bookClubs).toEqual([
        { slug: "sapphic-readers", name: "Sapphic Readers" },
      ]),
    );
  });

  it("finds a demo book club created this session", async () => {
    modeState.isDemoModeOn = true;
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Lisbon Readers",
        handle: "lisbon-readers",
      },
      "me",
      "book_club",
    );
    const { result } = renderHook(
      () => ({
        membership: useCommunityMembership(),
        mine: useMyBookClubs(),
      }),
      { wrapper },
    );
    // The book club form's demo branch founds the club as its owner.
    act(() => {
      result.current.membership.createOwned(record.slug);
    });

    await waitFor(() =>
      expect(result.current.mine.bookClubs).toEqual([
        { slug: record.slug, name: "Lisbon Readers" },
      ]),
    );
    expect(result.current.mine.isResolving).toBe(false);
  });
});
