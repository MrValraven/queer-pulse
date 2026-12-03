import { describe, expect, it } from "vitest";
import type {
  LandingFeatureVM,
  LandingMemberOverridesVM,
} from "../api/landingFeatures.adapters";
import { applyLandingDrafts, baselineDraftOf } from "./landingDraft.selectors";
import type { LandingPhotoDraft } from "./landingDraft.types";

const STAFF_UPLOAD_URL = "https://files.example/landing/staff-upload.jpg";
const PROFILE_PHOTO_URL = "https://files.example/avatars/philippine.jpg";

/** A member slot that shows a stored staff upload, the case "Use profile
 *  photo" clears. */
function memberFeatureWith(
  overrides: Partial<LandingMemberOverridesVM>,
): LandingFeatureVM {
  return {
    id: "feature-philippine",
    section: "member",
    targetId: "user-philippine",
    position: 0,
    active: true,
    copy: { quote: "I came for the book club and stayed for everyone" },
    target: { slug: "philippine", name: "Philippine" },
    eligible: true,
    hiddenReason: null,
    hiddenLabel: null,
    memberOverrides: {
      profileTagline: null,
      profileAvatarUrl: PROFILE_PHOTO_URL,
      isProfilePhotoHidden: false,
      subtitle: null,
      hasLandingPhoto: true,
      landingPhotoUrl: STAFF_UPLOAD_URL,
      photoSource: "staff",
      photoFraming: null,
      ...overrides,
    },
  };
}

/** The member overrides the preview renders once `photo` is drafted. */
function previewedOverrides(
  feature: LandingFeatureVM,
  photo: LandingPhotoDraft,
): LandingMemberOverridesVM | null {
  const draft = { ...baselineDraftOf(feature), photo };
  const [previewed] = applyLandingDrafts([feature], { [feature.id]: draft });
  if (previewed === undefined) {
    throw new Error("applyLandingDrafts returned no feature for the slot");
  }
  return previewed.memberOverrides;
}

describe("applyLandingDrafts photo preview", () => {
  it("previews a cleared photo as the shown profile photo copy", () => {
    const overrides = previewedOverrides(memberFeatureWith({}), {
      kind: "cleared",
    });
    expect(overrides).toMatchObject({
      hasLandingPhoto: true,
      landingPhotoUrl: PROFILE_PHOTO_URL,
      photoSource: "avatar",
    });
  });

  it("keeps a stored profile photo copy with no URL while the member hides photos", () => {
    const overrides = previewedOverrides(
      memberFeatureWith({
        isProfilePhotoHidden: true,
        profileAvatarUrl: null,
        landingPhotoUrl: null,
      }),
      { kind: "cleared" },
    );
    expect(overrides).toMatchObject({
      hasLandingPhoto: true,
      landingPhotoUrl: null,
      photoSource: "avatar",
    });
  });

  it("previews a cleared photo as an empty slot when the member has no profile photo", () => {
    const overrides = previewedOverrides(
      memberFeatureWith({ profileAvatarUrl: null }),
      { kind: "cleared" },
    );
    expect(overrides).toMatchObject({
      hasLandingPhoto: false,
      landingPhotoUrl: null,
      photoSource: null,
    });
  });

  it("previews a replaced photo as the pending staff upload", () => {
    const pendingPreviewUrl = "blob:https://queerpulse.example/pending-upload";
    const overrides = previewedOverrides(
      memberFeatureWith({
        hasLandingPhoto: false,
        landingPhotoUrl: null,
        photoSource: null,
      }),
      {
        kind: "replaced",
        imageKey: "uploads/staff/pending-upload.jpg",
        previewUrl: pendingPreviewUrl,
      },
    );
    expect(overrides).toMatchObject({
      hasLandingPhoto: true,
      landingPhotoUrl: pendingPreviewUrl,
      photoSource: "staff",
    });
  });
});
