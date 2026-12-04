import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import type { ToastContextValue } from "../../../shared/components/feedback/toastContext";
import type { Translation } from "../../../shared/i18n/useTranslation";
import { ADMIN_FORUM_REVIEW_THREADS } from "../adminForumReview.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getForumReviewQueue,
  reviewForumThread,
  type AdminForumReviewThread,
} from "./adminForumReview.api";
import {
  forumReviewQueue,
  useAdminForumReview,
  useReviewForumThread,
} from "./useAdminForumReview";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));
const toastHolder = vi.hoisted(() => ({ showToast: vi.fn() }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("../../../shared/components/feedback/useToast", () => ({
  useToast: () =>
    ({
      showToast: toastHolder.showToast,
    }) as Partial<ToastContextValue> as ToastContextValue,
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () =>
    ({
      t: (key: string) => key,
    }) as Partial<Translation> as Translation,
}));

vi.mock("./adminForumReview.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminForumReview.api")>()),
  getForumReviewQueue: vi.fn(),
  reviewForumThread: vi.fn(),
}));

const [firstThread, secondThread] = ADMIN_FORUM_REVIEW_THREADS as [
  AdminForumReviewThread,
  AdminForumReviewThread,
];

const QUEUE_TAB = {};

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("forum review queue", () => {
  it("keys the queue by mode alone", () => {
    expect(forumReviewQueue.keyFor(false, QUEUE_TAB)).toEqual([
      "admin-forum-review",
      false,
    ]);
  });

  it("serves the demo threads from the fixture without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(forumReviewQueue, { demoMode: true });
    const { result } = renderHook(() => useAdminForumReview(), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.threads).toEqual(ADMIN_FORUM_REVIEW_THREADS),
    );
    expect(result.current.hasNextPage).toBe(false);
    expect(getForumReviewQueue).not.toHaveBeenCalled();
  });

  it("removes the decided thread by slug before its toast, then refetches the queue and the triage counts", async () => {
    const harness = createQueueHarness(forumReviewQueue, { demoMode: false });
    harness.seedTab(QUEUE_TAB, [firstThread, secondThread]);
    vi.mocked(reviewForumThread).mockResolvedValue(firstThread);
    let rowsAtToast: AdminForumReviewThread[] | undefined;
    toastHolder.showToast.mockImplementation(() => {
      rowsAtToast = harness.rowsOn(QUEUE_TAB);
      return 1;
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useReviewForumThread(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.review({ slug: firstThread.slug, decision: "approve" }),
    );
    await waitFor(() =>
      expect(toastHolder.showToast).toHaveBeenCalledWith(
        "admin:adminForumReview.toast.approved",
        "success",
      ),
    );
    expect(rowsAtToast).toEqual([secondThread]);
    expect(harness.rowsOn(QUEUE_TAB)).toEqual([secondThread]);
    await waitFor(() =>
      expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual([
        { queryKey: [forumReviewQueue.keyPrefix] },
        { queryKey: ["admin-queues"] },
      ]),
    );
  });

  it("keeps the thread after a conflict, toasts it and still refetches once settled", async () => {
    const harness = createQueueHarness(forumReviewQueue, { demoMode: false });
    harness.seedTab(QUEUE_TAB, [firstThread, secondThread]);
    vi.mocked(reviewForumThread).mockRejectedValue(
      new ApiError(409, "Already decided"),
    );
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useReviewForumThread(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.review({ slug: firstThread.slug, decision: "reject" }),
    );
    await waitFor(() =>
      expect(toastHolder.showToast).toHaveBeenCalledWith(
        "admin:adminForumReview.toast.conflict",
        "error",
      ),
    );
    expect(harness.rowsOn(QUEUE_TAB)).toEqual([firstThread, secondThread]);
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [forumReviewQueue.keyPrefix],
      }),
    );
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ["admin-queues"] });
  });
});
