import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getCinemaTitleById, getCinemaTitleBySlug } from "./cinema.api";
import type { CinemaTitleCard, CinemaTitleDetail } from "./cinema.types";
import { demoTitleById, demoTitleDetail } from "./cinemaDemo.data";
import {
  INLINE_ERROR_PRIVATE_READ_META,
  cinemaQueryKeys,
  demoNotFound,
  retryUnlessNotFound,
} from "./cinemaQueryKeys";

/**
 * One film by its slug (GET /cinema/titles/by-slug/:slug). A slug the member
 * can no longer see (taken down, unpublished, edited) answers 404, which is
 * final: `retryUnlessNotFound` never retries it, so the page reaches its named
 * "This film isn't available" state without a spinner loop. Demo reads the
 * contract-shaped fixture and throws the same 404 for an unknown slug.
 */
export function useCinemaFilm(slug: string | undefined) {
  const { demoMode } = useDemoMode();
  const resolvedSlug = slug ?? "";
  return useQuery<CinemaTitleDetail>({
    queryKey: cinemaQueryKeys.titleBySlug(demoMode, resolvedSlug),
    enabled: resolvedSlug.length > 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
    queryFn: async ({ signal }) => {
      if (demoMode) {
        const demoDetail = demoTitleDetail(resolvedSlug);
        if (!demoDetail) throw demoNotFound("cinema_title_not_found");
        return demoDetail;
      }
      return getCinemaTitleBySlug(resolvedSlug, signal);
    },
  });
}

/**
 * One film card by id (GET /cinema/titles/:id). Resolves the legacy
 * `/cinema/watch?title=<id>` link to a slug. Disabled while `id` is null.
 */
export function useCinemaTitleById(id: string | null) {
  const { demoMode } = useDemoMode();
  const resolvedId = id ?? "";
  return useQuery<CinemaTitleCard>({
    queryKey: cinemaQueryKeys.titleById(demoMode, resolvedId),
    enabled: resolvedId.length > 0,
    retry: retryUnlessNotFound,
    meta: INLINE_ERROR_PRIVATE_READ_META,
    queryFn: async ({ signal }) => {
      if (demoMode) {
        const demoCard = demoTitleById(resolvedId);
        if (!demoCard) throw demoNotFound("cinema_title_not_found");
        return demoCard;
      }
      return getCinemaTitleById(resolvedId, signal);
    },
  });
}
