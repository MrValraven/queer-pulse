import type {
  AdminLandingFeatureDTO,
  AdminLandingMemberOverridesDTO,
  LandingSection,
  UpdateLandingFeatureBody,
} from "./api/landingFeatures.api";
import {
  DEMO_ELIGIBLE,
  demoMemberOverridesFor,
  ensureDemoLandingRegistry,
} from "./adminLanding.data";
import {
  isConsentConfirmed,
  landingDemoError,
  nextMemberOverrides,
  validateDemoCopy,
} from "./adminLandingDemoValidation";
import { members as homepageMembers } from "../homepage/data/members";
import { writeDemoMemberOverride } from "../homepage/api/demoLandingOverrides";

/**
 * Demo-session writes for the admin landing curation registry
 * (`adminLanding.data.ts`). Each function mirrors one admin route, refusals
 * included (see `adminLandingDemoValidation.ts`): a refused write throws an
 * `ApiError` carrying the same `{ code }` the backend sends.
 */

function demoSlugOf(feature: AdminLandingFeatureDTO): string {
  return feature.target?.slug ?? feature.targetId;
}

/** The demo stand-in for the server's homepage copy of a profile photo on
 *  `photo: null`: the slot's landing photo becomes the member's profile
 *  photo, sourced `avatar`. The demo keeps the member's avatar in
 *  `profileAvatarUrl`. The server copies the avatar while the member hides
 *  photos too, so `hasLandingPhoto` stays true then and only
 *  `landingPhotoUrl` goes null (the API doc of `hasLandingPhoto`). */
function withDemoProfilePhotoCopy(
  overrides: AdminLandingMemberOverridesDTO,
): AdminLandingMemberOverridesDTO {
  const avatarUrl = overrides.profileAvatarUrl;
  return {
    ...overrides,
    hasLandingPhoto: avatarUrl !== null,
    landingPhotoUrl: overrides.isProfilePhotoHidden ? null : avatarUrl,
    photoSource: avatarUrl === null ? null : "avatar",
  };
}

/** Stamps where the slot's landing photo came from after a demo PATCH. */
function withDemoPhotoSource(
  overrides: AdminLandingMemberOverridesDTO,
  photo: UpdateLandingFeatureBody["photo"],
): AdminLandingMemberOverridesDTO {
  if (photo === null) return withDemoProfilePhotoCopy(overrides);
  if (photo !== undefined) return { ...overrides, photoSource: "staff" };
  return overrides;
}

/** Demo-mode equivalent of `POST /admin/landing/features`: appends a new slot
 *  at the end of `section`, resolving `target` from the eligible pool so the
 *  new row renders a real name and avatar immediately. A member slot starts
 *  with the member's own tagline as its overrides and a homepage copy of
 *  their profile photo as its landing photo. */
export function createDemoLandingFeature(
  section: LandingSection,
  targetId: string,
  copy: Record<string, unknown>,
): AdminLandingFeatureDTO {
  const sectionFeatures = ensureDemoLandingRegistry()[section];
  const eligibleEntity = DEMO_ELIGIBLE[section].find(
    (entity) => entity.targetId === targetId,
  );
  const registryMember = homepageMembers.find(
    (member) => member.key === targetId,
  );
  const newFeature: AdminLandingFeatureDTO = {
    id: `demo-${section}-${targetId}-${Date.now()}`,
    section,
    targetId,
    position: sectionFeatures.length,
    active: true,
    copy,
    target: eligibleEntity
      ? {
          slug: eligibleEntity.slug,
          name: eligibleEntity.name,
          avatarUrl: eligibleEntity.avatarUrl,
        }
      : null,
    eligible: true,
    hiddenReason: null,
    memberOverrides:
      section === "member" && eligibleEntity
        ? demoMemberOverridesFor({
            role: registryMember?.role ?? null,
            photo: eligibleEntity.avatarUrl ?? null,
          })
        : null,
  };
  sectionFeatures.push(newFeature);
  return newFeature;
}

/** Demo-mode equivalent of `PATCH /admin/landing/features/:id`, keyed by `id`
 *  alone like the live route. Copy text replaces (the member subtitle also
 *  lands in `memberOverrides.subtitle`), `photo` sets a staff upload or
 *  (`null`) puts the profile photo copy back, framing follows the reset rule,
 *  and the demo homepage override for the member is rewritten. */
export function updateDemoLandingFeature(
  id: string,
  body: UpdateLandingFeatureBody,
): AdminLandingFeatureDTO {
  const registry = ensureDemoLandingRegistry();
  for (const section of Object.keys(registry) as LandingSection[]) {
    const sectionFeatures = registry[section];
    const index = sectionFeatures.findIndex((feature) => feature.id === id);
    const existingFeature = sectionFeatures[index];
    if (index === -1 || !existingFeature) continue;
    const isMemberSlot = existingFeature.section === "member";
    const touchesPhoto =
      body.photo !== undefined || body.photoFraming !== undefined;
    if (touchesPhoto && !isMemberSlot) {
      throw landingDemoError(
        400,
        "landing_override_member_only",
        "Only member slots take a homepage photo or framing.",
      );
    }
    const copy =
      body.copy !== undefined
        ? validateDemoCopy(existingFeature.section, body.copy)
        : existingFeature.copy;
    if (body.photo && !isConsentConfirmed(body.photo)) {
      throw landingDemoError(
        400,
        "landing_photo_consent_required",
        "Saving a homepage photo needs the consent tick.",
      );
    }
    const currentOverrides = existingFeature.memberOverrides ?? null;
    const memberOverrides =
      isMemberSlot && currentOverrides
        ? withDemoPhotoSource(
            nextMemberOverrides(currentOverrides, copy, body),
            body.photo,
          )
        : currentOverrides;
    const updatedFeature: AdminLandingFeatureDTO = {
      ...existingFeature,
      copy,
      active: body.active ?? existingFeature.active,
      memberOverrides,
    };
    sectionFeatures[index] = updatedFeature;
    if (memberOverrides) {
      writeDemoMemberOverride(demoSlugOf(updatedFeature), {
        subtitle: memberOverrides.subtitle,
        photoUrl: memberOverrides.isProfilePhotoHidden
          ? null
          : memberOverrides.landingPhotoUrl,
        photoFraming: memberOverrides.photoFraming,
      });
    }
    return updatedFeature;
  }
  throw landingDemoError(
    404,
    "landing_feature_not_found",
    "Landing feature not found.",
  );
}

/** Demo-mode equivalent of `PATCH /admin/landing/features/reorder`:
 *  replaces `section`'s order with `orderedIds`, re-deriving each feature's
 *  `position` from its new index. Like the backend, `orderedIds` must be
 *  exactly the section's current ids, each once, else `landing_order_mismatch`. */
export function reorderDemoLandingFeatures(
  section: LandingSection,
  orderedIds: string[],
): AdminLandingFeatureDTO[] {
  const registry = ensureDemoLandingRegistry();
  const featuresById = new Map(
    registry[section].map((feature) => [feature.id, feature] as const),
  );
  const isExactIdSet =
    orderedIds.length === featuresById.size &&
    new Set(orderedIds).size === orderedIds.length &&
    orderedIds.every((id) => featuresById.has(id));
  if (!isExactIdSet) {
    throw landingDemoError(
      400,
      "landing_order_mismatch",
      "orderedIds must be exactly the current feature ids for this section.",
    );
  }
  const reorderedFeatures = orderedIds
    .map((id) => featuresById.get(id))
    .filter((feature): feature is AdminLandingFeatureDTO => Boolean(feature))
    .map((feature, index) => ({ ...feature, position: index }));
  registry[section] = reorderedFeatures;
  return reorderedFeatures;
}

/** Demo-mode equivalent of `DELETE /admin/landing/features/:id`: drops the
 *  matching feature from whichever section holds it, closes the gap in
 *  `position`, and forgets a member slot's homepage overrides (the server
 *  deletes the slot's landing photo too). */
export function deleteDemoLandingFeature(id: string): void {
  const registry = ensureDemoLandingRegistry();
  for (const section of Object.keys(registry) as LandingSection[]) {
    const sectionFeatures = registry[section];
    const removedFeature = sectionFeatures.find((feature) => feature.id === id);
    if (!removedFeature) continue;
    registry[section] = sectionFeatures
      .filter((feature) => feature.id !== id)
      .map((feature, newIndex) => ({ ...feature, position: newIndex }));
    if (removedFeature.section === "member") {
      writeDemoMemberOverride(demoSlugOf(removedFeature), {
        subtitle: null,
        photoUrl: null,
        photoFraming: null,
      });
    }
    return;
  }
}
