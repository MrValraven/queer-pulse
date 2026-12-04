import { act, renderHook, waitFor } from "@testing-library/react";
import type { InfiniteData } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_INQUIRIES } from "../adminInquiries.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  getAdminInquiries,
  updateInquiryStatus,
  type AdminInquiryDTO,
  type AdminInquiryListDTO,
} from "./adminInquiries.api";
import { inquiryQueue, useAdminInquiries } from "./useAdminInquiries";
import { useAdminInquiryMutations } from "./useAdminInquiryMutations";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminInquiries.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminInquiries.api")>()),
  getAdminInquiries: vi.fn(),
  updateInquiryStatus: vi.fn(),
}));

const newInquiry = ADMIN_INQUIRIES.find(
  (inquiry) => inquiry.status === "new" && !inquiry.isPriority,
)!;
const handledInquiry = ADMIN_INQUIRIES.find(
  (inquiry) => inquiry.status === "handled",
)!;

const NEW_TAB = { kind: "all", status: "new" } as const;
const ALL_TAB = { kind: "all", status: "all" } as const;

function pageOf(
  items: AdminInquiryDTO[],
  unhandledCount: number,
  pageNumber = 1,
): AdminInquiryListDTO {
  return {
    items,
    total: items.length,
    page: pageNumber,
    pageSize: 1,
    unhandledCount,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("inquiry queue", () => {
  it("serves the demo tab with the waiting count of its kind, without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(inquiryQueue, { demoMode: true });
    const { result } = renderHook(
      () => useAdminInquiries({ kind: "contact", status: "handled" }),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.inquiries.length).toBeGreaterThan(0),
    );
    expect(
      result.current.inquiries.every(
        (inquiry) => inquiry.kind === "contact" && inquiry.status === "handled",
      ),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.inquiries.length);
    expect(result.current.unhandledCount).toBe(
      ADMIN_INQUIRIES.filter(
        (inquiry) => inquiry.kind === "contact" && inquiry.status === "new",
      ).length,
    );
    expect(getAdminInquiries).not.toHaveBeenCalled();
  });

  it("puts a waiting safety concern first in the demo inbox", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(inquiryQueue, { demoMode: true });
    const { result } = renderHook(() => useAdminInquiries(ALL_TAB), {
      wrapper: harness.wrapper,
    });
    await waitFor(() =>
      expect(result.current.inquiries).toHaveLength(ADMIN_INQUIRIES.length),
    );
    const firstInquiry = result.current.inquiries[0];
    expect(firstInquiry?.isPriority && firstInquiry.status === "new").toBe(
      true,
    );
  });

  it("updates the row on every tab, nudges the count on the page holding it, and restores on error", async () => {
    const harness = createQueueHarness(inquiryQueue, { demoMode: false });
    harness.seedPage(NEW_TAB, pageOf([newInquiry], 3));
    const allTabData: InfiniteData<AdminInquiryListDTO, number> = {
      pages: [pageOf([handledInquiry], 3, 1), pageOf([newInquiry], 3, 2)],
      pageParams: [1, 2],
    };
    harness.queryClient.setQueryData(
      inquiryQueue.keyFor(false, ALL_TAB),
      allTabData,
    );
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(updateInquiryStatus).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useAdminInquiryMutations(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.setStatus({ id: newInquiry.id, status: "handled" }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(NEW_TAB)?.[0]?.status).toBe("handled"),
    );
    expect(harness.pagesOn(NEW_TAB)?.[0]?.unhandledCount).toBe(2);
    const allPages = harness.pagesOn(ALL_TAB);
    expect(allPages?.[0]?.items).toEqual([handledInquiry]);
    expect(allPages?.[0]?.unhandledCount).toBe(3);
    expect(allPages?.[1]?.items[0]?.status).toBe("handled");
    expect(allPages?.[1]?.unhandledCount).toBe(2);

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.pagesOn(NEW_TAB)).toEqual([pageOf([newInquiry], 3)]),
    );
    expect(harness.pagesOn(ALL_TAB)).toEqual(allTabData.pages);
  });

  it("leaves the count alone when the status does not change", async () => {
    const harness = createQueueHarness(inquiryQueue, { demoMode: false });
    harness.seedPage(ALL_TAB, pageOf([handledInquiry], 2));
    vi.mocked(updateInquiryStatus).mockResolvedValue(handledInquiry);
    const { result } = renderHook(() => useAdminInquiryMutations(), {
      wrapper: harness.wrapper,
    });
    const onSuccess = vi.fn();
    act(() =>
      result.current.setStatus(
        { id: handledInquiry.id, status: "handled" },
        { onSuccess },
      ),
    );
    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(harness.pagesOn(ALL_TAB)?.[0]?.unhandledCount).toBe(2);
  });

  it("refetches the whole queue once a live change settles", async () => {
    const harness = createQueueHarness(inquiryQueue, { demoMode: false });
    harness.seedPage(NEW_TAB, pageOf([newInquiry], 1));
    vi.mocked(updateInquiryStatus).mockResolvedValue({
      ...newInquiry,
      status: "handled",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useAdminInquiryMutations(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.setStatus({ id: newInquiry.id, status: "handled" }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [inquiryQueue.keyPrefix],
      }),
    );
    expect(updateInquiryStatus).toHaveBeenCalledWith(newInquiry.id, "handled");
  });
});
