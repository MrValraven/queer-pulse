import { useMemo } from "react";
import type { DirectoryFacetCountsDTO } from "./api/directoryFacets.api";
import {
  addFacetCounts,
  countLocalFacets,
  facetCountsFromServer,
  keepKnownZeros,
  UNKNOWN_FACET_COUNTS,
  type LocalFacetCounts,
} from "./directoryFacetCounts";
import {
  filterLocalPlaces,
  type LocalFilters,
  type LocalPlace,
} from "./localPlaces";

/** Where the directory's availability counts come from. */
export interface DirectoryFacetSources {
  /** The main grid's places loaded so far (venues merged in, demo only). */
  publicPlaces: LocalPlace[];
  /** True once the main set is whole: loaded, no error, no page to come. */
  isPublicSetComplete: boolean;
  /** The directory source's counts for the main grid (the server's live,
   *  counted in memory with the server's semantics in demo). */
  serverFacets: DirectoryFacetCountsDTO | undefined;
  /** The member-only 18+ places, before any refine filter narrows them. */
  adultCandidates: LocalPlace[];
  /** True while a member has asked for the 18+ shops. */
  isAdultShown: boolean;
  /** True once the 18+ list has loaded without error. */
  isAdultSettled: boolean;
}

/**
 * The directory's availability counts, under one rule for every option: a
 * number is drawn only when it is final, and a count that is not known stays
 * missing (see `directoryFacetCounts`).
 *
 * One path in both modes: it reads the directory source's `facets`, which
 * cover every filter but "Open now" (the demo adapter counts its whole pool
 * the way the server does). The 18+ shops come from their own read
 * (`GET /directory/adult`, the fixture in demo), complete in one go, so their
 * counts are taken here and added to the source's (the two pools never share
 * a listing). "Open now" is worked out on each place's own clock in the
 * browser, so it is counted over the loaded places and only once the whole
 * set is in; while it is on, the source's counts cannot
 * know it, and only their zeros stay final (`keepKnownZeros`).
 */
export function useDirectoryFacetCounts(
  sources: DirectoryFacetSources,
  filters: LocalFilters,
): LocalFacetCounts {
  const {
    publicPlaces,
    isPublicSetComplete,
    serverFacets,
    adultCandidates,
    isAdultShown,
    isAdultSettled,
  } = sources;
  const isAdultPending = isAdultShown && !isAdultSettled;

  return useMemo(() => {
    let counts = serverFacets
      ? facetCountsFromServer(serverFacets)
      : UNKNOWN_FACET_COUNTS;
    if (isAdultShown) {
      counts = addFacetCounts(
        counts,
        isAdultPending
          ? UNKNOWN_FACET_COUNTS
          : countLocalFacets(adultCandidates, filters),
      );
    }
    if (filters.openNow) counts = keepKnownZeros(counts);
    const openNowCount = isPublicSetComplete
      ? filterLocalPlaces(publicPlaces, { ...filters, openNow: true }).length
      : undefined;
    return {
      ...counts,
      chipCounts: { ...counts.chipCounts, openNow: openNowCount },
    };
  }, [
    publicPlaces,
    isPublicSetComplete,
    serverFacets,
    adultCandidates,
    isAdultShown,
    isAdultPending,
    filters,
  ]);
}
