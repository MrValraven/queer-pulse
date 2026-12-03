import { describe, expect, it } from "vitest";
import type {
  LandingFeatureVM,
  LandingMemberOverridesVM,
} from "./landingFeatures.adapters";
import type {
  LandingChangemakerFeatureDTO,
  LandingCommunityFeatureDTO,
  LandingMemberFeatureDTO,
  LandingStoryFeatureDTO,
} from "./landingFeatures.api";
import {
  previewChangemakerDTOs,
  previewCommunityDTOs,
  previewMemberDTOs,
  previewStoryDTOs,
} from "./landingPreview.adapters";

function makeFeature(overrides: Partial<LandingFeatureVM>): LandingFeatureVM {
  return {
    id: "feature-1",
    section: "member",
    targetId: "target-1",
    position: 0,
    active: true,
    copy: { quote: "A quote" },
    target: { slug: "ana", name: "Ana", avatarUrl: "/files/target-photo.jpg" },
    eligible: true,
    hiddenReason: null,
    hiddenLabel: null,
    memberOverrides: null,
    ...overrides,
  };
}

function makeOverrides(
  overrides: Partial<LandingMemberOverridesVM>,
): LandingMemberOverridesVM {
  return {
    profileTagline: "Profile tagline",
    profileAvatarUrl: "/files/profile.jpg",
    isProfilePhotoHidden: false,
    subtitle: null,
    hasLandingPhoto: false,
    landingPhotoUrl: null,
    photoFraming: null,
    ...overrides,
  };
}

const FRAMING = { focusX: 0.3, focusY: 0.6, zoom: 1.5 };
const NO_MEMBER_ENRICHMENT = new Map<string, LandingMemberFeatureDTO>();

describe("previewMemberDTOs", () => {
  it("returns no photo and no framing when the member hid their photo, even with a landing photo", () => {
    const feature = makeFeature({
      memberOverrides: makeOverrides({
        isProfilePhotoHidden: true,
        hasLandingPhoto: true,
        landingPhotoUrl: "/files/landing.jpg",
        profileAvatarUrl: null,
        photoFraming: FRAMING,
      }),
    });
    const [preview] = previewMemberDTOs([feature], NO_MEMBER_ENRICHMENT);
    expect(preview?.avatarUrl).toBeNull();
    expect(preview?.photoFraming).toBeNull();
  });

  it("shows the landing photo with its framing when one is stored", () => {
    const feature = makeFeature({
      memberOverrides: makeOverrides({
        hasLandingPhoto: true,
        landingPhotoUrl: "/files/landing.jpg",
        photoFraming: FRAMING,
      }),
    });
    const [preview] = previewMemberDTOs([feature], NO_MEMBER_ENRICHMENT);
    expect(preview?.avatarUrl).toBe("/files/landing.jpg");
    expect(preview?.photoFraming).toEqual(FRAMING);
  });

  it("shows initials with no landing photo and reads neither the profile photo nor the target avatar", () => {
    const feature = makeFeature({ memberOverrides: makeOverrides({}) });
    const [preview] = previewMemberDTOs([feature], NO_MEMBER_ENRICHMENT);
    expect(preview?.avatarUrl).toBeNull();
    expect(preview?.photoFraming).toBeNull();
  });

  it("uses the subtitle as the tagline, then the profile tagline", () => {
    const withSubtitle = makeFeature({
      id: "with-subtitle",
      memberOverrides: makeOverrides({ subtitle: "Homepage subtitle" }),
    });
    const withoutSubtitle = makeFeature({
      id: "without-subtitle",
      position: 1,
      memberOverrides: makeOverrides({ subtitle: null }),
    });
    const previews = previewMemberDTOs(
      [withSubtitle, withoutSubtitle],
      NO_MEMBER_ENRICHMENT,
    );
    expect(previews.map((preview) => preview.tagline)).toEqual([
      "Homepage subtitle",
      "Profile tagline",
    ]);
  });

  it("keeps the older fallbacks with no framing when a slot has no overrides", () => {
    const [preview] = previewMemberDTOs(
      [makeFeature({})],
      NO_MEMBER_ENRICHMENT,
    );
    expect(preview?.avatarUrl).toBe("/files/target-photo.jpg");
    expect(preview?.photoFraming).toBeNull();
  });
});

describe("enriched preview ids", () => {
  it("gives an enriched community the admin feature id", () => {
    const enrichment: LandingCommunityFeatureDTO = {
      id: "public-anchor",
      slug: "book-club",
      name: "Book club",
      memberCount: 12,
      blurb: "Public blurb",
      coverImageUrl: null,
      category: "social",
      accessTier: "public",
      foundedYear: 2024,
      features: [],
      owner: null,
      faces: [],
    };
    const feature = makeFeature({
      id: "demo-community-public-anchor",
      section: "community",
      copy: { blurb: "Admin blurb" },
      target: { slug: "book-club", name: "Book club" },
    });
    const split = previewCommunityDTOs(
      [feature],
      new Map([[enrichment.slug, enrichment]]),
    );
    expect(split.enriched[0]?.id).toBe("demo-community-public-anchor");
    expect(split.enriched[0]?.blurb).toBe("Admin blurb");
  });

  it("gives an enriched story the admin feature id", () => {
    const enrichment: LandingStoryFeatureDTO = {
      id: "public-story",
      slug: "a-story",
      title: "A story",
      dek: "Dek",
      coverImageUrl: null,
      authorName: "Writer",
      readMinutes: 4,
      blurb: null,
    };
    const feature = makeFeature({
      id: "admin-story-slot",
      section: "story",
      copy: { blurb: "Kicker" },
      target: { slug: "a-story", name: "A story" },
    });
    const split = previewStoryDTOs(
      [feature],
      new Map([[enrichment.slug, enrichment]]),
    );
    expect(split.enriched[0]?.id).toBe("admin-story-slot");
    expect(split.enriched[0]?.blurb).toBe("Kicker");
  });
});

describe("previewChangemakerDTOs tags", () => {
  const enrichment: LandingChangemakerFeatureDTO = {
    id: "public-changemaker",
    slug: "rosa",
    name: "Rosa",
    cause: "Housing",
    blurb: "Public blurb",
    tags: ["public-tag"],
  };
  const enrichmentBySlug = new Map([[enrichment.slug, enrichment]]);

  function makeChangemaker(copy: Record<string, unknown>): LandingFeatureVM {
    return makeFeature({
      section: "changemaker",
      copy,
      target: { slug: "rosa", name: "Rosa" },
    });
  }

  it("keeps an explicitly empty tag list empty", () => {
    const [preview] = previewChangemakerDTOs(
      [makeChangemaker({ cause: "Housing", blurb: "Blurb", tags: [] })],
      enrichmentBySlug,
    );
    expect(preview?.tags).toEqual([]);
  });

  it("uses the stored tags when the slot has them", () => {
    const [preview] = previewChangemakerDTOs(
      [makeChangemaker({ cause: "Housing", blurb: "Blurb", tags: ["mine"] })],
      enrichmentBySlug,
    );
    expect(preview?.tags).toEqual(["mine"]);
  });

  it("falls back to the public tags when no tags key is stored", () => {
    const [preview] = previewChangemakerDTOs(
      [makeChangemaker({ cause: "Housing", blurb: "Blurb" })],
      enrichmentBySlug,
    );
    expect(preview?.tags).toEqual(["public-tag"]);
  });
});
