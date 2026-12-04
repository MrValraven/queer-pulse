import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_COMMUNITY_SPACE_REQUESTS } from "../adminCommunitySpaceRequests.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  approveCommunitySpaceRequest,
  declineCommunitySpaceRequest,
  getAdminCommunitySpaceRequests,
  type AdminCommunitySpaceRequestDTO,
} from "./adminCommunitySpaceRequests.api";
import { ADMIN_COMMUNITIES_KEY } from "./useAdminCommunities";
import {
  SPACE_REQUESTS_QUERY_KEY,
  communitySpaceRequestQueue,
  useAdminCommunitySpaceRequests,
} from "./useAdminCommunitySpaceRequests";
import { useDecideCommunitySpaceRequest } from "./useDecideCommunitySpaceRequest";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminCommunitySpaceRequests.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("./adminCommunitySpaceRequests.api")
  >()),
  approveCommunitySpaceRequest: vi.fn(),
  declineCommunitySpaceRequest: vi.fn(),
  getAdminCommunitySpaceRequests: vi.fn(),
}));

const openRequest = ADMIN_COMMUNITY_SPACE_REQUESTS.find(
  (request) => request.status === "open",
)!;
const approvedRequest = ADMIN_COMMUNITY_SPACE_REQUESTS.find(
  (request) => request.status === "approved",
)!;

const OPEN_TAB = { status: "open" } as const;
const ALL_TAB = { status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("community space request queue", () => {
  it("keeps the exported prefix key the queue uses", () => {
    expect(SPACE_REQUESTS_QUERY_KEY).toEqual([
      communitySpaceRequestQueue.keyPrefix,
    ]);
  });

  it("serves the demo tab from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(communitySpaceRequestQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useAdminCommunitySpaceRequests("open"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.requests.length).toBeGreaterThan(0),
    );
    expect(
      result.current.requests.every((request) => request.status === "open"),
    ).toBe(true);
    expect(getAdminCommunitySpaceRequests).not.toHaveBeenCalled();
  });

  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const harness = createQueueHarness(communitySpaceRequestQueue, {
      demoMode: false,
    });
    harness.seedTab(OPEN_TAB, [openRequest]);
    harness.seedTab(ALL_TAB, [openRequest, approvedRequest]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(declineCommunitySpaceRequest).mockImplementation(
      () =>
        new Promise<AdminCommunitySpaceRequestDTO>((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useDecideCommunitySpaceRequest(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({
        id: openRequest.id,
        decision: "decline",
        reason: "Too small for spaces yet",
      }),
    );
    await waitFor(() => expect(harness.rowsOn(OPEN_TAB)).toEqual([]));
    const declined = harness.rowsOn(ALL_TAB)?.[0];
    expect(declined?.status).toBe("declined");
    expect(declined?.declineReason).toBe("Too small for spaces yet");

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(OPEN_TAB)).toEqual([openRequest]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([openRequest, approvedRequest]);
  });

  it("refetches the queue and the communities list once settled in live", async () => {
    const harness = createQueueHarness(communitySpaceRequestQueue, {
      demoMode: false,
    });
    harness.seedTab(ALL_TAB, [openRequest]);
    vi.mocked(approveCommunitySpaceRequest).mockResolvedValue({
      ...openRequest,
      status: "approved",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useDecideCommunitySpaceRequest(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({ id: openRequest.id, decision: "approve" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [ADMIN_COMMUNITIES_KEY],
      }),
    );
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [communitySpaceRequestQueue.keyPrefix],
    });
    expect(harness.rowsOn(ALL_TAB)?.[0]?.declineReason).toBe(
      openRequest.declineReason,
    );
  });
});
