import type {
  AdminEligibleEntityDTO,
  AdminLandingFeatureDTO,
  AdminLandingMemberOverridesDTO,
  LandingSection,
} from "./api/landingFeatures.api";
import { resetDemoMemberOverrides } from "../homepage/api/demoLandingOverrides";
import { spotlights } from "../homepage/sections/Discovery.data";
import { members as homepageMembers } from "../homepage/data/members";
import {
  spotlightCommunities,
  type FullCommunity,
  type SpotlightCommunity,
} from "../homepage/sections/Communities.data";
import { changemakers } from "../homepage/data/changemakers";
import { gatherings as homepageGatherings } from "../homepage/data/gatherings";
import { featureStory, storyCards } from "../homepage/data/stories";

/**
 * Demo fixtures + demo-session mutation registry for the admin landing-page
 * curation surface (`/admin/landing`). Every entity referenced here is a real
 * member/community/changemaker/gathering/story already present in the
 * homepage's static curation data (`homepage/sections/Discovery.data`,
 * `Communities.data`, `homepage/data/changemakers`, `homepage/data/gatherings`,
 * `homepage/data/stories`). This file only reshapes that curation into
 * `AdminLandingFeatureDTO`/`AdminEligibleEntityDTO` so the admin picker has
 * something to show without a network; every persona it lists already
 * exists in those fixtures.
 */

// ── Section-scoped narrowing helpers ─────────────────────────────────────────

/** `spotlightCommunities` mixes `FullCommunity` (real card content) and
 *  `QuietCommunity` (a rail-only placeholder with no `desc`/`photoSrc`);
 *  only `FullCommunity` entries have enough content to feature. */
function isFullCommunity(
  community: SpotlightCommunity,
): community is FullCommunity {
  return community.quiet !== true;
}

const fullSpotlightCommunities = spotlightCommunities.filter(isFullCommunity);

/** First five spotlight communities are curated onto the landing page by
 *  default; the rest sit in `DEMO_ELIGIBLE.community` as "not yet featured". */
const FEATURED_COMMUNITY_COUNT = 5;
const featuredCommunities = fullSpotlightCommunities.slice(
  0,
  FEATURED_COMMUNITY_COUNT,
);
const eligibleCommunities = fullSpotlightCommunities.slice(
  FEATURED_COMMUNITY_COUNT,
);

/** The three homepage changemaker seeds credit a member by their real
 *  registry slug (`catarina-vaz`, `jonas`, `luisa`), but `ChangeMaker.key`
 *  (the exported shape's identity) shortens `catarina-vaz` to `catarina` for
 *  the homepage card's DOM key. This maps back to the real member slug so
 *  `target.slug` (and the admin picker's link to the member's profile)
 *  stays correct. */
const CHANGEMAKER_MEMBER_SLUG: Record<string, string> = {
  catarina: "catarina-vaz",
  jonas: "jonas",
  luisa: "luisa",
};

/** Members already in the homepage's featured-spotlight rotation, so they're
 *  excluded from `DEMO_ELIGIBLE.member` (an admin can't "add" someone who's
 *  already featured). */
const featuredMemberKeys = new Set(
  spotlights.map((spotlight) => spotlight.member.key),
);
const eligibleMembers = homepageMembers.filter(
  (member) => !featuredMemberKeys.has(member.key),
);

/** The homepage's static stories carry no slug, so the demo picker keys each
 *  one by its position in the teaser (feature first, then the two cards). */
const homepageStories = [featureStory, ...storyCards].map((story, index) => ({
  slug: `demo-story-${index + 1}`,
  title: story.title,
  image: story.image ?? null,
}));

/** A member slot's starting overrides: the profile's own tagline, and its
 *  photo standing in as the landing photo copy the server makes at
 *  activation, so the demo preview shows it. Shared by the seed and
 *  `createDemoLandingFeature`. */
export function demoMemberOverridesFor(member: {
  role?: string | null;
  photo?: string | null;
}): AdminLandingMemberOverridesDTO {
  const photoUrl = member.photo ?? null;
  return {
    profileTagline: member.role ?? null,
    profileAvatarUrl: photoUrl,
    isProfilePhotoHidden: false,
    subtitle: null,
    hasLandingPhoto: photoUrl !== null,
    landingPhotoUrl: photoUrl,
    photoSource: photoUrl === null ? null : "avatar",
    photoFraming: null,
  };
}

// ── DEMO_LANDING_FEATURES: the immutable seed ────────────────────────────────

/** The demo-mode seed for every section's curated slots, shaped exactly like
 *  `GET /admin/landing/features?section=...` would answer. Never mutated
 *  directly: `useLandingFeatures`/the mutation hooks read/write the
 *  module-scoped registry below, which is lazily cloned from this seed. */
export const DEMO_LANDING_FEATURES: Record<
  LandingSection,
  AdminLandingFeatureDTO[]
> = {
  member: spotlights.map((spotlight, index) => ({
    id: `demo-member-${spotlight.member.key}`,
    section: "member",
    targetId: spotlight.member.key,
    position: index,
    active: true,
    copy: { quote: spotlight.quote },
    target: {
      slug: spotlight.member.key,
      name: spotlight.member.name,
      avatarUrl: spotlight.member.photo ?? null,
    },
    eligible: true,
    hiddenReason: null,
    memberOverrides: demoMemberOverridesFor(spotlight.member),
  })),
  community: featuredCommunities.map((community, index) => ({
    id: `demo-community-${community.anchor}`,
    section: "community",
    targetId: community.anchor,
    position: index,
    active: true,
    copy: { blurb: community.desc },
    target: {
      slug: community.anchor,
      name: community.railName,
      avatarUrl: community.photoSrc ?? null,
    },
    eligible: true,
    hiddenReason: null,
    memberOverrides: null,
  })),
  changemaker: changemakers.map((changemaker, index) => {
    const memberSlug =
      CHANGEMAKER_MEMBER_SLUG[changemaker.key] ?? changemaker.key;
    return {
      id: `demo-changemaker-${changemaker.key}`,
      section: "changemaker",
      targetId: memberSlug,
      position: index,
      active: true,
      copy: {
        cause: changemaker.cause,
        blurb: changemaker.blurb,
        tags: changemaker.tags,
      },
      target: {
        slug: memberSlug,
        name: changemaker.name,
        avatarUrl: changemaker.image ?? null,
      },
      eligible: true,
      hiddenReason: null,
      memberOverrides: null,
    };
  }),
  // The demo homepage renders its static Gatherings and Stories sections, so
  // nothing starts curated here: the picker below offers the same fixtures
  // for a demo session to try curating.
  gathering: [],
  story: [],
};

// ── DEMO_ELIGIBLE: the "not yet featured" picker pool ────────────────────────

/** The demo-mode seed for `GET /admin/landing/eligible?section=...`: real
 *  members/communities not currently in `DEMO_LANDING_FEATURES` for that
 *  section, so the admin "add a slot" picker has something to search.
 *  `getDemoLandingEligible` derives the *live* eligible pool (this seed minus
 *  whatever the session has since featured). Hooks read that function. */
export const DEMO_ELIGIBLE: Record<LandingSection, AdminEligibleEntityDTO[]> = {
  member: eligibleMembers.map((member) => ({
    targetId: member.key,
    slug: member.key,
    name: member.name,
    avatarUrl: member.photo ?? null,
  })),
  community: eligibleCommunities.map((community) => ({
    targetId: community.anchor,
    slug: community.anchor,
    name: community.railName,
    avatarUrl: community.photoSrc ?? null,
  })),
  // Reuses the first two not-yet-featured members (`eligibleMembers`: chef
  // Tomás, then psychologist Mariana), since the app keeps no separate
  // "changemaker candidate" registry.
  changemaker: eligibleMembers.slice(0, 2).map((member) => ({
    targetId: member.key,
    slug: member.key,
    name: member.name,
    avatarUrl: member.photo ?? null,
  })),
  gathering: homepageGatherings.map((gathering) => ({
    targetId: gathering.id,
    slug: gathering.id,
    name: gathering.title,
    avatarUrl: null,
  })),
  story: homepageStories.map((story) => ({
    targetId: story.slug,
    slug: story.slug,
    name: story.title,
    avatarUrl: story.image,
  })),
};

// ── Demo-session mutation registry ───────────────────────────────────────────

/**
 * The demo-session's mutable copy of `DEMO_LANDING_FEATURES`, lazily cloned
 * on first access. Module-level on purpose (outside React state), mirroring
 * `adminListings.data.ts`'s `demoListingMutations`: it must survive remounts
 * of every hook/component reading the curation lists, and reset only on a
 * full page reload, and survive navigation between admin screens. Add/remove/
 * reorder/update all write straight into this registry; `DEMO_LANDING_FEATURES`
 * itself is never touched, so a reload always starts from the same seed.
 */
let demoLandingRegistry: Record<
  LandingSection,
  AdminLandingFeatureDTO[]
> | null = null;

/** The live registry object; the demo write functions
 *  (`adminLandingDemoWrites.ts`) mutate its section arrays in place. */
export function ensureDemoLandingRegistry(): Record<
  LandingSection,
  AdminLandingFeatureDTO[]
> {
  if (!demoLandingRegistry) {
    demoLandingRegistry = {
      member: DEMO_LANDING_FEATURES.member.map((feature) => ({ ...feature })),
      community: DEMO_LANDING_FEATURES.community.map((feature) => ({
        ...feature,
      })),
      changemaker: DEMO_LANDING_FEATURES.changemaker.map((feature) => ({
        ...feature,
      })),
      gathering: DEMO_LANDING_FEATURES.gathering.map((feature) => ({
        ...feature,
      })),
      story: DEMO_LANDING_FEATURES.story.map((feature) => ({ ...feature })),
    };
  }
  return demoLandingRegistry;
}

/** Read one section's current demo-session features, ordered by `position`.
 *  This registry is what `useLandingFeatures` reads in
 *  demo mode, so prior adds/removes/reorders in this session stay visible. */
export function getDemoLandingFeatures(
  section: LandingSection,
): AdminLandingFeatureDTO[] {
  return [...ensureDemoLandingRegistry()[section]].sort(
    (featureA, featureB) => featureA.position - featureB.position,
  );
}

/** Lowercased with accents stripped, so "tomas" finds "Tomás Beto". */
function foldedForSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Read one section's current "not yet featured" pool: the static
 *  `DEMO_ELIGIBLE` seed minus whatever the session has since featured (by
 *  `targetId`), optionally narrowed by a name search that ignores case and
 *  accents. This is what `useLandingEligible` reads in demo mode. */
export function getDemoLandingEligible(
  section: LandingSection,
  search: string,
): AdminEligibleEntityDTO[] {
  const featuredTargetIds = new Set(
    ensureDemoLandingRegistry()[section].map((feature) => feature.targetId),
  );
  const needle = foldedForSearch(search.trim());
  return DEMO_ELIGIBLE[section].filter(
    (entity) =>
      !featuredTargetIds.has(entity.targetId) &&
      (!needle || foldedForSearch(entity.name).includes(needle)),
  );
}

/** Reset the demo-session registry and the demo homepage overrides to the
 *  seed. Nothing in the app calls this today (a page reload already clears
 *  both in-memory stores); kept for tests that want a clean slate. */
export function resetDemoLandingRegistry(): void {
  demoLandingRegistry = null;
  resetDemoMemberOverrides();
}
