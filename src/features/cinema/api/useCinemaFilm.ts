import { useQuery } from "@tanstack/react-query";
import type { CinemaTitleCard, CinemaTitleDetail } from "./cinema.types";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  cinemaKeysFor,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";
import { useCinemaSource } from "./useCinemaSource";

/**
 * One film by its slug (GET /cinema/titles/by-slug/:slug). A slug the member
 * can no longer see (taken down, unpublished, edited) answers 404, which is
 * final: `retryUnlessNotFound` never retries it, so the page reaches its named
 * "This film isn't available" state without a spinner loop. The demo adapter
 * answers an unknown slug with the same 404.
 */
export function useCinemaFilm(slug: string | undefined) {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const resolvedSlug = slug ?? "";
  return useQuery<CinemaTitleDetail>({
    queryKey: keys.titleBySlug(resolvedSlug),
    enabled: resolvedSlug.length > 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
    queryFn: ({ signal }) => source.readTitleBySlug(resolvedSlug, signal),
  });
}

/**
 * One film card by id (GET /cinema/titles/:id). Resolves the legacy
 * `/cinema/watch?title=<id>` link to a slug. Disabled while `id` is null.
 */
export function useCinemaTitleById(id: string | null) {
  const source = useCinemaSource();
  const keys = cinemaKeysFor(source.scope);
  const resolvedId = id ?? "";
  return useQuery<CinemaTitleCard>({
    queryKey: keys.titleById(resolvedId),
    enabled: resolvedId.length > 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
    queryFn: ({ signal }) => source.readTitleById(resolvedId, signal),
  });
}
