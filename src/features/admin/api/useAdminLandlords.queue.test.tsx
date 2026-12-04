import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ADMIN_LANDLORDS_DEMO,
  ADMIN_LANDLORD_INTRO_REQUESTS_DEMO,
} from "../adminLandlords.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminLandlords,
  removeAdminLandlord,
  setAdminLandlordStatus,
  triageAdminIntroRequest,
} from "./adminLandlords.api";
import {
  landlordIntroQueue,
  landlordQueue,
  useAdminLandlords,
  useRemoveAdminLandlord,
  useSetAdminLandlordStatus,
  useTriageAdminIntroRequest,
} from "./useAdminLandlords";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminLandlords.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminLandlords.api")>()),
  getAdminLandlords: vi.fn(),
  removeAdminLandlord: vi.fn(),
  setAdminLandlordStatus: vi.fn(),
  triageAdminIntroRequest: vi.fn(),
}));

const reviewLandlord = ADMIN_LANDLORDS_DEMO.find(
  (landlord) => landlord.status === "review",
)!;
const liveLandlord = ADMIN_LANDLORDS_DEMO.find(
  (landlord) => landlord.status === "live",
)!;
const pendingIntro = ADMIN_LANDLORD_INTRO_REQUESTS_DEMO.find(
  (request) => request.status === "pending",
)!;

const REVIEW_TAB = { status: "review", search: "" } as const;
const ALL_TAB = { status: "all", search: "" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("landlord directory queue", () => {
  it("serves the demo tab from the fixture, narrowed by the folded search", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(landlordQueue, { demoMode: true });
    const { result } = renderHook(
      () => useAdminLandlords("review", reviewLandlord.name.toUpperCase()),
      { wrapper: harness.wrapper },
    );
    await waitFor(() => expect(result.current.landlords).toHaveLength(1));
    expect(result.current.landlords[0]?.id).toBe(reviewLandlord.id);
    expect(result.current.total).toBe(1);
    expect(getAdminLandlords).not.toHaveBeenCalled();
  });

  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const harness = createQueueHarness(landlordQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewLandlord]);
    harness.seedTab(ALL_TAB, [reviewLandlord, liveLandlord]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(setAdminLandlordStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useSetAdminLandlordStatus(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.mutate({
        landlord: reviewLandlord,
        status: "live",
        reason: "  checked  ",
      }),
    );
    await waitFor(() => expect(harness.rowsOn(REVIEW_TAB)).toEqual([]));
    const decided = harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("live");
    expect(decided?.decisionReason).toBe("checked");

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(REVIEW_TAB)).toEqual([reviewLandlord]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([reviewLandlord, liveLandlord]);
  });

  it("removes a deleted entry from every tab and refetches once settled", async () => {
    const harness = createQueueHarness(landlordQueue, { demoMode: false });
    harness.seedTab(REVIEW_TAB, [reviewLandlord]);
    harness.seedTab(ALL_TAB, [reviewLandlord, liveLandlord]);
    vi.mocked(removeAdminLandlord).mockResolvedValue(undefined);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useRemoveAdminLandlord(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({
        landlord: reviewLandlord,
        reason: "duplicate",
      });
    });
    expect(harness.rowsOn(REVIEW_TAB)).toEqual([]);
    expect(harness.rowsOn(ALL_TAB)).toEqual([liveLandlord]);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [landlordQueue.keyPrefix],
    });
  });
});

describe("landlord introduction queue", () => {
  it("moves an answered request off the pending tab and keeps it on all", async () => {
    const harness = createQueueHarness(landlordIntroQueue, {
      demoMode: false,
    });
    harness.seedTab({ status: "pending" }, [pendingIntro]);
    harness.seedTab({ status: "all" }, [pendingIntro]);
    vi.mocked(triageAdminIntroRequest).mockResolvedValue({
      ...pendingIntro,
      status: "accepted",
    });
    const { result } = renderHook(() => useTriageAdminIntroRequest(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync({
        request: pendingIntro,
        action: "accepted",
      });
    });
    expect(harness.rowsOn({ status: "pending" })).toEqual([]);
    expect(harness.rowsOn({ status: "all" })?.[0]?.status).toBe("accepted");
  });
});
