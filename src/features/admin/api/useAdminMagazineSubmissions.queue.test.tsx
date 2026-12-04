import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_MAGAZINE_SUBMISSIONS } from "../adminMagazineSubmissions.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  decideAdminMagazineSubmission,
  getAdminMagazineSubmissions,
  reopenAdminMagazineSubmission,
  type AdminMagazineSubmissionDTO,
} from "./adminMagazineSubmissions.api";
import {
  magazineSubmissionQueue,
  useAdminMagazineSubmissions,
} from "./useAdminMagazineSubmissions";
import { useDecideMagazineSubmission } from "./useDecideMagazineSubmission";
import { useReopenMagazineSubmission } from "./useReopenMagazineSubmission";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminMagazineSubmissions.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminMagazineSubmissions.api")>()),
  decideAdminMagazineSubmission: vi.fn(),
  getAdminMagazineSubmissions: vi.fn(),
  reopenAdminMagazineSubmission: vi.fn(),
}));

const submittedStory = ADMIN_MAGAZINE_SUBMISSIONS.find(
  (submission) => submission.status === "submitted",
)!;
const rejectedStory = ADMIN_MAGAZINE_SUBMISSIONS.find(
  (submission) => submission.status === "rejected",
)!;

const SUBMITTED_TAB = { status: "submitted" } as const;
const REJECTED_TAB = { status: "rejected" } as const;
const ALL_TAB = { status: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("magazine submission queue", () => {
  it("serves the demo tab from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(magazineSubmissionQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useAdminMagazineSubmissions("submitted"),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.submissions.length).toBeGreaterThan(0),
    );
    expect(
      result.current.submissions.every(
        (submission) => submission.status === "submitted",
      ),
    ).toBe(true);
    expect(getAdminMagazineSubmissions).not.toHaveBeenCalled();
  });

  it("a decision updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(magazineSubmissionQueue, {
      demoMode: false,
    });
    harness.seedTab(SUBMITTED_TAB, [submittedStory]);
    harness.seedTab(ALL_TAB, [submittedStory, rejectedStory]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(decideAdminMagazineSubmission).mockImplementation(
      () =>
        new Promise<AdminMagazineSubmissionDTO>((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useDecideMagazineSubmission(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({
        id: submittedStory.id,
        decision: "declined",
        replyNote: "Not for this issue",
      }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(SUBMITTED_TAB)?.[0]?.status).toBe("rejected"),
    );
    const decided = harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("rejected");
    expect(decided?.decision).toBe("declined");
    expect(decided?.decisionNote).toBe("Not for this issue");
    expect(decided?.decidedAt).not.toBeNull();

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(SUBMITTED_TAB)).toEqual([submittedStory]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([submittedStory, rejectedStory]);
  });

  it("a reopen clears the verdict on every tab, counts up, and refetches once settled in live", async () => {
    const harness = createQueueHarness(magazineSubmissionQueue, {
      demoMode: false,
    });
    harness.seedTab(REJECTED_TAB, [rejectedStory]);
    harness.seedTab(ALL_TAB, [rejectedStory]);
    vi.mocked(reopenAdminMagazineSubmission).mockResolvedValue({
      ...rejectedStory,
      status: "submitted",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useReopenMagazineSubmission(), {
      wrapper: harness.wrapper,
    });

    act(() => result.current.reopen(rejectedStory.id));
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [magazineSubmissionQueue.keyPrefix],
      }),
    );
    for (const tab of [REJECTED_TAB, ALL_TAB]) {
      const reopened = harness.rowsOn(tab)?.[0];
      expect(reopened?.status).toBe("submitted");
      expect(reopened?.decision).toBeNull();
      expect(reopened?.decisionNote).toBeNull();
      expect(reopened?.decidedAt).toBeNull();
      expect(reopened?.reopenCount).toBe(rejectedStory.reopenCount + 1);
    }
    expect(reopenAdminMagazineSubmission).toHaveBeenCalledWith(
      rejectedStory.id,
    );
  });
});
