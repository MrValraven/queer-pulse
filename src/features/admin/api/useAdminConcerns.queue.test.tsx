import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_CONCERNS } from "../adminConcerns.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import { getAdminConcerns, updateConcernStatus } from "./adminConcerns.api";
import { useAdminConcernMutations } from "./useAdminConcernMutations";
import { concernQueue, useAdminConcerns } from "./useAdminConcerns";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminConcerns.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminConcerns.api")>()),
  getAdminConcerns: vi.fn(),
  updateConcernStatus: vi.fn(),
}));

const newConcern = ADMIN_CONCERNS.find((concern) => concern.status === "new")!;
const reviewingConcern = ADMIN_CONCERNS.find(
  (concern) => concern.status === "reviewing",
)!;

const NEW_TAB = { status: "new" } as const;
const ALL_TAB = { status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("governance concern queue", () => {
  it("serves the demo status tab from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(concernQueue, { demoMode: true });
    const { result } = renderHook(() => useAdminConcerns("reviewing"), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.concerns).toContainEqual(reviewingConcern),
    );
    expect(
      result.current.concerns.every(
        (concern) => concern.status === "reviewing",
      ),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.concerns.length);
    expect(getAdminConcerns).not.toHaveBeenCalled();
  });

  it("updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(concernQueue, { demoMode: false });
    harness.seedTab(NEW_TAB, [newConcern]);
    harness.seedTab(ALL_TAB, [newConcern, reviewingConcern]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(updateConcernStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useAdminConcernMutations(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.triage({ id: newConcern.id, status: "resolved" }));
    await waitFor(() =>
      expect(harness.rowsOn(NEW_TAB)?.[0]?.status).toBe("resolved"),
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("resolved");
    expect(harness.rowsOn(ALL_TAB)?.[1]).toEqual(reviewingConcern);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() => expect(harness.rowsOn(NEW_TAB)).toEqual([newConcern]));
    expect(harness.rowsOn(ALL_TAB)).toEqual([newConcern, reviewingConcern]);
  });

  it("refetches the whole queue once a live triage settles", async () => {
    const harness = createQueueHarness(concernQueue, { demoMode: false });
    harness.seedTab(NEW_TAB, [newConcern]);
    vi.mocked(updateConcernStatus).mockResolvedValue({
      ...newConcern,
      status: "dismissed",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useAdminConcernMutations(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.triage({ id: newConcern.id, status: "dismissed" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [concernQueue.keyPrefix],
      }),
    );
    expect(updateConcernStatus).toHaveBeenCalledWith(
      newConcern.id,
      "dismissed",
    );
  });
});
