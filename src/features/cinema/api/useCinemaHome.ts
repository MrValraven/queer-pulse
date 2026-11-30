import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaHome } from "./cinema.api";
import type { CinemaHome } from "./cinema.types";
import { DEMO_CINEMA_HOME } from "./cinemaDemo.data";
import {
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

const HOME_STALE_MS = 60_000;

/**
 * The Cinema hub (GET /cinema/home): cover, weekly picks, new arrivals,
 * collections, shorts, open calls and the member's continue-watching row.
 * Demo reads the contract-shaped fixture and never touches the network.
 */
export function useCinemaHome(): UseQueryResult<CinemaHome> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.home(demoMode),
    queryFn: ({ signal }): Promise<CinemaHome> =>
      demoMode ? Promise.resolve(DEMO_CINEMA_HOME) : getCinemaHome(signal),
    staleTime: HOME_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
