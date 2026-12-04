import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEMO_VERIFICATION_REQUESTS,
  DEMO_VERIFICATION_REQUEST_COUNTS,
  DEMO_VERIFICATION_REQUEST_DETAIL,
} from "../verificationRequests.data";
import { resetDemoVerificationDecisions } from "../verificationRequestsDemoDecisions";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  decideVerificationRequest,
  getAdminVerificationRequests,
  type AdminVerificationRequestDTO,
  type AdminVerificationRequestListDTO,
} from "./adminVerifications.api";
import {
  ADMIN_VERIFICATIONS_KEY,
  ADMIN_VERIFICATION_HISTORY_KEY,
  ADMIN_VERIFICATION_REQUEST_DETAIL_KEY,
  useBulkDecideVerificationRequests,
  useDecideVerificationRequest,
  useVerificationRequests,
  verificationRequestQueue,
} from "./useAdminVerifications";

const holder = vi.hoisted(() => ({
  demoMode: false,
  currentUserId: null as string | null,
  showToast: vi.fn(),
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: holder.demoMode }),
}));

vi.mock("../../../app/providers/authContext", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../app/providers/authContext")
  >()),
  useAuth: () => ({
    user: holder.currentUserId ? { id: holder.currentUserId } : null,
  }),
}));

vi.mock("../../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: holder.showToast }),
}));

vi.mock("../../../shared/i18n/useTranslation", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../shared/i18n/useTranslation")
  >()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("./adminVerifications.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminVerifications.api")>()),
  bulkDecideVerificationRequests: vi.fn(),
  decideVerificationRequest: vi.fn(),
  getAdminVerificationRequests: vi.fn(),
}));

const pendingRequest = DEMO_VERIFICATION_REQUESTS.find(
  (request) => request.status === "pending",
)!;
const assignedRequest = DEMO_VERIFICATION_REQUESTS.find(
  (request) => request.assignedStaffId !== null,
)!;

const PENDING_TAB = { status: "pending", query: "", sort: "recent" } as const;
const ALL_TAB = { status: "all", query: "", sort: "recent" } as const;

function pageOf(
  rows: AdminVerificationRequestDTO[],
): AdminVerificationRequestListDTO {
  return { rows, counts: DEMO_VERIFICATION_REQUEST_COUNTS, nextCursor: null };
}

function detailKeyFor(demoMode: boolean, id: string) {
  return [ADMIN_VERIFICATION_REQUEST_DETAIL_KEY, demoMode, id];
}

beforeEach(() => {
  vi.clearAllMocks();
  holder.demoMode = false;
  holder.currentUserId = null;
  resetDemoVerificationDecisions();
});

describe("verification request queue", () => {
  it("serves the demo tab with its counts from the fixture without the network", async () => {
    holder.demoMode = true;
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: true,
    });
    const { result } = renderHook(() => useVerificationRequests(PENDING_TAB), {
      wrapper: harness.wrapper,
    });
    await waitFor(() => expect(result.current.rows.length).toBeGreaterThan(0));
    expect(
      result.current.rows.every((request) => request.status === "pending"),
    ).toBe(true);
    expect(result.current.counts).toEqual(DEMO_VERIFICATION_REQUEST_COUNTS);
    expect(result.current.hasNextPage).toBe(false);
    expect(getAdminVerificationRequests).not.toHaveBeenCalled();
  });

  it("resolves the demo 'assigned to me' tab against the signed-in staff member", async () => {
    holder.demoMode = true;
    holder.currentUserId = assignedRequest.assignedStaffId;
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useVerificationRequests({ ...ALL_TAB, assignedTo: "me" }),
      { wrapper: harness.wrapper },
    );
    await waitFor(() => expect(result.current.rows.length).toBeGreaterThan(0));
    expect(
      result.current.rows.every(
        (request) =>
          request.assignedStaffId === assignedRequest.assignedStaffId,
      ),
    ).toBe(true);
  });

  it("does not fetch while the caller keeps it disabled", () => {
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: false,
    });
    renderHook(() => useVerificationRequests(ALL_TAB, { isEnabled: false }), {
      wrapper: harness.wrapper,
    });
    expect(getAdminVerificationRequests).not.toHaveBeenCalled();
  });

  it("deciding updates the row on every tab and the open detail, and restores all of them on error", async () => {
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: false,
    });
    harness.seedPage(PENDING_TAB, pageOf([pendingRequest]));
    harness.seedPage(ALL_TAB, pageOf([pendingRequest]));
    const detail = DEMO_VERIFICATION_REQUEST_DETAIL[pendingRequest.id]!;
    harness.queryClient.setQueryData(
      detailKeyFor(false, pendingRequest.id),
      detail,
    );
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(decideVerificationRequest).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useDecideVerificationRequest(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({ id: pendingRequest.id, action: "reject" }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)?.[0]?.status).toBe("rejected"),
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("rejected");
    expect(
      harness.queryClient.getQueryData<typeof detail>(
        detailKeyFor(false, pendingRequest.id),
      )?.status,
    ).toBe("rejected");

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(PENDING_TAB)).toEqual([pendingRequest]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([pendingRequest]);
    expect(
      harness.queryClient.getQueryData(detailKeyFor(false, pendingRequest.id)),
    ).toEqual(detail);
  });

  it("a live approve refetches the queue, the detail and the level console", async () => {
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: false,
    });
    harness.seedPage(PENDING_TAB, pageOf([pendingRequest]));
    vi.mocked(decideVerificationRequest).mockResolvedValue({
      ...pendingRequest,
      status: "approved",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useDecideVerificationRequest(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({ id: pendingRequest.id, action: "approve" }),
    );

    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [verificationRequestQueue.keyPrefix],
      }),
    );
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: detailKeyFor(false, pendingRequest.id),
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [ADMIN_VERIFICATIONS_KEY, false],
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [ADMIN_VERIFICATION_HISTORY_KEY, false],
    });
  });

  it("a demo bulk decision patches every tab without the network, then refetches the queue as live does", async () => {
    holder.demoMode = true;
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: true,
    });
    harness.seedPage(PENDING_TAB, pageOf([pendingRequest]));
    harness.seedPage(ALL_TAB, pageOf([pendingRequest]));
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useBulkDecideVerificationRequests(), {
      wrapper: harness.wrapper,
    });

    await act(async () => {
      await result.current.bulkDecide([pendingRequest.id], "in_review");
    });

    expect(harness.rowsOn(PENDING_TAB)?.[0]?.status).toBe("in_review");
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("in_review");
    expect(holder.showToast).toHaveBeenCalledWith(
      "admin:verifications.requests.bulk.toast.success",
      "success",
    );
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: [verificationRequestQueue.keyPrefix],
    });
    expect(getAdminVerificationRequests).not.toHaveBeenCalled();
  });

  it("a demo decision moves the status tab counts with the row", async () => {
    holder.demoMode = true;
    const harness = createQueueHarness(verificationRequestQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => ({
        list: useVerificationRequests(ALL_TAB),
        decision: useDecideVerificationRequest(),
      }),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.list.counts).toEqual(
        DEMO_VERIFICATION_REQUEST_COUNTS,
      ),
    );

    act(() =>
      result.current.decision.decide({
        id: pendingRequest.id,
        action: "approve",
      }),
    );

    await waitFor(() =>
      expect(result.current.list.counts.approved).toBe(
        DEMO_VERIFICATION_REQUEST_COUNTS.approved + 1,
      ),
    );
    expect(result.current.list.counts.pending).toBe(
      DEMO_VERIFICATION_REQUEST_COUNTS.pending - 1,
    );
    expect(
      result.current.list.rows.find((row) => row.id === pendingRequest.id)
        ?.status,
    ).toBe("approved");
    expect(decideVerificationRequest).not.toHaveBeenCalled();
    expect(getAdminVerificationRequests).not.toHaveBeenCalled();
  });
});
