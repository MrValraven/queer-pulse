import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaMadeHere } from "./cinema.api";
import type { CinemaMadeHere } from "./cinema.types";
import { DEMO_CINEMA_MADE_HERE } from "./cinemaDemo.data";
import {
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

const MADE_HERE_STALE_MS = 60_000;

/** The Made here shelves (GET /cinema/made-here). */
export function useCinemaMadeHere(): UseQueryResult<CinemaMadeHere> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.madeHere(demoMode),
    queryFn: ({ signal }): Promise<CinemaMadeHere> =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_MADE_HERE)
        : getCinemaMadeHere(signal),
    staleTime: MADE_HERE_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}
