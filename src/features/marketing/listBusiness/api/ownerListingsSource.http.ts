import type { PendingListing } from "../listBusiness.data";
import { listingDtoToPending } from "./listings.adapters";
import { getMyListings } from "./listings.api";
import type {
  MyListingsResult,
  OwnerListingsSource,
  SubmittedListingsInput,
} from "./ownerListingsSource";

/** Safety ceiling (1000 listings at PAGE_SIZE=20), far beyond any real owner. */
const MAX_PAGES = 50;

/**
 * Every one of the caller's own listings, across all pages. The backend page
 * size is a fixed `PAGE_SIZE = 20` with no size param, so a reader that needs
 * listing #21 and beyond (ownership checks, the account listings grid)
 * accumulates the pages itself.
 */
async function readAllMyListings(): Promise<MyListingsResult> {
  const first = await getMyListings(1);
  const items = [...first.items];
  let page = 2;
  // Loop the remaining pages; stop when `total` is collected, a page comes
  // back empty, or the ceiling is hit (defends against a backend regression
  // that returns non-empty pages indefinitely).
  while (items.length < first.total && page <= MAX_PAGES) {
    const next = await getMyListings(page);
    if (next.items.length === 0) break;
    items.push(...next.items);
    page += 1;
  }
  return { items: items.map(listingDtoToPending), total: first.total };
}

/**
 * Optimistic additions first, then server rows, deduped by ref and with
 * anything withdrawn this session filtered out.
 *
 * The `local` overlay only holds optimistic additions the server has not
 * returned yet. Once the server also has a ref, its row is authoritative and
 * freshest, so an overlay entry for a ref the server already returns is stale
 * (a listing created then edited this session: the edit PATCHes the server
 * but never touches `local`) and must be dropped, or it shadows the edited
 * server row and the account page shows the old version.
 */
export function composeLiveSubmitted({
  local,
  withdrawn,
  serverItems,
}: SubmittedListingsInput): PendingListing[] {
  const serverRefs = new Set(serverItems.map((item) => item.ref));
  const seen = new Set<string>();
  const merged: PendingListing[] = [];
  for (const listing of [...local, ...serverItems]) {
    if (withdrawn.has(listing.ref) || seen.has(listing.ref)) continue;
    const isStaleLocalOverlay =
      !serverItems.includes(listing) && serverRefs.has(listing.ref);
    if (isStaleLocalOverlay) continue;
    seen.add(listing.ref);
    merged.push(listing);
  }
  return merged;
}

/** Live: GET /listings/mine, every page, adapted to the pending view model. */
export function createHttpOwnerListingsSource(): OwnerListingsSource {
  return {
    scope: "live",
    capabilities: { isServerKept: true },
    readAll: readAllMyListings,
    composeSubmitted: composeLiveSubmitted,
  };
}
