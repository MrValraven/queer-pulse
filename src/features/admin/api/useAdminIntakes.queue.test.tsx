import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_INTAKES } from "../adminIntakes.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import { getAdminIntakes, updateIntakeStatus } from "./adminIntakes.api";
import { useAdminIntakeMutations } from "./useAdminIntakeMutations";
import { intakeQueue, useAdminIntakes } from "./useAdminIntakes";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminIntakes.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminIntakes.api")>()),
  getAdminIntakes: vi.fn(),
  updateIntakeStatus: vi.fn(),
}));

const newGrantIntake = ADMIN_INTAKES.find(
  (intake) => intake.kind === "grant" && intake.status === "new",
)!;
const reviewedIntake = ADMIN_INTAKES.find(
  (intake) => intake.status === "reviewed",
)!;

const NEW_TAB = { kind: "all", status: "new" } as const;
const ALL_TAB = { kind: "all", status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("intake queue", () => {
  it("serves the demo tab narrowed by kind and status without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(intakeQueue, { demoMode: true });
    const { result } = renderHook(
      () => useAdminIntakes({ kind: "grant", status: "new" }),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.intakes.length).toBeGreaterThan(0),
    );
    expect(result.current.intakes).toContainEqual(newGrantIntake);
    expect(
      result.current.intakes.every(
        (intake) => intake.kind === "grant" && intake.status === "new",
      ),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.intakes.length);
    expect(getAdminIntakes).not.toHaveBeenCalled();
  });

  it("updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(intakeQueue, { demoMode: false });
    harness.seedTab(NEW_TAB, [newGrantIntake]);
    harness.seedTab(ALL_TAB, [newGrantIntake, reviewedIntake]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(updateIntakeStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useAdminIntakeMutations(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.triage({ id: newGrantIntake.id, status: "reviewed" }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(NEW_TAB)?.[0]?.status).toBe("reviewed"),
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("reviewed");
    expect(harness.rowsOn(ALL_TAB)?.[1]).toEqual(reviewedIntake);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(NEW_TAB)).toEqual([newGrantIntake]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([newGrantIntake, reviewedIntake]);
  });

  it("refetches the whole queue once a live triage settles", async () => {
    const harness = createQueueHarness(intakeQueue, { demoMode: false });
    harness.seedTab(NEW_TAB, [newGrantIntake]);
    vi.mocked(updateIntakeStatus).mockResolvedValue({
      ...newGrantIntake,
      status: "reviewed",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useAdminIntakeMutations(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.triage({ id: newGrantIntake.id, status: "reviewed" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [intakeQueue.keyPrefix],
      }),
    );
    expect(updateIntakeStatus).toHaveBeenCalledWith(
      newGrantIntake.id,
      "reviewed",
    );
  });
});
