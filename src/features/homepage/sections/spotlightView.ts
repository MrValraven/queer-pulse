import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { AvatarTint } from "../../../shared/components/ui";
import { routes } from "../../../app/routeMap";
import { initialsFromName } from "../../../shared/lib/initials";
import type { LandingMemberFeatureDTO } from "../../admin/api/landingFeatures.api";
import { portraitSrc } from "./portraitSrc";

/**
 * The normalized shape the faces mosaic renders. Both the demo
 * fixtures (rich `Member` records) and the live `/landing/features` DTO (a lean
 * name/tagline/avatar/quote slice) map into this, so `FacesMosaic` is
 * decoupled from either data source. Fields the live
 * feed can't supply - `hood`, `tags`, `vouchedBy` - are optional; the card hides
 * the corresponding bits gracefully rather than inventing them.
 */
export interface SpotlightView {
  /** Slug/key: profile-link target. */
  key: string;
  /**
   * Route to the member's profile in the app (`/members/:slug`). Only ever
   * followed by a signed-in member: `FacesMosaic` drops the link entirely for
   * a signed-out visitor, who has no business being pointed at a gated route.
   */
  to: string;
  name: string;
  /** The member's pronouns, shown in parentheses beside the name; absent when none. */
  pronouns?: string;
  /** Fallback mark shown when there's no portrait. */
  initials: string;
  tint: AvatarTint;
  /** Portrait URL, already resolved; falls back to `initials` when absent. */
  photoUrl?: string;
  /** Role / headline line; `hood` is appended when present. */
  role?: string;
  hood?: string;
  tags: string[];
  verified: boolean;
  /** Voucher name for the "vouched by …" line; omitted when unknown. */
  vouchedBy?: string;
  quote: string;
  /** The landing feature slot this card was built from; set only for live
   *  featured members, so edit mode can point at it. */
  featureId?: string;
  /** Saved framing of the portrait; null or absent when never framed. */
  photoFraming?: PhotoFraming | null;
}

/**
 * Rotate live members through the three brand tints so a set of featured cards
 * doesn't come out all one colour. Deterministic on the key, so a given member
 * keeps the same tint across renders (and across the carousel's clones).
 */
const LIVE_TINTS: AvatarTint[] = ["coral", "jade", "plum"];
export function tintForKey(key: string): AvatarTint {
  let hash = 0;
  for (let index = 0; index < key.length; index += 1) {
    hash += key.charCodeAt(index);
  }
  return LIVE_TINTS[hash % LIVE_TINTS.length] ?? "plum";
}

/**
 * Map one live/demo `/landing/features` member DTO into the spotlight card's
 * view-model. Shared by `LiveDiscovery` (the public homepage) and
 * `AdminLandingPreview` (the `/admin/landing` preview) so both render the exact
 * same card from the exact same mapping - the lean public feed supplies
 * name/tagline/avatar/quote plus the member's own tags, and the card hides the
 * neighbourhood/voucher bits it can't fill. Every featured member is a vouched
 * community member, so `verified` is always true.
 */
export function memberFeatureToSpotlightView(
  member: LandingMemberFeatureDTO,
): SpotlightView {
  return {
    key: member.slug,
    to: `${routes.members}/${member.slug}`,
    name: member.name,
    pronouns: member.pronouns?.trim() || undefined,
    initials: initialsFromName(member.name, "?"),
    tint: tintForKey(member.slug),
    photoUrl: portraitSrc(member.avatarUrl ?? undefined),
    role: member.tagline ?? undefined,
    tags: member.tags,
    verified: true,
    quote: member.quote,
    featureId: member.id,
    photoFraming: member.photoFraming ?? null,
  };
}
