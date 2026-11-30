import {
  apiGet,
  apiPost,
  apiPatch,
  apiDelete,
} from "../../../shared/api/client";
import { toItemsPage } from "../../../shared/api/pagination";
import type { MemberRefDTO, Paginated } from "../../../shared/api/refs";
import type { ReasonCode } from "../../safety/reportReasons";
import type { CommunityFlairDTO } from "../badges/api/communityBadges.api";

// ── Backend DTOs ─────────────────────────────────────────────────────────────
// Shapes the NestJS communities domain returns. `MemberRef` (author / owner /
// steward) is the shared `MemberRefDTO`; lists come back in the shared
// `Paginated<T>` envelope. Only fields the prototype pages actually render are
// typed richly; the adapters default the prototype-only extras gracefully.

export type CommunityType =
  "social" | "arts" | "activism" | "support" | "sports" | "professional";
export type AccessTier = "public" | "request" | "invite" | "private";
/** Mirrors the backend `RosterRole` enum, `co_owner` included. */
export type RosterRole = "owner" | "co_owner" | "mod" | "member";
export type ReactionKey = "heart" | "celebrate" | "support" | "fire";
export type JoinRequestStatus = "pending" | "approved" | "declined";
/** Mirrors the backend `CommunityKind`: a book club is a community row with
 *  its own home (`/book-clubs`, `/book-club/:slug`) and its own copy. */
export type CommunityKind = "community" | "book_club";
/** The list filter: one kind, or `any` for callers that keep both kinds. */
export type CommunityKindFilter = CommunityKind | "any";

export interface CommunityCardDTO {
  slug: string;
  name: string;
  type: CommunityType;
  tagline: string;
  accessTier: AccessTier;
  ref: string; // e.g. "QP-C-0003"
  memberCount: number;
  activeThisWeek: number;
  postsThisWeek: number; // derived
  myRole: RosterRole | null; // viewer's roster role, or null
  /** Resolved cover-image URL, or null when the community has no cover. The
   *  Discover-grid/featured cards render this; the owner's edit modal seeds
   *  its `ImageUploadField` from the same field on the detail DTO. */
  coverImageUrl: string | null;
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`, `communityTags.data.ts`) the owner/
   *  mod picked for this community. Every card variant renders these as
   *  pills; absent/empty when none picked yet. */
  tags?: string[];
  /** Resolved avatar URL — the community's small square identity mark, beside
   *  the wide `coverImageUrl` banner. Null when the community has none and a
   *  surface should fall back to its generated initial mark. Optional here so
   *  a cached card from a build that predates the field reads as "no avatar"
   *  rather than as a type error. */
  avatarImageUrl?: string | null;
  /** The book a reading group (tag `book-club`) is on right now, or null when
   *  the community has none set. Optional because the demo fixtures omit it
   *  and an older backend never sends it. */
  nowReading?: string | null;
  /** Whether the row is a community or a book club. Optional because an older
   *  backend omits it; a missing kind reads as `community`. */
  kind?: CommunityKind;
}
/**
 * `GET /communities/:slug/gate`: everything a signed-in non-member may see of
 * a community whose tier is not `public`.
 *
 * NOT a `CommunityCardDTO`. It carries neither `ref` nor any activity stat nor
 * the viewer's `myRole`, and it adds the place/language/purpose fields a gate
 * card needs. Mirrors the backend's `PublicCommunityResponse`, whose field
 * list is closed on purpose: no roster, no owner, no post, no rules. The
 * house rules reach an applicant through the join wizard, which reads them
 * from their own route (`GET /communities/:slug/rules`). Do not widen this
 * interface without widening that one, and read its comment first.
 *
 * The one field about the VIEWER is `myJoinRequestStatus`: the caller's own
 * request, which is what lets the card say "you asked" and offer to withdraw.
 */
export interface CommunityGateCardDTO {
  slug: string;
  name: string;
  tagline: string;
  purpose: string;
  type: CommunityType;
  accessTier: AccessTier;
  tags: string[];
  city: string | null;
  area: string | null;
  isOnline: boolean;
  languages: string[];
  memberCount: number;
  avatarImageUrl: string | null;
  coverImageUrl: string | null;
  nextGathering: {
    slug: string;
    title: string;
    startAt: string;
    endAt: string | null;
    isOnline: boolean;
  } | null;
  /** The CALLER'S own newest join request to this community, any status, or
   *  null when they never asked. Same value `CommunityDetailDTO` carries under
   *  the same name. Optional so an older backend that omits it reads as null. */
  myJoinRequestStatus?: JoinRequestStatus | null;
  /** Whether the gated row is a community or a book club. Optional because an
   *  older backend omits it; a missing kind reads as `community`. */
  kind?: CommunityKind;
}
export interface CommunityDetailDTO extends CommunityCardDTO {
  purpose: string;
  whoFor: string;
  rosterVisible: boolean;
  features: string[]; // ⊆ "discussion"|"events"|"rooms"|"roster"|"library"
  rules: string[];
  owner: MemberRefDTO | null;
  createdAt: string;
  /** True once an owner has archived the community. Only ever present for the
   *  community's own owner/mods (outsiders 404 an archived community). */
  archived?: boolean;
  /** True while the community is auto-frozen pending report review. Unlike
   *  `archived`, a frozen community stays visible, so this reaches all viewers. */
  frozen?: boolean;
  myJoinRequestStatus: JoinRequestStatus | null;
  /**
   * PRD-140/PRD-141. Non-null when the VIEWER is not on the roster and holds a
   * pending invitation to this community: the ISO timestamp it was sent. Null
   * for a member (they are already in) and for anybody uninvited. It is what
   * lets the hero offer "Accept invitation" instead of a join request, and it
   * is the only reason a `private` community's detail is served to a
   * non-member at all.
   *
   * Optional here (like `archived`/`frozen` above) so a response cached by a
   * build that predates the field reads as "no invitation" rather than as a
   * type error.
   */
  invitedAt?: string | null;
  /** The owner's once-only greeting for a new joiner, STAFF ONLY: the backend
   *  sends it to owner/co-owner/mod and null to everybody else, because this
   *  is the settings-form value. The member-facing read (which also carries
   *  "has this member seen it yet") is `GET /communities/:slug/preferences`,
   *  behind `useCommunityPreferences`. Null for a community with no greeting. */
  welcomeMessage?: string | null;
  /** Why the community is paused, while `frozen` is true: `manual`,
   *  `emergency_report`, `report_pileup`, or `parent_frozen` for a space
   *  paused because its parent community is. Typed as a plain string so a
   *  reason added server-side still reads. Null while not frozen. */
  frozenReason?: string | null;
  /** The parent community when this community is a space (subcommunity), or
   *  null for a top-level community. Optional so an older backend still types. */
  parent?: CommunityParentRef | null;
  /** The parent's house rules a space inherits, shown ahead of its own
   *  additions. Non-null only on a space. */
  inheritedRules?: CommunityInheritedRules | null;
  /** Whether platform staff allow this community to host spaces. Always false
   *  on a space (spaces nest one level only). */
  allowsSubcommunities?: boolean;
  /** How many spaces this community hosts that the viewer may see. 0 on a
   *  space. */
  subcommunityCount?: number;
  /** True when the viewer holds their own roster row in THIS community.
   *  `myRole` is the effective role, which a parent's staff also carry into
   *  a space they never joined, so the Join/Leave CTA and the notification
   *  control read this field. Optional so an older backend still types; the
   *  adapters then fall back to `myRole != null`. */
  isRosterMember?: boolean;
  /** How many ways to support this community lists, so the page decides the
   *  Support tab and sidebar card without fetching the values. Optional so an
   *  older backend reads as 0. */
  givingMethodCount?: number;
  /** The founder setup checklist. Sent to the staff (owner, co-owner, mod)
   *  of a top-level community only; the key is absent for everybody else and
   *  on a space. */
  setupChecklist?: CommunitySetupChecklistDTO;
}

/** The facts the setup checklist reads that the rest of the detail lacks. */
export interface CommunitySetupChecklistDTO {
  /** True once a staff member has dismissed the checklist. */
  isDismissed: boolean;
  /** Members holding a staff role (owner, co-owner, mod), the owner included. */
  staffCount: number;
  /** Every community post still standing, Pulse and Discussion together. */
  postCount: number;
}

/** One item of `GET /communities/:slug/subcommunities`: a discover card plus
 *  `isMember`, the viewer's own roster row in that space. The card's `myRole`
 *  is the effective role (parent staff carry one into every space), so the
 *  "You're in" badge reads `isMember`. Optional for an older backend. */
export type SubcommunityCardDTO = CommunityCardDTO & { isMember?: boolean };

/** The parent a space (subcommunity) belongs to, as the detail DTO carries it.
 *  `isMember` is true when the viewer holds a roster row in the parent, which
 *  every space join requires. */
export interface CommunityParentRef {
  slug: string;
  name: string;
  avatarImageUrl: string | null;
  isMember: boolean;
}

/** The parent's rules a space inherits, with the version the parent is on. */
export interface CommunityInheritedRules {
  rules: string[];
  rulesVersion: number;
}

/** `POST /communities/:slug/subcommunities` body: found a space under `:slug`.
 *  `rules` are the space's own additions to the inherited parent rules. */
export interface CreateSubcommunityBody {
  handle: string;
  name: string;
  tagline: string;
  purpose: string;
  whoFor?: string;
  accessTier: AccessTier;
  rules: string[];
  coverImageUrl?: string;
  avatarImageUrl?: string;
}
export interface CommunityReactionSummary {
  key: ReactionKey;
  count: number;
  mine: boolean;
} // always all 4 keys
export interface CommunityReplyDTO {
  id: string;
  author: MemberRefDTO | null;
  authorFlair: CommunityFlairDTO | null;
  authorHasRecentGift: boolean;
  text: string;
  createdAt: string;
  editedAt: string | null;
  deleted: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canRestore: boolean;
  canViewHistory: boolean;
}
export interface CommunityPostDTO {
  id: string;
  author: MemberRefDTO | null;
  authorFlair: CommunityFlairDTO | null;
  authorHasRecentGift: boolean;
  body: string;
  image: string | null;
  kind: "post" | "announcement";
  pinned: boolean;
  createdAt: string;
  editedAt: string | null;
  deleted: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canRestore: boolean;
  canViewHistory: boolean;
  reactions: CommunityReactionSummary[];
  /** A bounded PREVIEW (oldest-first, capped server-side), NOT every reply —
   *  compare `replies.length < replyCount` to know whether more exist, and
   *  fetch them via `getPostReplies` (`useCommunityReplies`). */
  replies: CommunityReplyDTO[];
  /** The TRUE total reply count, independent of the `replies` preview above. */
  replyCount: number;
}
export interface CommunityPostHistoryEntry {
  id: string;
  author: MemberRefDTO | null;
  previousBody: string;
  createdAt: string;
}
export interface CommunityPostHistoryResponse {
  revisions: CommunityPostHistoryEntry[];
}
export interface CommunityReplyHistoryEntry {
  id: string;
  author: MemberRefDTO | null;
  previousText: string;
  createdAt: string;
}
export interface CommunityReplyHistoryResponse {
  revisions: CommunityReplyHistoryEntry[];
}
export interface RosterEntryDTO {
  member: MemberRefDTO;
  role: RosterRole;
  flair: CommunityFlairDTO | null;
  hasRecentGift: boolean;
  joinedAt: string;
}
export interface CommunityJoinRequestDTO {
  id: string;
  member: MemberRefDTO;
  note: string | null;
  status: JoinRequestStatus;
  createdAt: string;
}
export interface JoinResultDTO {
  outcome: "joined" | "requested";
  role: "member" | null;
  request: CommunityJoinRequestDTO | null;
}

/** One row of `GET /me/communities` — the viewer's complete membership list. */
export interface MyCommunityDTO {
  slug: string;
  name: string;
  role: RosterRole;
  joinedAt: string;
  /** The parent community's slug when this row is a space, else null.
   *  Optional so an older backend still types. */
  parentSlug?: string | null;
  /** Whether the membership is in a community or a book club. Optional
   *  because an older backend omits it; a missing kind reads as `community`. */
  kind?: CommunityKind;
}

export interface CreateCommunityDto {
  name: string;
  purpose: string;
  type: CommunityType;
  whoFor: string;
  accessTier: AccessTier;
  rosterVisible: boolean;
  features: string[];
  rules: string[];
  tagline: string;
  /** Cover image — a storage key from the `community-cover` upload, an https
   *  URL, or "" / null to clear. Optional; omit to leave unchanged on PATCH. */
  coverImageUrl?: string | null;
  /** Avatar image — a storage key from the `community-avatar` upload, an https
   *  URL on a trusted host, or "" / null to clear. Optional; omit to leave
   *  unchanged on PATCH. The backend validates it with `@IsImageReference`,
   *  so a bare typed-in URL is refused: this always comes from an upload. */
  avatarImageUrl?: string | null;
  /** The once-only greeting a new member reads after joining. Plain text, max
   *  2000 chars, stripped of markup at the write boundary; "" / null clears
   *  it. Optional; omit to leave unchanged on PATCH. */
  welcomeMessage?: string | null;
  /** The book a reading group is on right now. Plain text, max 200 chars;
   *  "" / null clears it. Optional; omit to leave unchanged on PATCH. */
  nowReading?: string | null;
  handle: string; // desired slug
  stewards?: string[]; // member slugs → seeded as "mod"
  invites?: string[]; // ⚠ accepted but NOT persisted yet
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`, `communityTags.data.ts`), capped at
   *  `MAX_COMMUNITY_TAGS`. Optional; omit to leave unchanged on PATCH. */
  tags?: string[];
  /** The kind to create. Optional; an older backend omits it and creates a
   *  community. */
  kind?: CommunityKind;
  /** The city a book club meets in, or null for none. Optional; an older
   *  backend omits it. */
  city?: string | null;
  /** Whether a book club meets online. Optional; an older backend omits it. */
  isOnline?: boolean;
}
export type UpdateCommunityDto = Partial<Omit<CreateCommunityDto, "kind">> & {
  /** Staff only, top-level communities only: hides the setup checklist for
   *  every staff member. One-way, so the only value sent is `true`. */
  setupChecklistDismissed?: true;
}; // `handle` ignored on PATCH
export interface CreatePostDto {
  body: string;
  image?: string;
  kind?: "post" | "announcement";
}
export interface UpdatePostDto {
  body?: string;
  kind?: "post" | "announcement";
  pinned?: boolean;
}

// ── Raw calls (one per endpoint) ─────────────────────────────────────────────

export interface CommunitiesQuery {
  /** `discover` (default), `mine` (the viewer's own communities) or
   *  `not_joined` (everything the viewer can see and has not joined). */
  filter?: "discover" | "mine" | "not_joined";
  type?: CommunityType;
  access?: AccessTier;
  page?: number;
  /** Free-text search over name/tagline/purpose, ANDed with the filters above
   *  (mirrors the backend's `ListCommunitiesQuery.q`). */
  q?: string;
  /** `newest` (default, `created_at DESC`) or `name` (A→Z, tie-broken by id so
   *  pagination doesn't reshuffle) — mirrors the backend's
   *  `ListCommunitiesQuery.sort`. Omit for the default. */
  sort?: "newest" | "name";
  /** `true` narrows to communities at or above the backend's busy threshold
   *  (`communities.active_this_week`). One-way: there is no "quiet only"
   *  filter, so `false` and omitted are the same request. Mirrors the
   *  backend's `ListCommunitiesQuery.busy`. */
  busy?: boolean;
  /** Curated tag ids to narrow to (⊆ `COMMUNITY_TAGS`) — ANDed with the other
   *  filters, OR'd against each other (a community matches if it carries any
   *  of the given tags). Mirrors the backend's `ListCommunitiesQuery.tags`. */
  tags?: string[];
  /** Which kind to list: `community`, `book_club` or `any`. Omitted, the
   *  server lists communities; an older backend omits the filter entirely. */
  kind?: CommunityKindFilter;
}

/** Per-option availability counts returned alongside a browse page. Mirrors
 *  the backend's `CommunityBrowseFacetCounts`; optional so a server that
 *  predates the field (or a bare-array response) reads as "not counted"
 *  rather than as zeros. */
export interface CommunityBrowseFacets {
  /** Curated tag id → matching communities under the rest of this request's
   *  filters, its own `tags` filter lifted. A tag MISSING from this map was
   *  not counted, which must never render as a `0`. */
  tags?: Record<string, number>;
  /** Communities open to all, under the rest of this request's filters with
   *  the `access` filter itself lifted — the "Open to all" pill's count.
   *  `undefined` on a server that predates the facet, which must render as no
   *  badge rather than as a `0`. */
  openToAll?: number;
  /** Communities at or above the busy threshold, under the rest of this
   *  request's filters with `busy` itself lifted — the "Busy this week" pill's
   *  count. `undefined` means "not counted", never "nobody is here". */
  busy?: number;
  /** Community type → matching communities under the rest of this request's
   *  filters, its own `type` filter lifted: the Category rows' counts. A type
   *  MISSING from this map (or the whole map, on a server that predates the
   *  facet) was not counted, which must never render as a `0`. */
  types?: Record<string, number>;
  /** The "All communities" row: every community under the rest of this
   *  request's filters with `type` lifted. A community has exactly one type,
   *  so this is a distinct total and equals the sum of `types`. */
  allTypes?: number;
}

export interface CommunitiesPage extends Paginated<CommunityCardDTO> {
  facets?: CommunityBrowseFacets;
}

export async function getCommunities(
  params: CommunitiesQuery = {},
): Promise<CommunitiesPage> {
  const query = new URLSearchParams();
  if (params.filter) query.set("filter", params.filter);
  if (params.type) query.set("type", params.type);
  if (params.access) query.set("access", params.access);
  if (params.page) query.set("page", String(params.page));
  if (params.q) query.set("q", params.q);
  if (params.sort) query.set("sort", params.sort);
  // One-way, so only the narrowing value is ever sent — `busy=false` would be
  // a request the API deliberately has no answer for.
  if (params.busy) query.set("busy", "true");
  if (params.tags?.length) query.set("tags", params.tags.join(","));
  if (params.kind) query.set("kind", params.kind);
  const qs = query.toString();
  const res = await apiGet<
    | CommunityCardDTO[]
    | (Paginated<CommunityCardDTO> & { facets?: CommunityBrowseFacets })
  >(`/communities${qs ? `?${qs}` : ""}`);
  // `toItemsPage` normalises the envelope (and a bare-array response) but only
  // knows the four page fields, so the facets are carried across by hand.
  return {
    ...toItemsPage(res),
    facets: Array.isArray(res) ? undefined : res?.facets,
  };
}

export const getCommunity = (slug: string) =>
  apiGet<CommunityDetailDTO>(`/communities/${slug}`);

export const getCommunityGateCard = (slug: string) =>
  apiGet<CommunityGateCardDTO>(`/communities/${slug}/gate`);

/** GET /communities/featured — the admin-chosen platform-wide featured
 *  community, or null when none is set. See `CommunitiesService.getFeatured`. */
export const getFeaturedCommunity = () =>
  apiGet<CommunityCardDTO | null>("/communities/featured");

/** GET /communities/suggested: up to 6 communities the caller's accepted
 *  connections have joined and the caller has not, ranked by how many of those
 *  connections are on each roster. Always an array: the endpoint returns `[]`
 *  (never null) when the caller has no connections, or when their connections
 *  are only in communities the caller already belongs to. See
 *  `CommunitiesService.suggestedCommunities`. */
export const getSuggestedCommunities = () =>
  apiGet<CommunityCardDTO[]>("/communities/suggested");

export const createCommunity = (dto: CreateCommunityDto) =>
  apiPost<CommunityDetailDTO>("/communities", dto);

/** GET /communities/:slug/subcommunities: the spaces under `slug` the viewer
 *  may see, as cards whose `myRole` is the viewer's effective role and whose
 *  `isMember` is the viewer's own roster row. */
export const getSubcommunities = (slug: string) =>
  apiGet<{ items: SubcommunityCardDTO[] }>(
    `/communities/${slug}/subcommunities`,
  );

/** POST /communities/:slug/subcommunities: found a space under `slug`. 409
 *  `SUBCOMMUNITIES_NOT_ALLOWED` when the parent may not host spaces, 400
 *  `SUBCOMMUNITY_TIER_TOO_OPEN` when the tier is more open than the parent's. */
export const createSubcommunity = (
  slug: string,
  body: CreateSubcommunityBody,
) => apiPost<CommunityDetailDTO>(`/communities/${slug}/subcommunities`, body);

export const updateCommunity = (slug: string, dto: UpdateCommunityDto) =>
  apiPatch<CommunityDetailDTO>(`/communities/${slug}`, dto);

/** POST /communities/:slug/archive — owner takes the community down. Idempotent;
 *  returns the (now archived) detail. */
export const archiveCommunity = (slug: string) =>
  apiPost<CommunityDetailDTO>(`/communities/${slug}/archive`, {});

/** POST /communities/:slug/unfreeze — an owner/mod lifts an auto-freeze once
 *  the reports are handled. Idempotent; returns the (now unfrozen) detail. */
export const unfreezeCommunity = (slug: string) =>
  apiPost<CommunityDetailDTO>(`/communities/${slug}/unfreeze`, {});

/** POST /communities/:slug/freeze — an owner/mod manually pauses a community
 *  ahead of a moderation review, symmetric to `unfreezeCommunity`. Idempotent;
 *  returns the (now frozen) detail. */
export const freezeCommunity = (slug: string) =>
  apiPost<CommunityDetailDTO>(`/communities/${slug}/freeze`, {});

/* Ownership moves by offer since PRD-514: see `communityOwnershipOffers.api.ts`. */

/** How severe the platform judged a report, derived server-side from its
 *  reason code (`reports/report-severity.ts`). Drives the queue badge and the
 *  SLA window behind `isOverdue`. */
export type CommunityReportSeverity = "emergency" | "high" | "medium" | "low";

/** The reported post or reply itself, resolved onto the report by the backend
 *  so a moderator reads what they are judging. Mirrors
 *  `CommunityReportContentDTO` in
 *  `queerpulse-backend/src/communities/community-report-response.ts`. `null`
 *  when the row the report points at no longer exists. */
export interface CommunityReportContentDTO {
  /** A top-level post, a reply under one, or one photograph in the album of a
   *  gathering this community hosts. */
  kind: "post" | "reply" | "event_photo";
  /** The reported row's own id (post id, reply id, or photo id). */
  id: string;
  /** The thread to open: the post itself, or a reply's parent post. Absent on
   *  an `event_photo`, which lives in an album and has no thread at all, so
   *  the "open the thread" affordance simply does not render. */
  postId?: string;
  /** Plain text, whitespace-collapsed, cut server-side. Carries no ellipsis;
   *  `isExcerptTruncated` is what says there is more. */
  excerpt: string;
  isExcerptTruncated: boolean;
  /** When the content was written, distinct from when it was reported. */
  authoredAt: string;
  author: MemberRefDTO | null;
  /** Already tombstoned by its author or a moderator. */
  isDeleted: boolean;
  /** Moderation-hidden: members cannot see it right now. */
  isHidden: boolean;
  /** Moderation-removed: everyone sees a tombstone. */
  isRemoved: boolean;
}

/** One open report on this community's own posts/replies (`GET
 *  /communities/:slug/reports`, owner/mod-only). Mirrors
 *  `CommunityReportDTO` in
 *  `queerpulse-backend/src/communities/community-report-response.ts` exactly.
 *  A community moderator already reads hidden content in their own community,
 *  so the reported body travels with the report. See
 *  `communityReportToModReport`. */
export interface CommunityReportDTO {
  id: string;
  subjectType: "post" | "reply" | "event_photo";
  subjectId: string;
  reasonCode: ReasonCode;
  severity: CommunityReportSeverity;
  status: "open" | "resolved" | "escalated";
  createdAt: string;
  slaDueAt: string;
  /** The SLA window closed while the report is still open. Derived server-side
   *  so every row on a page agrees about the clock. */
  isOverdue: boolean;
  acknowledgement: string;
  content: CommunityReportContentDTO | null;
}

/** GET /communities/:slug/reports — open reports whose subject is a post or
 *  reply in this community, or a photograph in one of its gatherings' albums
 *  (owner/mod only). */
export const getCommunityReports = (slug: string) =>
  apiGet<CommunityReportDTO[]>(`/communities/${slug}/reports`);

/** What a community owner/mod may do to a report on their own community's post
 *  or reply, without holding a platform Moderator/Admin role. The server's
 *  carve-out (`ModerationService.COMMUNITY_MOD_ACTIONS`) accepts exactly these
 *  three; everything else is an account-level consequence and stays with
 *  trained staff. */
export type CommunityModAction = "dismiss" | "remove_content" | "escalate";

export interface CommunityModActionInput {
  action: CommunityModAction;
  reasonCode: ReasonCode;
  /** The moderator's own words. Recorded on the report and in the audit trail,
   *  so "why this came down" survives the moderator who decided it. */
  note: string;
}

/**
 * PATCH /mod/reports/:id — act on a report from a community's own reports
 * queue. The same endpoint the admin queue uses; the server decides what a
 * community owner/mod is allowed to send.
 *
 * TS-08: `remove_content` is what a takedown is now filed as. The console used
 * to delete the post through the community endpoint and then close the report
 * with `action: "dismiss", reasonCode: "other", note: ""`, so the audit log,
 * the resolution block and the admin badge all read "Dismissed" for the most
 * common community action there is, and no `content_moderation` row was ever
 * written. Anyone auditing a community read "dismissed" over and over and
 * concluded its moderators did nothing. Sending the real action means the
 * takedown and the report close commit in one transaction server-side, so the
 * separate delete call is gone.
 *
 * TS-07: `escalate` is how a community moderator hands an outing or doxxing
 * report to trained staff. The server refuses to let them settle one.
 */
export const actOnCommunityReport = (
  id: string,
  body: CommunityModActionInput,
) => apiPatch<{ id: string; status: string }>(`/mod/reports/${id}`, body);

/** PATCH /mod/reports/:id — plain dismiss, the "no rule was broken" answer.
 *  Thin wrapper over `actOnCommunityReport` so the two paths cannot drift. */
export const dismissReport = (id: string) =>
  actOnCommunityReport(id, {
    action: "dismiss",
    reasonCode: "other",
    note: "",
  });

export async function getCommunityPosts(slug: string, page?: number) {
  const q = new URLSearchParams();
  if (page) q.set("page", String(page));
  const qs = q.toString();
  const res = await apiGet<CommunityPostDTO[] | Paginated<CommunityPostDTO>>(
    `/communities/${slug}/posts${qs ? `?${qs}` : ""}`,
  );
  return toItemsPage(res);
}

/** GET /communities/:slug/posts/:id — one post, for its permalink page.
 *  404s under exactly the conditions the timeline withholds the same row: a
 *  private community the viewer is not in, a blocked/muted author, or a
 *  moderator-hidden post read by a non-staff viewer. */
export const getCommunityPost = (slug: string, postId: string) =>
  apiGet<CommunityPostDTO>(`/communities/${slug}/posts/${postId}`);

export const createPost = (slug: string, dto: CreatePostDto) =>
  apiPost<CommunityPostDTO>(`/communities/${slug}/posts`, dto);

export const updatePost = (slug: string, id: string, dto: UpdatePostDto) =>
  apiPatch<CommunityPostDTO>(`/communities/${slug}/posts/${id}`, dto);

export const reactToPost = (slug: string, id: string, key: ReactionKey) =>
  apiPost<CommunityPostDTO>(`/communities/${slug}/posts/${id}/reactions`, {
    key,
  });

export const unreactToPost = (slug: string, id: string, key: ReactionKey) =>
  apiDelete<CommunityPostDTO>(
    `/communities/${slug}/posts/${id}/reactions/${key}`,
  );

export const replyToPost = (slug: string, id: string, text: string) =>
  apiPost<CommunityReplyDTO>(`/communities/${slug}/posts/${id}/replies`, {
    text,
  });

/** GET /communities/:slug/posts/:id/replies?page= — every reply beyond the
 *  post's bounded preview, oldest-first. `page=1` is deliberately the SAME
 *  window the preview already embeds (same page size, same order), so a
 *  "load more" click starts at `page=2` — see `useCommunityReplies`. */
export async function getPostReplies(
  slug: string,
  postId: string,
  page: number,
) {
  const res = await apiGet<CommunityReplyDTO[] | Paginated<CommunityReplyDTO>>(
    `/communities/${slug}/posts/${postId}/replies?page=${page}`,
  );
  return toItemsPage(res);
}

/**
 * Optional body of the two community content deletes (PRD-147), mirroring the
 * backend's `RemoveCommunityPostDto`.
 *
 * It travels only when a MODERATOR takes down somebody else's post or reply.
 * An author clearing their own words sends nothing at all: nothing is written
 * to the governance log and nobody is notified, because the only person who
 * could be told is the one who did it.
 *
 * Every field is optional and the whole body may be absent. A takedown blocked
 * on a form is a takedown that does not happen when it needs to; what changed
 * is that the reason now has somewhere to go.
 */
export interface CommunityTakedownInput {
  /** The moderator's explanation, WRITTEN FOR THE AUTHOR TO READ. It reaches
   *  them verbatim in their notification, which is the only channel that
   *  carries it: QueerPulse sends no email and there is no way to message a
   *  community's moderators. Max 500 characters, the server's own ceiling. */
  reason?: string;
  /** Which of the community's house rules the takedown rests on, 0-based into
   *  its current `rules`. The server snapshots the version and the wording
   *  alongside the index, so the citation survives a later rewrite. */
  ruleIndex?: number;
  /** MODERATOR-ONLY working note. It stops at the community's governance log,
   *  which is owner/co-owner/mod only, and appears in no member-facing
   *  payload. Max 1000 characters, the server's own ceiling. */
  internalNote?: string;
}

/** DELETE /communities/:slug/posts/:id — soft tombstone (author or owner/mod).
 *  `takedown` is sent only by a moderator acting on somebody else's post; an
 *  author's own delete passes nothing, which is what keeps it unlogged and
 *  silent. See `CommunityTakedownInput`. */
export const deleteCommunityPost = (
  slug: string,
  id: string,
  takedown?: CommunityTakedownInput,
) => apiDelete<CommunityPostDTO>(`/communities/${slug}/posts/${id}`, takedown);

/** POST /communities/:slug/posts/:id/restore — clear the tombstone. */
export const restoreCommunityPost = (slug: string, id: string) =>
  apiPost<CommunityPostDTO>(`/communities/${slug}/posts/${id}/restore`);

/** GET /communities/:slug/posts/:id/history — post-body revisions. */
export const getCommunityPostHistory = (slug: string, id: string) =>
  apiGet<CommunityPostHistoryResponse>(
    `/communities/${slug}/posts/${id}/history`,
  );

/** PATCH /communities/:slug/posts/:id/replies/:replyId — author edits a reply. */
export const editCommunityReply = (
  slug: string,
  postId: string,
  replyId: string,
  text: string,
) =>
  apiPatch<CommunityReplyDTO>(
    `/communities/${slug}/posts/${postId}/replies/${replyId}`,
    { text },
  );

/** DELETE /communities/:slug/posts/:id/replies/:replyId — soft tombstone.
 *  Takes the same optional moderator body as the post delete above: being
 *  silenced mid-conversation with no word about why is the same injury. */
export const deleteCommunityReply = (
  slug: string,
  postId: string,
  replyId: string,
  takedown?: CommunityTakedownInput,
) =>
  apiDelete<CommunityReplyDTO>(
    `/communities/${slug}/posts/${postId}/replies/${replyId}`,
    takedown,
  );

/** POST /communities/:slug/posts/:id/replies/:replyId/restore — clear tombstone. */
export const restoreCommunityReply = (
  slug: string,
  postId: string,
  replyId: string,
) =>
  apiPost<CommunityReplyDTO>(
    `/communities/${slug}/posts/${postId}/replies/${replyId}/restore`,
  );

/** GET /communities/:slug/posts/:id/replies/:replyId/history — reply revisions. */
export const getCommunityReplyHistory = (
  slug: string,
  postId: string,
  replyId: string,
) =>
  apiGet<CommunityReplyHistoryResponse>(
    `/communities/${slug}/posts/${postId}/replies/${replyId}/history`,
  );

export async function getRoster(slug: string, page?: number) {
  const q = new URLSearchParams();
  if (page) q.set("page", String(page));
  const qs = q.toString();
  const res = await apiGet<RosterEntryDTO[] | Paginated<RosterEntryDTO>>(
    `/communities/${slug}/roster${qs ? `?${qs}` : ""}`,
  );
  return toItemsPage(res);
}

export const joinCommunity = (slug: string, note?: string) =>
  apiPost<JoinResultDTO>(`/communities/${slug}/join`, note ? { note } : {});

/**
 * One page of a community's pending join-request queue, oldest first.
 *
 * The reviewer-side surfaces read this through
 * `communityJoin.api.ts#getJoinRequestsForReview`, which carries the extra
 * applicant-context fields. This narrower call is kept for the plain
 * `CommunityJoinRequestDTO` shape, and is paginated for the same reason (ENG-41:
 * the route used to answer with a flat array silently capped at 200 rows, which
 * hid the newest arrivals). `toItemsPage` also absorbs the old array shape, the
 * same way `getRoster` above does.
 */
export async function getJoinRequests(slug: string, page?: number) {
  const searchParams = new URLSearchParams();
  if (page) searchParams.set("page", String(page));
  const querySuffix = searchParams.toString();
  const response = await apiGet<
    CommunityJoinRequestDTO[] | Paginated<CommunityJoinRequestDTO>
  >(
    `/communities/${slug}/join-requests${querySuffix ? `?${querySuffix}` : ""}`,
  );
  return toItemsPage(response);
}

export const reviewJoinRequest = (
  slug: string,
  id: string,
  action: "approve" | "decline",
) =>
  apiPatch<CommunityJoinRequestDTO>(
    `/communities/${slug}/join-requests/${id}`,
    { action },
  );

/**
 * What a removal actually did (PRD-25).
 *
 * `DELETE /communities/:slug/members/:memberSlug` used to answer a bare 204,
 * which was honest while a removal had one possible outcome. Asking to bar
 * someone's return now lands in three different places: the bar is waiting on
 * a second owner, co-owner or moderator; it stands at the fallback term
 * because this community has nobody else who could sign one; or it is an
 * ordinary timed bar. A moderator who is told nothing believes they got the
 * one they asked for, and in two of those three cases they did not.
 */
export interface CommunityRemovalOutcomeDTO {
  /** Always true when this response is returned at all: the removal itself
   *  never waits on anybody. */
  isRemoved: true;
  /** False for a removal that leaves the door open, and for every self-leave. */
  hasBarredReturn: boolean;
  /** ISO instant the bar ends by itself. Null when there is no bar, or when
   *  the bar already on file was permanent. */
  barExpiresAt: string | null;
  /** True when a permanent bar was asked for and is now waiting on a second
   *  owner, co-owner or moderator. */
  isPendingRatification: boolean;
  /** That hold, so the caller can link straight to the queue. */
  ratificationId: string | null;
  /** ISO instant the hold lapses if nobody signs. */
  ratificationExpiresAt: string | null;
  /** True when a permanent bar was asked for and this community has nobody
   *  else who could sign it, so the bar stands at the fallback term. */
  hasNoSecondSignatory: boolean;
  /** One server-owned sentence saying what happened. Shown as-is, so the
   *  three-way outcome is never reconstructed client-side from booleans. */
  message: string;
}

export const removeMember = (slug: string, memberSlug: string) =>
  apiDelete<CommunityRemovalOutcomeDTO>(
    `/communities/${slug}/members/${memberSlug}`,
  );

/**
 * The roles the roster route may assign, mirroring the backend's
 * `UpdateMemberRoleDto`. `owner` is deliberately absent: ownership belongs to
 * the community (`Community.ownerId`) and moves only when a member accepts an
 * ownership offer (PRD-514). `co_owner` carries owner-level powers, so the
 * server accepts it only from the owner.
 */
export type AssignableRole = "member" | "mod" | "co_owner";

/** PATCH /communities/:slug/members/:memberSlug — set a member's roster role
 *  (member, mod, or co-owner). The server is the authority on who may assign
 *  which: granting or revoking `co_owner` is the owner's alone. */
export const setMemberRole = (
  slug: string,
  memberSlug: string,
  role: AssignableRole,
) =>
  apiPatch<{ slug: string; memberSlug: string; role: AssignableRole }>(
    `/communities/${slug}/members/${memberSlug}`,
    { role },
  );

/** GET /me/communities — every community the viewer belongs to. Deliberately a
 *  bare array, not paginated: it's the whole membership map in one call, which
 *  is the only way to get it (filtering paginated community pages can only ever
 *  reconstruct the subset of pages already fetched). */
export const getMyCommunities = () =>
  apiGet<MyCommunityDTO[]>("/me/communities");

// ── Community pulse (upcoming events / recent threads / open opportunities) ──
// Lean, hand-picked subsets of each feature module's own response shape
// (`EventSummary`/`ForumThreadResponse`/`OpportunityCardDTO` on the backend) —
// only the fields this compact surface renders, the same "richly type only
// what's rendered" approach the rest of this file follows.

export interface CommunityPulseEventDTO {
  slug: string;
  title: string;
  startAt: string;
  venue: string | null;
  isOnline: boolean;
  /** `null` when the host turned "Show attendee count" off and the viewer is
   *  not the host. Render no figure for it. */
  goingCount: number | null;
  /** `lead` when this community runs the gathering, `guest` when it accepted
   *  an invite to host another community's. Absent from an older server. */
  hostedAs?: "lead" | "guest";
  /** The lead community on a `guest` row, null when it is withheld from
   *  this viewer. */
  leadCommunity?: { slug: string; name: string } | null;
}

export interface CommunityPulseAuthorDTO {
  handle: string;
  displayName: string;
  avatarUrl: string | null;
  /** The inactive member's stand-in: empty name and handle, label at render. */
  isInactiveMember?: true;
}

export interface CommunityPulseThreadDTO {
  id: string;
  slug: string;
  title: string;
  author: CommunityPulseAuthorDTO;
  replyCount: number;
}

export interface CommunityPulseOpportunityDTO {
  slug: string;
  org: string;
  role: string;
}

export interface CommunityPulseDTO {
  upcomingEvents: CommunityPulseEventDTO[];
  recentThreads: CommunityPulseThreadDTO[];
  openOpportunities: CommunityPulseOpportunityDTO[];
}

/** GET /communities/:slug/pulse — the community's own upcoming events, recent
 *  discussion threads, and open volunteer opportunities (any roster member). */
export const getCommunityPulse = (slug: string) =>
  apiGet<CommunityPulseDTO>(`/communities/${slug}/pulse`);

/** `GET /communities/:slug/insights` response — plain aggregate counts
 *  (owner/mod only). */
export interface CommunityInsightsDTO {
  memberCount: number;
  newMembersThisWeek: number;
  newMembersThisMonth: number;
  postCount: number;
  postsThisWeek: number;
  activeMemberCount7d: number;
}

/** GET /communities/:slug/insights — aggregate membership/post-volume stats,
 *  owner/mod only (403 for anyone else on the roster). */
export const getCommunityInsights = (slug: string) =>
  apiGet<CommunityInsightsDTO>(`/communities/${slug}/insights`);

// ── Similar communities / curated-tag requests ────────────────────────────

/** GET /communities/:slug/related — up to 4 communities ranked by shared
 *  curated-tag overlap with this one (any viewer). Response items are plain
 *  `CommunityCardDTO`s — map through `cardDtoToCommunity` like every other
 *  card list in this file. */
export const getRelatedCommunities = (slug: string) =>
  apiGet<CommunityCardDTO[]>(`/communities/${slug}/related`);

export interface SuggestCommunityTagDto {
  /** The tag the owner/mod wants — capped at 60 chars client-side
   *  (`SuggestCommunityTagModal`), mirrors the backend's own cap. */
  label: string;
  note?: string;
}

/** POST /communities/:slug/tag-requests — owner/mod suggests a curated tag
 *  that doesn't exist yet in `COMMUNITY_TAGS`. Fire-and-forget from the
 *  submitter's side (mirrors `useSuggestEdit`'s directory equivalent): an
 *  admin reviews and resolves it later on the
 *  `AdminCommunityTagRequestsPage` review queue
 *  (`admin/api/communityTagRequests.api.ts`), which owns the richer DTO — the
 *  response here isn't rendered anywhere, so it stays untyped. */
export const suggestCommunityTag = (
  slug: string,
  dto: SuggestCommunityTagDto,
) => apiPost<void>(`/communities/${slug}/tag-requests`, dto);
