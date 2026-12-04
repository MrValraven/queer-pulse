import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  isDebounceSettling,
  useDebouncedValue,
} from "../../../../shared/hooks/useDebouncedValue";
import {
  LEAD_SEARCH_QUERY_MAX,
  type LeadStaffSearch,
  type LeadStaffSummaryDTO,
} from "./leads.types";
import { useLeadWorkspace } from "./useLeadWorkspace";

const SEARCH_DEBOUNCE_MS = 250;

/** One shared empty list, so a caller's memo over `results` stays stable. */
const NO_RESULTS: LeadStaffSummaryDTO[] = [];

/**
 * The Assign staff picker's search. The typed text is trimmed and cut to
 * 100 code points, then debounced by 250ms. A blank term also asks the
 * server, which answers the short preview list (the viewer first). While
 * the next term loads, the previous results stay on screen.
 */
export function useLeadStaffSearch(query: string): LeadStaffSearch {
  const { source, keys, storeStaleTimeMs } = useLeadWorkspace();
  const typedTerm = Array.from(query.trim())
    .slice(0, LEAD_SEARCH_QUERY_MAX)
    .join("");
  const debouncedTerm = useDebouncedValue(typedTerm, SEARCH_DEBOUNCE_MS);
  // A cleared field skips the debounce, so the preview list asks at once.
  const term = typedTerm === "" ? "" : debouncedTerm;
  const searchQuery = useQuery<LeadStaffSummaryDTO[]>({
    queryKey: keys.staffSearch(term),
    staleTime: storeStaleTimeMs,
    placeholderData: keepPreviousData,
    meta: { silentError: true, isPrivateQueryKey: true },
    queryFn: ({ signal }) => source.searchStaff(term, signal),
  });
  const isWaitingForDebounce =
    typedTerm !== "" && isDebounceSettling(typedTerm, term);
  // The last term's results leave with a cleared field and never stand in
  // for the preview list.
  const isClearedWithOldResults = term === "" && searchQuery.isPlaceholderData;
  return {
    term,
    results: isClearedWithOldResults
      ? NO_RESULTS
      : (searchQuery.data ?? NO_RESULTS),
    isSearching: isWaitingForDebounce || searchQuery.isFetching,
    isError: searchQuery.isError,
    error: searchQuery.error,
    retry: () => {
      void searchQuery.refetch();
    },
  };
}
