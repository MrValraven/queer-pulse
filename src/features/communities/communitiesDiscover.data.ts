import type { CommunityType } from "../homepage/data/types";

/** The directory's Membership control. "all" is the whole directory (the
 *  default, absent from the URL), "joined" the viewer's own communities and
 *  "not-joined" the rest. Spelled as it reads in `?membership=`. */
export type CommunitiesMembership = "all" | "joined" | "not-joined";
export const MEMBERSHIP_OPTIONS: CommunitiesMembership[] = [
  "all",
  "joined",
  "not-joined",
];

/** The list endpoint's `filter` param for each Membership option. "all"
 *  omits it, so the default grid keeps the unfiltered query key. */
export const MEMBERSHIP_API_FILTER: Record<
  CommunitiesMembership,
  "mine" | "not_joined" | undefined
> = {
  all: undefined,
  joined: "mine",
  "not-joined": "not_joined",
};

/** Every option is a server sort: "newest" is the endpoint's default order,
 *  "name" orders A to Z and "active" ("Most active") orders by the indexed
 *  `active_this_week` counter. */
export type DiscoverSort = "newest" | "name" | "active";
export const SORT_OPTIONS: DiscoverSort[] = ["newest", "name", "active"];

/** A community counts as "busy this week" at or above this many active
 *  members. DEMO MODE ONLY: live mode sends `?busy=true` and the server applies
 *  its own `BUSY_THRESHOLD` (`community-browse-facets.ts`) over the indexed
 *  `communities.active_this_week`, so nothing re-applies this cut to live data.
 *  Keep the two numbers equal so the demo prototype and the real directory draw
 *  the line in the same place. */
export const BUSY_THRESHOLD = 15;

export const FILTERS: { value: "all" | CommunityType; labelKey: string }[] = [
  { value: "all", labelKey: "communities:category.all" },
  { value: "social", labelKey: "communities:category.social" },
  { value: "arts", labelKey: "communities:category.arts" },
  { value: "activism", labelKey: "communities:category.activism" },
  { value: "support", labelKey: "communities:category.support" },
  { value: "sports", labelKey: "communities:category.sports" },
  { value: "professional", labelKey: "communities:category.professional" },
];
