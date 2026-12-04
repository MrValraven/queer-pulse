import {
  keepPreviousData,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  AdminCinemaTitlesQuery,
  Paginated,
} from "../../../cinema/api/cinema.types";
import { isCinemaTitlePolling } from "../cinemaAdmin.model";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

const POLL_INTERVAL_MS = 5000;

/** One page of the Films tab. A typed search is private text, so its key
 *  never reaches Sentry; the previous page stays on screen while the next
 *  loads. */
export function useCinemaAdminTitles(
  query: AdminCinemaTitlesQuery,
): UseQueryResult<Paginated<AdminCinemaTitleRow>> {
  const { source, keys } = useCinemaAdminWorkspace();
  return useQuery({
    queryKey: keys.titles(query),
    placeholderData: keepPreviousData,
    meta: { isPrivateQueryKey: query.q.trim() !== "" },
    queryFn: () => source.readTitles(query),
  });
}

/** The film editor's read. It refetches every five seconds while the film
 *  ingests, a replacement video lands or a caption track is checked, and
 *  stops on its own once none of them is pending. */
export function useCinemaAdminTitle(
  titleId: string,
): UseQueryResult<AdminCinemaTitle> {
  const { source, keys } = useCinemaAdminWorkspace();
  return useQuery({
    queryKey: keys.title(titleId),
    refetchInterval: (query) =>
      query.state.data && isCinemaTitlePolling(query.state.data)
        ? POLL_INTERVAL_MS
        : false,
    refetchIntervalInBackground: false,
    queryFn: () => source.readTitle(titleId),
  });
}
