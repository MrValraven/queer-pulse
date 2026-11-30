import {
  keepPreviousData,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  AdminCinemaTitlesQuery,
  Paginated,
} from "../../../cinema/api/cinema.types";
import {
  getAdminCinemaTitle,
  getAdminCinemaTitles,
} from "../../api/cinemaAdminTitles.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { isCinemaTitlePolling } from "../cinemaAdmin.model";

const POLL_INTERVAL_MS = 5000;

const demoTitles = () => import("../demo/cinemaAdminDemoTitles");

/** One page of the Films tab. A typed search is private text, so its key
 *  never reaches Sentry; the previous page stays on screen while the next
 *  loads. */
export function useCinemaAdminTitles(
  query: AdminCinemaTitlesQuery,
): UseQueryResult<Paginated<AdminCinemaTitleRow>> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaAdminKeys.titles(demoMode, query),
    placeholderData: keepPreviousData,
    meta: { isPrivateQueryKey: query.q.trim() !== "" },
    queryFn: async () =>
      demoMode
        ? (await demoTitles()).demoGetAdminCinemaTitles(query)
        : getAdminCinemaTitles(query),
  });
}

/** The film editor's read. It refetches every five seconds while the film
 *  ingests, a replacement video lands or a caption track is checked, and
 *  stops on its own once none of them is pending. */
export function useCinemaAdminTitle(
  titleId: string,
): UseQueryResult<AdminCinemaTitle> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaAdminKeys.title(demoMode, titleId),
    refetchInterval: (query) =>
      query.state.data && isCinemaTitlePolling(query.state.data)
        ? POLL_INTERVAL_MS
        : false,
    refetchIntervalInBackground: false,
    queryFn: async () =>
      demoMode
        ? (await demoTitles()).demoGetAdminCinemaTitle(titleId)
        : getAdminCinemaTitle(titleId),
  });
}
