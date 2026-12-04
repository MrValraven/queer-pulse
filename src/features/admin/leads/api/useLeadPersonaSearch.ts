import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  isDebounceSettling,
  useDebouncedValue,
} from "../../../../shared/hooks/useDebouncedValue";
import {
  LEAD_SEARCH_QUERY_MAX,
  type LeadPersonaSearch,
  type LeadPersonaSearchResultDTO,
} from "./leads.types";
import { useLeadWorkspace } from "./useLeadWorkspace";

const SEARCH_DEBOUNCE_MS = 250;

/** One shared empty list, so a caller's memo over `results` stays stable. */
const NO_RESULTS: LeadPersonaSearchResultDTO[] = [];

/**
 * The Link persona dialog's search. The typed text is trimmed and cut to
 * 100 code points, then debounced by 250ms. A blank term sends no request,
 * since the server answers an empty list for it anyway. While the next term
 * loads, the previous results stay on screen.
 */
export function useLeadPersonaSearch(query: string): LeadPersonaSearch {
  const { source, keys, storeStaleTimeMs } = useLeadWorkspace();
  const typedTerm = Array.from(query.trim())
    .slice(0, LEAD_SEARCH_QUERY_MAX)
    .join("");
  const debouncedTerm = useDebouncedValue(typedTerm, SEARCH_DEBOUNCE_MS);
  // A cleared field skips the debounce, so the idle prompt shows at once and
  // the last term's results leave with it.
  const term = typedTerm === "" ? "" : debouncedTerm;
  const isEnabled = term.length > 0;
  const searchQuery = useQuery<LeadPersonaSearchResultDTO[]>({
    queryKey: keys.personaSearch(term),
    enabled: isEnabled,
    staleTime: storeStaleTimeMs,
    placeholderData: keepPreviousData,
    meta: { silentError: true, isPrivateQueryKey: true },
    queryFn: ({ signal }) => source.searchPersonas(term, signal),
  });
  const isWaitingForDebounce =
    typedTerm !== "" && isDebounceSettling(typedTerm, term);
  return {
    term,
    results: isEnabled ? (searchQuery.data ?? NO_RESULTS) : NO_RESULTS,
    isIdle: term === "",
    isSearching: isWaitingForDebounce || (isEnabled && searchQuery.isFetching),
    isError: isEnabled && searchQuery.isError,
    error: searchQuery.error,
    retry: () => {
      if (isEnabled) void searchQuery.refetch();
    },
  };
}
