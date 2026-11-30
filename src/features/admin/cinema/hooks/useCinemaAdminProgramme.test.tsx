import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import type { AdminCinemaProgrammeWeek } from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import {
  programmeWeeksOf,
  useCinemaAdminProgramme,
  useDeleteCinemaAdminProgrammeWeek,
  useSaveCinemaAdminProgrammeWeek,
} from "./useCinemaAdminProgramme";

const mocks = vi.hoisted(() => ({
  isDemo: false,
  getProgramme: vi.fn<(before: string | null) => Promise<unknown>>(),
  saveWeek: vi.fn<(weekStartsOn: string, body: unknown) => Promise<unknown>>(),
  deleteWeek: vi.fn<(weekStartsOn: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.isDemo }),
}));
vi.mock("../../api/cinemaAdminCuration.api", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../api/cinemaAdminCuration.api")
  >()),
  getAdminCinemaProgramme: (before: string | null) =>
    mocks.getProgramme(before),
  saveAdminCinemaProgrammeWeek: (weekStartsOn: string, body: unknown) =>
    mocks.saveWeek(weekStartsOn, body),
  deleteAdminCinemaProgrammeWeek: (weekStartsOn: string) =>
    mocks.deleteWeek(weekStartsOn),
}));

function weekOf(weekStartsOn: string): AdminCinemaProgrammeWeek {
  return { weekStartsOn, picks: [], isCurrent: false };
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

const FIRST_PAGE = ["2026-12-14", "2026-12-07", "2026-11-30", "2026-08-31"];

beforeEach(() => {
  mocks.isDemo = false;
  mocks.getProgramme.mockReset();
  mocks.saveWeek.mockReset();
  mocks.deleteWeek.mockReset();
});

describe("useCinemaAdminProgramme", () => {
  it("loads earlier weeks before the oldest one shown", async () => {
    mocks.getProgramme.mockImplementation((before) =>
      Promise.resolve(
        before === null
          ? FIRST_PAGE.map(weekOf)
          : ["2026-08-24", "2026-08-17"].map(weekOf),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => useCinemaAdminProgramme(), { wrapper });
    await waitFor(() => expect(result.current.data).toBeDefined());
    expect(mocks.getProgramme).toHaveBeenCalledTimes(1);
    expect(mocks.getProgramme).toHaveBeenLastCalledWith(null);
    expect(result.current.hasNextPage).toBe(true);
    await act(() => result.current.fetchNextPage());
    expect(mocks.getProgramme).toHaveBeenLastCalledWith("2026-08-31");
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2));
  });

  it("shows each week once when pages overlap on future weeks", async () => {
    mocks.getProgramme.mockImplementation((before) =>
      Promise.resolve(
        before === null
          ? FIRST_PAGE.map(weekOf)
          : ["2026-12-14", "2026-12-07", "2026-08-24"].map(weekOf),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => useCinemaAdminProgramme(), { wrapper });
    await waitFor(() => expect(result.current.data).toBeDefined());
    await act(() => result.current.fetchNextPage());
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2));
    expect(
      programmeWeeksOf(result.current.data).map((week) => week.weekStartsOn),
    ).toEqual([
      "2026-12-14",
      "2026-12-07",
      "2026-11-30",
      "2026-08-31",
      "2026-08-24",
    ]);
  });

  it("stops paging when a page reaches no further back than the request", async () => {
    mocks.getProgramme.mockImplementation((before) =>
      Promise.resolve(
        before === null
          ? FIRST_PAGE.map(weekOf)
          : ["2026-12-14", "2026-12-07"].map(weekOf),
      ),
    );
    const { wrapper } = setup();
    const { result } = renderHook(() => useCinemaAdminProgramme(), { wrapper });
    await waitFor(() => expect(result.current.data).toBeDefined());
    await act(() => result.current.fetchNextPage());
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2));
    expect(result.current.hasNextPage).toBe(false);
  });

  it("flattens nothing for an unloaded programme", () => {
    expect(programmeWeeksOf(undefined)).toEqual([]);
  });
});

describe("programme week mutations", () => {
  it("refuses a Tuesday before calling the server", async () => {
    const { wrapper } = setup();
    const { result } = renderHook(() => useSaveCinemaAdminProgrammeWeek(), {
      wrapper,
    });
    const error = await act(() =>
      result.current
        .mutateAsync({ weekStartsOn: "2026-12-01", body: { picks: [] } })
        .catch((caught: unknown) => caught),
    );
    expect(cinemaErrorCodeOf(error)).toBe("cinema_programme_week_not_monday");
    expect(mocks.saveWeek).not.toHaveBeenCalled();
  });

  it("refuses a date that does not exist before calling the server", async () => {
    const { wrapper } = setup();
    const { result } = renderHook(() => useSaveCinemaAdminProgrammeWeek(), {
      wrapper,
    });
    const error = await act(() =>
      result.current
        .mutateAsync({ weekStartsOn: "2026-02-30", body: { picks: [] } })
        .catch((caught: unknown) => caught),
    );
    expect(cinemaErrorCodeOf(error)).toBe("cinema_programme_week_not_monday");
    expect(mocks.saveWeek).not.toHaveBeenCalled();
  });

  it("saves a Monday and reads the programme again", async () => {
    mocks.saveWeek.mockResolvedValue(weekOf("2026-11-30"));
    const { queryClient, wrapper } = setup();
    queryClient.setQueryData(cinemaAdminKeys.programme(false), {
      pages: [FIRST_PAGE.map(weekOf)],
      pageParams: [null],
    });
    const { result } = renderHook(() => useSaveCinemaAdminProgrammeWeek(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({
        weekStartsOn: "2026-11-30",
        body: { picks: [] },
      }),
    );
    expect(mocks.saveWeek).toHaveBeenCalledWith("2026-11-30", { picks: [] });
    expect(
      queryClient.getQueryState(cinemaAdminKeys.programme(false))
        ?.isInvalidated,
    ).toBe(true);
  });

  it("deletes a week and reads the programme again", async () => {
    mocks.deleteWeek.mockResolvedValue(undefined);
    const { queryClient, wrapper } = setup();
    queryClient.setQueryData(cinemaAdminKeys.programme(false), {
      pages: [FIRST_PAGE.map(weekOf)],
      pageParams: [null],
    });
    const { result } = renderHook(() => useDeleteCinemaAdminProgrammeWeek(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync({ weekStartsOn: "2026-12-07" }));
    expect(mocks.deleteWeek).toHaveBeenCalledWith("2026-12-07");
    expect(
      queryClient.getQueryState(cinemaAdminKeys.programme(false))
        ?.isInvalidated,
    ).toBe(true);
  });
});
