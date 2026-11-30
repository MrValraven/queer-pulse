import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaCollection, getCinemaCollections } from "./cinema.api";
import type { CinemaCollection, CinemaCollectionCard } from "./cinema.types";
import {
  DEMO_CINEMA_COLLECTION_CARDS,
  demoCollection,
} from "./cinemaDemo.data";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  INLINE_ERROR_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

const COLLECTIONS_STALE_MS = 60_000;

/** The collections index (GET /cinema/collections). */
export function useCinemaCollections(): UseQueryResult<CinemaCollectionCard[]> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.collections(demoMode),
    queryFn: ({ signal }): Promise<CinemaCollectionCard[]> =>
      demoMode
        ? Promise.resolve(DEMO_CINEMA_COLLECTION_CARDS)
        : getCinemaCollections(signal),
    staleTime: COLLECTIONS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * One collection with its entries (GET /cinema/collections/:slug). Waits for a
 * slug. Demo answers an unknown slug with the API's own 404 code, so the
 * not-found state reads the same in both modes.
 */
export function useCinemaCollection(
  slug: string | undefined,
): UseQueryResult<CinemaCollection> {
  const { demoMode } = useDemoMode();
  return useQuery({
    queryKey: cinemaQueryKeys.collection(demoMode, slug ?? ""),
    enabled: Boolean(slug),
    queryFn: ({ signal }): Promise<CinemaCollection> => {
      const collectionSlug = slug ?? "";
      if (!demoMode) return getCinemaCollection(collectionSlug, signal);
      const collection = demoCollection(collectionSlug);
      return collection
        ? Promise.resolve(collection)
        : Promise.reject(demoNotFound("cinema_collection_not_found"));
    },
    staleTime: COLLECTIONS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
