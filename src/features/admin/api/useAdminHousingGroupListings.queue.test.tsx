import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_GROUP_LISTING_QUEUE_DEMO } from "../adminHousingGroupListings.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getGroupListingQueue,
  setGroupListingStatus,
} from "./adminHousingGroupListings.api";
import {
  groupListingQueue,
  useDecideGroupListing,
  useGroupListingQueue,
} from "./useAdminHousingGroupListings";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminHousingGroupListings.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminHousingGroupListings.api")>()),
  getGroupListingQueue: vi.fn(),
  setGroupListingStatus: vi.fn(),
}));

const reviewListing = ADMIN_GROUP_LISTING_QUEUE_DEMO.find(
  (listing) => listing.status === "review" && listing.groupSlug !== null,
)!;

/** The group a fixture listing belongs to; the spec needs a grouped row. */
function groupSlugOf(
  listing: (typeof ADMIN_GROUP_LISTING_QUEUE_DEMO)[number],
): string {
  if (listing.groupSlug === null) {
    throw new Error(
      `Fixture listing ${listing.id} has no group slug, so it cannot narrow the queue by group.`,
    );
  }
  return listing.groupSlug;
}

const reviewGroupSlug = groupSlugOf(reviewListing);
const liveListing = ADMIN_GROUP_LISTING_QUEUE_DEMO.find(
  (listing) => listing.status === "live",
)!;

const REVIEW_TAB = { status: "review", groupSlug: "" } as const;
const ALL_TAB = { status: "all", groupSlug: "" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("group listing review queue", () => {
  it("serves the demo tab for one group, riskiest first, without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(groupListingQueue, { demoMode: true });
    const groupSlug = reviewGroupSlug;
    const expected = ADMIN_GROUP_LISTING_QUEUE_DEMO.filter(
      (listing) => listing.groupSlug === groupSlug,
    );
    const { result } = renderHook(
      () => useGroupListingQueue("all", groupSlug),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.listings).toHaveLength(expected.length),
    );
    const riskScores = result.current.listings.map(
      (listing) => listing.riskScore,
    );
    expect(riskScores).toEqual(
      [...riskScores].sort((first, second) => second - first),
    );
    expect(
      result.current.listings.every(
        (listing) => listing.groupSlug === groupSlug,
      ),
    ).toBe(true);
    expect(result.current.total).toBe(expected.length);
    expect(getGroupListingQueue).not.toHaveBeenCalled();
  });

  it("asks the live endpoint for the tab and group with an abort signal", async () => {
    const harness = createQueueHarness(groupListingQueue, { demoMode: false });
    vi.mocked(getGroupListingQueue).mockResolvedValue({
      items: [reviewListing],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    const { result } = renderHook(
      () => useGroupListingQueue("review", reviewGroupSlug),
      { wrapper: harness.wrapper },
    );
    await waitFor(() => expect(result.current.listings).toHaveLength(1));
    expect(getGroupListingQueue).toHaveBeenCalledWith(
      { page: 1, status: "review", group: reviewGroupSlug },
      expect.any(AbortSignal),
    );
  });

  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const harness = createQueueHarness(groupListingQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewListing]);
    harness.seedTab(ALL_TAB, [reviewListing, liveListing]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(setGroupListingStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useDecideGroupListing(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.mutate({
        listing: reviewListing,
        status: "live",
        reason: "  checked  ",
      }),
    );
    await waitFor(() => expect(harness.rowsOn(REVIEW_TAB)).toEqual([]));
    const decided = harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("live");
    expect(decided?.decisionReason).toBe("checked");
    expect(harness.rowsOn(ALL_TAB)?.[1]).toEqual(liveListing);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)).toEqual([reviewListing]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([reviewListing, liveListing]);
  });

  it("refetches the whole queue once a live decision settles", async () => {
    const harness = createQueueHarness(groupListingQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewListing]);
    vi.mocked(setGroupListingStatus).mockResolvedValue({
      ...reviewListing,
      status: "live",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useDecideGroupListing(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({
        listing: reviewListing,
        status: "live",
      });
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [groupListingQueue.keyPrefix],
    });
    expect(setGroupListingStatus).toHaveBeenCalledWith(reviewListing.id, {
      status: "live",
      reason: undefined,
    });
  });
});
