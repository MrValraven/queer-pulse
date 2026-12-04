import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  deleteListingAsModerator,
  setListingStatus,
} from "../../marketing/listBusiness/api/listings.api";
import {
  ADMIN_LISTINGS_QUEUE,
  clearDemoListingMutations,
} from "../adminListings.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  countListingsByStatus,
  getListingQueue,
  setQueerOwnedVerified,
  type AdminListingsPageVM,
  type ListingQueuePage,
  type ListingQueueRow,
} from "./adminListings.api";
import {
  ADMIN_LISTINGS_KEY,
  listingsQueue,
  useAdminListings,
  type ListingQueueFilter,
} from "./useAdminListings";
import { listingHistoryQueryKey } from "./useListingHistory";
import { useRemoveListing } from "./useRemoveListing";
import { useSetListingStatus } from "./useSetListingStatus";
import { useSetQueerOwnedVerified } from "./useSetQueerOwnedVerified";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminListings.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminListings.api")>()),
  getListingQueue: vi.fn(),
  setQueerOwnedVerified: vi.fn(),
}));

vi.mock(
  "../../marketing/listBusiness/api/listings.api",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("../../marketing/listBusiness/api/listings.api")
    >()),
    deleteListingAsModerator: vi.fn(),
    setListingStatus: vi.fn(),
  }),
);

const reviewRow = ADMIN_LISTINGS_QUEUE.find((row) => row.status === "review")!;
const liveRow = ADMIN_LISTINGS_QUEUE.find((row) => row.status === "live")!;

const REVIEW_TAB: ListingQueueFilter = {
  status: "review",
  search: "",
  sort: "newest",
};
const ALL_TAB: ListingQueueFilter = {
  status: "all",
  search: "",
  sort: "newest",
};

function pageOf(rows: ListingQueueRow[]): AdminListingsPageVM {
  return {
    rows,
    total: rows.length,
    page: 1,
    pageSize: 20,
    counts: countListingsByStatus(rows),
  };
}

/** A live harness holding the review row on the review tab, and the review
 *  and live rows on the all tab. */
function seededLiveHarness() {
  const harness = createQueueHarness(listingsQueue, { demoMode: false });
  harness.seedPage(REVIEW_TAB, pageOf([reviewRow]));
  harness.seedPage(ALL_TAB, pageOf([reviewRow, liveRow]));
  return harness;
}

beforeEach(() => {
  vi.clearAllMocks();
  clearDemoListingMutations();
  demoHolder.demoMode = false;
});

describe("listings moderation queue", () => {
  it("keys a tab as [prefix, demoMode, status, search, sort], with all for no status", () => {
    expect(listingsQueue.keyFor(true, ALL_TAB)).toEqual([
      ADMIN_LISTINGS_KEY,
      true,
      "all",
      "",
      "newest",
    ]);
  });

  it("serves the demo tab from the fixture with counts across every status, without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(listingsQueue, { demoMode: true });
    const reviewRows = ADMIN_LISTINGS_QUEUE.filter(
      (row) => row.status === "review",
    );
    const { result } = renderHook(
      () => useAdminListings({ status: "review" }),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.rows).toHaveLength(reviewRows.length),
    );
    expect(result.current.rows.every((row) => row.status === "review")).toBe(
      true,
    );
    expect(result.current.counts.all).toBe(ADMIN_LISTINGS_QUEUE.length);
    expect(getListingQueue).not.toHaveBeenCalled();
  });

  it("asks the live endpoint with no status for the all tab", async () => {
    const emptyPage: ListingQueuePage = {
      items: [],
      total: 0,
      page: 1,
      pageSize: 20,
      counts: { all: 0, review: 0, question: 0, live: 0 },
    };
    vi.mocked(getListingQueue).mockResolvedValue(emptyPage);
    const harness = createQueueHarness(listingsQueue, { demoMode: false });
    const { result } = renderHook(() => useAdminListings({ q: "café" }), {
      wrapper: harness.wrapper,
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getListingQueue).toHaveBeenCalledWith({
      status: undefined,
      q: "café",
      sort: "newest",
      page: 1,
    });
  });

  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const harness = seededLiveHarness();
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(setListingStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useSetListingStatus(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.mutate({ row: reviewRow, status: "live" }));
    await waitFor(() => expect(harness.rowsOn(REVIEW_TAB)).toEqual([]));
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("live");
    expect(harness.pagesOn(ALL_TAB)?.[0]?.counts).toEqual(
      countListingsByStatus([reviewRow, liveRow]),
    );

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)).toEqual([reviewRow]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([reviewRow, liveRow]);
  });

  it("updates a badge confirmation on every tab and restores on error", async () => {
    const harness = seededLiveHarness();
    const isVerified = !reviewRow.detail.queerOwnedVerified;
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(setQueerOwnedVerified).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useSetQueerOwnedVerified(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.mutate({ row: reviewRow, verified: isVerified }));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)?.[0]?.detail.queerOwnedVerified).toBe(
        isVerified,
      ),
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.detail.queerOwnedVerified).toBe(
      isVerified,
    );

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)).toEqual([reviewRow]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([reviewRow, liveRow]);
  });

  it("removes a deleted listing from every tab once confirmed and refetches the queue and its history in live", async () => {
    const harness = seededLiveHarness();
    vi.mocked(deleteListingAsModerator).mockResolvedValue(undefined);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRemoveListing(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.mutateAsync({ row: reviewRow, reason: "closed" });
    });
    expect(harness.rowsOn(REVIEW_TAB)).toEqual([]);
    expect(harness.rowsOn(ALL_TAB)).toEqual([liveRow]);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [listingsQueue.keyPrefix],
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: listingHistoryQueryKey(reviewRow.ref, false),
    });
  });
});
