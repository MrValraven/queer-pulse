import { useMemo, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { getFeaturedCommunity } from "./communities.api";
import { cardDtoToCommunity } from "./communities.adapters";
import { communities } from "../../homepage/data/communities";
import { localizeDemoCommunity } from "../memberCountLabel";
import type { Community } from "../../homepage/data/types";
import {
  getDemoFeaturedSlug,
  subscribeDemoFeatured,
} from "../featuredCommunity.demo";

/**
 * The platform-wide featured community (the `/communities` header
 * spotlight), or `null` when no community is currently featured.
 *
 * Demo mode reads the module-level `featuredCommunity.demo.ts` store (kept in
 * sync by the admin console's `useUpdateAdminCommunity` toggle) and looks the
 * slug up in the directory's own static registry (see that file's doc
 * comment for why a demo toggle can land on a slug the directory doesn't
 * recognize: the hook answers a graceful `null`). `useSyncExternalStore` re-renders
 * this hook the moment the admin toggle fires, with no network round-trip to
 * invalidate. Live mode calls `GET /communities/featured` and adapts the
 * result through the existing `cardDtoToCommunity`, same as `useCommunities`.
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
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();

  const demoSlug = useSyncExternalStore(
    subscribeDemoFeatured,
    getDemoFeaturedSlug,
    getDemoFeaturedSlug,
  );

  const query = useQuery<Community | null>({
    queryKey: ["communities", "featured", demoMode, language],
    // Callers gate this off where a featured hero has no place (the
    // directory's Joined pick), so the request is only made when it is used.
    enabled: !demoMode && enabled,
    queryFn: async () => {
      const dto = await getFeaturedCommunity();
      return dto ? cardDtoToCommunity(dto, t) : null;
    },
  });

  // The demo twin of the live adapter's translated count, memoised so the
  // card keeps one identity between renders.
  const demoCommunity = useMemo(() => {
    const found = communities.find((community) => community.slug === demoSlug);
    return found ? localizeDemoCommunity(found, t) : null;
  }, [demoSlug, t]);

  if (!enabled) return { community: null, isPending: false };
  if (demoMode) return { community: demoCommunity, isPending: false };
  return { community: query.data ?? null, isPending: query.isPending };
}
