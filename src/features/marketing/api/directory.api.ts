import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
} from "../../../shared/api/client";
import type { ItemsPage } from "../../../shared/api/pagination";
import type { ListingTeamMemberPublicDTO } from "../listBusiness/api/listingTeam.types";
import type { CropRect } from "../../../shared/components/ui/cropGeometry";
import {
  validateDirectoryDetail,
  validateDirectoryList,
} from "../../../shared/api/validation";
import type {
  AffirmingBaselineView,
  HoursType,
  ListingHoursException,
  MovedToListingView,
  OperatingStateView,
  Owner,
  QueerOwnedVerificationView,
  Review,
  Tint,
} from "../directoryPlaces";
import type { DayHours, PhotoKey } from "../listBusiness/listBusiness.data";
import type { ListingMobileDetails } from "../listBusiness/listingMobile.data";
import type {
  AccessibilityAnswerMap,
  AccessibilitySlug,
  ListingAccessibilityView,
} from "../listBusiness/listingAccessibility.data";
import type {
  ListingMenu,
  ListingPricingMode,
} from "../listBusiness/listingMenu.data";
import type { ListingServiceOffering } from "../listBusiness/listingServices.data";
import type { ListingOwnedBy } from "../listBusiness/listingOwnedBy.data";
import type {
  DirectoryOnlineSummary,
  ListingPublicOnlineDetails,
} from "../listBusiness/listingOnline.data";
import type { DirectoryShopItem } from "../listBusiness/listingShop.data";
import {
  writeListingFactFilters,
  type DirectoryListingFactFilters,
} from "../directoryListingFactFilters";
import type { DirectoryFacetCountsDTO } from "./directoryFacets.api";

/** Photos as the detail endpoint returns them, each slot resolved to a URL or null. */
export type PhotoSetView = Record<PhotoKey, string | null>;

/**
 * The listing's cover photo as the card endpoints return it: the first entry
 * of the owner's ordered gallery, which is the wide shot they uploaded first.
 * `null` when the listing has no photos at all; the card then falls back to
 * its tinted placeholder frame.
 *
 * `crop` is the rect the owner framed in the photo-reframe editor. The card
 * strip is a fixed 168px band whose aspect won't match that rect, so it is
 * read as a FOCAL REGION (`ImageSlot`'s `focus`), a looser target than an
 * exact frame.
 */
export interface CoverPhotoView {
  image: string | null;
  alt: string;
  caption: string;
  crop?: CropRect;
}

/**
 * Where a gallery photo sits in its frame, set per listing by the owner or
 * staff. `focusX`/`focusY` (0..1) are the fraction of the image width and
 * height kept in view; `zoom` runs 1..`LISTING_PHOTO_ZOOM_MAX`, with 1 as the
 * plain cover fit. Mirrors the backend's `ListingPhotoFraming`.
 */
export interface ListingPhotoFraming {
  focusX: number;
  focusY: number;
  zoom: number;
}

/** Highest zoom the server accepts for a photo's framing. */
export const LISTING_PHOTO_ZOOM_MAX = 3;

/**
 * One entry of the listing's ordered gallery as the detail and owner
 * endpoints return it. `framing` is the position set through the reposition
 * routes and wins on render; `crop` is the uploader's media crop, the
 * fallback when no framing exists.
 */
export interface ListingGalleryPhotoView {
  image: string | null;
  alt: string;
  caption: string;
  crop?: CropRect;
  framing?: ListingPhotoFraming;
}

/** One photo's new position in a reposition save; `image` is the URL the read side sent. */
export interface ListingPhotoFramingEntry {
  image: string;
  framing: ListingPhotoFraming;
}

/** Body of `PATCH /listings/:ref/photo-framing` and its admin twin. */
export interface UpdateListingPhotoFramingDto {
  photos: ListingPhotoFramingEntry[];
}

/** Both reposition routes answer with the full updated gallery. */
export interface ListingPhotoFramingResponse {
  photoGallery: ListingGalleryPhotoView[];
}

/**
 * A directory grid card from the member-only `GET /directory` endpoint
 * (`ActiveMemberGuard`, `Cache-Control: private, no-store`). Mirrors the
 * backend's `DirectoryCardDTO`. `tint`/`av` are presentation primitives; the
 * category label and badge copy are resolved on the frontend. `memberFirst` is
 * non-null only when the listing is linked to its owner's member profile.
 */
export interface DirectoryCardDTO {
  /** The listing's real DB uuid, distinct from `slug` (the cosmetic public
   * URL id). Lets a cross-entity FK (e.g. a gathering's venue link) target a
   * real listing picked from this card grid. */
  id: string;
  slug: string;
  name: string;
  cat: string;
  hood: string;
  blurb: string;
  tint: Tint;
  av: string;
  owned: boolean;
  /** Moderator-confirmed queer-owned badge, distinct from the self-reported
   * `owned` claim above. Drives the "VERIFIED QUEER-OWNED" badge. */
  queerOwnedVerified: boolean;
  /** Who owns and runs it, in the owner's own words: any of `"women"`,
   * `"trans"`, `"nonbinary"`, `"bipoc"`, `"migrant"`. Self-declared, never moderator-checked, so it
   * must never read as verified. Raw strings on the wire: the adapter keeps
   * only the ids this build knows. Optional so a payload from before the
   * field shipped still validates; absent ⇒ none. */
  ownedBy?: string[];
  memberFirst: string | null;
  /** The owner's profile photo for the card's "run by <first>" line, resolved
   * server-side and gated exactly like `memberFirst` (null for an unlinked,
   * anonymous or role-only listing, and for a member who hid their photo).
   * Absent on older payloads; the card then falls back to initials. */
  memberAvatarUrl?: string | null;
  /** Online-only business (no physical location). Absent on older payloads. */
  online?: boolean;
  /** "Based in" for an online-only listing (possibly ""); the directory's
   *  city otherwise. Inherited by the detail payload (backend delta 2).
   *  Optional: absent on older payloads. */
  city?: string;
  /** A place that also sells online. Absent on older payloads. */
  hasOnlineShop?: boolean;
  /** Carries the 18+ category. Only `GET /directory/adult` and the signed-in
   *  detail read return one. Absent on older payloads. */
  isAdultsOnly?: boolean;
  /** The card's slice of the online block; null when it sells nothing online.
   *  Absent on older payloads. */
  onlineSummary?: DirectoryOnlineSummary | null;
  /** An online-only business's website and Instagram (`''` when left out), so
   *  the Online tab's card can name the site in its browser bar. `null` on a
   *  place; absent on older payloads, where the bar falls back to "Online". */
  onlineLinks?: { website: string; instagram: string } | null;
  /** Out and about. Absent on older payloads. */
  mobile?: boolean;
  /** Always the complete block on a current payload; absent on older ones. */
  mobileDetails?: ListingMobileDetails | null;
  // Map pin the owner placed while listing. null ⇒ list-only (no pin).
  latitude: number | null;
  longitude: number | null;
  /**
   * The badge as it CURRENTLY speaks for this place, which is wider than the
   * `listings.safe_space_status` column the backend stores.
   *
   * `"suspended"` is the fourth value and the reason this is derived server
   * side and never copied: three member flags (or a moderator) pause a badge
   * immediately, and while that review is open the stored column deliberately
   * still reads `verified` because the grant itself is untouched. Serialising
   * that column onto a card would print "verified" for a place the platform
   * has just stopped vouching for, the exact failure the badge exists to
   * prevent.
   *
   * `"none"` = never reviewed. Any reader still comparing against
   * `"verified"` fails safe: `"suspended"` matches neither `"verified"` nor
   * `"removed"`, so the badge stops rendering and never lies.
   */
  safeSpaceStatus: "none" | "verified" | "suspended" | "removed";
  /** Verification tier when `safeSpaceStatus` is "verified"; null otherwise. */
  safeSpaceTier: number | null;
  /**
   * A badge that is still speaking and has been for more than a year, so it is
   * due its annual re-review.
   *
   * This is NOT a suspension: an overdue re-review takes nothing down, so
   * `safeSpaceStatus` stays `"verified"` and the badge still shows. What it
   * carries is the AGE of the claim, so a surface can say when it was last
   * checked, with no hint that it was checked this morning. Always `false`
   * for a badge that is suspended, absent or removed. Absent on older payloads.
   */
  isBadgeDueForReReview?: boolean;
  /** Whether the business is still trading. Optional here because it is a
   * newer backend addition and the demo/session card sources never carry it;
   * absent is read through `operatingStateOf`, which defaults to `"open"`. */
  operatingState?: OperatingStateView;
  /** The listing's cover photo, so the grid card shows the owner's own wide
   * shot in place of the "Photo coming" placeholder. Optional here because the
   * demo/session card sources never carry it. */
  coverPhoto?: CoverPhotoView | null;
  /** IANA timezone the hours below run on, so "Open now" is computed on the
   * VENUE's clock, whatever the visitor's clock says. `null`/absent ⇒ Europe/Lisbon. */
  timezone?: string | null;
  /** Weekly grid keyed by the frontend's `DAYS` id (`"Mon"`..`"Sun"`). An
   * EMPTY object means the listing has never published hours, which is a
   * different fact from "closed" and must never be rendered as either an open
   * or a closed state. Absent on older payloads and on the demo/session card
   * sources; read it through `cardDtoToPlace`, which drops the empty case. */
  hours?: Record<string, DayHours>;
  /**
   * Dated overrides of `hours`, NEAR-TERM ONLY here: yesterday through +7 days,
   * which is everything `openStatus` reads (today's entry, plus yesterday's for
   * an overnight window still running). `DirectoryDetailDTO` carries the
   * complete list instead, so never treat this slice as the whole history.
   */
  hoursExceptions?: ListingHoursException[];
  /** All six canonical accessibility questions, always complete when present.
   * `unknown` is a real answer ("nobody has told us") and is never the same as
   * `no`. Absent on older payloads and on the demo/session card sources, which
   * the card then reads as "this listing has said nothing at all". */
  accessibilityAnswers?: AccessibilityAnswerMap;
  /** The stored price band, "" when none. Absent on older payloads. */
  price?: string;
  /** Attribute slugs, the sensitive ones left out (backend delta 2). */
  attributes?: string[];
  /** Up to three, never sensitive. */
  highlights?: string[];
  entryMode?: string | null;
  payments?: string[];
  /** Language codes. */
  langs?: string[];
  inclusionPractices?: string[];
  /** A public gathering run here, or at this confirmed venue, in the last
   *  180 days or coming up. */
  hostsGatherings?: boolean;
  /** Every category (amendment 1). */
  cats?: string[];
}

/**
 * Write the accessibility filter onto a directory query string.
 *
 * The backend accepts the repeated form and the comma-joined form as exact
 * equivalents; the comma-joined one is used here so the shareable URL stays
 * short and reads the same as the `access=` parameter the page itself holds.
 *
 * Semantics that matter to every caller: multiple values are an AND (the
 * listing must meet all of them), and a listing matches only when its stored
 * answer is exactly `"yes"`. An `unknown` answer never matches, because
 * "nobody has told us" is not a met need. An unrecognised slug is a 400 and
 * is never silently dropped, so only the six canonical
 * `AccessibilitySlug` values may ever reach this.
 */
function setAccessParam(
  search: URLSearchParams,
  access: AccessibilitySlug[] | undefined,
): void {
  if (access && access.length > 0) search.set("access", access.join(","));
}

/**
 * Write the ownership filter onto a directory query string, comma-joined like
 * `access`. Several values are an OR: a listing matches when its owner gave
 * ANY of them. The endpoint 400s an unknown value, so only `ListingOwnedBy`
 * ids (already normalised by the caller) may reach this.
 */
function setOwnedParam(
  search: URLSearchParams,
  owned: ListingOwnedBy[] | undefined,
): void {
  if (owned && owned.length > 0) search.set("owned", owned.join(","));
}

/** GET /directory: every live directory listing, for an active member only
 * (`ActiveMemberGuard`, `Cache-Control: private, no-store`), optionally
 * filtered. Always the bare, `DEFAULT_LIST_LIMIT`-capped array shape, for
 * whole-catalog callers that need the full working set client-side as one
 * list (the gatherings venue picker, @mention suggestions,
 * the directory detail page's "related places" strip). The `/local/directory`
 * grid itself calls `getDirectoryPage` instead, which paginates. */
export function getDirectory(params?: {
  cat?: string;
  q?: string;
  /** `"verified"` restricts to safe-space-verified listings (also boosted
   * first by the backend's default order). */
  safe?: "verified";
  /** Accessibility needs that must ALL be met (see `setAccessParam`). */
  access?: AccessibilitySlug[];
  /** Ownership tags, any of which a listing must carry (see `setOwnedParam`). */
  owned?: ListingOwnedBy[];
}): Promise<DirectoryCardDTO[]> {
  const search = new URLSearchParams();
  if (params?.cat) search.set("cat", params.cat);
  if (params?.q) search.set("q", params.q);
  if (params?.safe) search.set("safe", params.safe);
  setOwnedParam(search, params?.owned);
  setAccessParam(search, params?.access);
  const query = search.toString();
  return apiGet<DirectoryCardDTO[]>(
    `/directory${query ? `?${query}` : ""}`,
    undefined,
    validateDirectoryList,
  );
}

/**
 * GET /directory/adult: the live 18+ listings, for a signed-in active member
 * only (`ActiveMemberGuard`, `Cache-Control: private, no-store`). A bare card
 * array, capped at 100 by the server, in the default order. The other
 * `/directory` reads never return these, so the Online tab merges this list
 * in when a member turns on "Show 18+ shops".
 */
export function getAdultDirectory(params?: {
  q?: string;
  cat?: string;
}): Promise<DirectoryCardDTO[]> {
  const search = new URLSearchParams();
  if (params?.q) search.set("q", params.q);
  if (params?.cat) search.set("cat", params.cat);
  const query = search.toString();
  return apiGet<DirectoryCardDTO[]>(
    `/directory/adult${query ? `?${query}` : ""}`,
    undefined,
    validateDirectoryList,
  );
}

/**
 * GET /directory?page=N: the paginated variant backing the `/local/directory`
 * grid (gap-audit HSG-5): sends every filter but "Open now" server-side
 * (`q`, `cat`, `safe`, `mobile`, `online`, `owned`, `access` and the
 * listing facts), so the network payload matches what's actually being
 * searched for and leaves the other live listings on the server, and pages
 * through the real `total` all the way past the backend's
 * `DEFAULT_LIST_LIMIT` cap. Page 1 also carries `facets`, the availability
 * count of every filter option (`readDirectoryFacets`).
 *
 * No response validator, mirroring `companies.api.ts#getCompanies`'s identical
 * dual-shape precedent: the backend answers a bare array when `page` is
 * omitted and the `{items,total,page,pageSize}` envelope once it's given, and
 * `toItemsPage` (called by every caller) normalizes either into one shape.
 */
export function getDirectoryPage(params: {
  q?: string;
  /** Category chip ids of the tab, any of which the primary category must
   *  read as (the Online tab's vocabulary with `online`). */
  categories?: string[];
  safe?: "verified";
  /** Accessibility needs that must ALL be met (see `setAccessParam`). */
  access?: AccessibilitySlug[];
  /** Ownership tags, any of which a listing must carry (see `setOwnedParam`). */
  owned?: ListingOwnedBy[];
  /** Only listings that sell online (online only, or a place with a shop). */
  online?: boolean;
  /** Only listings that are out and about (no premises). */
  isOutAndAbout?: boolean;
  /** The attribute and fact filters (see `directoryListingFactFilters`). */
  listingFacts?: DirectoryListingFactFilters;
  page: number;
}): Promise<
  | DirectoryCardDTO[]
  | (ItemsPage<DirectoryCardDTO> & { facets?: DirectoryFacetCountsDTO })
> {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.categories && params.categories.length > 0) {
    search.set("cat", params.categories.join(","));
  }
  if (params.safe) search.set("safe", params.safe);
  if (params.online) search.set("online", "true");
  if (params.isOutAndAbout) search.set("mobile", "true");
  setOwnedParam(search, params.owned);
  setAccessParam(search, params.access);
  if (params.listingFacts) writeListingFactFilters(search, params.listingFacts);
  search.set("page", String(params.page));
  return apiGet<
    | DirectoryCardDTO[]
    | (ItemsPage<DirectoryCardDTO> & { facets?: DirectoryFacetCountsDTO })
  >(`/directory?${search.toString()}`);
}

/** A safe-space "promise" the venue keeps. Mirrors the backend's
 * `SafeSpacePromise`. */
export interface SafeSpacePromiseDTO {
  title: string;
  desc: string;
}

/** A member vouch for a safe space, as the directory detail DTO carries it:
 * RAW, with no `initials`/`tint` (unlike the safe-spaces hub's own
 * `SafeSpaceVouchDTO`, which the backend enriches with those before sending).
 * Mirrors the backend's `SafeSpaceVouch` entity shape. */
export interface DirectorySafeSpaceVouchDTO {
  name: string;
  byline: string;
  text: string;
  when: string;
}

/** Removal narrative, populated only when `safeSpaceStatus` is `"removed"`.
 * Mirrors the backend's `SafeSpaceRemoval`. */
export interface SafeSpaceRemovalDTO {
  reason: string;
  removedDate: string;
  listedSince: string;
  flags: number;
  reasonLong: string[];
  timeline: { date: string; event: string }[];
  whatNow: string;
}

/**
 * The full detail payload from `GET /directory/:slug`. Mirrors the backend's
 * `DirectoryDetailDTO`. `rating` is a placeholder ("0" / 0) until the reviews
 * subsystem lands; `reviews`/`upcoming` are added by later sub-projects.
 *
 * The `safeSpace*`-prefixed fields are the RAW trust block, present
 * alongside the inherited `safeSpaceStatus`/`safeSpaceTier` so the directory
 * detail page can render the full safe-space narrative from the same record.
 * They mirror the raw `Listing` columns exactly (same source the backend's
 * `toSafeSpaceDetail` reads for the safe-spaces hub). That hub's own derived
 * `SafeSpaceDetailDTO` adds per-vouch `initials`/`tint`; here
 * `directorySafeSpace.adapters.ts` derives those client-side. `null`/
 * empty whenever the listing has never been a verified/removed safe space.
 */
export interface DirectoryDetailDTO extends DirectoryCardDTO {
  /** Human-readable business reference (`QPL-2026-…`) the dispute endpoint is
   * keyed by. Optional here because it is a companion backend addition: the
   * detail response must add `ref: listing.ref` for a non-owner to be able to
   * dispute/contest a listing (owners already resolve it via `/listings/mine`).
   * Absent ⇒ the FE hides the live dispute action. */
  ref?: string;
  tagline: string;
  /** IANA timezone the hours run on; `null` ⇒ the FE defaults to Europe/Lisbon. */
  timezone: string | null;
  gallery: string[];
  whatItIs: string[];
  /** The venue's structured accessibility answers plus its free-text note. All
   * six questions are always present; `unknown` is a real answer and must not
   * be rendered as a negative or dropped. Optional here only because a payload
   * predating the feature carries none. */
  accessibility?: ListingAccessibilityView;
  /** What the business sells and what it costs, in the owner's own words
   * ("from 25 EUR", "sliding scale"). Empty when it prices nothing. */
  services?: ListingServiceOffering[];
  /** Which priced list the listing page shows. Absent reads as `"services"`. */
  pricingMode?: ListingPricingMode;
  /** The menu, with `file.url` already resolved to a fetchable URL. Absent
   * when the listing has none. */
  menu?: ListingMenu;
  /** "Ordering & delivery"; null when the listing sells nothing online. */
  onlineDetails?: ListingPublicOnlineDetails | null;
  /** "In the shop" items, photo resolved like the gallery's. */
  shopItems?: DirectoryShopItem[];
  /** The listing's agreement to the affirming baseline. True on every listing
   * by definition, so it is never a distinguishing badge and never a filter. */
  affirmingBaseline?: AffirmingBaselineView;
  /** Who confirmed the queer-owned badge, when, on what basis, and when it
   * lapses: the same kind of evidence the safe-space block beside it carries. */
  queerOwnedVerification?: QueerOwnedVerificationView;
  hoursType: HoursType;
  hoursNote: string;
  owner: Owner;
  /** True when the listing has no owner at all (`ownerId === null` on the
   * backend). It is NEVER derived from a blank owner name: a listing whose
   * owner chose `anon` visibility also arrives with `owner.name: ''`, and
   * inviting a claim on that one would out an owner who asked not to be
   * named. Optional on the wire: a payload predating the field reads as an
   * owned listing, which is the safe default. */
  isUnclaimed?: boolean;
  social: {
    instagram: string;
    website: string;
    email: string;
    phone: string;
  };
  address: string;
  rating: { score: string; count: number };
  reviews: Review[];
  /** Accepted, viewer-visible team (personas and members) in page order, at
   *  most 40. The backend always sends it; optional here for deploy order. */
  team?: ListingTeamMemberPublicDTO[];
  /** Upcoming events at this venue. `startAt` is ISO; the FE composes `when`.
   * `id`/`slug` deep-link into the Events Hub (`/events/:slug`). `role` is
   * `runBy` when this listing runs the gathering; absent from an older
   * server. */
  upcoming: {
    id: string;
    slug: string;
    startAt: string;
    title: string;
    role?: "venue" | "runBy";
  }[];
  photos: PhotoSetView;
  alt: Record<PhotoKey, string>;
  /** The ordered gallery with each photo's framing. Optional so a payload
   * from before the reposition work still parses; the page then reads the
   * `photos`/`alt` slots above. */
  photoGallery?: ListingGalleryPhotoView[];
  hours: Record<string, DayHours>;
  langs: string[];
  /** Every stored attribute, sensitive ones included. Inherited from the card
   *  type; documented here because the card leaves the sensitive ones out. */
  attributes?: string[];
  coverPolicy?: string | null;
  coverFreeBefore?: string | null;
  issuesNifInvoices?: boolean | null;
  saferSpacePolicyUrl?: string | null;
  langsOther?: string;
  /** Count of members who saved this listing. Drives the "Saved by N members"
   * trust signal on the detail page. */
  savedCount: number;
  safeSpaceVerifier: string | null;
  safeSpaceReVerifiedAt: string | null;
  safeSpaceSub: string | null;
  safeSpacePromises: SafeSpacePromiseDTO[];
  safeSpaceVouches: DirectorySafeSpaceVouchDTO[];
  safeSpaceRemoval: SafeSpaceRemovalDTO | null;
  /** One-off date overrides of the weekly grid (holiday closures, special
   * hours). Optional: a payload predating the feature simply has none. The
   * COMPLETE list here, unlike the card's near-term slice, because the detail
   * page lists the closures still ahead of the venue's own today. */
  hoursExceptions?: ListingHoursException[];
  /** The successor listing when `operatingState.state` is `"moved"` and the new
   * premises are themselves listed here; `null` otherwise. */
  movedToListing?: MovedToListingView | null;
  /** ISO-8601 timestamp the owner last confirmed the practical details are
   * still correct; `null` when they never have. */
  detailsConfirmedAt?: string | null;
}

/**
 * GET /directory/by-member/:slug: a member's publicly-live directory listings
 * (active members only: `ActiveMemberGuard`, `Cache-Control: private,
 * no-store`). Returns `[]` for unknown members. Same redacted card DTO the
 * directory grid uses, so members can see the places another member runs.
 */
export const getListingsByMember = (slug: string) =>
  apiGet<DirectoryCardDTO[]>(
    `/directory/by-member/${encodeURIComponent(slug)}`,
    undefined,
    validateDirectoryList,
  );

/** GET /directory/:slug: one live directory listing by slug (active members
 * only, `Cache-Control: private, no-store`). */
export const getDirectorySpace = (slug: string) =>
  apiGet<DirectoryDetailDTO>(
    `/directory/${slug}`,
    undefined,
    validateDirectoryDetail,
  );

/** Body for leaving a review. */
export interface SubmitReviewInput {
  stars: number;
  text: string;
  /**
   * A `listing-photo` presign key from `useUploadImage("listing-photo")`: the
   * private storage key, never a fetchable URL. Omit to post a text-only
   * review; send `""` to clear a photo that was attached before.
   */
  photo?: string;
}

/**
 * POST /directory/:slug/reviews: leave a review (member-only). Returns the
 * created review in the same shape the detail page renders.
 */
export const submitReview = (slug: string, input: SubmitReviewInput) =>
  apiPost<Review>(`/directory/${slug}/reviews`, input);

/** Body for editing your own review. Same shape as leaving one. */
export type EditReviewInput = SubmitReviewInput;

/**
 * PATCH /directory/:slug/reviews/:reviewId: rewrite your own review. The
 * endpoint is author-gated and answers 403 for anyone else, so the UI only
 * ever offers this on a review whose `authorSlug` matches the signed-in
 * member. Returns the updated review in the detail page's own shape.
 */
export const editReview = (
  slug: string,
  reviewId: string,
  input: EditReviewInput,
) => apiPatch<Review>(`/directory/${slug}/reviews/${reviewId}`, input);

/**
 * The answer to a helpful-vote mutation: the review's new count and the
 * member's own vote state after the press. The detail read carries the same
 * per-reader `hasVoted` on each review, so this answer keeps the cached copy
 * in step. See `useReviewHelpful` for the cache patch.
 */
export interface ReviewHelpfulResponse {
  reviewId: string;
  helpful: number;
  hasVoted: boolean;
}

/** POST /directory/:slug/reviews/:reviewId/helpful: idempotent; 400 on your
 *  own review. */
export const voteReviewHelpful = (slug: string, reviewId: string) =>
  apiPost<ReviewHelpfulResponse>(
    `/directory/${slug}/reviews/${reviewId}/helpful`,
  );

/** DELETE /directory/:slug/reviews/:reviewId/helpful: idempotent. */
export const clearReviewHelpful = (slug: string, reviewId: string) =>
  apiDelete<ReviewHelpfulResponse>(
    `/directory/${slug}/reviews/${reviewId}/helpful`,
  );
