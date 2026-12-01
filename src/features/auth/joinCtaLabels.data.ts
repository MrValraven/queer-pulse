import type { JoinRequestSource } from "./api/joinRequestSource";

/**
 * Every `common:joinCta.label*` key a join button can show. The base key is the
 * plain "Join QueerPulse"; the rest name what the visitor unlocks.
 */
export type JoinCtaLabelKey =
  | "common:joinCta.label"
  | "common:joinCta.label.navbar"
  | "common:joinCta.label.members"
  | "common:joinCta.label.personas"
  | "common:joinCta.label.housing"
  | "common:joinCta.label.network"
  | "common:joinCta.label.employerReviews"
  | "common:joinCta.label.events"
  | "common:joinCta.label.communities"
  | "common:joinCta.label.care"
  | "common:joinCta.label.peerSupport"
  | "common:joinCta.label.forum"
  | "common:joinCta.label.rsvp"
  | "common:joinCta.label.fullProfile"
  | "common:joinCta.label.seeEvent"
  | "common:joinCta.label.messageMember"
  | "common:joinCta.label.meetMember";

const PLAIN: JoinCtaLabelKey = "common:joinCta.label";

/**
 * The label each join source shows. A full `Record`, so adding a source to
 * `JOIN_REQUEST_SOURCES` without choosing its label fails to compile. Sources
 * with nothing specific to name use the plain "Join QueerPulse".
 */
export const JOIN_CTA_LABEL_KEYS: Record<JoinRequestSource, JoinCtaLabelKey> = {
  homepage_hero: PLAIN,
  homepage_outro: PLAIN,
  homepage_built: PLAIN,
  members_explainer: "common:joinCta.label.members",
  personas_explainer: "common:joinCta.label.personas",
  housing_explainer: "common:joinCta.label.housing",
  sign_in: PLAIN,
  barter: "common:joinCta.label.network",
  employer_reviews: "common:joinCta.label.employerReviews",
  skills: PLAIN,
  solidarity_directory: PLAIN,
  solidarity: "common:joinCta.label.network",
  public_profile: "common:joinCta.label.fullProfile",
  about: PLAIN,
  directory: PLAIN,
  partners: PLAIN,
  arriving: "common:joinCta.label.events",
  communities_about: "common:joinCta.label.communities",
  accessibility: PLAIN,
  wellbeing: "common:joinCta.label.care",
  trans_hub: "common:joinCta.label.peerSupport",
  legal: "common:joinCta.label.employerReviews",
  micro_grants: "common:joinCta.label.network",
  queer_101: "common:joinCta.label.communities",
  magazine: PLAIN,
  status: PLAIN,
  gathering_vouch: PLAIN,
  family: "common:joinCta.label.forum",
  reading_groups: "common:joinCta.label.communities",
  volunteer_explainer: PLAIN,
  gathering_explainer: "common:joinCta.label.rsvp",
  roadmap_explainer: PLAIN,
  rating_explainer: PLAIN,
  for_businesses: PLAIN,
  for_communities: PLAIN,
  for_performers: PLAIN,
  for_practitioners: PLAIN,
  studio_landing: PLAIN,
  studio_artist: PLAIN,
  cinema_landing: PLAIN,
  // Needs `labelValues: { name }`: the faces card names the member it shows.
  homepage_faces: "common:joinCta.label.meetMember",
};

/** The label key for a source; no source gives the plain "Join QueerPulse". */
export function joinCtaLabelKey(source?: JoinRequestSource): JoinCtaLabelKey {
  return source === undefined ? PLAIN : JOIN_CTA_LABEL_KEYS[source];
}
