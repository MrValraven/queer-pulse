import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../../shared/api/client";
import type {
  AdminCinemaSubmission,
  AdminCinemaSubmissionRow,
  AdminCinemaSubmissionsQuery,
  Paginated,
} from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { DEMO_CINEMA_ADMIN_SUBMISSIONS } from "../demo/cinemaAdminSubmissions.data";
import {
  useAcceptCinemaAdminSubmission,
  useCinemaAdminSubmission,
  useCinemaAdminSubmissions,
  useDeclineCinemaAdminSubmission,
} from "./useCinemaAdminSubmissions";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  getList: vi.fn<(query: AdminCinemaSubmissionsQuery) => Promise<unknown>>(),
  getOne: vi.fn<(submissionId: string) => Promise<unknown>>(),
  decline: vi.fn<(submissionId: string, body: unknown) => Promise<unknown>>(),
  accept: vi.fn<(submissionId: string, body: unknown) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminSubmissions.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../api/cinemaAdminSubmissions.api")
  >()),
  getAdminCinemaSubmissions: (query: AdminCinemaSubmissionsQuery) =>
    mocks.getList(query),
  getAdminCinemaSubmission: (submissionId: string) =>
    mocks.getOne(submissionId),
  declineAdminCinemaSubmission: (submissionId: string, body: unknown) =>
    mocks.decline(submissionId, body),
  acceptAdminCinemaSubmission: (submissionId: string, body: unknown) =>
    mocks.accept(submissionId, body),
}));

function receivedSubmission(): AdminCinemaSubmission {
  const submission = DEMO_CINEMA_ADMIN_SUBMISSIONS.find(
    (row) => row.status === "received",
  );
  if (!submission) throw new Error("the fixture has a received submission");
  return { ...submission };
}

function setup() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { queryClient, wrapper };
}

function notOpenRefusal(): ApiError {
  return new ApiError(409, "Conflict", {
    statusCode: 409,
    code: "cinema_submission_not_open",
    message: "Conflict",
  });
}

beforeEach(() => {
  mocks.isDemo = false;
  mocks.getList.mockReset();
  mocks.getOne.mockReset();
  mocks.decline.mockReset();
  mocks.accept.mockReset();
});

describe("useCinemaAdminSubmissions", () => {
  it("keeps the previous page on screen while the next filter loads", async () => {
    const received: Paginated<AdminCinemaSubmissionRow> = {
      items: [receivedSubmission()],
      total: 1,
      page: 1,
      pageSize: 20,
    };
    mocks.getList.mockImplementation((query) =>
      query.status === "received"
        ? Promise.resolve(received)
        : new Promise(() => undefined),
    );
    const { wrapper } = setup();
    const { result, rerender } = renderHook(
      ({ status }: { status: "received" | null }) =>
        useCinemaAdminSubmissions({ status, page: 1 }),
      { wrapper, initialProps: { status: "received" } },
    );
    await waitFor(() => expect(result.current.data).toBeDefined());
    rerender({ status: null });
    expect(result.current.data?.items).toHaveLength(1);
    expect(result.current.isPlaceholderData).toBe(true);
  });
});

describe("useCinemaAdminSubmission", () => {
  it("reads nothing while no submission is open", () => {
    const { wrapper } = setup();
    renderHook(() => useCinemaAdminSubmission(null), { wrapper });
    expect(mocks.getOne).not.toHaveBeenCalled();
  });
});

describe("submission decisions", () => {
  it("lowers the received count after a decline", async () => {
    const submission = receivedSubmission();
    mocks.decline.mockResolvedValue({
      ...submission,
      status: "declined",
      decisionNote: "Not for this programme",
    });
    const { queryClient, wrapper } = setup();
    queryClient.setQueryData(cinemaAdminKeys.counts(false), {
      submissionsReceived: 3,
      accessRequests: 0,
    });
    queryClient.setQueryData(
      cinemaAdminKeys.submissions(false, { status: "received", page: 1 }),
      { items: [], total: 0, page: 1, pageSize: 20 },
    );
    const { result } = renderHook(() => useDeclineCinemaAdminSubmission(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({
        submissionId: submission.id,
        body: { decisionNote: "Not for this programme" },
      }),
    );
    expect(mocks.decline).toHaveBeenCalledWith(submission.id, {
      decisionNote: "Not for this programme",
    });
    expect(
      queryClient.getQueryState(cinemaAdminKeys.counts(false))?.isInvalidated,
    ).toBe(true);
    expect(
      queryClient.getQueryState(
        cinemaAdminKeys.submissions(false, { status: "received", page: 1 }),
      )?.isInvalidated,
    ).toBe(true);
    expect(
      queryClient.getQueryData<AdminCinemaSubmission>(
        cinemaAdminKeys.submission(false, submission.id),
      )?.status,
    ).toBe("declined");
  });

  it("reads the submission again when it was already decided", async () => {
    const submission = receivedSubmission();
    mocks.getOne
      .mockResolvedValueOnce(submission)
      .mockResolvedValue({ ...submission, status: "accepted" });
    mocks.decline.mockRejectedValue(notOpenRefusal());
    const { wrapper } = setup();
    const { result } = renderHook(
      () => ({
        open: useCinemaAdminSubmission(submission.id),
        decline: useDeclineCinemaAdminSubmission(),
      }),
      { wrapper },
    );
    await waitFor(() =>
      expect(result.current.open.data?.status).toBe("received"),
    );
    const error = await act(() =>
      result.current.decline
        .mutateAsync({
          submissionId: submission.id,
          body: { decisionNote: "Too late" },
        })
        .catch((caught: unknown) => caught),
    );
    expect(error).toBeInstanceOf(ApiError);
    await waitFor(() =>
      expect(result.current.open.data?.status).toBe("accepted"),
    );
    expect(mocks.getOne).toHaveBeenCalledTimes(2);
  });

  it("does not read the submission again for any other refusal", async () => {
    const submission = receivedSubmission();
    mocks.getOne.mockResolvedValue(submission);
    mocks.decline.mockRejectedValue(new ApiError(500, "Server error"));
    const { wrapper } = setup();
    const { result } = renderHook(
      () => ({
        open: useCinemaAdminSubmission(submission.id),
        decline: useDeclineCinemaAdminSubmission(),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.open.data).toBeDefined());
    await act(() =>
      result.current.decline
        .mutateAsync({
          submissionId: submission.id,
          body: { decisionNote: "Too late" },
        })
        .catch((caught: unknown) => caught),
    );
    expect(mocks.getOne).toHaveBeenCalledTimes(1);
  });

  it("invalidates the film list when accepting creates a draft", async () => {
    const submission = receivedSubmission();
    mocks.accept.mockResolvedValue({ ...submission, status: "accepted" });
    const { queryClient, wrapper } = setup();
    const titlesKey = cinemaAdminKeys.titles(false, {
      filter: "all",
      q: "",
      page: 1,
    });
    queryClient.setQueryData(titlesKey, { items: [] });
    const { result } = renderHook(() => useAcceptCinemaAdminSubmission(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({
        submissionId: submission.id,
        body: { createDraftTitle: true, kind: "film" },
      }),
    );
    expect(queryClient.getQueryState(titlesKey)?.isInvalidated).toBe(true);
  });

  it("leaves the film list alone when accepting creates no draft", async () => {
    const submission = receivedSubmission();
    mocks.accept.mockResolvedValue({ ...submission, status: "accepted" });
    const { queryClient, wrapper } = setup();
    const titlesKey = cinemaAdminKeys.titles(false, {
      filter: "all",
      q: "",
      page: 1,
    });
    queryClient.setQueryData(titlesKey, { items: [] });
    const { result } = renderHook(() => useAcceptCinemaAdminSubmission(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({
        submissionId: submission.id,
        body: { createDraftTitle: false },
      }),
    );
    expect(queryClient.getQueryState(titlesKey)?.isInvalidated).toBe(false);
  });
});
