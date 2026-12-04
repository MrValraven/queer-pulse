import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { SpaceCardModel } from "../community.model";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

/** One shared empty list, so a consumer memoising on `spaces` stays stable
 *  while the query has no data. */
const NO_SPACES: SpaceCardModel[] = [];

export interface SubcommunitiesResult {
  spaces: SpaceCardModel[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * The spaces (subcommunities) under `slug`, as discover-grid cards. Demo reads
 * the spaces fixtures; live calls `GET /communities/:slug/subcommunities`,
 * whose cards carry the viewer's effective role as `myRole` and their own
 * roster row as `isMember`. Demo reads `isMember` off the session membership
 * store, so a space joined this session shows as joined.
 *
 * `language` closes the key because the card adapter resolves catalog copy
 * (member counts, the join label), the same reason `useCommunity` keys on it.
 * Invalidating the `["subcommunities"]` prefix still reaches every entry.
 */
export function useSubcommunities(
  slug: string | undefined,
  options: { enabled: boolean },
): SubcommunitiesResult {
  const source = useCommunitySource();
  const { language } = useTranslation();
  // Demo keeps this query too (its read resolves the fixtures), so the cache
  // and the loading beat stay what they were.
  const query = useQuery({
    queryKey: communityKeysFor(source.scope).subcommunities(slug, language),
    enabled: options.enabled && Boolean(slug),
    queryFn: async (): Promise<SpaceCardModel[]> => {
      if (!slug) return [];
      return source.readSubcommunities(slug);
    },
  });
  const loadedSpaces = query.data ?? NO_SPACES;
  const spaces = useMemo(
    () => source.withSpaceStanding(loadedSpaces),
    [source, loadedSpaces],
  );
  return {
    spaces,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
