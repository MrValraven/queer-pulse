import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_COMMUNITY_TAG_REQUESTS } from "../adminCommunityTagRequests.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminCommunityTagRequests,
  resolveCommunityTagRequest,
  type AdminCommunityTagRequestDTO,
} from "./communityTagRequests.api";
import {
  communityTagRequestQueue,
  useAdminCommunityTagRequests,
} from "./useAdminCommunityTagRequests";
import { useResolveCommunityTagRequest } from "./useResolveCommunityTagRequest";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./communityTagRequests.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./communityTagRequests.api")>()),
  getAdminCommunityTagRequests: vi.fn(),
  resolveCommunityTagRequest: vi.fn(),
}));

const pendingRequest = ADMIN_COMMUNITY_TAG_REQUESTS.find(
  (request) => request.status === "pending",
)!;
const resolvedRequest = ADMIN_COMMUNITY_TAG_REQUESTS.find(
  (request) => request.status === "resolved",
)!;

const PENDING_TAB = { status: "pending" } as const;
const ALL_TAB = { status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("community tag request queue", () => {
  it("serves the demo tab from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(communityTagRequestQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useAdminCommunityTagRequests("pending"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.requests.length).toBeGreaterThan(0),
    );
    expect(
      result.current.requests.every((request) => request.status === "pending"),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.requests.length);
    expect(getAdminCommunityTagRequests).not.toHaveBeenCalled();
  });

  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const harness = createQueueHarness(communityTagRequestQueue, {
      demoMode: false,
    });
    harness.seedTab(PENDING_TAB, [pendingRequest]);
    harness.seedTab(ALL_TAB, [pendingRequest, resolvedRequest]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(resolveCommunityTagRequest).mockImplementation(
      () =>
        new Promise<AdminCommunityTagRequestDTO>((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useResolveCommunityTagRequest(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.resolve({ id: pendingRequest.id }));
    await waitFor(() => expect(harness.rowsOn(PENDING_TAB)).toEqual([]));
    const resolved = harness.rowsOn(ALL_TAB)?.[0];
    expect(resolved?.status).toBe("resolved");
    expect(resolved?.resolvedAt).not.toBeNull();

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)).toEqual([pendingRequest]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([pendingRequest, resolvedRequest]);
  });

  it("keeps an existing resolvedAt and refetches the queue once settled in live", async () => {
    const harness = createQueueHarness(communityTagRequestQueue, {
      demoMode: false,
    });
    const alreadyStamped = {
      ...pendingRequest,
      resolvedAt: "2026-08-20T10:00:00.000Z",
    };
    harness.seedTab(ALL_TAB, [alreadyStamped]);
    vi.mocked(resolveCommunityTagRequest).mockResolvedValue({
      ...alreadyStamped,
      status: "resolved",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useResolveCommunityTagRequest(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.resolve({ id: alreadyStamped.id }));
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [communityTagRequestQueue.keyPrefix],
      }),
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.resolvedAt).toBe(
      alreadyStamped.resolvedAt,
    );
  });
});
