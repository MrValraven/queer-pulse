import { routes } from "../../app/routeMap";
import {
  asOnlineCategory,
  asPlaceCategory,
  normalizeCategory,
  VENUE_TYPE_TO_CATEGORY,
} from "./localCategories";
import {
  isPlaceOperating,
  openStatus,
  zonedNow,
  type DirectoryPlace,
} from "./directoryPlaces";
import {
  matchesListingFacts,
  NO_LISTING_FACT_FILTERS,
  type DirectoryListingFactFilters,
} from "./directoryListingFactFilters";
import {
  coveredParishes,
  hasMeetingPoint,
  isByAppointmentListing,
  listingKindOf,
  normalizeMobileDetails,
} from "./listBusiness/listingMobile.data";
import type { AccessibilitySlug } from "./listBusiness/listingAccessibility.data";
import { isSellingOnline } from "./listBusiness/listingOnline.data";
import type { ListingOwnedBy } from "./listBusiness/listingOwnedBy.data";
import type { Venue } from "./map.data";
import { BUSINESS_COORDS } from "./businessCoords";
import { FREGUESIAS } from "../../shared/components/map/freguesias.data";
import { freguesiaAt } from "../../shared/components/map/freguesiaAt";

export type LocalKind = "business" | "venue";

/**
 * The badge as it CURRENTLY speaks for a place, mirrored from the directory
 * card DTO. `"none"` = never reviewed.
 *
 * `"suspended"` is a granted badge the platform has put on hold while a review
 * runs: the grant is untouched, so the stored column still reads verified, and
 * only this derived value tells the truth. It matches neither `"verified"` nor
 * `"removed"`, so every existing comparison against `"verified"` fails safe.
 */
export type SafeSpaceStatus = "none" | "verified" | "suspended" | "removed";

export interface Coords {
  latitude: number;
  longitude: number;
}

export interface LocalPlace {
  /** Namespaced: "business:<slug>" | "venue:<id>". */
  id: string;
  kind: LocalKind;
  name: string;
  /** Unified category id (see LOCAL_CATEGORIES / the fold). */
  category: string;
  /** Informal neighbourhood, for the card subtitle. */
  neighbourhood: string;
  /** Official parish: the map and parish-sidebar key. */
  freguesia: string;
  /** null ⇒ list-only (no mappable address). */
  coords: Coords | null;
  /** Where "view / see full details" points. */
  detailPath: string;
  /** Venue-only extra; undefined for businesses without a venue twin. */
  beenHere?: number;
  /** The badge as it currently speaks, from the live directory card DTO.
   * Undefined for demo-only venues; never synthesize this for a venue. */
  safeSpaceStatus?: SafeSpaceStatus;
  /** Verification tier when `safeSpaceStatus` is "verified"; null otherwise/absent. */
  safeSpaceTier?: number | null;
  /** Pre-lowered haystack for the search box: name + area + category + blurb,
   *  close to what the server's `q` searches, so demo search reads like live. */
  searchText: string;
  /** Original record, for kind-specific card rendering. */
  source: DirectoryPlace | Venue;
}

/** Join the searchable parts of a place into one lowercased haystack. */
function buildSearchText(parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

/** Informal directory `hood` → official parish used by the map + sidebar. */
export const HOOD_TO_FREGUESIA: Record<string, string> = {
  "Príncipe Real": "Misericórdia",
  "Bairro Alto": "Misericórdia",
  "Cais do Sodré": "Misericórdia",
  Mouraria: "Santa Maria Maior",
  Alfama: "Santa Maria Maior",
  Graça: "São Vicente",
  Intendente: "Arroios",
  Arroios: "Arroios",
  Estrela: "Estrela",
  Marvila: "Marvila",
};

/** The official parish names that have a polygon on the map. Source of truth: shared/components/map/freguesias.data.ts. */
export const FREGUESIA_NAMES: ReadonlySet<string> = new Set(
  FREGUESIAS.features.map((feature) => feature.properties.name),
);

/** Freguesia strings already warned about, so a re-render never re-logs the same one. */
const warnedFreguesias = new Set<string>();

/**
 * A place's map count only renders if its `freguesia` matches a parish polygon.
 * In dev, warn when it does not, so an unmapped hood or a mistyped venue parish
 * surfaces loudly the moment it drops off the map (the place still lists in
 * the sidebar). Each distinct unknown freguesia warns once, however many times
 * the mappers re-run. `source` names where the value came from, for the message.
 */
function warnIfUnknownFreguesia(freguesia: string, source: string): string {
  if (
    import.meta.env.DEV &&
    !FREGUESIA_NAMES.has(freguesia) &&
    !warnedFreguesias.has(freguesia)
  ) {
    warnedFreguesias.add(freguesia);
    console.warn(
      `[localPlaces] ${source} → freguesia "${freguesia}" is not one of the ` +
        `${FREGUESIA_NAMES.size} mapped parishes; its map count will not render. ` +
        `Add the hood to HOOD_TO_FREGUESIA or fix the parish name.`,
    );
  }
  return freguesia;
}

/**
 * The parish a place is counted and filtered under. The pin wins: an owner's
 * typed neighbourhood can name another part of town, and a place listed under
 * a parish it does not sit in vanishes when that parish is picked on the map.
 * The typed value only stands in when there is no pin, or the pin falls
 * outside every mapped parish.
 */
function placeFreguesia(
  coords: LocalPlace["coords"],
  typedFreguesia: string,
  source: string,
): string {
  const pinnedFreguesia = coords
    ? freguesiaAt(coords.latitude, coords.longitude)
    : null;
  return pinnedFreguesia ?? warnIfUnknownFreguesia(typedFreguesia, source);
}

/** Normalize a name for cross-dataset matching: fold diacritics + trim + lowercase. */
export function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export function businessToLocal(
  place: DirectoryPlace,
  demoMode: boolean,
): LocalPlace {
  // Prefer the pin the owner placed when listing. The hand-placed BUSINESS_COORDS
  // table is demo-only seed data: consulting it in live mode would give a real
  // listing without stored coordinates fake coords on a slug collision.
  // A door to pin: a place, or an out-and-about listing at its meeting
  // point. An online-only business has none, and a come-to-you one has none
  // either: stored coordinates are ignored for both, so neither can surface
  // on the map under a stale address. The demo table is a place's alone.
  const kind = listingKindOf(place);
  const hasDoor = kind === "place" || hasMeetingPoint(place);
  const listedCoords =
    hasDoor && place.latitude != null && place.longitude != null
      ? { latitude: place.latitude, longitude: place.longitude }
      : null;
  const fallbackCoords =
    demoMode && kind === "place" ? (BUSINESS_COORDS[place.slug] ?? null) : null;
  const coords = listedCoords ?? fallbackCoords;
  return {
    id: `business:${place.slug}`,
    kind: "business",
    name: place.name,
    category: normalizeCategory(place.cat),
    neighbourhood: place.hood,
    // No parish to count it under, and no warning either: an empty parish is
    // the truth for an online-only business and for one that goes to people.
    freguesia: !hasDoor
      ? ""
      : placeFreguesia(
          coords,
          HOOD_TO_FREGUESIA[place.hood] ?? place.hood,
          `business "${place.name}"`,
        ),
    coords,
    detailPath: `${routes.directory}/${place.slug}`,
    safeSpaceStatus: place.safeSpaceStatus ?? "none",
    safeSpaceTier: place.safeSpaceTier ?? null,
    searchText: buildSearchText([
      place.name,
      place.hood,
      place.cat,
      place.desc,
    ]),
    source: place,
  };
}

export function venueToLocal(venue: Venue): LocalPlace {
  const coords = { latitude: venue.latitude, longitude: venue.longitude };
  return {
    id: `venue:${venue.id}`,
    kind: "venue",
    name: venue.name,
    category: VENUE_TYPE_TO_CATEGORY[venue.type] ?? venue.type,
    neighbourhood: venue.bairro,
    freguesia: placeFreguesia(coords, venue.freguesia, `venue "${venue.name}"`),
    coords,
    detailPath: `${routes.venue}/${venue.id}`,
    beenHere: venue.beenHere,
    searchText: buildSearchText([
      venue.name,
      venue.bairro,
      venue.type,
      venue.note,
    ]),
    source: venue,
  };
}

/** Whether a place is an online-only business: no door, no pin, reached
 *  through its website, socials or inbox instead. Venues are always physical. */
export function isOnlinePlace(place: LocalPlace): boolean {
  return (
    place.kind === "business" &&
    (place.source as DirectoryPlace).online === true
  );
}

/** Whether a business sells online: online only, or a place with a shop. The
 *  Online tab's pool, and what the server's `online=true` returns. */
export function isSellingOnlinePlace(place: LocalPlace): boolean {
  return (
    place.kind === "business" && isSellingOnline(place.source as DirectoryPlace)
  );
}

/** Out and about: a business with no premises. Venues are always places. */
export function isMobilePlace(place: LocalPlace): boolean {
  return (
    place.kind === "business" &&
    listingKindOf(place.source as DirectoryPlace) === "mobile"
  );
}

/** Out and about with no meeting point to pin: the map lists it under
 *  "Across Lisbon". */
export function isAcrossLisbonPlace(place: LocalPlace): boolean {
  return isMobilePlace(place) && place.coords === null;
}

/** The parishes an out-and-about listing covers (all 24 for the whole
 *  city), for the map's shading. Empty for anything else. */
export function coveredParishesOfPlace(place: LocalPlace): readonly string[] {
  if (!isMobilePlace(place)) return [];
  return coveredParishes(
    normalizeMobileDetails((place.source as DirectoryPlace).mobileDetails),
  );
}

/**
 * A place's category as the current tab's chips read it. The Online tab's
 * chips are the online vocabulary, so a place that sells online matches
 * through its online counterpart ("Culture" is "Books, zines & music" there).
 * The list and the map read the place vocabulary, so an online-only listing
 * matches through its place counterpart ("Handmade" is "Design" there). One
 * with no counterpart (apparel, services) keeps its own id and sits under
 * no place chip, only under "All" and in search.
 */
export function categoryForScope(
  place: LocalPlace,
  isOnlineScope: boolean,
): string {
  return isOnlineScope
    ? asOnlineCategory(place.category)
    : asPlaceCategory(place.category);
}

/** `extra` appended to `base`, leaving out any place `base` already has. The
 *  Online tab merges the member-only 18+ list this way. */
export function appendUniquePlaces(
  base: LocalPlace[],
  extra: LocalPlace[],
): LocalPlace[] {
  const seen = new Set(base.map((place) => place.id));
  return [...base, ...extra.filter((place) => !seen.has(place.id))];
}

/** Neighbourhood order with an empty one last: an online listing has none,
 *  and it must not lead a list grouped by area. */
export function compareNeighbourhoods(first: string, second: string): number {
  if (first === second) return 0;
  if (first === "") return 1;
  if (second === "") return -1;
  return first.localeCompare(second);
}

/**
 * Demo-only merge: businesses are canonical. A venue whose normalized name
 * matches a business folds its coords and beenHere into that business and is
 * dropped; a business keeps its own coords when it already has them. Venues
 * with no business twin pass through as their own entries.
 */
export function mergeLocalPlaces(
  businesses: LocalPlace[],
  venues: LocalPlace[],
): LocalPlace[] {
  const venueByName = new Map<string, LocalPlace>();
  venues.forEach((venue) => venueByName.set(normalizeName(venue.name), venue));

  const mergedBusinesses = businesses.map((business) => {
    const key = normalizeName(business.name);
    const twin = venueByName.get(key);
    if (!twin || isAcrossLisbonPlace(business)) return business;
    venueByName.delete(key);
    // A business that borrows its twin's pin takes the twin's parish with it.
    const isBorrowingPin = business.coords === null;
    return {
      ...business,
      coords: business.coords ?? twin.coords,
      freguesia: isBorrowingPin ? twin.freguesia : business.freguesia,
      beenHere: twin.beenHere,
      searchText: buildSearchText([business.searchText, twin.searchText]),
    };
  });

  return [...mergedBusinesses, ...venueByName.values()];
}

export interface LocalFilters {
  /** Unified category ids to keep. Empty means every type; otherwise a place
   *  stays when its category is any one of them. */
  categories: string[];
  query: string;
  /** The attribute and fact filters (`attr`, `entry`, `pay`, `lang`,
   *  `practice`). Absent means none. */
  listingFacts?: DirectoryListingFactFilters;
  /** True in live mode, where the server already narrowed by
   *  `listingFacts`: the list is shown as it came back, so a card from an
   *  older payload with no facts never vanishes. Chip counts pass false. */
  areListingFactsServerFiltered?: boolean;
  /** `"verified"` restricts to safe-space-verified places; `null`/absent = no restriction. */
  safe?: "verified" | null;
  /** Keep only places open at this moment on their OWN clock. */
  openNow?: boolean;
  /** Accessibility needs that must all be met. Empty/absent = no restriction. */
  access?: AccessibilitySlug[];
  /** Ownership tags, ANY of which a place must carry. Empty/absent = no
   *  restriction. */
  owned?: ListingOwnedBy[];
  /** True on the Online tab. Categories always match through
   *  `categoryForScope`, which reads the vocabulary of the tab. */
  isOnlineScope?: boolean;
  /** "Out and about": keep only businesses with no premises. Offered on the
   *  List and Map tabs. */
  isOutAndAboutOnly?: boolean;
}

/**
 * Whether the owner has said ANY of these about who owns and runs the place.
 *
 * Several tags are an OR, like place types and unlike access needs: someone
 * picking "Trans-owned" and "Non-binary-owned" wants places run by either.
 * Only a business can carry a tag: a demo-only venue says nothing about its
 * owners, so it drops out once the filter is on, with nothing assumed
 * either way.
 */
export function placeMatchesOwnedBy(
  place: LocalPlace,
  owned: readonly ListingOwnedBy[],
): boolean {
  if (owned.length === 0) return true;
  if (place.kind !== "business") return false;
  const ownedBy = (place.source as DirectoryPlace).ownedBy ?? [];
  return owned.some((value) => ownedBy.includes(value));
}

/**
 * Whether a place is trading RIGHT NOW, on its own wall clock.
 *
 * Four states collapse to `false` here, and each of them is a deliberate no:
 *
 * - a listing that has never published hours answers `"unknown"`, which is not
 *   the same as open. Someone filtering for "open now" is asking to be able to
 *   walk in, and a guess is worse than an omission.
 * - a business that is temporarily closed, permanently closed or has moved is
 *   not open however healthy its weekday grid looks.
 * - a demo-only venue carries no hours field at all.
 * - an online-only listing, which has no hours to be open in.
 * - a "By appointment only" listing, which keeps no hours.
 *
 * Computed client-side on purpose: the browser keeps the loaded list in its
 * query cache and does not refetch it on window focus, so a page left open
 * keeps showing the same places. Each place's open state depends on its own
 * clock and timezone, so a server-baked value would go stale in the dangerous
 * direction, saying open when shut.
 */
export function isPlaceOpenNow(place: LocalPlace): boolean {
  if (place.kind !== "business") return false;
  const business = place.source as DirectoryPlace;
  // An online-only business has no doors and no hours, so it is never "open
  // now", whatever an older row still stores.
  if (business.online === true) return false;
  // "By appointment only" has no hours to be open in either.
  if (isByAppointmentListing(business)) return false;
  if (!isPlaceOperating(business)) return false;
  const status = openStatus(
    business.hours,
    zonedNow(business.timezone),
    business.hoursExceptions,
  );
  return status.state === "open";
}

/**
 * Whether a place meets EVERY listed accessibility need.
 *
 * The match is on a stored answer of exactly `"yes"`, mirroring the backend's
 * `access=` filter. `unknown` never counts: "nobody has told us" is a real,
 * different answer, and surfacing it as a met need would send a wheelchair user
 * to a door that may have steps. A listing that has answered nothing at all
 * carries no accessibility block, and so meets nothing.
 */
export function placeMeetsAccess(
  place: LocalPlace,
  access: AccessibilitySlug[],
): boolean {
  if (access.length === 0) return true;
  if (place.kind !== "business") return false;
  const answers = (place.source as DirectoryPlace).accessibility?.answers;
  if (!answers) return false;
  return access.every((slug) => answers[slug] === "yes");
}

/** The fact filters on one place: a business through its own card fields,
 *  a demo-only venue (no facts) never once a filter is on. */
export function localPlaceMatchesListingFacts(
  place: LocalPlace,
  filters: DirectoryListingFactFilters,
): boolean {
  return matchesListingFacts(
    place.kind === "business" ? (place.source as DirectoryPlace) : null,
    filters,
  );
}

/**
 * Shared filter for both list + map views. The query matches the full
 * `searchText` haystack (name + area + category + blurb), so a query reaches
 * past the name. The attribute and fact
 * filters follow the server's semantics (see `matchesListingFacts`) and run
 * here only where the server did not already apply them. Place types
 * combine as an OR, since a place has exactly one type and someone picking
 * "Food" and "Nightlife" wants both kinds of place. `safe` is a hard filter
 * like the place types: demo-only venues never carry `safeSpaceStatus`
 * (undefined), so they're naturally excluded once it's active.
 *
 * `safe` matches `"verified"` EXACTLY, which is the rule the server applies to
 * `?safe=verified`: it anti-joins the open badge suspensions inside the query,
 * so a paused badge never reaches the page or its `total`. A place whose badge
 * is on hold reads `"suspended"` and drops out here too, so the two agree
 * and neither quietly re-admits what the other excluded.
 * Nothing is filtered twice: in live mode the server has already dropped them
 * and this predicate simply never re-adds one.
 *
 * `openNow` and `access` are hard filters too, and both refuse to guess: a
 * place with no published hours is never "open now", and a need nobody has
 * answered is never "met". See `isPlaceOpenNow` / `placeMeetsAccess`. `owned`
 * is a hard filter too, an OR across its tags (see `placeMatchesOwnedBy`).
 * `isOutAndAboutOnly` is a hard filter too.
 */
export function filterLocalPlaces(
  places: LocalPlace[],
  filters: LocalFilters,
): LocalPlace[] {
  const normalizedQuery = filters.query.trim().toLowerCase();
  const wantedCategories = new Set(filters.categories);
  return places.filter((place) => {
    if (
      wantedCategories.size > 0 &&
      !wantedCategories.has(
        categoryForScope(place, filters.isOnlineScope === true),
      )
    ) {
      return false;
    }
    if (normalizedQuery && !place.searchText.includes(normalizedQuery)) {
      return false;
    }
    // Exactly "verified". A suspended badge is not a verified one, and this
    // must never soften into a truthiness check.
    if (filters.safe === "verified" && place.safeSpaceStatus !== "verified") {
      return false;
    }
    if (filters.openNow && !isPlaceOpenNow(place)) {
      return false;
    }
    if (filters.isOutAndAboutOnly && !isMobilePlace(place)) {
      return false;
    }
    if (!placeMeetsAccess(place, filters.access ?? [])) {
      return false;
    }
    if (!placeMatchesOwnedBy(place, filters.owned ?? [])) {
      return false;
    }
    if (
      !filters.areListingFactsServerFiltered &&
      !localPlaceMatchesListingFacts(
        place,
        filters.listingFacts ?? NO_LISTING_FACT_FILTERS,
      )
    ) {
      return false;
    }
    return true;
  });
}

/** Sort options for the list. "default" keeps the curated data order. */
export type LocalSort = "default" | "name" | "hood";

/** Sort a filtered list. "default" is a no-op (returns the input untouched). */
export function sortLocalPlaces(
  places: LocalPlace[],
  sort: LocalSort,
): LocalPlace[] {
  if (sort === "default") return places;
  const sorted = [...places];
  if (sort === "name") {
    sorted.sort((first, second) => first.name.localeCompare(second.name));
  } else {
    sorted.sort(
      (first, second) =>
        compareNeighbourhoods(first.neighbourhood, second.neighbourhood) ||
        first.name.localeCompare(second.name),
    );
  }
  return sorted;
}
