import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type { ManagedListingDTO } from "../api/listings.api";
import {
  getMovedToCandidates,
  type MovedToCandidate,
} from "../api/managedListings.api";
import { DEMO_MANAGED_LISTINGS } from "../api/managedListings.data";

/** Under the `["listings"]` prefix, so the refresh after any owner change
 *  (a listing hidden, a co-manager seat accepted) refreshes the picker too. */
const movedToCandidatesKey = (ref: string) =>
  ["listings", "movedToCandidates", ref] as const;

/** Demo: the listings the demo member runs, minus the one being edited. */
function demoCandidatesFor(listing: ManagedListingDTO): MovedToCandidate[] {
  return DEMO_MANAGED_LISTINGS.filter(
    (managed) => managed.slug !== listing.slug,
  ).map((managed) => ({
    id: managed.id,
    slug: managed.slug,
    name: managed.name,
    address: managed.meetingPoint?.address ?? null,
  }));
}

export interface MovedToListingChoice {
  /** The listing the picker shows as chosen. A saved successor that is no
   *  longer a candidate (hidden or taken out of review since) reads as none,
   *  which is also what the public page shows for it. */
  shownListingId: string | null;
  setChosenListingId: (listingId: string | null) => void;
  /** `undefined` while the list has not arrived. */
  candidates: MovedToCandidate[] | undefined;
  loadError: Error | null;
  isChanged: boolean;
}

/**
 * ENG-742: the staged "moved to which of your listings" choice and the
 * listings that can fill it. Seeded from the saved `movedToListingId`, and
 * re-seeded whenever `seedSignature` changes (the section's own record of the
 * server's answer), the same "adjust state while rendering" pattern the
 * section uses for its other staged fields.
 *
 * The list is only asked for once the owner has "moved" chosen. Demo reads
 * the demo member's listings and never touches the network.
 */
export function useMovedToListingChoice(
  listing: ManagedListingDTO,
  seedSignature: string,
  isMovedChosen: boolean,
): MovedToListingChoice {
  const { demoMode } = useDemoMode();
  const savedListingId = listing.movedToListingId ?? null;
  const [appliedSignature, setAppliedSignature] = useState(seedSignature);
  const [chosenListingId, setChosenListingId] = useState<string | null>(
    savedListingId,
  );
  if (appliedSignature !== seedSignature) {
    setAppliedSignature(seedSignature);
    setChosenListingId(savedListingId);
  }

  const query = useQuery<MovedToCandidate[]>({
    queryKey: movedToCandidatesKey(listing.ref),
    enabled: !demoMode && isMovedChosen,
    queryFn: () => getMovedToCandidates(listing.ref),
  });
  const candidates = demoMode ? demoCandidatesFor(listing) : query.data;
  const isChosenStillOffered =
    candidates === undefined ||
    chosenListingId === null ||
    candidates.some((candidate) => candidate.id === chosenListingId);

  return {
    shownListingId: isChosenStillOffered ? chosenListingId : null,
    setChosenListingId,
    candidates,
    loadError: demoMode ? null : query.error,
    isChanged: chosenListingId !== savedListingId,
  };
}
