import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type { AdminCinemaCounts } from "../../../cinema/api/cinema.types";
import { getAdminCinemaCounts } from "../../api/cinemaAdminTitles.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";

const LIVE_STALE_MS = 30_000;

/** The tab badges: submissions received and members waiting for access. The
 *  count of waiting members is 0 for an editorial-only caller. */
export function useCinemaAdminCounts(): UseQueryResult<AdminCinemaCounts> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaAdminKeys.counts(demoMode),
    staleTime: demoMode ? Number.POSITIVE_INFINITY : LIVE_STALE_MS,
    queryFn: async () =>
      demoMode
        ? (
            await import("../demo/cinemaAdminDemoTitles")
          ).demoGetAdminCinemaCounts()
        : getAdminCinemaCounts(),
  });
}
