import { useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { Community } from "../../homepage/data/types";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

/**
 * The platform-wide featured community (the `/communities` header
 * spotlight), or `null` when no community is currently featured.
 *
 * Read through the communities port (`source/directory.ts`). Demo reads the
 * module-level `featuredCommunity.demo.ts` store (kept in sync by the admin
 * console's `useUpdateAdminCommunity` toggle) and looks the slug up in the
 * directory's own static registry (see that file's doc comment for why a demo
 * toggle can land on a slug the directory doesn't recognize: the hook answers
 * a graceful `null`). `useSyncExternalStore` re-renders this hook the moment
 * the admin toggle fires, with no network round-trip to invalidate. Live
 * calls `GET /communities/featured` and adapts the result through
 * `cardDtoToCommunity`, same as `useCommunities`.
 */
export function useFeaturedCommunity(
  options: { enabled?: boolean } = {},
): Community | null {
  return useFeaturedCommunityState(options).community;
}

/** The featured community plus whether its answer is still on the way. */
export interface FeaturedCommunityState {
  /** The featured community, or `null` when none is featured, the request
   *  failed, or the answer has not landed yet. */
  community: Community | null;
  /** True only while the live request has no answer yet. Demo mode reads a
   *  local store and is never pending. */
  isPending: boolean;
}

/**
 * `useFeaturedCommunity` with the request's pending flag beside it, for a
 * caller that reserves room for the community while it loads (the
 * `/communities` header spotlight). Same query key as `useFeaturedCommunity`,
 * so both callers share one request and one cache entry.
 */
export function useFeaturedCommunityState(
  options: { enabled?: boolean } = {},
): FeaturedCommunityState {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();

  // The port's answer in render (demo), or undefined when it fetches (live).
  // Demo's pick lives in a local store, so the subscription re-renders this
  // hook the moment the admin toggle fires; the snapshot keeps one card
  // identity per pick and language.
  const snapshot = useSyncExternalStore(
    source.subscribeToFeatured,
    source.featuredSnapshot,
    source.featuredSnapshot,
  );

  const query = useQuery<Community | null>({
    queryKey: communityKeysFor(source.scope).featured(language),
    // Callers gate this off where a featured hero has no place (the
    // directory's Joined pick), so the request is only made when it is used.
    enabled: snapshot === undefined && enabled,
    queryFn: () => source.readFeatured(),
  });

  if (!enabled) return { community: null, isPending: false };
  if (snapshot !== undefined) return { community: snapshot, isPending: false };
  return { community: query.data ?? null, isPending: query.isPending };
}
