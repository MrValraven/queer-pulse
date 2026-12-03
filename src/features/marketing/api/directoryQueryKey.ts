import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import { listingFactFilterKey } from "../directoryListingFactFilters";
import type { DirectoryPlacesPageRequest } from "./directorySource/places";

/**
 * Root react-query key for every directory query. Its own module so a caller
 * that only invalidates the directory (listing mutations under the always-mounted
 * DirectoryListingsProvider) can import it without `useDirectory.ts`, whose
 * demo branch pulls the `DIRECTORY_PLACES` fixture and the member registry into
 * first paint. `useDirectory.ts` re-exports it for existing importers.
 */
export const DIRECTORY_KEY = "directory";

/**
 * Directory query keys with the mode slot filled from a source scope. Each
 * array keeps the shape the directory hooks built from the demo flag before
 * the source port, so a prefix invalidation or cache patch written by hand
 * (`[DIRECTORY_KEY, "detail", slug]`) and a spec's key literal still hit the
 * same entry. Keep this module free of fixture imports (see above).
 */
export function directoryKeysFor(scope: SourceScope) {
  const isDemoMode = isDemoScope(scope);
  return {
    root: [DIRECTORY_KEY] as const,
    /** The whole-catalog read (`useDirectoryPlacesQuery`). */
    catalog: () => [DIRECTORY_KEY, isDemoMode] as const,
    /**
     * The grid's paged read (`useDirectoryPlacesPage`). Each list is joined
     * in the order the request already holds (sorted, canonical or chip
     * order), so two equal filter sets share one page cache. Demo now
     * filters like the server, so its key carries the categories and "Out
     * and about" too.
     */
    page: (request: DirectoryPlacesPageRequest) =>
      [
        DIRECTORY_KEY,
        "page",
        isDemoMode,
        request.query,
        request.safe,
        request.access.join(","),
        request.owned.join(","),
        listingFactFilterKey(request.listingFacts),
        request.isOnlineOnly,
        request.categories.join(","),
        request.isOutAndAbout,
      ] as const,
    /** The member-only 18+ list, per trimmed search. */
    adult: (query: string) =>
      [DIRECTORY_KEY, "adult", isDemoMode, query] as const,
    /** The partners row. */
    partners: () => [DIRECTORY_KEY, "partners", isDemoMode] as const,
    /** `viewerSegment` is the signed-in state when the adapter's detail
     *  answer depends on it (`capabilities.isDetailViewerScoped`), else
     *  `null`. */
    detail: (
      slug: string | undefined,
      language: string,
      viewerSegment: boolean | null,
    ) =>
      [
        DIRECTORY_KEY,
        "detail",
        slug,
        isDemoMode,
        language,
        viewerSegment,
      ] as const,
  };
}
