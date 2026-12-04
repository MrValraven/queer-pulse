import { useQuery } from "@tanstack/react-query";
import type { AdminCinemaCollection } from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** The staff collections list, by position. The demo adapter reads the
 *  in-memory store through a dynamic import, so the console's live chunk
 *  carries no demo data. */
export function useCinemaAdminCollections() {
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useQuery<AdminCinemaCollection[]>({
    queryKey: keys.collections(),
    staleTime: storeStaleTimeMs,
    queryFn: () => source.readCollections(),
  });
}
