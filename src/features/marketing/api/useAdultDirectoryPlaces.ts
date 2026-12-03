import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import type { DirectoryPlace } from "../directoryPlaces";
import { directoryKeysFor } from "./directoryQueryKey";
import { useDirectorySource } from "./useDirectorySource";

/** Returned while the list is off, loading or failed: one shared array, so a
 *  caller's memo over `places` stays stable from render to render. */
const NO_ADULT_PLACES: DirectoryPlace[] = [];

export interface AdultDirectoryPlacesResult {
  places: DirectoryPlace[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * The 18+ listings for the Online tab's "Show 18+ shops" chip. Live, it reads
 * the member-only `GET /directory/adult` (`ActiveMemberGuard`, answered with
 * `Cache-Control: private, no-store` like every `/directory` read, so no
 * shared cache keeps it); demo, the one 18+ fixture, searched locally. Both
 * through the directory source (`directorySource/adult.ts`).
 * Off (`isEnabled` false) it reads nothing and returns no places: the caller
 * enables it only for a signed-in member with the chip on, and the hook also
 * stays off for a signed-out viewer whoever calls it.
 *
 * Its own failures stay quiet (`silentError`): the tab keeps every other
 * listing and says in place that the 18+ shops did not load.
 */
export function useAdultDirectoryPlaces({
  query,
  isEnabled,
}: {
  query: string;
  isEnabled: boolean;
}): AdultDirectoryPlacesResult {
  const source = useDirectorySource();
  const { loggedIn } = useAuth();
  const isActive = isEnabled && loggedIn;
  const trimmedQuery = query.trim();
  const result = useQuery<DirectoryPlace[]>({
    queryKey: directoryKeysFor(source.scope).adult(trimmedQuery),
    enabled: isActive,
    // The key holds the member's typed search, so it stays out of error
    // reports.
    meta: { silentError: true, isPrivateQueryKey: true },
    queryFn: () => source.adultPlaces(trimmedQuery),
  });
  return {
    places: isActive ? (result.data ?? NO_ADULT_PLACES) : NO_ADULT_PLACES,
    isLoading: isActive && result.isLoading,
    isError: isActive && result.isError,
    refetch: () => void result.refetch(),
  };
}
