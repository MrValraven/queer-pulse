import type { CommunityGateCardDTO } from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityGateCardResult {
  card: CommunityGateCardDTO | null;
  isLoading: boolean;
  isError: boolean;
  /** The community is gone, or private and this viewer holds no invitation.
   *  The caller clears `?gate=` and shows nothing, which is the same silent
   *  disappearance a private community already gets. */
  notFound: boolean;
  refetch: () => void;
}

const NOOP = () => {};
const EMPTY: CommunityGateCardResult = {
  card: null,
  isLoading: false,
  isError: false,
  notFound: false,
  refetch: NOOP,
};

/**
 * `GET /communities/:slug/gate`: what a signed-in non-member may see of a
 * closed community.
 *
 * Demo mode assembles the same shape from the mock registries instead of
 * fetching, so the prototype shows a real gate rather than a spinner. The
 * demo card is honestly thinner than the live one: the registry carries no
 * place, no languages and no gathering calendar, so those fields come back
 * null/empty and the modal simply omits their rows.
 */
export function useCommunityGateCard(
  slug: string | undefined,
): CommunityGateCardResult {
  const source = useCommunitySource();
  // The demo snapshot assembles the card in render (null for a slug the
  // registries do not know); live reads the gate route, a 404 reading as null.
  const gateRead = useCommunityRead<CommunityGateCardDTO | null>({
    queryKey: communityKeysFor(source.scope).gateCard(slug),
    snapshot: source.communityGateCardSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityGateCard(slug!),
    enabled: Boolean(slug),
  });

  if (gateRead.data === null && !gateRead.isLoading) {
    return { ...EMPTY, notFound: true };
  }
  return {
    card: gateRead.data ?? null,
    isLoading: gateRead.isLoading,
    isError: gateRead.isError,
    notFound: false,
    refetch: gateRead.refetch,
  };
}
