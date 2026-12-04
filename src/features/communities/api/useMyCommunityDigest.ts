import { useQuery } from "@tanstack/react-query";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityDigestEntryDTO } from "./myCommunityDigest.api";
import { useCommunitySource } from "./useCommunitySource";

export interface MyCommunityDigestResult {
  /** Ordered loudest week first, then alphabetically, by the backend. */
  communities: CommunityDigestEntryDTO[];
  isLoading: boolean;
  isError: boolean;
  /** What the failed request threw, so a surface can name the cause.
   *  `null` while nothing has failed, and always in demo mode. */
  error: unknown;
  refetch: () => void;
}

const NOOP = () => {};
/** Stable empty list so a consumer never sees a new array identity per render. */
const EMPTY: CommunityDigestEntryDTO[] = [];

/**
 * The viewer's week across all of their communities at once
 * (`GET /me/communities/digest`).
 *
 * ONE request, whatever the member's community count: this is the hook to reach
 * for on any cross-community surface, and mapping the membership list to a
 * per-community hook is the thing it exists to prevent.
 *
 * Read through the communities port (`source/hub.ts`). Demo answers an empty
 * digest in render and never touches the network, because the prototype's
 * cross-community activity lives on the living fixtures. The `/communities`
 * route is auth-gated (see `authGate.ts`), so the snapshot is the whole gate
 * here, matching `useMyCommunities`. `options.enabled` is for a caller that
 * mounts the hook before it knows it needs the data: `/communities` holds it
 * until the membership map has landed with at least one community.
 *
 * No `staleTime`/`gcTime` override: the app-wide 30s default is right for a
 * seven-day window, which cannot move meaningfully inside one visit.
 */
export function useMyCommunityDigest(
  options: { enabled?: boolean } = {},
): MyCommunityDigestResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const snapshot = source.myCommunityDigestSnapshot();

  const query = useQuery({
    queryKey: communityKeysFor(source.scope).myDigest(),
    enabled: snapshot === undefined && enabled,
    queryFn: () => source.readMyCommunityDigest(),
    // The hub renders its own `LoadErrorState` with a retry, so the global
    // toast would be a second copy of the same news.
    meta: { silentError: true },
  });

  if (snapshot !== undefined) {
    return {
      communities: snapshot.communities,
      isLoading: false,
      isError: false,
      error: null,
      refetch: NOOP,
    };
  }
  return {
    communities: query.data?.communities ?? EMPTY,
    isLoading: enabled && query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: () => void query.refetch(),
  };
}
