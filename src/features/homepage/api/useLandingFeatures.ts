import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  getLandingFeaturesPublic,
  type LandingChangemakerFeatureDTO,
  type LandingCommunityFeatureDTO,
  type LandingFeaturesResponseDTO,
  type LandingGatheringFeatureDTO,
  type LandingMemberFeatureDTO,
  type LandingStoryFeatureDTO,
} from "../../admin/api/landingFeatures.api";
import { spotlights } from "../sections/Discovery.data";
import {
  type CommunityAccess,
  type RoomKey,
  spotlightCommunities,
} from "../sections/Communities.data";
import type {
  AccessTier,
  CommunityType,
} from "../../communities/api/communities.api";
import { changemakers } from "../data/changemakers";
import { communities } from "../data/communities";
import { readDemoMemberOverride } from "./demoLandingOverrides";

// Demo fixtures speak the prototype's vocabulary; the public DTO speaks the
// backend's. These two maps translate a demo community into the same rich shape
// the live `/landing/features` endpoint returns, so the demo showcase could
// render through the live card unchanged.
const DEMO_ACCESS_TO_TIER: Record<CommunityAccess, AccessTier> = {
  open: "public",
  request: "request",
  private: "private",
};
const DEMO_ROOM_TO_FEATURE: Record<RoomKey, string> = {
  Pulse: "rooms",
  Discussions: "discussion",
  Events: "events",
  Resources: "library",
};

export interface LandingFeaturesResult {
  members: LandingMemberFeatureDTO[];
  communities: LandingCommunityFeatureDTO[];
  changemakers: LandingChangemakerFeatureDTO[];
  /** Curated public gatherings: what a signed-out visitor's live homepage
   *  shows in the "what's on" row (see `useHomepageGatherings`). */
  gatherings: LandingGatheringFeatureDTO[];
  /** Curated published stories: what a signed-out visitor's live homepage
   *  shows in the stories row (see `useHomepageStories`). */
  stories: LandingStoryFeatureDTO[];
  /** People who joined in the last 30 days, or `null` when the backend does
   *  not send it (an older deploy). Gate display with `shouldShowJoinedCount`. */
  joinedThisMonth: number | null;
  isLoading: boolean;
  /** True when the request failed. Each `Live*` section renders nothing on an
   *  empty slice, so without this an outage and "nothing curated yet" would be
   *  the same fact to a caller (DES-22). */
  isError: boolean;
  /** Re-runs the failed request, for a caller that chooses to offer a retry. */
  refetch: () => void;
}

/**
 * The homepage's featured members/communities/changemakers, adapted from the
 * rich static prototype fixtures. Demo mode's showcase stays exactly as
 * curated-looking as it always has, just reshaped to the public landing DTOs
 * so a `Live*` section could (hypothetically) render it unchanged. A member's
 * homepage overrides saved in the `/admin/landing` demo editor
 * (`demoLandingOverrides`) replace their tagline, photo and framing.
 */
function demoLandingFeatures(): LandingFeaturesResponseDTO {
  return {
    members: spotlights.map(({ member, quote, pronouns }) => {
      const override = readDemoMemberOverride(member.key);
      return {
        id: member.key,
        slug: member.key,
        name: member.name,
        pronouns: pronouns ?? null,
        tagline: override?.subtitle ?? member.role,
        avatarUrl: override?.photoUrl ?? member.photo ?? null,
        quote,
        tags: member.tags,
        photoFraming: override?.photoFraming ?? null,
      };
    }),
    communities: spotlightCommunities.map((community) => {
      // The demo showcase's own communities are a separate, richer fixture
      // set from the real `communities` registry (`Communities.data.ts` vs.
      // `homepage/data/communities.ts`); most `anchor`s happen to match a
      // real registry slug, so borrow that record's curated tags when they
      // do; a showcase-only anchor (no match) simply carries none.
      const registryCommunity = communities.find(
        (registryEntry) => registryEntry.slug === community.anchor,
      );
      const shared = {
        id: community.anchor,
        slug: community.anchor,
        name: community.name,
        memberCount: community.members,
        blurb: community.desc,
        accessTier: DEMO_ACCESS_TO_TIER[community.access],
        foundedYear: community.founded,
        tags: registryCommunity?.tags,
      };
      // A quiet (members-only) community carries none of the rich fields: map
      // it to the honest minimum, same as a real private community.
      if (community.quiet) {
        return {
          ...shared,
          coverImageUrl: null,
          category: "support" as CommunityType,
          features: [],
          owner: null,
          faces: [],
        };
      }
      return {
        ...shared,
        coverImageUrl: community.photoSrc ?? null,
        category: community.category,
        features: community.rooms.map((room) => DEMO_ROOM_TO_FEATURE[room]),
        owner: { name: community.host.name, avatarUrl: null },
        // Demo faces are initials-only; spacing the letters makes the view's
        // `initialsFromName` reproduce the same mark (e.g. "RM" → "R M" → "RM").
        faces: community.faces.map((face) => ({
          name: face.initials.split("").join(" "),
          avatarUrl: null,
        })),
      };
    }),
    changemakers: changemakers.map((person) => ({
      id: person.key,
      slug: person.key,
      name: person.name,
      cause: person.cause,
      blurb: person.blurb,
      tags: person.tags,
    })),
    // Demo mode renders the static `Gatherings` and `Stories` sections, which
    // read their own fixtures, so the demo feed carries neither slice.
    gatherings: [],
    stories: [],
    joinedThisMonth: 23,
  };
}

/**
 * The public homepage's admin-curated feature slices, dual-mode.
 *
 * - **Demo**: the existing rich static homepage fixtures, adapted to the same
 *   public DTO shape the live endpoint returns, with no network call.
 * - **Live**: `GET /landing/features`, whatever the admin team has curated in
 *   the landing-features console. A section with nothing curated returns an
 *   empty array, and callers then render nothing for it.
 */
export function useLandingFeaturesPublic(): LandingFeaturesResult {
  const { demoMode } = useDemoMode();

  const query = useQuery<LandingFeaturesResponseDTO>({
    queryKey: ["landing-features", demoMode],
    queryFn: () =>
      demoMode
        ? Promise.resolve(demoLandingFeatures())
        : getLandingFeaturesPublic(),
  });

  return {
    members: query.data?.members ?? [],
    communities: query.data?.communities ?? [],
    changemakers: query.data?.changemakers ?? [],
    gatherings: query.data?.gatherings ?? [],
    stories: query.data?.stories ?? [],
    joinedThisMonth: query.data?.joinedThisMonth ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
