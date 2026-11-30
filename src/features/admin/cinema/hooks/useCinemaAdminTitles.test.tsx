import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type {
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  AdminCinemaTitlesQuery,
} from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import {
  useCinemaAdminTitle,
  useCinemaAdminTitles,
} from "./useCinemaAdminTitles";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  getTitles: vi.fn<(query: AdminCinemaTitlesQuery) => Promise<unknown>>(),
  getTitle: vi.fn<(titleId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminTitles.api", () => ({
  getAdminCinemaTitles: (query: AdminCinemaTitlesQuery) =>
    mocks.getTitles(query),
  getAdminCinemaTitle: (titleId: string) => mocks.getTitle(titleId),
}));

const QUERY: AdminCinemaTitlesQuery = { filter: "all", q: "", page: 1 };

const ROW: AdminCinemaTitleRow = {
  id: "title-1",
  slug: "salt-water",
  kind: "short",
  title: "Salt Water",
  format: "essay",
  status: "ready",
  coverImageUrl: null,
  durationSeconds: 900,
  publishedAt: null,
  removedAt: null,
  viewCount: 0,
  updatedAt: "2026-11-30T10:00:00.000Z",
};

function titleWith(status: AdminCinemaTitle["status"]): AdminCinemaTitle {
  return {
    ...ROW,
    status,
    description: null,
    directorStatement: null,
    year: null,
    countries: [],
    spokenLanguages: [],
    moods: [],
    hasPhotosensitivityWarning: false,
    errorMessage: null,
    hasPendingReplacement: false,
    removedReasonCode: null,
    removedNote: null,
    removedBy: null,
    credits: [],
    contentNotes: [],
    captionTracks: [],
    sourceSubmissionId: null,
    createdAt: "2026-11-01T10:00:00.000Z",
  };
}

function makeClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: 0, gcTime: 0 } },
  });
}

function wrapperFor(client: QueryClient) {
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

describe("useCinemaAdminTitles", () => {
  beforeEach(() => {
    mocks.isDemo = false;
    mocks.getTitles.mockReset();
    mocks.getTitle.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("reads the demo store in demo without a network call", async () => {
    mocks.isDemo = true;
    const client = makeClient();
    const { result } = renderHook(() => useCinemaAdminTitles(QUERY), {
      wrapper: wrapperFor(client),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 4000,
    });
    expect(result.current.data?.items.length).toBeGreaterThan(0);
    expect(mocks.getTitles).not.toHaveBeenCalled();
  });

  it("marks a typed search as a private query key", async () => {
    mocks.getTitles.mockResolvedValue({
      items: [ROW],
      total: 1,
      page: 1,
      pageSize: 24,
    });
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false, staleTime: 0 } },
    });
    const typed: AdminCinemaTitlesQuery = { ...QUERY, q: "salt" };
    const { result } = renderHook(() => useCinemaAdminTitles(typed), {
      wrapper: wrapperFor(client),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const typedQuery = client
      .getQueryCache()
      .find({ queryKey: cinemaAdminKeys.titles(false, typed) });
    expect(typedQuery?.meta?.isPrivateQueryKey).toBe(true);
    const { result: blankResult } = renderHook(
      () => useCinemaAdminTitles(QUERY),
      { wrapper: wrapperFor(client) },
    );
    await waitFor(() => expect(blankResult.current.isSuccess).toBe(true));
    const blankQuery = client
      .getQueryCache()
      .find({ queryKey: cinemaAdminKeys.titles(false, QUERY) });
    expect(blankQuery?.meta?.isPrivateQueryKey).toBe(false);
  });

  it("polls a processing film every five seconds and stops at ready", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    mocks.getTitle
      .mockResolvedValueOnce(titleWith("processing"))
      .mockResolvedValueOnce(titleWith("ready"));
    const client = makeClient();
    const { result } = renderHook(() => useCinemaAdminTitle("title-1"), {
      wrapper: wrapperFor(client),
    });
    await waitFor(() => expect(result.current.data?.status).toBe("processing"));
    expect(mocks.getTitle).toHaveBeenCalledTimes(1);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });
    await waitFor(() => expect(result.current.data?.status).toBe("ready"));
    expect(mocks.getTitle).toHaveBeenCalledTimes(2);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(mocks.getTitle).toHaveBeenCalledTimes(2);
  });
});
