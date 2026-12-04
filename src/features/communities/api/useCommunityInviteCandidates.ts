import { useMemo } from "react";
import { useSocial } from "../../../app/providers/useSocial";
import type { MemberSelectPerson } from "../../../shared/components/ui";
import { useConnectionsList } from "../../connect/api/useConnectionsList";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityInviteCandidatesPage } from "./source/membership";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityInviteCandidatesResult {
  /** The people to offer, every page fetched so far, in the server's order. */
  people: MemberSelectPerson[];
  /** True while the first page for the current term is in flight. */
  isLoading: boolean;
  /** The first page for the current term failed. A failed next page leaves
   *  the loaded rows in place and reports `isFetchNextPageError` instead. */
  isError: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  /** The server total for the current term, or the local count in demo.
   *  `undefined` while the first live page is still loading. */
  total: number | undefined;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch: () => void;
}

/** The next candidates page, or undefined once the loaded rows reach the
 *  server's `total`. */
function nextCandidatesPage(
  lastPage: CommunityInviteCandidatesPage,
  allPages: CommunityInviteCandidatesPage[],
): number | undefined {
  const loadedCount = allPages.reduce(
    (count, page) => count + page.people.length,
    0,
  );
  return loadedCount < lastPage.total ? lastPage.page + 1 : undefined;
}

/**
 * `GET /communities/:slug/invites/candidates`: the staff invite picker's
 * pool, meaning the caller's own connections who could be invited here,
 * searched on the server (`q`) and paged through `fetchNextPage`.
 *
 * The picker used to page in the first page of connections and the first page
 * of the roster and filter one against the other in the browser, so anybody
 * past either first page was out of reach and people already invited were
 * still offered. The server now answers the whole question, so the rows are
 * rendered exactly as sent: a client filter over them would hide real matches.
 *
 * `searchTerm` should arrive already debounced; each trimmed term is its own
 * infinite query, so a page 2 is never appended onto another term's page 1.
 * `options.enabled` carries the staff gate (the endpoint 403s anybody else).
 *
 * Demo mode has no server. It derives the pool the way the panel always did:
 * the demo connections (searched locally by `useConnectionsList`) minus
 * blocked people and minus the demo roster, all in one page.
 */
export function useCommunityInviteCandidates(
  slug: string,
  searchTerm: string,
  options: { enabled?: boolean } = {},
): CommunityInviteCandidatesResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { isBlocked } = useSocial();
  const trimmedSearchTerm = searchTerm.trim();
  // Runs only where people come from the member registry (demo); the
  // candidates endpoint answers the live pool.
  const demoConnections = useConnectionsList("all", {
    searchTerm: trimmedSearchTerm,
    isEnabled: source.capabilities.hasRegistryPeople,
  });

  // The demo snapshot derives the pool from the demo connections minus
  // blocked people and the demo roster; live answers undefined. It builds a
  // new list per call, so it is memoised here.
  const demoPeople = useMemo(
    () =>
      source.inviteCandidatesSnapshot(slug, {
        connections: demoConnections.views,
        isBlocked,
      }),
    [source, slug, demoConnections.views, isBlocked],
  );

  const paged = useCommunityPagedRead<
    CommunityInviteCandidatesPage,
    MemberSelectPerson[]
  >({
    queryKey: communityKeysFor(source.scope).inviteCandidates(
      slug,
      trimmedSearchTerm,
    ),
    snapshot: demoPeople,
    readPage: (page) =>
      source.readInviteCandidatesPage(slug, trimmedSearchTerm, page),
    initialPageParam: 1,
    getNextPageParam: nextCandidatesPage,
    enabled: enabled && Boolean(slug),
  });

  const livePeople = useMemo(
    () => (paged.pages ?? []).flatMap((page) => page.people),
    [paged.pages],
  );

  if (paged.snapshot) {
    const snapshotPeople = paged.snapshot;
    return {
      people: snapshotPeople,
      isLoading: false,
      // Local state, so there is no request to fail.
      isError: false,
      hasNextPage: false,
      fetchNextPage: paged.fetchNextPage,
      isFetchingNextPage: false,
      isFetchNextPageError: false,
      total: snapshotPeople.length,
      refetch: paged.refetch,
    };
  }

  return {
    people: livePeople,
    // An idle query is pending in React Query's terms; nothing is loading.
    isLoading: enabled && paged.isPending,
    // A failed next page also sets `isError`. Only a first page that never
    // landed is an error the picker must own; blanking the rows already on
    // screen for a missing page 2 would be worse than the missing page.
    isError: paged.isError && livePeople.length === 0,
    hasNextPage: paged.hasNextPage,
    fetchNextPage: paged.fetchNextPage,
    isFetchingNextPage: paged.isFetchingNextPage,
    isFetchNextPageError: paged.isFetchNextPageError,
    // Every page echoes the same server total; take the freshest one.
    total: paged.pages?.at(-1)?.total,
    refetch: paged.refetch,
  };
}
