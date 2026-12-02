import {
  QueryClient,
  QueryClientProvider,
  type InfiniteData,
} from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../../shared/api/client";
import type {
  AdminCinemaAccessRequest,
  AdminCinemaAccessRequestPage,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import {
  useCinemaAdminAccessRequests,
  useDismissCinemaAccessRequest,
  useGrantCinemaAccessRequest,
} from "./useCinemaAdminAccessRequests";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  getRequests:
    vi.fn<(cursor: string | null) => Promise<AdminCinemaAccessRequestPage>>(),
  grantRequest: vi.fn<(requestId: string) => Promise<unknown>>(),
  dismissRequest: vi.fn<(requestId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminAccess.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/cinemaAdminAccess.api")>()),
  getAdminCinemaAccessRequests: (cursor: string | null) =>
    mocks.getRequests(cursor),
  grantAdminCinemaAccessRequest: (requestId: string) =>
    mocks.grantRequest(requestId),
  dismissAdminCinemaAccessRequest: (requestId: string) =>
    mocks.dismissRequest(requestId),
}));

const GRANT: CinemaAccessGrant = {
  userId: "member-a",
  grantedAt: "2026-11-30T10:00:00.000Z",
  grantedBy: { id: "staff", displayName: "Sofia" },
};

function requestRow(id: string): AdminCinemaAccessRequest {
  return {
    id,
    member: { id: `member-${id}`, slug: id, displayName: id, avatarUrl: null },
    requestedAt: "2026-11-01T10:00:00.000Z",
    isFromInvite: false,
  };
}

const FIRST_PAGE: AdminCinemaAccessRequestPage = {
  items: [requestRow("a"), requestRow("b")],
  nextCursor: "cursor-2",
  totalCount: 3,
};
const SECOND_PAGE: AdminCinemaAccessRequestPage = {
  items: [requestRow("c")],
  nextCursor: null,
  totalCount: 3,
};

function setup() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, wrapper };
}

function loadedIds(
  data: InfiniteData<AdminCinemaAccessRequestPage> | undefined,
): string[] {
  return data?.pages.flatMap((page) => page.items.map((row) => row.id)) ?? [];
}

/** Both pages of the three-row list, loaded through the hook. */
async function loadBothPages(
  wrapper: ({ children }: { children: ReactNode }) => ReactNode,
) {
  const rendered = renderHook(
    () => ({
      list: useCinemaAdminAccessRequests(),
      grant: useGrantCinemaAccessRequest(),
      dismiss: useDismissCinemaAccessRequest(),
    }),
    { wrapper },
  );
  await waitFor(() => expect(rendered.result.current.list.data).toBeDefined());
  await act(() => rendered.result.current.list.fetchNextPage());
  await waitFor(() =>
    expect(rendered.result.current.list.data?.pages).toHaveLength(2),
  );
  return rendered;
}

function notFoundRefusal(): ApiError {
  return new ApiError(404, "Not found", {
    statusCode: 404,
    code: "cinema_access_request_not_found",
    message: "Not found",
  });
}

beforeEach(() => {
  mocks.isDemo = false;
  resetCinemaAdminDemoStateForTests();
  mocks.getRequests.mockReset();
  mocks.getRequests.mockImplementation((cursor) =>
    Promise.resolve(cursor === null ? FIRST_PAGE : SECOND_PAGE),
  );
  mocks.grantRequest.mockReset();
  mocks.dismissRequest.mockReset();
});

describe("Waiting for Cinema hooks (live)", () => {
  it("pages on demand and never fetches the next page by itself", async () => {
    const { wrapper } = setup();
    const { result } = renderHook(() => useCinemaAdminAccessRequests(), {
      wrapper,
    });
    await waitFor(() => expect(result.current.data).toBeDefined());
    expect(result.current.hasNextPage).toBe(true);
    expect(mocks.getRequests).toHaveBeenCalledTimes(1);
    await act(() => result.current.fetchNextPage());
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2));
    expect(mocks.getRequests).toHaveBeenLastCalledWith("cursor-2");
    expect(result.current.hasNextPage).toBe(false);
  });

  it("drops a granted row and lowers the total", async () => {
    mocks.grantRequest.mockResolvedValue(GRANT);
    const { queryClient, wrapper } = setup();
    const { result } = await loadBothPages(wrapper);
    queryClient.setQueryData(cinemaAdminKeys.counts(false), {
      submissionsReceived: 0,
      accessRequests: 3,
    });
    queryClient.setQueryData(
      cinemaAdminKeys.memberAccess(false, "member-a"),
      null,
    );
    await act(() => result.current.grant.mutateAsync(requestRow("a")));
    expect(mocks.grantRequest).toHaveBeenCalledWith("a");
    await waitFor(() =>
      expect(loadedIds(result.current.list.data)).toEqual(["b", "c"]),
    );
    for (const page of result.current.list.data?.pages ?? [])
      expect(page.totalCount).toBe(2);
    expect(
      queryClient.getQueryState(cinemaAdminKeys.counts(false))?.isInvalidated,
    ).toBe(true);
    expect(
      queryClient.getQueryState(cinemaAdminKeys.memberAccess(false, "member-a"))
        ?.isInvalidated,
    ).toBe(true);
  });

  it("dismisses a row quietly and lowers the total", async () => {
    mocks.dismissRequest.mockResolvedValue(undefined);
    const { wrapper } = setup();
    const { result } = await loadBothPages(wrapper);
    await act(() => result.current.dismiss.mutateAsync(requestRow("b")));
    expect(mocks.dismissRequest).toHaveBeenCalledWith("b");
    await waitFor(() =>
      expect(loadedIds(result.current.list.data)).toEqual(["a", "c"]),
    );
    expect(result.current.list.data?.pages[0]?.totalCount).toBe(2);
  });

  it("drops a row someone else already handled and still names the refusal", async () => {
    mocks.grantRequest.mockRejectedValue(notFoundRefusal());
    const { wrapper } = setup();
    const { result } = await loadBothPages(wrapper);
    const error = await act(() =>
      result.current.grant
        .mutateAsync(requestRow("a"))
        .catch((caught: unknown) => caught),
    );
    expect(error).toBeInstanceOf(ApiError);
    await waitFor(() =>
      expect(loadedIds(result.current.list.data)).toEqual(["b", "c"]),
    );
    await waitFor(() =>
      expect(result.current.grant.error).toBeInstanceOf(ApiError),
    );
  });

  it("drops the row of a dismiss that answers 404 and still names the refusal", async () => {
    mocks.dismissRequest.mockRejectedValue(notFoundRefusal());
    const { wrapper } = setup();
    const { result } = await loadBothPages(wrapper);
    await act(() =>
      result.current.dismiss
        .mutateAsync(requestRow("c"))
        .catch((caught: unknown) => caught),
    );
    await waitFor(() =>
      expect(loadedIds(result.current.list.data)).toEqual(["a", "b"]),
    );
    expect(result.current.dismiss.error).toBeInstanceOf(ApiError);
  });

  it("keeps the row when the failure is any other refusal", async () => {
    mocks.dismissRequest.mockRejectedValue(new ApiError(500, "Server error"));
    const { wrapper } = setup();
    const { result } = await loadBothPages(wrapper);
    await act(() =>
      result.current.dismiss
        .mutateAsync(requestRow("a"))
        .catch((caught: unknown) => caught),
    );
    expect(loadedIds(result.current.list.data)).toEqual(["a", "b", "c"]);
  });

  it("loads nothing for an editorial-only viewer", async () => {
    const { wrapper } = setup();
    const { result } = renderHook(
      () => useCinemaAdminAccessRequests({ isEnabled: false }),
      { wrapper },
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(mocks.getRequests).not.toHaveBeenCalled();
    expect(result.current.data).toBeUndefined();
  });
});

describe("Waiting for Cinema hooks (demo)", () => {
  it("grants without the network, drops the row and writes the grant to the drawer key", async () => {
    mocks.isDemo = true;
    const { queryClient, wrapper } = setup();
    const { result } = renderHook(
      () => ({
        list: useCinemaAdminAccessRequests(),
        grant: useGrantCinemaAccessRequest(),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.list.data).toBeDefined());
    const firstRow = result.current.list.data?.pages[0]?.items[0];
    if (!firstRow) throw new Error("the demo list has a first row");
    const totalBefore = result.current.list.data?.pages[0]?.totalCount ?? 0;
    await act(() => result.current.grant.mutateAsync(firstRow));
    expect(mocks.grantRequest).not.toHaveBeenCalled();
    expect(mocks.getRequests).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(loadedIds(result.current.list.data)).not.toContain(firstRow.id),
    );
    expect(result.current.list.data?.pages[0]?.totalCount).toBe(
      totalBefore - 1,
    );
    expect(
      queryClient.getQueryData<CinemaAccessGrant>(
        cinemaAdminKeys.memberAccess(true, firstRow.member.id),
      )?.userId,
    ).toBe(firstRow.member.id);
  });
});
