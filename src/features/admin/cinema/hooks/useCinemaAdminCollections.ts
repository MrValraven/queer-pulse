import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type { AdminCinemaCollection } from "../../../cinema/api/cinema.types";
import { getAdminCinemaCollections } from "../../api/cinemaAdminCuration.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";

/** The staff collections list, by position. The demo reads the in-memory
 *  store through a dynamic import, so the console's live chunk carries no
 *  demo data. */
export function useCinemaAdminCollections() {
  const { demoMode } = useDemoMode();
  return useQuery<AdminCinemaCollection[]>({
    queryKey: cinemaAdminKeys.collections(demoMode),
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async () =>
      demoMode
        ? (
            await import("../demo/cinemaAdminDemoCuration")
          ).demoGetAdminCinemaCollections()
        : getAdminCinemaCollections(),
  });
}
