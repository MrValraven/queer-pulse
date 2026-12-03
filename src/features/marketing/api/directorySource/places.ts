import { toItemsPage } from "../../../../shared/api/pagination";
import { waitForDemoRead } from "../../../../shared/api/sourceScope";
import { BUSINESS_COORDS } from "../../businessCoords";
import { countDirectoryFacets } from "../../directoryFacetCounts";
import {
  hasListingFactFilters,
  type DirectoryListingFactFilters,
} from "../../directoryListingFactFilters";
import { DIRECTORY_PLACES, type DirectoryPlace } from "../../directoryPlaces";
import type { AccessibilitySlug } from "../../listBusiness/listingAccessibility.data";
import { listingKindOf } from "../../listBusiness/listingMobile.data";
import { isSellingOnline } from "../../listBusiness/listingOnline.data";
import type { ListingOwnedBy } from "../../listBusiness/listingOwnedBy.data";
import {
  businessToLocal,
  filterLocalPlaces,
  isAcrossLisbonPlace,
  mergeLocalPlaces,
  normalizeName,
  venueToLocal,
  type LocalFilters,
} from "../../localPlaces";
import { VENUES, type Venue } from "../../map.data";
import { cardDtoToPlace } from "../directory.adapters";
import { getDirectoryPage } from "../directory.api";
import {
  readDirectoryFacets,
  type DirectoryFacetCountsDTO,
} from "../directoryFacets.api";

/**
 * The grid's filters, normalised once by `useDirectoryPlacesPage` so the
 * query key and the read see the same values: the search trimmed, the access
 * needs sorted, the owner tags in canonical order, the categories in chip
 * order.
 */
export interface DirectoryPlacesPageRequest {
  /** Free text (`q`), trimmed. Empty searches nothing. */
  query: string;
  /** Category chip ids of the tab (`cat`), any of which a place must read as. */
  categories: string[];
  /** `"verified"` keeps safe-space-verified listings only (`safe`). */
  safe: "verified" | undefined;
  /** Accessibility needs that must ALL be met (`access`). */
  access: AccessibilitySlug[];
  /** Owner tags, ANY of which a listing must carry (`owned`). */
  owned: ListingOwnedBy[];
  /** The Online tab's pool: listings that sell online (`online=true`). */
  isOnlineOnly: boolean;
  /** Out and about only (`mobile=true`). */
  isOutAndAbout: boolean;
  /** The attribute and fact filters (`attr`, `entry`, `pay`, `lang`,
   *  `practice`). */
  listingFacts: DirectoryListingFactFilters;
}

/** One page of the grid, after mapping. */
export interface DirectoryPlacesPage {
  items: DirectoryPlace[];
  /** How many listings match the request in all, across every page. */
  total: number;
  page: number;
  /** Every filter option's count, on the first page only (see
   *  `DirectoryFacetCountsDTO`). Undefined means "not counted". */
  facets?: DirectoryFacetCountsDTO;
  /**
   * Venues listed beside the businesses, on the first page only. A venue
   * named like a business folds into it (`mergeLocalPlaces`), so `total`
   * counts listings alone. The live directory has no venues and always
   * answers an empty list.
   */
  venues: readonly Venue[];
}

/** The `/local/directory` grid's reads. */
export interface DirectoryPlacesPagePort {
  /** One page of the filtered grid. The live adapter lets an `ApiError`
   *  propagate untouched (the grid shows its error state and retries). */
  placesPage(
    request: DirectoryPlacesPageRequest,
    page: number,
  ): Promise<DirectoryPlacesPage>;
  /** A venue by id, for the venue detail page. `undefined` means none, and
   *  the page sends the visitor back to the directory. */
  venue(id: string): Venue | undefined;
}

const NO_VENUES: readonly Venue[] = [];

/**
 * Live grid: `GET /directory?page=` with every filter as a query param, the
 * server's own total and facets, and no venues. It never reads a fixture.
 */
export function httpDirectoryPlacesPage(): DirectoryPlacesPagePort {
  return {
    placesPage: async (request, page) => {
      const response = await getDirectoryPage({
        q: request.query || undefined,
        categories:
          request.categories.length > 0 ? request.categories : undefined,
        safe: request.safe,
        access: request.access.length > 0 ? request.access : undefined,
        owned: request.owned.length > 0 ? request.owned : undefined,
        online: request.isOnlineOnly || undefined,
        isOutAndAbout: request.isOutAndAbout || undefined,
        listingFacts: hasListingFactFilters(request.listingFacts)
          ? request.listingFacts
          : undefined,
        page,
      });
      const itemsPage = toItemsPage(response);
      return {
        items: itemsPage.items.map(cardDtoToPlace),
        total: itemsPage.total,
        page: itemsPage.page,
        facets: readDirectoryFacets(response),
        venues: NO_VENUES,
      };
    },
    venue: () => undefined,
  };
}

/** The demo registry as one pool, narrowed to listings that sell online for
 *  the Online tab. The 18+ fixture is never part of it. */
export function demoDirectoryPlaces(isOnlineOnly: boolean): DirectoryPlace[] {
  return isOnlineOnly
    ? DIRECTORY_PLACES.filter((place) => isSellingOnline(place))
    : DIRECTORY_PLACES;
}

/**
 * A demo place with a door, given the hand-placed pin from `BUSINESS_COORDS`
 * when its fixture carries none, so it maps the way a live listing with a
 * stored pin does. Only a place takes one: an out-and-about listing pins at
 * its own meeting point or nowhere, and an online one never pins. Exported
 * for specs that build the demo pool by hand.
 */
export function withDemoPin(place: DirectoryPlace): DirectoryPlace {
  if (listingKindOf(place) !== "place") return place;
  if (place.latitude != null && place.longitude != null) return place;
  const pin = BUSINESS_COORDS[place.slug];
  return pin
    ? { ...place, latitude: pin.latitude, longitude: pin.longitude }
    : place;
}

/** The request as the browser filter reads it, with the server's reach:
 *  "Open now" stays the browser's own filter, so the read never applies it. */
function serverFiltersOf(request: DirectoryPlacesPageRequest): LocalFilters {
  return {
    categories: request.categories,
    query: request.query,
    listingFacts: request.listingFacts,
    areListingFactsServerFiltered: false,
    safe: request.safe ?? null,
    openNow: false,
    access: request.access,
    owned: request.owned,
    isOnlineScope: request.isOnlineOnly,
    isOutAndAboutOnly: request.isOutAndAbout,
  };
}

/**
 * The demo grid, answered the way the server answers it: the businesses and
 * venues merged into one pool (venues stay off the Online tab, as they all
 * have a door), narrowed by every filter the server applies, with `total`
 * counted after filtering and every facet counted over the whole pool with the
 * server's semantics. One terminal page holds every match.
 *
 * The venues it returns are the ones the browser's merge needs to rebuild the
 * same list: a venue that matched on its own, and the twin of every matching
 * business it folded into (its pin, its "been here" and its words in search).
 */
function answerDemoPage(
  request: DirectoryPlacesPageRequest,
  page: number,
): DirectoryPlacesPage {
  const businesses = demoDirectoryPlaces(request.isOnlineOnly).map(withDemoPin);
  const venueEntries = (request.isOnlineOnly ? [] : VENUES).map((venue) => ({
    venue,
    local: venueToLocal(venue),
  }));
  const pool = mergeLocalPlaces(
    businesses.map((business) => businessToLocal(business)),
    venueEntries.map((entry) => entry.local),
  );
  const filters = serverFiltersOf(request);
  const matched = filterLocalPlaces(pool, filters);
  const matchedIds = new Set(matched.map((place) => place.id));
  const poolIds = new Set(pool.map((place) => place.id));
  const matchedBusinesses = matched.filter(
    (place) => place.kind === "business",
  );
  // An out-and-about business with no pin (across Lisbon) never takes a
  // twin in the merge, so its name claims none here either.
  const foldingNames = new Set(
    matchedBusinesses
      .filter((place) => !isAcrossLisbonPlace(place))
      .map((place) => normalizeName(place.name)),
  );
  const venues = venueEntries
    .filter(({ venue, local }) =>
      poolIds.has(local.id)
        ? matchedIds.has(local.id)
        : foldingNames.has(normalizeName(venue.name)),
    )
    .map((entry) => entry.venue);
  const items = matchedBusinesses.map(
    (place) => place.source as DirectoryPlace,
  );
  const isFirstPage = page === 1;
  return {
    items: isFirstPage ? items : [],
    total: items.length,
    page,
    facets: isFirstPage ? countDirectoryFacets(pool, filters) : undefined,
    venues: isFirstPage ? venues : NO_VENUES,
  };
}

/**
 * Demo grid, filtered in memory like the server filters (see
 * `answerDemoPage`).
 *
 * The skeleton beat rule: the first page read this adapter answers waits for
 * `waitForDemoRead()`, so a first visit shows the grid's skeleton the way a
 * network read does. Every later read answers at once: a chip press, a search
 * keystroke or a tab switch keeps the page on screen (the hook passes
 * `placeholderData` because `capabilities.isPageFilteredInMemory` is true) and
 * swaps in the new answer with no skeleton and no pause.
 */
export function demoDirectoryPlacesPage(): DirectoryPlacesPagePort {
  let hasStartedFirstRead = false;
  return {
    placesPage: async (request, page) => {
      if (!hasStartedFirstRead) {
        hasStartedFirstRead = true;
        await waitForDemoRead();
      }
      return answerDemoPage(request, page);
    },
    venue: (id) => VENUES.find((venue) => venue.id === id),
  };
}
