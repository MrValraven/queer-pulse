import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";
import {
  CINEMA_LIMITS,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import { searchAdminCinemaPersonas } from "../../api/cinemaAdminTitles.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";

const SEARCH_DEBOUNCE_MS = 250;
const LIVE_STALE_MS = 30_000;

/** Listenable personas for a credit or a curator seat. The typed text is
 *  trimmed and debounced, asked only from 1 to 80 characters, and its key is
 *  private so it never reaches Sentry. `kind` narrows to one persona kind. */
export function useCinemaAdminPersonaSearch(
  query: string,
  kind: string | null,
): UseQueryResult<CinemaPersonaRef[]> {
  const { demoMode } = useDemoMode();
  const trimmedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS);
  const isEnabled =
    trimmedQuery.length >= 1 &&
    trimmedQuery.length <= CINEMA_LIMITS.searchQueryMax;
  return useQuery({
    queryKey: cinemaAdminKeys.personaSearch(demoMode, trimmedQuery, kind),
    enabled: isEnabled,
    staleTime: LIVE_STALE_MS,
    meta: { isPrivateQueryKey: true, silentError: true },
    queryFn: async () =>
      demoMode
        ? (
            await import("../demo/cinemaAdminDemoTitles")
          ).demoSearchAdminCinemaPersonas(trimmedQuery, kind)
        : searchAdminCinemaPersonas(trimmedQuery, kind),
  });
}
