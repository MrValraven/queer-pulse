import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { RosterMember } from "../community.model";
import { communityKeysFor } from "./communityQueryKeys";
import type { CommunityRosterPage } from "./source/roster";
import { useCommunityPagedRead } from "./useCommunityPagedRead";
import { useCommunitySource } from "./useCommunitySource";
import type { PulsePaging } from "./useCommunityPosts";

export interface RosterResult extends PulsePaging {
  roster: RosterMember[];
}

/** The next roster page, or undefined once the loaded rows reach the
 *  server's `total`. */
function nextRosterPage(
  lastPage: CommunityRosterPage,
  allPages: CommunityRosterPage[],
): number | undefined {
  const loadedCount = allPages.reduce(
    (count, page) => count + page.items.length,
    0,
  );
  return loadedCount < lastPage.total ? lastPage.page + 1 : undefined;
}

/**
 * A community's roster, paginated, read through the communities port
 * (`source/roster.ts`). The demo snapshot answers the flagship's mock roster
 * synchronously with `hasNextPage: false`, so the Members tab never touches
 * the network. Live mode calls GET /communities/:slug/roster?page= and
 * appends each page, stopping at the server `total`, the same pagination
 * shape as `useCommunityPosts`. Private-community 404s surface as an empty
 * roster: the not-found gate lives in `useCommunity`.
 */
export function useRoster(slug: string | undefined): RosterResult {
  const source = useCommunitySource();
  // `language` is in the key because a nulled-out member ref maps to the
  // translated "A member" placeholder inside the adapter.
  const { language } = useTranslation();
  const paged = useCommunityPagedRead<CommunityRosterPage, RosterMember[]>({
    queryKey: communityKeysFor(source.scope).roster(slug, language),
    snapshot: source.rosterSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    readPage: (page) => source.readRosterPage(slug!, page),
    initialPageParam: 1,
    getNextPageParam: nextRosterPage,
    enabled: Boolean(slug),
  });

  const liveRoster = useMemo(
    () => (paged.pages ?? []).flatMap((page) => page.items),
    [paged.pages],
  );

  // The demo roster comes whole from the snapshot, and the paging fields
  // below are inert then (`hasNextPage` false, no-op fetches).
  return {
    roster: paged.snapshot ?? liveRoster,
    hasNextPage: paged.hasNextPage,
    fetchNextPage: paged.fetchNextPage,
    isFetchingNextPage: paged.isFetchingNextPage,
    // The first page is in flight. False while the query is disabled (no
    // slug yet), so a caller that has not asked reads as settled.
    isLoading: paged.isLoading,
    // A failed roster read used to collapse to `[]`, which the detail page
    // then backfilled with the organiser alone: a community that looks like
    // it has one member (DES-22).
    isError: paged.isError,
    // ENG-501: also sets `isError`, so the Members tab tells the two apart.
    isFetchNextPageError: paged.isFetchNextPageError,
    refetch: paged.refetch,
  };
}

/**
 * Longest search term the server will accept. `RosterQuery.q` is
 * `@MaxLength(200)`, so anything longer comes back a 400 rather than a result
 * set: the term is clipped here so a paste into the search box still searches.
 */
const ROSTER_SEARCH_MAX_LENGTH = 200;

export interface RosterSearchResult {
  /** The matching roster rows, or an empty list before the first answer. */
  members: RosterMember[];
  /** A search is in flight and has nothing to show yet. */
  isSearching: boolean;
  /** The search request failed. Never render this as "nobody matches". */
  isError: boolean;
  retry: () => void;
}

const NOTHING_TO_RETRY = () => {};

/**
 * Search a community's whole roster from the server (PRD-149).
 *
 * `useRoster` above answers "who is on page N", which is the wrong question for
 * a picker: filtering the pages a client happens to hold can never find the
 * member on page nine, so in a 200-member community a search box over the
 * loaded pages returns nothing for most of the roster. This asks the server
 * through the port's `searchRoster`, which matches first name, last name, full
 * name and handle case-insensitively across every member.
 *
 * The term is part of the query key, so each term caches on its own and going
 * back to a term already typed is instant. The demo snapshot answers no
 * matches and never fans out: the caller holds the flagship's mock roster
 * already and filters it locally.
 *
 * Pass an already-debounced term. This hook does no debouncing of its own, so
 * the caller decides when a keystroke becomes a request.
 */
export function useRosterSearch(
  slug: string | undefined,
  term: string,
): RosterSearchResult {
  const source = useCommunitySource();
  // `language` is in the key for the same reason `useRoster`'s is: a nulled-out
  // member ref maps to a translated placeholder inside the adapter.
  const { language } = useTranslation();
  const searchTerm = term.trim().slice(0, ROSTER_SEARCH_MAX_LENGTH);
  // The snapshot pair of the port, read with `useQuery` itself because this
  // hook reports `isPending` and `useCommunityRead` reports `isLoading`.
  const snapshot = source.rosterSearchSnapshot(slug, searchTerm);
  const isSnapshotAnswered = snapshot !== undefined;
  // An empty `q` is a 400 (`@MinLength(1)`), and an empty search box is not a
  // question anyway.
  const isEnabled =
    !isSnapshotAnswered && Boolean(slug) && searchTerm.length > 0;

  const query = useQuery<RosterMember[]>({
    queryKey: communityKeysFor(source.scope).rosterSearch(
      slug,
      searchTerm,
      language,
    ),
    // The key holds what the member typed: a failure reports "[private]".
    meta: { isPrivateQueryKey: true },
    enabled: isEnabled,
    // The signal lets a superseded term drop its request on the wire, so a
    // slow answer for "an" never lands after the answer for "anna".
    queryFn: ({ signal }) => source.searchRoster(slug!, searchTerm, signal),
  });

  if (isSnapshotAnswered) {
    return {
      members: snapshot,
      isSearching: false,
      isError: false,
      retry: NOTHING_TO_RETRY,
    };
  }
  return {
    members: isEnabled ? (query.data ?? []) : [],
    isSearching: isEnabled && query.isPending,
    isError: isEnabled && query.isError,
    retry: () => void query.refetch(),
  };
}
