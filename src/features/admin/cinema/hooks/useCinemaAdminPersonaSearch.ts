import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";
import {
  CINEMA_LIMITS,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

const SEARCH_DEBOUNCE_MS = 250;
const SEARCH_STALE_MS = 30_000;

/** Listenable personas for a credit or a curator seat. The typed text is
 *  trimmed and debounced, asked only from 1 to 80 characters, and its key is
 *  private so it never reaches Sentry. `kind` narrows to one persona kind.
 *  A search stays fresh for 30 seconds whichever adapter answers. */
export function useCinemaAdminPersonaSearch(
  query: string,
  kind: string | null,
): UseQueryResult<CinemaPersonaRef[]> {
  const { source, keys } = useCinemaAdminWorkspace();
  const trimmedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS);
  const isEnabled =
    trimmedQuery.length >= 1 &&
    trimmedQuery.length <= CINEMA_LIMITS.searchQueryMax;
  return useQuery({
    queryKey: keys.personaSearch(trimmedQuery, kind),
    enabled: isEnabled,
    staleTime: SEARCH_STALE_MS,
    meta: { isPrivateQueryKey: true, silentError: true },
    queryFn: () => source.searchListenablePersonas(trimmedQuery, kind),
  });
}
