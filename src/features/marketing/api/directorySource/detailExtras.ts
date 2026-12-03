import { BUSINESS_COORDS, placeCoordinates } from "../../businessCoords";
import type { DirectoryPlace, Tint } from "../../directoryPlaces";
import { MEMBERS_HERE } from "../../directorySpace.data";
import type { Coordinates } from "../../geoDistance";

/** One row of the detail aside's "Members here lately" card. */
export interface DirectoryRecentMember {
  initials: string;
  name: string;
  tint: Tint;
  /** A catalog key for the relative time ("yesterday"), resolved by `t()`. */
  whenKey: string;
}

const NO_RECENT_MEMBERS: readonly DirectoryRecentMember[] = [];

/**
 * The detail page's synchronous extras: where a place sits on the map, and
 * who has been there lately. Both answer during render, so they hold no
 * promise.
 */
export interface DirectoryDetailExtrasPort {
  /**
   * Where a place sits, for the detail page's map, its two directions links
   * and the "Within a short walk" strip. The listing's own stored pin first;
   * `null` when the adapter knows of none, which callers treat as "not on the
   * map" and never replace with a placeholder point.
   */
  readonly placePin: (place: DirectoryPlace) => Coordinates | null;
  /**
   * The "Members here lately" roster for a place. An empty list hides the
   * card (and the aside's sticky block, when nothing else fills it).
   */
  readonly membersHereLately: (
    slug: string,
  ) => readonly DirectoryRecentMember[];
}

/**
 * Live: the stored pin only, and no roster. A real listing whose slug happens
 * to match a demo slug never inherits a hand-placed pin for a business it has
 * nothing to do with, and the API has no per-place visitor roster, so a real
 * business page never lists invented visitors. It never reads a fixture.
 */
export function httpDirectoryDetailExtras(): DirectoryDetailExtrasPort {
  return {
    placePin: (place) => placeCoordinates(place),
    membersHereLately: () => NO_RECENT_MEMBERS,
  };
}

/**
 * Demo: the stored pin, then the hand-placed `BUSINESS_COORDS` row for the
 * slug (the detail read is not stamped by `withDemoPin`, so the fallback
 * lives here), and the prototype's fabricated `MEMBERS_HERE` roster on every
 * place.
 */
export function demoDirectoryDetailExtras(): DirectoryDetailExtrasPort {
  return {
    placePin: (place) =>
      placeCoordinates(place) ?? BUSINESS_COORDS[place.slug] ?? null,
    membersHereLately: () => MEMBERS_HERE,
  };
}
