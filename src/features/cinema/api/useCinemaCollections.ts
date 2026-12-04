import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { CinemaCollection, CinemaCollectionCard } from "./cinema.types";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  INLINE_ERROR_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

const COLLECTIONS_STALE_MS = 60_000;

/** The collections index (GET /cinema/collections). */
export function useCinemaCollections(): UseQueryResult<CinemaCollectionCard[]> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.collections(),
    queryFn: ({ signal }): Promise<CinemaCollectionCard[]> =>
      source.readCollections(signal),
    staleTime: COLLECTIONS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_READ_META,
  });
}

/**
 * One collection with its entries (GET /cinema/collections/:slug). Waits for a
 * slug. Both adapters answer an unknown slug with the API's own 404 code, so
 * the not-found state reads the same in both modes.
 */
export function useCinemaCollection(
  slug: string | undefined,
): UseQueryResult<CinemaCollection> {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  return useQuery({
    queryKey: keys.collection(slug ?? ""),
    enabled: Boolean(slug),
    queryFn: ({ signal }): Promise<CinemaCollection> =>
      source.readCollection(slug ?? "", signal),
    staleTime: COLLECTIONS_STALE_MS,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
  });
}
