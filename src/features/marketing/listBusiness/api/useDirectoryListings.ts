import { useMemo } from "react";
import { useDirectoryListingsActions } from "../../../../app/providers/useDirectoryListingsActions";
import type { PendingListing } from "../listBusiness.data";
import { useOwnerListingsSource } from "./useOwnerListingsSource";
import { useAllMyListings } from "./useListings";

/**
 * The member's submitted listings: the app-wide optimistic overlay layered
 * over the server list, newest first.
 *
 * Subscribing to `useMyListings` here — rather than in
 * `DirectoryListingsProvider` — is the entire point: react-query fetches on
 * first subscribe, so GET /listings/mine now fires when a reader mounts
 * (PlacesSection, on /account/profile) instead of on every route.
 *
 * Read-only consumers use this. Write-only consumers MUST use
 * `useDirectoryListingsActions` instead — calling this hook to reach the
 * mutators would re-subscribe the query and undo the fix.
 *
 * All pages: `useAllMyListings()` accumulates every page of GET
 * /listings/mine, so an owner with more than one page of listings still sees
 * every one of them (and the card Edit link) on their account grid.
 */
export function useDirectoryListings() {
  const ownerListingsSource = useOwnerListingsSource();
  const { local, withdrawn, addListing, withdrawListing, deleteListing } =
    useDirectoryListingsActions();
  const myListingsQuery = useAllMyListings();
  const { items: serverItems } = myListingsQuery.data ?? {
    items: [],
    total: 0,
  };

  const submitted = useMemo<PendingListing[]>(
    () =>
      ownerListingsSource.composeSubmitted({ local, withdrawn, serverItems }),
    [ownerListingsSource, local, serverItems, withdrawn],
  );

  return {
    submitted,
    addListing,
    withdrawListing,
    /** Awaited permanent delete for `ListingDeleteFlow`; rejects on failure. */
    deleteListing,
    /** True when the server read of the member's own listings failed (DES-22).
     *  A grid that branches on `submitted.length === 0` alone tells an owner
     *  they have no places when the request merely failed. */
    isError: myListingsQuery.isError,
    /** Re-run the failed read, for the error state's retry. */
    refetch: () => void myListingsQuery.refetch(),
  };
}
