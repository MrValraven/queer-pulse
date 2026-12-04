import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_RESOURCE_SUGGESTIONS } from "../adminResourceSuggestions.data";
import { createQueueHarness } from "../queue/queueTestHarness";
import {
  approveResourceSuggestion,
  declineResourceSuggestion,
  getAdminResourceSuggestions,
  type AdminResourceSuggestionDTO,
  type ResourceListingWriteBody,
} from "./adminResourceSuggestions.api";
import { useAdminResourceSuggestionMutations } from "./useAdminResourceSuggestionMutations";
import {
  resourceSuggestionQueue,
  useAdminResourceSuggestions,
} from "./useAdminResourceSuggestions";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

vi.mock("./adminResourceSuggestions.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./adminResourceSuggestions.api")>()),
  approveResourceSuggestion: vi.fn(),
  archiveResourceSuggestion: vi.fn(),
  declineResourceSuggestion: vi.fn(),
  getAdminResourceSuggestions: vi.fn(),
}));

const pendingSuggestion = ADMIN_RESOURCE_SUGGESTIONS.find(
  (suggestion) => suggestion.status === "pending",
)!;
const approvedSuggestion = ADMIN_RESOURCE_SUGGESTIONS.find(
  (suggestion) => suggestion.status === "approved",
)!;
const reviewedListing = {
  title: pendingSuggestion.name,
} as Partial<ResourceListingWriteBody> as ResourceListingWriteBody;

const CATEGORY_TAB = { category: pendingSuggestion.category } as const;
const ALL_TAB = { category: "all" } as const;

beforeEach(() => {
  vi.clearAllMocks();
  demoHolder.demoMode = false;
});

describe("resource suggestion queue", () => {
  it("serves the demo tab narrowed by category without the network", async () => {
    demoHolder.demoMode = true;
    const harness = createQueueHarness(resourceSuggestionQueue, {
      demoMode: true,
    });
    const { result } = renderHook(
      () => useAdminResourceSuggestions(pendingSuggestion.category),
      { wrapper: harness.wrapper },
    );
    await waitFor(() =>
      expect(result.current.suggestions.length).toBeGreaterThan(0),
    );
    expect(result.current.suggestions).toContainEqual(pendingSuggestion);
    expect(
      result.current.suggestions.every(
        (suggestion) => suggestion.category === pendingSuggestion.category,
      ),
    ).toBe(true);
    expect(result.current.total).toBe(result.current.suggestions.length);
    expect(getAdminResourceSuggestions).not.toHaveBeenCalled();
  });

  it("updates the row on every tab and restores on error", async () => {
    const harness = createQueueHarness(resourceSuggestionQueue, {
      demoMode: false,
    });
    harness.seedTab(CATEGORY_TAB, [pendingSuggestion]);
    harness.seedTab(ALL_TAB, [pendingSuggestion, approvedSuggestion]);
    let rejectLive: (error: Error) => void = () => undefined;
    vi.mocked(approveResourceSuggestion).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectLive = reject;
        }),
    );
    const { result } = renderHook(() => useAdminResourceSuggestionMutations(), {
      wrapper: harness.wrapper,
    });

    act(() =>
      result.current.decide({
        id: pendingSuggestion.id,
        decision: "approve",
        listing: reviewedListing,
      }),
    );
    await waitFor(() =>
      expect(harness.rowsOn(CATEGORY_TAB)?.[0]?.status).toBe("approved"),
    );
    const decided: AdminResourceSuggestionDTO | undefined =
      harness.rowsOn(ALL_TAB)?.[0];
    expect(decided?.status).toBe("approved");
    expect(decided?.createdListingId).toBe("pending");
    expect(decided?.decidedAt).not.toBeNull();
    expect(harness.rowsOn(ALL_TAB)?.[1]).toEqual(approvedSuggestion);
    expect(approveResourceSuggestion).toHaveBeenCalledWith(
      pendingSuggestion.id,
      reviewedListing,
      undefined,
    );

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(CATEGORY_TAB)).toEqual([pendingSuggestion]),
    );
    expect(harness.rowsOn(ALL_TAB)).toEqual([
      pendingSuggestion,
      approvedSuggestion,
    ]);
  });

  it("refuses an approval without the reviewed listing and puts the row back", async () => {
    const harness = createQueueHarness(resourceSuggestionQueue, {
      demoMode: false,
    });
    harness.seedTab(ALL_TAB, [pendingSuggestion]);
    const { result } = renderHook(() => useAdminResourceSuggestionMutations(), {
      wrapper: harness.wrapper,
    });
    const onError = vi.fn();
    act(() =>
      result.current.decide(
        { id: pendingSuggestion.id, decision: "approve" },
        { onError },
      ),
    );
    await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
    expect(harness.rowsOn(ALL_TAB)).toEqual([pendingSuggestion]);
    expect(approveResourceSuggestion).not.toHaveBeenCalled();
  });

  it("refetches the whole queue once a live decision settles", async () => {
    const harness = createQueueHarness(resourceSuggestionQueue, {
      demoMode: false,
    });
    harness.seedTab(ALL_TAB, [pendingSuggestion]);
    vi.mocked(declineResourceSuggestion).mockResolvedValue({
      ...pendingSuggestion,
      status: "declined",
    });
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(() => useAdminResourceSuggestionMutations(), {
      wrapper: harness.wrapper,
    });
    act(() =>
      result.current.decide({
        id: pendingSuggestion.id,
        decision: "decline",
        note: "out of area",
      }),
    );
    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: [resourceSuggestionQueue.keyPrefix],
      }),
    );
    expect(declineResourceSuggestion).toHaveBeenCalledWith(
      pendingSuggestion.id,
      "out of area",
    );
    expect(harness.rowsOn(ALL_TAB)?.[0]?.status).toBe("declined");
  });
});
