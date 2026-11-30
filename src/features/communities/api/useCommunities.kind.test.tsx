import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCommunityMembership } from "../../../app/providers/useCommunityMembership";
import { TestProviders } from "../../../test/TestProviders";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../startCommunity/useCommunityForm";
import { useCommunities } from "./useCommunities";

/**
 * `useCommunities` mirrors the server's `kind=` filter in demo mode and hands
 * it to `getCommunities` in live mode. `isDemoModeOn` flips the mocked
 * `useDemoMode` per suite, and `getCommunities` is mocked so the live suite
 * never reaches the network.
 */

const modeState = vi.hoisted(() => ({ isDemoModeOn: true }));
const getCommunitiesMock = vi.hoisted(() => vi.fn());

vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useDemoMode: () => ({
    demoMode: modeState.isDemoModeOn,
    setDemoMode: vi.fn(),
  }),
}));
vi.mock("./communities.api", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getCommunities: getCommunitiesMock,
}));

const wrapper = TestProviders;

describe("useCommunities kind filter (demo)", () => {
  beforeEach(() => {
    modeState.isDemoModeOn = true;
    resetCreatedCommunities();
  });

  it("leaves demo book clubs out of the default list", async () => {
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Sapphic Readers",
        handle: "sapphic-readers",
      },
      "me",
      "book_club",
    );
    // The demo directory reads the founder's membership, so the hook founds
    // it the way the book club form's demo branch does. The unfiltered demo
    // directory reads the static registry, and "mine" reads every founded
    // row, so both scopes are checked.
    const { result } = renderHook(
      () => ({
        membership: useCommunityMembership(),
        defaultList: useCommunities({}),
        mineDefault: useCommunities({ filter: "mine" }),
        mineBookClubs: useCommunities({ filter: "mine", kind: "book_club" }),
        mineAny: useCommunities({ filter: "mine", kind: "any" }),
      }),
      { wrapper },
    );
    act(() => {
      result.current.membership.createOwned(record.slug);
    });

    const slugsOf = (items: { slug?: string }[]) =>
      items.map((community) => community.slug);
    await waitFor(() =>
      expect(slugsOf(result.current.mineBookClubs.items)).toContain(
        record.slug,
      ),
    );
    await waitFor(() =>
      expect(slugsOf(result.current.mineAny.items)).toContain(record.slug),
    );
    await waitFor(() =>
      expect(result.current.mineDefault.isLoading).toBe(false),
    );
    expect(slugsOf(result.current.mineDefault.items)).not.toContain(
      record.slug,
    );
    await waitFor(() =>
      expect(result.current.defaultList.isLoading).toBe(false),
    );
    expect(slugsOf(result.current.defaultList.items)).not.toContain(
      record.slug,
    );
    expect(
      result.current.mineBookClubs.items.every(
        (community) => community.kind === "book_club",
      ),
    ).toBe(true);
  });
});

describe("useCommunities kind filter (live)", () => {
  beforeEach(() => {
    modeState.isDemoModeOn = false;
    getCommunitiesMock.mockReset();
    getCommunitiesMock.mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      pageSize: 20,
    });
  });

  it("passes kind to the live listing", async () => {
    renderHook(() => useCommunities({ kind: "any" }), { wrapper });
    await waitFor(() =>
      expect(getCommunitiesMock).toHaveBeenCalledWith(
        expect.objectContaining({ kind: "any" }),
      ),
    );
  });
});
