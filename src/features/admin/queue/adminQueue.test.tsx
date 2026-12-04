import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ItemsPage } from "../../../shared/api/pagination";
import { adminQueue, type AdminQueueConfig } from "./adminQueue";
import { createKeyCodec } from "./keyCodec";
import { createQueueHarness } from "./queueTestHarness";

const demoHolder = vi.hoisted(() => ({ demoMode: false }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoHolder.demoMode }),
}));

interface TestRow {
  id: string;
  status: "waiting" | "done";
  name: string;
}

interface TestFilter {
  status: "waiting" | "done" | "all";
  search: string;
}

const WAITING: TestFilter = { status: "waiting", search: "" };
const DONE: TestFilter = { status: "done", search: "" };
const ALL: TestFilter = { status: "all", search: "" };

const firstRow: TestRow = { id: "row-1", status: "waiting", name: "Alba" };
const secondRow: TestRow = { id: "row-2", status: "waiting", name: "Bruno" };

const fetchPage = vi.fn<() => Promise<ItemsPage<TestRow>>>();

function buildQueue(
  overrides: Partial<
    AdminQueueConfig<TestRow, TestFilter, ItemsPage<TestRow>, number>
  > = {},
) {
  return adminQueue<TestRow, TestFilter>({
    keyPrefix: "test-queue",
    filterFields: ["status", "search"],
    fetchPage,
    demoRows: () => [secondRow, firstRow],
    demoOrder: (first, second) => first.name.localeCompare(second.name),
    matchesFilter: (row, { status }) =>
      status === "all" || row.status === status,
    ...overrides,
  });
}

beforeEach(() => {
  fetchPage.mockReset();
  demoHolder.demoMode = false;
});

describe("key layout", () => {
  it("builds and reads back each layout without a caller indexing a key", () => {
    const codec = createKeyCodec<TestFilter>(
      "queue",
      ["status", "search"],
      "demoModeThenFilter",
    );
    expect(codec.encode(true, WAITING)).toEqual(["queue", true, "waiting", ""]);
    expect(codec.decode(["queue", true, "waiting", ""])).toEqual({
      demoMode: true,
      filter: WAITING,
    });
    expect(codec.decode(["queue", "editable", "ref", true])).toBeUndefined();
    expect(codec.leadingKey(false, { status: "done" })).toEqual([
      "queue",
      false,
      "done",
    ]);

    const statusFirst = createKeyCodec<{ status: string }>(
      "queue",
      ["status"],
      "filterThenDemoMode",
    );
    expect(statusFirst.encode(false, { status: "past" })).toEqual([
      "queue",
      "past",
      false,
    ]);
    expect(
      statusFirst.decode(["queue", "history", "user", false]),
    ).toBeUndefined();

    const objectSlot = createKeyCodec<TestFilter>("queue", [], "filterObject");
    expect(objectSlot.decode(["queue", false, WAITING])).toEqual({
      demoMode: false,
      filter: WAITING,
    });
  });
});

describe("useList", () => {
  it("serves demo rows for the tab, in demo order, as one page, without the network", async () => {
    demoHolder.demoMode = true;
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: true });
    const { result } = renderHook(() => queue.useList(WAITING), {
      wrapper: harness.wrapper,
    });
    await waitFor(() => expect(result.current.rows).toHaveLength(2));
    expect(result.current.rows.map((row) => row.id)).toEqual([
      "row-1",
      "row-2",
    ]);
    expect(result.current.total).toBe(2);
    expect(fetchPage).not.toHaveBeenCalled();
  });

  it("pages through live mode by page number", async () => {
    fetchPage
      .mockResolvedValueOnce({
        items: [firstRow],
        total: 2,
        page: 1,
        pageSize: 1,
      })
      .mockResolvedValueOnce({
        items: [secondRow],
        total: 2,
        page: 2,
        pageSize: 1,
      });
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: false });
    const { result } = renderHook(() => queue.useList(WAITING), {
      wrapper: harness.wrapper,
    });
    await waitFor(() => expect(result.current.rows).toHaveLength(1));
    expect(result.current.query.hasNextPage).toBe(true);
    // react-query notifies observers on a later tick, so the hook re-renders
    // with the second page after fetchNextPage resolves.
    act(() => {
      void result.current.query.fetchNextPage();
    });
    await waitFor(() =>
      expect(result.current.rows.map((row) => row.id)).toEqual([
        "row-1",
        "row-2",
      ]),
    );
    expect(fetchPage).toHaveBeenLastCalledWith(
      expect.objectContaining({ filter: WAITING, pageParam: 2 }),
    );
  });
});

describe("useDecision", () => {
  it("deciding a row on the waiting tab removes it there, updates it on all, restores both on error", async () => {
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: false });
    harness.seedTab(WAITING, [firstRow, secondRow]);
    harness.seedTab(ALL, [firstRow, secondRow]);
    let rejectLive: (error: Error) => void = () => undefined;
    const { result } = renderHook(
      () =>
        queue.useDecision<{ row: TestRow }>({
          live: () =>
            new Promise((_resolve, reject) => {
              rejectLive = reject;
            }),
          rowChange: {
            kind: "optimisticRow",
            row: ({ row }) => ({ ...row, status: "done" }),
          },
        }),
      { wrapper: harness.wrapper },
    );

    act(() => result.current.mutate({ row: firstRow }));
    await waitFor(() => expect(harness.rowsOn(WAITING)).toEqual([secondRow]));
    expect(harness.rowsOn(ALL)?.[0]?.status).toBe("done");

    act(() => rejectLive(new Error("refused")));
    await waitFor(() =>
      expect(harness.rowsOn(WAITING)).toEqual([firstRow, secondRow]),
    );
    expect(harness.rowsOn(ALL)).toEqual([firstRow, secondRow]);
  });

  it("refetches the prefix and the extra keys once a live decision settles", async () => {
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: false });
    harness.seedTab(WAITING, [firstRow]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(
      () =>
        queue.useDecision<{ row: TestRow }>({
          live: () => Promise.resolve(undefined),
          rowChange: { kind: "optimisticRemoval", rowId: ({ row }) => row.id },
          alsoInvalidate: () => [["other-queue"]],
        }),
      { wrapper: harness.wrapper },
    );
    await act(async () => {
      await result.current.mutateAsync({ row: firstRow });
    });
    expect(harness.rowsOn(WAITING)).toEqual([]);
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ["test-queue"] });
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ["other-queue"] });
  });

  it("writes a result change only after success and leaves the other mode alone", async () => {
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: false });
    harness.seedTab(WAITING, [firstRow]);
    const demoKey = queue.keyFor(true, WAITING);
    harness.queryClient.setQueryData(demoKey, {
      pages: [{ items: [firstRow], total: 1, page: 1, pageSize: 1 }],
      pageParams: [1],
    });
    const { result } = renderHook(
      () =>
        queue.useDecision<{ row: TestRow }, TestRow>({
          live: ({ row }) => Promise.resolve({ ...row, status: "done" }),
          demoResult: ({ row }) => row,
          rowChange: { kind: "resultRow", row: (decided) => decided },
          invalidateWhen: "never",
        }),
      { wrapper: harness.wrapper },
    );
    await act(async () => {
      await result.current.mutateAsync({ row: firstRow });
    });
    expect(harness.rowsOn(WAITING)).toEqual([]);
    expect(
      harness.queryClient.getQueryData<{ pages: ItemsPage<TestRow>[] }>(demoKey)
        ?.pages[0]?.items,
    ).toEqual([firstRow]);
  });

  it("keeps the row on every tab when the queue does not drop", async () => {
    const queue = buildQueue({ shouldDropRowsLeavingFilter: false });
    const harness = createQueueHarness(queue, { demoMode: false });
    harness.seedTab(WAITING, [firstRow]);
    const { result } = renderHook(
      () =>
        queue.useDecision<{ id: string }>({
          live: () => Promise.resolve(undefined),
          rowChange: {
            kind: "optimisticUpdate",
            rowId: ({ id }) => id,
            update: (existingRow) => ({ ...existingRow, status: "done" }),
          },
        }),
      { wrapper: harness.wrapper },
    );
    await act(async () => {
      await result.current.mutateAsync({ id: "row-1" });
    });
    expect(harness.rowsOn(WAITING)).toEqual([{ ...firstRow, status: "done" }]);
  });

  it("moves a row into the first page of a tab it now matches", () => {
    const queue = buildQueue({ rowsEnteringFilter: "prependToFirstPage" });
    const harness = createQueueHarness(queue, { demoMode: false });
    const doneRow: TestRow = { id: "row-3", status: "done", name: "Carla" };
    harness.seedTab(WAITING, [firstRow]);
    harness.seedTab(DONE, [doneRow]);
    act(() =>
      queue
        .cacheFor(harness.queryClient, false)
        .writeRow({ ...firstRow, status: "done" }),
    );
    expect(harness.rowsOn(WAITING)).toEqual([]);
    expect(harness.rowsOn(DONE)?.map((row) => row.id)).toEqual([
      "row-1",
      "row-3",
    ]);
  });

  it("settles membership only on tabs that no longer admit the row, adjusting their pages", () => {
    const queue = buildQueue({
      shouldDropRowsLeavingFilter: false,
      adjustPageAfterRowChange: (page, change) =>
        change.nextRow === null
          ? { ...page, total: Math.max(0, page.total - 1) }
          : page,
    });
    const harness = createQueueHarness(queue, { demoMode: false });
    const decidedRow: TestRow = { ...firstRow, status: "done" };
    harness.seedTab(WAITING, [decidedRow, secondRow]);
    harness.seedTab(ALL, [decidedRow, secondRow]);
    queue.cacheFor(harness.queryClient, false).settleMembership(decidedRow);
    expect(harness.rowsOn(WAITING)).toEqual([secondRow]);
    expect(harness.pagesOn(WAITING)?.[0]?.total).toBe(1);
    expect(harness.pagesOn(ALL)?.[0]?.total).toBe(2);
  });

  it("never calls the network or refetches in demo mode", async () => {
    demoHolder.demoMode = true;
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const live = vi.fn(() => Promise.resolve(undefined));
    const queue = buildQueue();
    const harness = createQueueHarness(queue, { demoMode: true });
    harness.seedTab(WAITING, [firstRow]);
    const invalidate = vi.spyOn(harness.queryClient, "invalidateQueries");
    const { result } = renderHook(
      () =>
        queue.useDecision<{ row: TestRow }>({
          live,
          rowChange: {
            kind: "optimisticRow",
            row: ({ row }) => ({ ...row, status: "done" }),
          },
        }),
      { wrapper: harness.wrapper },
    );
    const decision = result.current.mutateAsync({ row: firstRow });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(400);
      await decision;
    });
    vi.useRealTimers();
    expect(live).not.toHaveBeenCalled();
    expect(invalidate).not.toHaveBeenCalled();
    expect(harness.rowsOn(WAITING)).toEqual([]);
  });
});
