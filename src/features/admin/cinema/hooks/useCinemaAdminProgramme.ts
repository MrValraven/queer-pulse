import {
  useInfiniteQuery,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import { ApiError } from "../../../../shared/api/client";
import type {
  AdminCinemaProgrammeWeek,
  SaveCinemaProgrammeWeekBody,
} from "../../../cinema/api/cinema.types";
import {
  deleteAdminCinemaProgrammeWeek,
  getAdminCinemaProgramme,
  saveAdminCinemaProgrammeWeek,
} from "../../api/cinemaAdminCuration.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

type ProgrammePages = InfiniteData<AdminCinemaProgrammeWeek[]>;

const loadDemo = () => import("../demo/cinemaAdminDemoCuration");

/** Every console mutation shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

/**
 * The programme, 12 weeks a page, newest first. The next page asks for the
 * weeks before the oldest one shown. The live call answers every future week
 * again with each older page, and the demo leaves them out, so a caller reads
 * the weeks through `programmeWeeksOf`, which merges the pages and keeps each
 * week once. A page that reaches no further back than the last request ends
 * the list, so a live answer made only of future weeks cannot loop.
 */
export function useCinemaAdminProgramme() {
  const { demoMode } = useDemoMode();
  return useInfiniteQuery<
    AdminCinemaProgrammeWeek[],
    Error,
    ProgrammePages,
    ReturnType<typeof cinemaAdminKeys.programme>,
    string | null
  >({
    queryKey: cinemaAdminKeys.programme(demoMode),
    initialPageParam: null,
    getNextPageParam: (page, _allPages, lastPageParam) => {
      const oldestWeek = page[page.length - 1];
      if (oldestWeek === undefined) return undefined;
      const isNoFurtherBack =
        lastPageParam !== null && oldestWeek.weekStartsOn >= lastPageParam;
      return isNoFurtherBack ? undefined : oldestWeek.weekStartsOn;
    },
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async ({ pageParam }) =>
      demoMode
        ? (await loadDemo()).demoGetAdminCinemaProgramme(pageParam)
        : getAdminCinemaProgramme(pageParam),
  });
}

/** Every loaded page flattened, the first copy of each week kept, newest first. */
export function programmeWeeksOf(
  data: ProgrammePages | undefined,
): AdminCinemaProgrammeWeek[] {
  if (!data) return [];
  const weekByStart = new Map<string, AdminCinemaProgrammeWeek>();
  for (const week of data.pages.flat()) {
    if (!weekByStart.has(week.weekStartsOn))
      weekByStart.set(week.weekStartsOn, week);
  }
  return [...weekByStart.values()].sort((left, right) =>
    right.weekStartsOn.localeCompare(left.weekStartsOn),
  );
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** A calendar date is a Monday in every timezone, so this needs no clock. */
function isMondayDate(dateString: string): boolean {
  if (!ISO_DATE.test(dateString)) return false;
  const date = new Date(`${dateString}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === dateString &&
    date.getUTCDay() === 1
  );
}

/** The refusal the server sends for a week that does not start on a Monday,
 *  raised before any request so the usual copy path names it. */
function assertMonday(weekStartsOn: string): void {
  if (isMondayDate(weekStartsOn)) return;
  throw new ApiError(422, "cinema_programme_week_not_monday", {
    code: "cinema_programme_week_not_monday",
  });
}

function useRefreshProgramme() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return {
    demoMode,
    refreshProgramme: () => {
      void queryClient.invalidateQueries({
        queryKey: cinemaAdminKeys.programme(demoMode),
      });
    },
  };
}

export interface SaveCinemaAdminProgrammeWeekVariables {
  weekStartsOn: string;
  body: SaveCinemaProgrammeWeekBody;
}

/** PUT /admin/cinema/programme/:weekStartsOn: replaces the week. */
export function useSaveCinemaAdminProgrammeWeek() {
  const { demoMode, refreshProgramme } = useRefreshProgramme();
  return useDemoAwareMutation<
    AdminCinemaProgrammeWeek,
    unknown,
    SaveCinemaAdminProgrammeWeekVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ weekStartsOn, body }) => {
      assertMonday(weekStartsOn);
      return (await loadDemo()).demoSaveAdminCinemaProgrammeWeek(
        weekStartsOn,
        body,
      );
    },
    live: ({ weekStartsOn, body }) => {
      assertMonday(weekStartsOn);
      return saveAdminCinemaProgrammeWeek(weekStartsOn, body);
    },
    onSuccess: () => refreshProgramme(),
  });
}

export interface DeleteCinemaAdminProgrammeWeekVariables {
  weekStartsOn: string;
}

/** DELETE /admin/cinema/programme/:weekStartsOn */
export function useDeleteCinemaAdminProgrammeWeek() {
  const { demoMode, refreshProgramme } = useRefreshProgramme();
  return useDemoAwareMutation<
    void,
    unknown,
    DeleteCinemaAdminProgrammeWeekVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ weekStartsOn }) =>
      (await loadDemo()).demoDeleteAdminCinemaProgrammeWeek(weekStartsOn),
    live: ({ weekStartsOn }) => deleteAdminCinemaProgrammeWeek(weekStartsOn),
    onSuccess: () => refreshProgramme(),
  });
}
