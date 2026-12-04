import { useTranslation } from "../../../shared/i18n/useTranslation";
import { communityKeysFor } from "./communityQueryKeys";
import { EMPTY, type CommunityResult } from "./source/detail";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export type { CommunityResult } from "./source/detail";

/**
 * Community detail, read through the communities port
 * (`source/detail.ts`). Demo assembles the view-models synchronously from
 * the mock registries and the session stores, so it paints on the first
 * render and reacts to created communities, edits and join state. Live calls
 * GET /communities/:slug; a 404 (private + hidden, or missing) becomes the
 * not-found path and a members-only 403 the gate, and neither throws.
 */
export function useCommunity(slug: string | undefined): CommunityResult {
  const source = useCommunitySource();
  // `language` is in the query key because the DTO to view-model adapters
  // resolve catalog keys (member counts, "Founded 2025", the organiser role,
  // the TBA gathering card): a language switch has to re-map the cached DTO,
  // and re-rendering strings composed in the old language would leave them
  // in that language.
  const { language } = useTranslation();
  const snapshot = source.communitySnapshot(slug);
  const read = useCommunityRead<CommunityResult>({
    queryKey: communityKeysFor(source.scope).detail(slug, language),
    snapshot,
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunity(slug!),
    enabled: Boolean(slug),
  });

  // The snapshot is the whole result (demo): its own object, stable across
  // renders while the session stores hold still.
  if (snapshot !== undefined) return snapshot;
  const base = read.data ?? { ...EMPTY, isLoading: read.isLoading };
  // Inject the live error signal + retry at the boundary (the cached `data`
  // literal carries the no-op defaults; a non-404 failure surfaces here).
  return {
    ...base,
    isError: read.isError,
    refetch: read.refetch,
  };
}
