import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
} from "../../../shared/api/client";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type {
  AccessTier,
  CommunityType,
} from "../../communities/api/communities.api";

export type LandingSection =
  "member" | "community" | "changemaker" | "gathering" | "story";

/** Why an already-featured target no longer renders on the public landing
 *  page - surfaced so admins can spot and clear stale slots instead of the
 *  slot silently going empty. `null` = still eligible. */
export const LANDING_HIDDEN_REASONS = [
  "consent_revoked",
  "went_private",
  "unpublished",
  "not_public",
  "deleted",
  "cancelled",
  "ended",
  // F47: the event belongs to a space, which keeps it off the homepage.
  "space_event",
] as const;

export type LandingHiddenReason = (typeof LANDING_HIDDEN_REASONS)[number];

/** Machine reason codes the landing admin routes refuse with (backend
 *  `landing/landing-errors.ts`). */
export type LandingErrorCode =
  | "landing_quote_required"
  | "landing_changemaker_copy_required"
  | "landing_kicker_too_long"
  | "landing_subtitle_too_long"
  // ENG-715: any other public copy field over its cap; the body carries
  // `field` (quote, cause, blurb or tag) and `maxLength`.
  | "LANDING_COPY_TOO_LONG"
  // ENG-715: a changemaker slot with more tags than the card shows; the body
  // carries `maxCount`.
  | "LANDING_COPY_TOO_MANY_TAGS"
  | "landing_photo_consent_required"
  | "landing_photo_not_yours"
  | "landing_photo_upload_missing"
  | "landing_override_member_only"
  | "landing_feature_not_found"
  | "landing_target_ineligible"
  | "landing_target_already_featured"
  | "landing_order_mismatch";

/** Where a member slot's stored homepage photo came from: `staff` is a photo
 *  staff uploaded in the landing editor, `avatar` is the homepage copy of the
 *  member's own profile photo the server makes and keeps in step. */
export type LandingPhotoSource = "staff" | "avatar";

/** What a member slot overrides on the homepage, read from the admin list. */
export interface AdminLandingMemberOverridesDTO {
  /** The member's own profile tagline. */
  profileTagline: string | null;
  /** The profile photo, for staff eyes only (the homepage never shows it
   *  directly); null when the member hid their photo. */
  profileAvatarUrl: string | null;
  isProfilePhotoHidden: boolean;
  /** The homepage-only subtitle, or null. */
  subtitle: string | null;
  /** A landing photo is stored, a staff upload or the profile photo copy
   *  (true even while the member hides photos). */
  hasLandingPhoto: boolean;
  /** The landing photo URL, the only photo the homepage shows; null when
   *  none or when the member hid photos. */
  landingPhotoUrl: string | null;
  /** Where the stored landing photo came from. Null or absent when none is
   *  stored or the response predates the field; a stored photo without it
   *  is a staff upload. */
  photoSource?: LandingPhotoSource | null;
  /** Effective framing; null when none or when no photo renders. */
  photoFraming: PhotoFraming | null;
}

export interface AdminLandingFeatureDTO {
  id: string;
  section: LandingSection;
  targetId: string;
  position: number;
  active: boolean;
  copy: Record<string, unknown>;
  target: { slug: string; name: string; avatarUrl?: string | null } | null;
  eligible: boolean;
  hiddenReason: LandingHiddenReason | null;
  /** Member slots with a resolved profile. Optional on the wire for one
   *  release; the adapter reads absent as null. */
  memberOverrides?: AdminLandingMemberOverridesDTO | null;
}

export interface AdminEligibleEntityDTO {
  targetId: string;
  slug: string;
  name: string;
  avatarUrl?: string | null;
}

// ── Public read (GET /landing/features) ─────────────────────────────────────
export interface LandingMemberFeatureDTO {
  id: string;
  slug: string;
  name: string;
  /** The member's own pronouns ("he/him"), or null when they set none.
   *  Optional on the wire so an older deploy reads as none. */
  pronouns?: string | null;
  tagline: string | null;
  avatarUrl: string | null;
  quote: string;
  /** The member's own public profile tags, surfaced so the homepage spotlight
   *  mirrors the richer profile-preview card. */
  tags: string[];
  /** Framing of the photo the homepage shows; null or absent when none. */
  photoFraming?: PhotoFraming | null;
}

/** A single roster face on a featured-community card - the owner ("kept by") or
 *  a member. Name (for the initials fallback) + a resolved avatar URL. */
export interface LandingCommunityFaceDTO {
  name: string;
  avatarUrl: string | null;
}

export interface LandingCommunityFeatureDTO {
  id: string;
  slug: string;
  name: string;
  memberCount: number;
  blurb: string | null;
  /** Resolved cover image, or null → the card shows a tinted placeholder. */
  coverImageUrl: string | null;
  /** The 6-value community `type`, shown as the card's category badge. */
  category: CommunityType;
  /** Access level → an "open / request / private" chip. */
  accessTier: AccessTier;
  /** Year the community was created → "since ‹year›". */
  foundedYear: number;
  /** The community's `features` slugs → the card's "what you get" chips. */
  features: string[];
  /** The owner, rendered as "kept by ‹name›". */
  owner: LandingCommunityFaceDTO | null;
  /** Capped member avatars for the roster strip. Empty when the community hides
   *  its roster - the card then leans on `memberCount` alone. */
  faces: LandingCommunityFaceDTO[];
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`, `communities/communityTags.data.ts`)
   *  - rendered as pills. Absent when the source doesn't carry it. */
  tags?: string[];
}

export interface LandingChangemakerFeatureDTO {
  id: string;
  slug: string;
  name: string;
  cause: string;
  blurb: string;
  tags: string[];
}

/** A curated public gathering. The place is area-level only: the
 *  neighbourhood or the online flag. The street address, venue, host and
 *  attendees never ride on this public payload. */
export interface LandingGatheringFeatureDTO {
  id: string;
  slug: string;
  title: string;
  /** ISO 8601 start instant. */
  startAt: string;
  /** IANA zone the host scheduled it in. */
  timezone: string;
  area: string | null;
  isOnline: boolean;
  coverImageUrl: string | null;
  /** The admin's optional kicker line, shown above the title. */
  blurb: string | null;
}

/** A curated published magazine story, with the byline as the article
 *  prints it. */
export interface LandingStoryFeatureDTO {
  id: string;
  slug: string;
  title: string;
  dek: string;
  coverImageUrl: string | null;
  authorName: string;
  readMinutes: number;
  /** The admin's optional kicker line, shown above the title. */
  blurb: string | null;
}

export interface LandingFeaturesResponseDTO {
  members: LandingMemberFeatureDTO[];
  communities: LandingCommunityFeatureDTO[];
  changemakers: LandingChangemakerFeatureDTO[];
  /** Optional on the wire so a client reading an older deploy that predates
   *  these two slices reads them as empty. */
  gatherings?: LandingGatheringFeatureDTO[];
  stories?: LandingStoryFeatureDTO[];
  /** How many people joined in the last 30 days. Optional on the wire so a
   *  client reading an older deploy that predates it reads it as absent. */
  joinedThisMonth?: number;
}

export const getLandingFeaturesPublic = () =>
  apiGet<LandingFeaturesResponseDTO>("/landing/features");

// ── Admin CRUD (GET/POST/PATCH/DELETE /admin/landing/features) ──────────────
export const getAdminLandingFeatures = (section: LandingSection) =>
  apiGet<AdminLandingFeatureDTO[]>(
    `/admin/landing/features?section=${section}`,
  );

export const getAdminLandingEligible = (
  section: LandingSection,
  search: string,
) =>
  apiGet<AdminEligibleEntityDTO[]>(
    `/admin/landing/eligible?section=${section}${
      search ? `&search=${encodeURIComponent(search)}` : ""
    }`,
  );

export const createLandingFeature = (body: {
  section: LandingSection;
  targetId: string;
  copy: Record<string, unknown>;
}) => apiPost<AdminLandingFeatureDTO>("/admin/landing/features", body);

/** Wire-in type: built by the frontend, never copied from a response. */
export interface LandingFeaturePhotoPayload {
  imageKey: string;
  consent: true;
}

/** `PATCH /admin/landing/features/:id`. Absent keeps. `photo: null` drops a
 *  staff upload and makes the member's profile photo the homepage photo
 *  again (the server copies it); `photoFraming: null` clears the framing.
 *  `copy` carries text fields only. */
export interface UpdateLandingFeatureBody {
  copy?: Record<string, unknown>;
  active?: boolean;
  photo?: LandingFeaturePhotoPayload | null;
  photoFraming?: PhotoFraming | null;
}

export const updateLandingFeature = (
  id: string,
  body: UpdateLandingFeatureBody,
) => apiPatch<AdminLandingFeatureDTO>(`/admin/landing/features/${id}`, body);

export const reorderLandingFeatures = (body: {
  section: LandingSection;
  orderedIds: string[];
}) =>
  apiPatch<AdminLandingFeatureDTO[]>("/admin/landing/features/reorder", body);

export const deleteLandingFeature = (id: string) =>
  apiDelete<void>(`/admin/landing/features/${id}`);
