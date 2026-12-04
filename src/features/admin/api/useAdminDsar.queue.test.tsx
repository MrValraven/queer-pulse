import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_DSAR_REQUESTS } from "../adminDsar.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminDsarRequests,
  isDsarStalePaneRefusal,
  updateAdminDsarRequest,
} from "./adminDsar.api";
import {
  dsarQueue,
  useAdminDsarRequests,
  useUpdateAdminDsarRequest,
} from "./useAdminDsar";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminDsar.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminDsar.api")>()),
  getAdminDsarRequests: vi.fn(),
  isDsarStalePaneRefusal: vi.fn(() => false),
  updateAdminDsarRequest: vi.fn(),
}));

const receivedRequest = ADMIN_DSAR_REQUESTS.find(
  (request) => request.status === "received",
)!;
const resolvedRequest = { ...receivedRequest, status: "resolved" as const };

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("DSAR queue", () => {
  it("serves the demo tab closest deadline first without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(dsarQueue, { demoMode: true });
    const { result } = renderHook(() => useAdminDsarRequests("received"), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.requests.length).toBeGreaterThan(0),
    );
    const deadlines = result.current.requests.map(
      (request) => request.daysRemaining,
    );
    expect(deadlines).toEqual(
      [...deadlines].sort((first, second) => first - second),
    );
    expect(
      result.current.requests.every((request) => request.status === "received"),
    ).toBe(true);
    expect(getAdminDsarRequests).not.toHaveBeenCalled();
  });

  it("writes nothing before the server answers, then moves the row by its result", async () => {
    const harness = createQueueHarness(dsarQueue, { demoMode: false });
    harness.seedTab({ status: "received" }, [receivedRequest]);
    harness.seedTab({ status: "all" }, [receivedRequest]);
    let resolveLive: (request: typeof resolvedRequest) => void = () =>
      undefined;
    vi.mocked(updateAdminDsarRequest).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLive = resolve;
        }),
    );
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useUpdateAdminDsarRequest(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.mutate({
        request: receivedRequest,
        status: "resolved",
        outcomeNote: "sent the export",
      }),
    );
    // react-query starts the mutation function on a later tick, so wait for
    // the live call before answering it.
    await waitFor(() => expect(updateAdminDsarRequest).toHaveBeenCalled());
    expect(harness.rowsOn({ status: "received" })).toEqual([receivedRequest]);

    act(() => resolveLive(resolvedRequest));
    await waitFor(() =>
      expect(harness.rowsOn({ status: "received" })).toEqual([]),
    );
    expect(harness.rowsOn({ status: "all" })).toEqual([resolvedRequest]);
    expect(invalidate).not.toHaveBeenCalled();
  });

  it("refetches the queue after a stale-pane refusal and leaves the rows as they were", async () => {
    const harness = createQueueHarness(dsarQueue, { demoMode: false });
    harness.seedTab({ status: "received" }, [receivedRequest]);
    vi.mocked(updateAdminDsarRequest).mockRejectedValue(new Error("moved on"));
    vi.mocked(isDsarStalePaneRefusal).mockReturnValueOnce(true);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useUpdateAdminDsarRequest(), {
      wrapper: harness.wrapper,
    });
    await act(async () => {
      await result.current
        .mutateAsync({
          request: receivedRequest,
          status: "resolved",
          outcomeNote: "",
        })
        .catch(() => undefined);
    });
    expect(harness.rowsOn({ status: "received" })).toEqual([receivedRequest]);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [dsarQueue.keyPrefix],
    });
  });
});
