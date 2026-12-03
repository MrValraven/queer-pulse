import {
  apiGet,
  apiPost,
  apiPatch,
  apiDelete,
} from "../../../../shared/api/client";
import { toItemsPage } from "../../../../shared/api/pagination";
import type { MemberRefDTO, Paginated } from "../../../../shared/api/refs";
import type { CropRect } from "../../../../shared/components/ui/cropGeometry";
import type {
  ListingDraft,
  ListingStatus,
  ListingCoverPhotoDraft,
  OwnerPersonalField,
  PhotoKey,
} from "../listBusiness.data";
import type {
  ListingAccessibilityAnswerMap,
  ListingAccessibilityView,
} from "../listingAccessibility.data";
import type { ListingMenu, ListingMenuPayload } from "../listingMenu.data";
import type {
  ListingOnlineDetails,
  ListingPublicOnlineDetails,
} from "../listingOnline.data";
import type { ListingServiceOffering } from "../listingServices.data";
import type { DirectoryShopItem, ListingShopItem } from "../listingShop.data";
import type {
  AffirmingBaselineView,
  QueerOwnedVerificationView,
} from "../../directoryPlaces";

// ── Backend DTOs ───────────────────────────────────────────────────────────
// The directory-listings domain accepts the full listing draft on create/patch
// (ListingDraft is already a flat, serialisable payload with no JSX / ReactNode),
// and returns it back enriched with the server-assigned identity/ownership
// fields the review flow renders.

/**
 * PATCH body: the wizard's draft, with the two structured blocks in their
 * wire shape (the editable shape stays in the wizard).
 *
 * `accessibility.note` is a plain string here (a form field has no null), and
 * `services` has lost the client-only React key each editable row carries.
 * Everything else is the draft verbatim, which is the shape the API has always
 * accepted.
 */
export interface UpdateListingDto extends Omit<
  ListingDraft,
  | "accessibility"
  | "services"
  | "menu"
  | "affirmingBaselineAccepted"
  // Draft-only: who the signed-in member is to this listing. It decides
  // which payload is built, and is never part of one.
  | "managementRole"
  // Draft-only: the Path step's answer state and the other kind's stashed
  // categories. They shape the draft and are never part of a body.
  | "isWhereFoundAnswered"
  | "inactiveModeCats"
  // Draft-only: whether the out-and-about meeting point box is ticked. The
  // wire reads "has a meeting point" from the coordinates.
  | "hasMeetingPoint"
  // The editable shapes below go out in their wire shapes.
  | "onlineDetails"
  | "shopItems"
  | "adultTermsAccepted"
  | "coverPhoto"
  // Draft "" means none; the wire's none is null.
  | "coverFreeBefore"
  | "saferSpacePolicyUrl"
> {
  accessibility?: { answers: ListingAccessibilityAnswerMap; note: string };
  services?: ListingServiceOffering[];
  // `contentType` is server-authoritative (see `ListingMenuPayload`): the
  // request body's file carries only `url`/`fileName`, or the strict
  // `forbidNonWhitelisted` pipe 400s the whole save.
  menu?: ListingMenuPayload;
  /** "How people buy from you", cleaned for the listing's kind
   *  (`onlineDetailsForPayload`). Never carries the server's stamp. */
  onlineDetails?: ListingPublicOnlineDetails;
  shopItems?: ListingShopItem[];
  /** Write-only: the 18+ acknowledgement, sent only with `intimacy`. */
  adultTermsAccepted?: boolean;
  /** The owner's card cover. `null` clears it; leaving the key out keeps
   *  whatever is stored. */
  coverPhoto?: ListingCoverPhotoDraft | null;
  /** "HH:MM" with `coverPolicy: "freeBefore"`, null otherwise. */
  coverFreeBefore?: string | null;
  /** The safer-space policy link, null without the practice. The server
   *  stores it with `https://` when typed without a protocol. */
  saferSpacePolicyUrl?: string | null;
}

/**
 * POST body: the same payload plus the one create-only field.
 *
 * `affirmingBaselineAccepted` must be `true`: agreeing to the LGBTQ+ affirming
 * baseline is the condition of appearing in the directory, so the API rejects
 * `false` and never stores it, and rejects the field entirely on PATCH
 * because there is no edit that un-agrees to it.
 *
 * Optional here: a member's suggestion posts this body without the field at
 * all, because nobody has agreed to anything yet on a listing the platform
 * holds.
 */
export interface CreateListingDto extends UpdateListingDto {
  affirmingBaselineAccepted?: boolean;
}

/**
 * POST body for a member's suggestion: the business payload, and nothing
 * about the suggester. The platform holds the listing until someone
 * claims it, so the create body carries none of the owner's eight personal
 * keys, no `ownerRole` (there is no owner yet to hold one), and no
 * `affirmingBaselineAccepted` (nobody has agreed to anything). No
 * `adultTermsAccepted` either: only the business accepts the 18+ rules.
 */
export type SuggestListingDto = Omit<
  CreateListingDto,
  | OwnerPersonalField
  | "ownerRole"
  | "affirmingBaselineAccepted"
  | "adultTermsAccepted"
>;

/** The owner's cover as the owner wire returns it: `image` resolved to a
 *  fetchable URL (null when unresolvable), plus the framing the owner chose. */
export interface ListingCoverPhotoView {
  image: string | null;
  alt: string;
  crop?: CropRect;
}

/**
 * A listing as returned by the backend. `photos` is narrower than the request
 * payload's `Record<PhotoKey, string>`: the backend response converts each
 * stored storage key / external URL to a fetchable URL via `toImageUrl`,
 * which maps an absent/invalid value to `null` (never `''`; see
 * `listing-response.ts`, `ListingPhotoSetView`). So this widens just that
 * field to match, and extends the request-only `CreateListingDto` verbatim
 * everywhere else.
 *
 * `submittedBy` is nullable: the backend emits `submittedBy: null` when the
 * listing's owner has no profile row (deleted/system/house account). The
 * moderation queue lists everyone's listings, so this case is real and must
 * be handled by every consumer, the owner-scoped ones included.
 */
export interface ListingDTO extends Omit<
  UpdateListingDto,
  | "photos"
  | "accessibility"
  | "menu"
  | "onlineDetails"
  | "adultTermsAccepted"
  | "shopItems"
  | "coverPhoto"
> {
  ref: string;
  slug: string;
  /** The owner wire's online block, with the server-set 18+ stamp. Absent on
   *  a payload from before the feature. */
  onlineDetails?: ListingOnlineDetails;
  /** The owner wire sends the VIEW shape (backend delta 3): each photo is
   *  resolved like the gallery's, `image` a fetchable URL or null, and may
   *  carry a `crop`. `toShopItemRows` turns it back into request rows (no
   *  crop: the request refuses one). */
  shopItems?: DirectoryShopItem[];
  // Unlike the request body's `ListingMenuPayload`, the response carries the
  // full `ListingMenuFile` (`contentType` included): the server reads it back
  // from storage and the page uses it to label a PDF apart from a photo.
  menu?: ListingMenu;
  status: ListingStatus;
  submittedBy: MemberRefDTO | null;
  /** Who suggested the place. Only admin queue rows carry it. */
  suggestedBy?: MemberRefDTO | null;
  /** The staff member who authored the listing. Only admin queue rows carry it. */
  addedByStaff?: MemberRefDTO | null;
  /** ISO 8601 timestamp. */
  createdAt: string;
  photos: Record<PhotoKey, string | null>;
  /** The owner's own cover only, without the gallery fallback: `null` when
   *  they have not picked one, so the editor shows an empty cover slot.
   *  `image` is a served URL (or null when unresolvable). */
  coverPhoto?: ListingCoverPhotoView | null;
  /** Moderator-verified confirmation of the "queer-owned" badge, distinct
   *  from `badge` (the member's own self-reported claim). Toggled via
   *  `PATCH /listings/:ref/queer-owned-verified` (moderator/admin only). */
  queerOwnedVerified: boolean;
  /** The business's own report about whether it is still trading. Distinct
   *  from `status`, which is our review of the submission: an owner setting
   *  this never moves `status` and never sends the listing back for review. */
  operatingState: OperatingStateView;
  /** The successor listing a moved business points at, when it has one.
   *  Always null unless `operatingState.state === "moved"`. */
  movedToListingId: string | null;
  /** ISO 8601 stamp of the last time the owner said "this is still accurate",
   *  or null when they never have. */
  detailsConfirmedAt: string | null;
  /** The venue's six accessibility answers plus its free-text note. All six
   *  always arrive; the note is `null` when the owner wrote none. Optional
   *  here only because a payload predating the feature carries none. */
  accessibility?: ListingAccessibilityView;
  /** Who confirmed the queer-owned badge, when, and on what basis. Read
   *  `queerOwnedVerified` above for whether the badge currently applies. */
  queerOwnedVerification?: QueerOwnedVerificationView;
  /** The listing's agreement to the affirming baseline. True on every listing:
   *  agreeing is the condition of appearing. */
  affirmingBaseline?: AffirmingBaselineView;
  /** Whether the OWNER is currently showing this listing in the directory. A
   *  separate question from `operatingState` (is the business trading) and from
   *  `status` (what moderation thinks). Owner-facing only, so it never appears
   *  on a public directory payload. */
  directoryVisibility?: DirectoryVisibilityView;
}

/**
 * A listing as it reaches somebody who can MANAGE it, tagged with what they
 * are to it. Returned by `GET /listings/mine`, `GET /listings/:ref`,
 * `PATCH /listings/:ref`, `PATCH /:ref/operating-state` and
 * `PATCH /:ref/visibility`.
 *
 * The two arms are a discriminated union, with no single shape of nullable
 * fields, because the difference is real: a co-manager's payload does not
 * carry the owner's eight personal keys at all. Narrowing on `managementRole`
 * is therefore what unlocks reading them, and the compiler refuses any code
 * path that reads `ownerName` (or the other six) off a listing that might be
 * co-managed.
 *
 * `managementRole` is optional on the owner arm because the same `ListingDTO`
 * shape also arrives from surfaces that never had a role to report (the
 * moderation queue, the public adapters). Absent means owner.
 */
export interface OwnedListingDTO extends ListingDTO {
  managementRole?: "owner";
}

/** The same listing minus the owner's own details (see `OWNER_PERSONAL_FIELDS`). */
export interface CoManagedListingDTO extends Omit<
  ListingDTO,
  OwnerPersonalField
> {
  managementRole: "co_manager";
}

export type ManagedListingDTO = OwnedListingDTO | CoManagedListingDTO;

/**
 * The PATCH body a CO-MANAGER may send: everything about the business, and
 * none of the owner's own details. Built by its own allow-list in
 * `draftToDto.ts`, so re-adding one of the eight keys there is a compile
 * error, caught long before a 403 the member would only meet at save time.
 */
export type CoManagerUpdateListingDto = Omit<
  UpdateListingDto,
  OwnerPersonalField
>;

/** The read side of an owner's pause. `hiddenAt` is `null` whenever the
 *  listing is showing. */
export interface DirectoryVisibilityView {
  isHiddenByOwner: boolean;
  hiddenAt: string | null;
}

/** `PATCH /listings/:ref/visibility` body. Nothing here can reach `status` or
 *  `operatingState`: it is only about whether the LISTING is shown. */
export interface UpdateListingVisibilityInput {
  isHiddenByOwner: boolean;
}

/** The four states a business can report about itself. `permanently_closed`
 *  is the only one that withdraws the listing from public browse, search, map
 *  and safe-space results. */
export type ListingOperatingState =
  "open" | "temporarily_closed" | "permanently_closed" | "moved";

/** The read side of a listing's operating state. Everything but `state` comes
 *  back null while the business is trading normally. */
export interface OperatingStateView {
  state: ListingOperatingState;
  /** The owner's short public explanation, e.g. "back in September". */
  note: string | null;
  /** ISO 8601 stamp of when the state was last MOVED (never when the note was
   *  merely reworded). */
  setAt: string | null;
  /** Where a moved business went. Only set on `moved`. */
  movedToAddress: string | null;
}

/** `PATCH /listings/:ref/operating-state` body. `movedToAddress` is required
 *  and non-empty when `state === "moved"`; the server clears the fields that
 *  do not apply to the chosen state, so a stale forwarding address never
 *  outlives the move. */
export interface UpdateOperatingStateInput {
  state: ListingOperatingState;
  note?: string;
  movedToAddress?: string;
  movedToListingId?: string | null;
}

/** `POST /listings/:ref/confirm-details` response. */
export interface ConfirmDetailsResult {
  ref: string;
  /** ISO 8601. */
  detailsConfirmedAt: string;
}

// ── Raw calls (one per endpoint) ────────────────────────────────────────────

/** POST /listings: submit a new directory listing for review, or a member's
 *  suggestion (`SuggestListingDto`), which the platform holds until claimed. */
export const createListing = (dto: CreateListingDto | SuggestListingDto) =>
  apiPost<ListingDTO>("/listings", dto);

export interface ResolvedMapLink {
  latitude: number;
  longitude: number;
  placeName?: string;
}

/** POST /geocode/resolve-link: resolve a pasted map link to coordinates. */
export const resolveMapLink = (url: string) =>
  apiPost<ResolvedMapLink>("/geocode/resolve-link", { url });

/**
 * POST /geocode/address: geocode a typed street address to coordinates, so a
 * member who has no Google Maps link to paste can still place their pin
 * (item #1). Same response shape as `resolveMapLink`. Throws on an
 * un-geocodable address; the caller falls back to a neighbourhood centroid.
 */
export const geocodeAddress = (address: string) =>
  apiPost<ResolvedMapLink>("/geocode/address", { address });

/** One directory look-alike surfaced while the member types a name (item #5). */
export interface SimilarListing {
  name: string;
  cat: string;
  hood: string;
  slug: string;
  /** Metres from the typed coordinates, or null when matched by name only. */
  distanceM: number | null;
}

/**
 * GET /listings/similar: real duplicate detection against the live directory,
 * by name (fuzzy) and/or proximity to the given coordinates. Replaces the old
 * hardcoded 6-place seed match. Returns at most five.
 */
/** GET /listings/similar?name=&lat=&lng=&excludeRef=: accepts an `AbortSignal`
 *  (react-query forwards its `queryFn` signal here) so a fast retype in the
 *  wizard's name field cancels the previous keystroke's still-in-flight
 *  request, which then never runs to completion. `excludeRef` is the
 *  listing being edited, so it never surfaces as a duplicate of itself. */
export function getSimilarListings(
  name: string,
  coords?: { latitude: number; longitude: number },
  excludeRef?: string,
  signal?: AbortSignal,
): Promise<SimilarListing[]> {
  const params = new URLSearchParams({ name });
  if (coords) {
    params.set("lat", String(coords.latitude));
    params.set("lng", String(coords.longitude));
  }
  if (excludeRef) params.set("excludeRef", excludeRef);
  return apiGet<SimilarListing[]>(
    `/listings/similar?${params.toString()}`,
    undefined,
    undefined,
    signal,
  );
}

/** GET /directory/attributes: the attribute vocabulary (groups and their
 *  scopes, the premises-only and sensitive sets, the inclusion practices,
 *  the language codes). Members only (`ActiveMemberGuard`), answered with
 *  `Cache-Control: private, no-store`. Typed `unknown` on purpose: read it
 *  through `normalizeAttributeVocabulary`, which falls back to the local copy
 *  for anything it cannot read. */
export const getListingAttributeVocabulary = () =>
  apiGet<unknown>("/directory/attributes");

/** GET /listings/mine?page=: the caller's own submitted listings. */
export async function getMyListings(
  page = 1,
): Promise<Paginated<ManagedListingDTO>> {
  const res = await apiGet<ManagedListingDTO[] | Paginated<ManagedListingDTO>>(
    `/listings/mine?page=${page}`,
  );
  return toItemsPage(res);
}

/** GET /listings/:ref: a single listing by its reference. */
export const getListing = (ref: string) =>
  apiGet<ManagedListingDTO>(`/listings/${ref}`);

/** PATCH /listings/:ref: edit an owned listing. Takes the update body, which
 *  deliberately cannot carry `affirmingBaselineAccepted`. */
export const updateListing = (ref: string, dto: Partial<UpdateListingDto>) =>
  apiPatch<ManagedListingDTO>(`/listings/${ref}`, dto);

/**
 * PATCH /listings/:ref/visibility: the OWNER pausing or resuming their own
 * entry in the directory. Owner-gated, and kept strictly apart from the
 * operating state: this says nothing about whether the business is trading,
 * only about whether the listing is currently shown. Everything is kept, so
 * putting it back restores it whole.
 */
export const setListingDirectoryVisibility = (
  ref: string,
  input: UpdateListingVisibilityInput,
) => apiPatch<ManagedListingDTO>(`/listings/${ref}/visibility`, input);

/**
 * PATCH /listings/:ref/operating-state: the OWNER telling the directory
 * whether their business is still trading. Owner-gated (moderators do not use it):
 * this is the business's report about itself, so it never touches `status`.
 */
export const setListingOperatingState = (
  ref: string,
  input: UpdateOperatingStateInput,
) => apiPatch<ManagedListingDTO>(`/listings/${ref}/operating-state`, input);

/**
 * POST /listings/:ref/confirm-details: "still accurate". Carries no body at
 * all: the act is the payload. Stamps `detailsConfirmedAt` and changes nothing
 * else about the listing.
 */
export const confirmListingDetails = (ref: string) =>
  apiPost<ConfirmDetailsResult>(`/listings/${ref}/confirm-details`, {});

/** DELETE /listings/:ref: withdraw an owned listing (204 No Content). */
export const deleteListing = (ref: string) =>
  apiDelete<void>(`/listings/${ref}`);

/** DELETE /admin/listings/:ref: moderator hard-delete of any listing
 *  (204 No Content). Separate from `deleteListing`, which is owner-scoped.
 *  `reason` is optional free text recorded on the listing's moderation event. */
export const deleteListingAsModerator = (ref: string, reason?: string) =>
  apiDelete<void>(`/admin/listings/${ref}`, { reason });

/**
 * PATCH /listings/:ref/status: move a listing along its review status.
 * Moderator-only: this is NOT called from the member client (members cannot
 * self-transition their own listings). Declared here for contract completeness
 * and use by the moderation surface. `reason` is optional free text recorded
 * on the listing's moderation event (and DM'd to the submitter on a send-back
 * per the backend contract).
 */
export const setListingStatus = (
  ref: string,
  status: ListingStatus,
  reason?: string,
) => apiPatch<ListingDTO>(`/admin/listings/${ref}/status`, { status, reason });

/**
 * POST /listings/:ref/question: a moderator asks the submitter a question.
 * Sends the text to the submitter as a DM and moves the listing to `question`
 * status. Moderator-only: NOT called from the member client.
 */
export const askListingQuestion = (ref: string, body: string) =>
  apiPost<ListingDTO>(`/admin/listings/${ref}/question`, { body });
