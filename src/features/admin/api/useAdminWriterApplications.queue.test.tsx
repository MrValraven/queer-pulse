import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_WRITER_APPLICATIONS } from "../adminWriterApplications.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminWriterApplications,
  triageWriterApplication,
  type AdminWriterApplicationDTO,
} from "./adminWriterApplications.api";
import {
  useAdminWriterApplications,
  writerApplicationQueue,
} from "./useAdminWriterApplications";
import { useTriageWriterApplication } from "./useTriageWriterApplication";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminWriterApplications.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminWriterApplications.api")>()),
  getAdminWriterApplications: vi.fn(),
  triageWriterApplication: vi.fn(),
}));

const pendingApplication = ADMIN_WRITER_APPLICATIONS.find(
  (application) => application.status === "pending",
)!;
const approvedApplication = ADMIN_WRITER_APPLICATIONS.find(
  (application) => application.status === "approved",
)!;

const PENDING_TAB = { status: "pending" } as const;
const ALL_TAB = { status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("writer application queue", () => {
  it("serves the demo status tab from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(writerApplicationQueue, {
      demoMode: true,
    });
    const { result } = renderHook(() => useAdminWriterApplications("pending"), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.applications).toContainEqual(pendingApplication),
    );
    expect(
      result.current.applications.every(
        (application) => application.status === "pending",
      ),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.applications.length);
    expect(getAdminWriterApplications).not.toHaveBeenCalled();
  });

  it("updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(writerApplicationQueue, {
      demoMode: false,
    });
    harness.seedTab(PENDING_TAB, [pendingApplication]);
    harness.seedTab(ALL_TAB, [pendingApplication, approvedApplication]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(triageWriterApplication).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useTriageWriterApplication(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.triage({
        id: pendingApplication.id,
        status: "declined",
        reviewNote: "pitch is off topic",
      }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)?.[0]?.status).toBe("declined"),
    );
    const decided = harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("declined");
    expect(decided?.reviewNote).toBe("pitch is off topic");
    expect(harness.rowsOn(ALL_TAB)?.[1]).toEqual(approvedApplication);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)).toEqual([pendingApplication]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([
      pendingApplication,
      approvedApplication,
    ]);
  });

  it("refetches the whole queue once a live triage settles", async () => {
    const harness = createQueueHarness(writerApplicationQueue, {
      demoMode: false,
    });
    harness.seedTab(PENDING_TAB, [pendingApplication]);
    const approved: AdminWriterApplicationDTO = {
      ...pendingApplication,
      status: "approved",
    };
    vi.mocked(triageWriterApplication).mockResolvedValue(approved);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useTriageWriterApplication(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.triage({ id: pendingApplication.id, status: "approved" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [writerApplicationQueue.keyPrefix],
      }),
    );
    expect(triageWriterApplication).toHaveBeenCalledWith(
      pendingApplication.id,
      { status: "approved", reviewNote: undefined },
    );
  });
});
