import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEMO_HOUSING_REVIEW_QUEUE } from "../adminHousingListings.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  decideHousingListing,
  getHousingReviewQueue,
} from "./adminHousingListings.api";
import {
  housingReviewQueue,
  useDecideHousingListing,
  useHousingReviewQueue,
} from "./useAdminHousingListings";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminHousingListings.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminHousingListings.api")>()),
  decideHousingListing: vi.fn(),
  getHousingReviewQueue: vi.fn(),
}));

const reviewListing = DEMO_HOUSING_REVIEW_QUEUE.find(
  (listing) => listing.status === "review",
)!;
const liveListing = DEMO_HOUSING_REVIEW_QUEUE.find(
  (listing) => listing.status === "live",
)!;

const REVIEW_TAB = { status: "review", sort: "risk" } as const;
const ALL_TAB = { status: "all", sort: "newest" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("housing review queue", () => {
  it("serves the demo tab riskiest first without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(housingReviewQueue, { demoMode: true });
    const { result } = renderHook(
      () => useHousingReviewQueue("review", "risk"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.listings.length).toBeGreaterThan(0),
    );
    const riskScores = result.current.listings.map(
      (listing) => listing.riskScore,
    );
    expect(riskScores).toEqual(
      [...riskScores].sort((first, second) => second - first),
    );
    expect(
      result.current.listings.every((listing) => listing.status === "review"),
    ).toBe(true);
    expect(getHousingReviewQueue).not.toHaveBeenCalled();
  });

  it("serves the demo all tab oldest first when asked", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(housingReviewQueue, { demoMode: true });
    const { result } = renderHook(
      () => useHousingReviewQueue("all", "oldest"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.listings).toHaveLength(
        DEMO_HOUSING_REVIEW_QUEUE.length,
      ),
    );
    const createdTimes = result.current.listings.map((listing) =>
      Date.parse(listing.createdAt),
    );
    expect(createdTimes).toEqual(
      [...createdTimes].sort((first, second) => first - second),
    );
  });

  it("passes the all tab through to the live endpoint unchanged", async () => {
    const harness = createQueueHarness(housingReviewQueue, { demoMode: false });
    vi.mocked(getHousingReviewQueue).mockResolvedValue({
      items: [liveListing],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    const { result } = renderHook(() => useHousingReviewQueue("all", "risk"), {
      wrapper: harness.wrapper,
    });
    await waitFor(() => expect(result.current.listings).toHaveLength(1));
    expect(getHousingReviewQueue).toHaveBeenCalledWith({
      status: "all",
      sort: "risk",
      page: 1,
    });
  });

  it("deciding a row removes it from every tab by ref and restores both on error", async () => {
    const harness = createQueueHarness(housingReviewQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewListing]);
    harness.seedTab(ALL_TAB, [reviewListing, liveListing]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(decideHousingListing).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useDecideHousingListing(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.mutate({ listing: reviewListing, decision: "approve" }),
    );
    await waitFor(() => expect(harness.rowsOn(REVIEW_TAB)).toEqual([]));
    expect(harness.rowsOn(ALL_TAB)).toEqual([liveListing]);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)).toEqual([reviewListing]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([reviewListing, liveListing]);
  });

  it("refetches the whole queue once a live decision settles", async () => {
    const harness = createQueueHarness(housingReviewQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewListing]);
    vi.mocked(decideHousingListing).mockResolvedValue({
      ...reviewListing,
      status: "live",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useDecideHousingListing(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({
        listing: reviewListing,
        decision: "reject",
        reason: "scam signals",
      });
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [housingReviewQueue.keyPrefix],
    });
    expect(decideHousingListing).toHaveBeenCalledWith(reviewListing.ref, {
      decision: "reject",
      reason: "scam signals",
    });
  });
});
