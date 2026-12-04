import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { TFunction } from "../../../shared/i18n/types";
import type {
  AdminLandingFeatureDTO,
  AdminLandingMemberOverridesDTO,
  LandingHiddenReason,
  LandingPhotoSource,
} from "./landingFeatures.api";

// i18n scope rule (docs/i18n/extraction-brief.md §1): `hiddenReason` is a
// backend-classified enum, not API content, so its human label is chrome this
// code resolves through `translate()` - mirroring `ACTIVITY_LABEL_KEY` in
// `adminCommunities.adapters.ts`. The `admin` catalog defines every key in
// `HIDDEN_REASON_KEY` below.
const HIDDEN_REASON_KEY: Record<LandingHiddenReason, string> = {
  consent_revoked: "admin:landing.hidden.consent_revoked",
  went_private: "admin:landing.hidden.went_private",
  unpublished: "admin:landing.hidden.unpublished",
  not_public: "admin:landing.hidden.not_public",
  deleted: "admin:landing.hidden.deleted",
  cancelled: "admin:landing.hidden.cancelled",
  ended: "admin:landing.hidden.ended",
  space_event: "admin:landing.hidden.space_event",
};

/** What a member slot overrides on the homepage (the wire DTO's fields). */
export interface LandingMemberOverridesVM {
  profileTagline: string | null;
  /** Staff eyes only: the homepage and its preview show `landingPhotoUrl`. */
  profileAvatarUrl: string | null;
  isProfilePhotoHidden: boolean;
  subtitle: string | null;
  hasLandingPhoto: boolean;
  landingPhotoUrl: string | null;
  /** The adapter always sets it (null when the wire leaves it out). */
  photoSource?: LandingPhotoSource | null;
  photoFraming: PhotoFraming | null;
}

function toMemberOverridesVM(
  dto: AdminLandingMemberOverridesDTO,
): LandingMemberOverridesVM {
  return { ...dto, photoSource: dto.photoSource ?? null };
}

/** Admin landing-feature-slot view model: the wire DTO plus a human
 *  `hiddenLabel` resolved from `hiddenReason` via `t()` (`null` when the
 *  target is still eligible and nothing needs surfacing). */
export interface LandingFeatureVM {
  id: string;
  section: AdminLandingFeatureDTO["section"];
  targetId: string;
  position: number;
  active: boolean;
  copy: Record<string, unknown>;
  target: { slug: string; name: string; avatarUrl?: string | null } | null;
  eligible: boolean;
  hiddenReason: LandingHiddenReason | null;
  hiddenLabel: string | null;
  /** Member slots only; null for other sections and for a response that
   *  predates the field. */
  memberOverrides: LandingMemberOverridesVM | null;
}

/** GET/POST/PATCH `/admin/landing/features` item → the admin picker's
 *  `LandingFeatureVM`. */
export function dtoToLandingFeatureVM(
  dto: AdminLandingFeatureDTO,
  translate: TFunction,
): LandingFeatureVM {
  return {
    id: dto.id,
    section: dto.section,
    targetId: dto.targetId,
    position: dto.position,
    active: dto.active,
    copy: dto.copy,
    target: dto.target,
    eligible: dto.eligible,
    hiddenReason: dto.hiddenReason,
    hiddenLabel: dto.hiddenReason
      ? translate(HIDDEN_REASON_KEY[dto.hiddenReason])
      : null,
    memberOverrides: dto.memberOverrides
      ? toMemberOverridesVM(dto.memberOverrides)
      : null,
  };
}
