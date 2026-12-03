import { afterEach, describe, expect, it } from "vitest";
import { apiErrorCode } from "../../shared/api/causeErrorKey";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import type {
  AdminLandingFeatureDTO,
  LandingFeaturePhotoPayload,
} from "./api/landingFeatures.api";
import {
  DEMO_ELIGIBLE,
  ensureDemoLandingRegistry,
  getDemoLandingFeatures,
  resetDemoLandingRegistry,
} from "./adminLanding.data";
import {
  createDemoLandingFeature,
  reorderDemoLandingFeatures,
  updateDemoLandingFeature,
} from "./adminLandingDemoWrites";
import { readDemoMemberOverride } from "../homepage/api/demoLandingOverrides";

/** The reason code a demo write refused with, or null when it went through. */
function refusalCodeOf(write: () => unknown): string | null {
  try {
    write();
  } catch (error) {
    return apiErrorCode(error);
  }
  return null;
}

function firstFeatureOf(
  section: AdminLandingFeatureDTO["section"],
): AdminLandingFeatureDTO {
  const feature = getDemoLandingFeatures(section)[0];
  if (!feature) throw new Error(`The demo seed has no ${section} slot`);
  return feature;
}

function quoteOf(feature: AdminLandingFeatureDTO): string {
  const quote = feature.copy.quote;
  return typeof quote === "string" ? quote : "";
}

const FIRST_FRAMING: PhotoFraming = { focusX: 0.25, focusY: 0.7, zoom: 1.4 };
const SECOND_FRAMING: PhotoFraming = { focusX: 0.6, focusY: 0.3, zoom: 2 };

afterEach(() => {
  resetDemoLandingRegistry();
});

/** Swaps the first member slot for a copy whose member hides their photo;
 *  the seed objects stay untouched. */
function hideFirstMemberPhoto(): AdminLandingFeatureDTO {
  const memberFeatures = ensureDemoLandingRegistry().member;
  const feature = memberFeatures[0];
  if (!feature?.memberOverrides) throw new Error("No member slot to hide");
  const hiddenFeature: AdminLandingFeatureDTO = {
    ...feature,
    memberOverrides: { ...feature.memberOverrides, isProfilePhotoHidden: true },
  };
  memberFeatures[0] = hiddenFeature;
  return hiddenFeature;
}

describe("createDemoLandingFeature", () => {
  it("starts a member slot on one copy of the profile photo", () => {
    const eligibleMember = DEMO_ELIGIBLE.member.find(
      (entity) => entity.avatarUrl !== null,
    );
    if (!eligibleMember) throw new Error("No eligible member with a photo");

    const createdFeature = createDemoLandingFeature(
      "member",
      eligibleMember.targetId,
      { quote: "Glad to be here" },
    );

    expect(createdFeature.memberOverrides).toMatchObject({
      profileAvatarUrl: eligibleMember.avatarUrl,
      hasLandingPhoto: true,
      landingPhotoUrl: eligibleMember.avatarUrl,
      photoSource: "avatar",
    });
  });
});

describe("updateDemoLandingFeature", () => {
  it("refuses a photo without the consent tick", () => {
    const member = firstFeatureOf("member");
    const photoWithoutConsent: LandingFeaturePhotoPayload = {
      imageKey: "blob:demo-photo",
      consent: true,
    };
    // The payload type pins `consent: true`; a request from an older client
    // could still arrive without the tick, so flip it at runtime.
    Reflect.set(photoWithoutConsent, "consent", false);

    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(member.id, { photo: photoWithoutConsent }),
      ),
    ).toBe("landing_photo_consent_required");
    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(member.id, {
          photo: { imageKey: "blob:demo-photo", consent: true },
        }),
      ),
    ).toBeNull();
  });

  it("trims the subtitle into the copy and the member overrides", () => {
    const member = firstFeatureOf("member");

    const updatedFeature = updateDemoLandingFeature(member.id, {
      copy: { quote: quoteOf(member), subtitle: "  Designer in Arroios  " },
    });

    expect(updatedFeature.copy.subtitle).toBe("Designer in Arroios");
    expect(updatedFeature.memberOverrides?.subtitle).toBe(
      "Designer in Arroios",
    );
    expect(readDemoMemberOverride(member.targetId)?.subtitle).toBe(
      "Designer in Arroios",
    );
  });

  it("refuses a subtitle over 120 characters", () => {
    const member = firstFeatureOf("member");

    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(member.id, {
          copy: { quote: quoteOf(member), subtitle: "a".repeat(121) },
        }),
      ),
    ).toBe("landing_subtitle_too_long");
    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(member.id, {
          copy: { quote: quoteOf(member), subtitle: "a".repeat(120) },
        }),
      ),
    ).toBeNull();
  });

  it("resets the framing on a photo change unless the same request sends one", () => {
    const member = firstFeatureOf("member");

    const framedFeature = updateDemoLandingFeature(member.id, {
      photo: { imageKey: "blob:first-photo", consent: true },
      photoFraming: FIRST_FRAMING,
    });
    expect(framedFeature.memberOverrides?.photoFraming).toEqual(FIRST_FRAMING);

    const replacedFeature = updateDemoLandingFeature(member.id, {
      photo: { imageKey: "blob:second-photo", consent: true },
    });
    expect(replacedFeature.memberOverrides?.landingPhotoUrl).toBe(
      "blob:second-photo",
    );
    expect(replacedFeature.memberOverrides?.photoFraming).toBeNull();

    const reframedFeature = updateDemoLandingFeature(member.id, {
      photo: { imageKey: "blob:third-photo", consent: true },
      photoFraming: SECOND_FRAMING,
    });
    expect(reframedFeature.memberOverrides?.photoFraming).toEqual(
      SECOND_FRAMING,
    );
    expect(readDemoMemberOverride(member.targetId)).toEqual({
      subtitle: null,
      photoUrl: "blob:third-photo",
      photoFraming: SECOND_FRAMING,
    });
  });

  it("puts the profile photo copy back on photo null", () => {
    const member = firstFeatureOf("member");
    const profileAvatarUrl = member.memberOverrides?.profileAvatarUrl ?? null;
    updateDemoLandingFeature(member.id, {
      photo: { imageKey: "blob:staff-photo", consent: true },
    });

    const restoredFeature = updateDemoLandingFeature(member.id, {
      photo: null,
    });

    expect(restoredFeature.memberOverrides).toMatchObject({
      hasLandingPhoto: profileAvatarUrl !== null,
      landingPhotoUrl: profileAvatarUrl,
      photoSource: profileAvatarUrl === null ? null : "avatar",
    });
  });

  it("keeps hasLandingPhoto on photo null while the member hides their photo", () => {
    const member = hideFirstMemberPhoto();
    expect(member.memberOverrides?.profileAvatarUrl).not.toBeNull();

    const restoredFeature = updateDemoLandingFeature(member.id, {
      photo: null,
    });

    expect(restoredFeature.memberOverrides).toMatchObject({
      hasLandingPhoto: true,
      landingPhotoUrl: null,
      photoSource: "avatar",
    });
    // An override with every field null is dropped, so a missing override
    // also means the homepage shows no photo.
    expect(
      readDemoMemberOverride(member.targetId)?.photoUrl ?? null,
    ).toBeNull();
  });

  it("refuses a photo or a framing on a non-member slot", () => {
    const community = firstFeatureOf("community");

    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(community.id, {
          photo: { imageKey: "blob:community-photo", consent: true },
        }),
      ),
    ).toBe("landing_override_member_only");
    expect(
      refusalCodeOf(() =>
        updateDemoLandingFeature(community.id, { photoFraming: FIRST_FRAMING }),
      ),
    ).toBe("landing_override_member_only");
  });
});

describe("reorderDemoLandingFeatures", () => {
  it("refuses ids that differ from the section's current slots", () => {
    const memberIds = getDemoLandingFeatures("member").map(
      (feature) => feature.id,
    );
    const firstId = memberIds[0] ?? "";

    expect(
      refusalCodeOf(() =>
        reorderDemoLandingFeatures("member", memberIds.slice(1)),
      ),
    ).toBe("landing_order_mismatch");
    expect(
      refusalCodeOf(() =>
        reorderDemoLandingFeatures("member", [
          ...memberIds.slice(1),
          "demo-member-unknown",
        ]),
      ),
    ).toBe("landing_order_mismatch");
    expect(
      refusalCodeOf(() =>
        reorderDemoLandingFeatures("member", [firstId, ...memberIds]),
      ),
    ).toBe("landing_order_mismatch");

    const reversedIds = [...memberIds].reverse();
    expect(
      refusalCodeOf(() => reorderDemoLandingFeatures("member", reversedIds)),
    ).toBeNull();
    expect(
      getDemoLandingFeatures("member").map((feature) => feature.id),
    ).toEqual(reversedIds);
  });
});
