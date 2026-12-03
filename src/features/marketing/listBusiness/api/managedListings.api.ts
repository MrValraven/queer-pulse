import { apiGet } from "../../../../shared/api/client";
import type { ListingKind } from "../listingMobile.data";

/** A mobile listing's public meeting point. */
export interface ManagedListingMeetingPoint {
  address: string;
  hood: string;
  latitude: number;
  longitude: number;
}

/**
 * One listing the signed-in member owns or co-manages, as
 * `GET /listings/managed` returns it: live listings only, sorted by name.
 * Feeds the gathering form's "Run by one of your businesses".
 */
export interface ManagedListingItem {
  /** The listing's uuid, the identifier `runByListingId` takes (contract
   *  amendment A1 in the frontend plan). */
  id: string;
  ref: string;
  slug: string;
  name: string;
  kind: ListingKind;
  /** Set only for a mobile listing with both coordinates. */
  meetingPoint: ManagedListingMeetingPoint | null;
}

export function getManagedListings(): Promise<ManagedListingItem[]> {
  return apiGet<ManagedListingItem[]>("/listings/managed");
}

/**
 * One listing a moved business may name as its new home, as
 * `GET /listings/:ref/moved-to-candidates` returns it: another live listing
 * the member owns or co-manages, shown by its owner, sorted by name. The
 * server applies the same rule when the operating state is saved, so every
 * row here is one the save accepts. `address` is null for a listing with no
 * street address.
 */
export interface MovedToCandidate {
  /** The listing uuid, the value `movedToListingId` takes. */
  id: string;
  slug: string;
  name: string;
  address: string | null;
}

export function getMovedToCandidates(ref: string): Promise<MovedToCandidate[]> {
  return apiGet<MovedToCandidate[]>(`/listings/${ref}/moved-to-candidates`);
}
