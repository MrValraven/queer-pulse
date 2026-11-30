import {
  apiGet,
  apiPost,
  apiPatch,
  apiPut,
  apiDelete,
} from "../../../shared/api/client";
import { validateProfile } from "../../../shared/api/validation";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { VouchRelationship } from "../vouchMember.data";
import type { DirectoryFacetCounts } from "../memberDirectoryFilter.data";
import type { CommunityType } from "../../homepage/data/types";
import type { CommunityKind } from "../../communities/api/communities.api";
import type { RespondsWithin } from "./nowInsights.api";
export type Visibility = "open" | "network" | "private";

/** One "open to" entry on the wire: a shared preset id, or the member's words. */
export type OpenToEntryDTO =
  { kind: "preset"; id: string } | { kind: "custom"; label: string };

/** Why a related member is close to the PROFILE OWNER, as a token plus at
 *  most one name. The sentence is built on the client (see
 *  `relatedCloseness.ts`), and the kinds mirror the backend's
 *  `related-closeness.ts`. An unknown `kind` renders no chip. */
export interface RelatedClosenessDTO {
  kind: string;
  value?: string | null;
}

export interface MemberCardDTO {
  slug: string;
  firstName: string;
  lastName: string;
  pronouns?: string;
  /** Phonetic spelling of the member's name, read aloud via SpeechSynthesis
   *  on the profile hero. Ungated, same as `pronouns`. */
  pronunciation?: string;
  tagline?: string;
  avatarUrl?: string | null;
  /** Saved focal point and zoom for the tall portrait of `avatarUrl`. Present
   *  only beside a photo the viewer may see, so a hidden photo carries none. */
  photoFraming?: PhotoFraming | null;
  tags?: string[];
  vouchCount: number;
  /** The member's profile tier. Owner-only on a list card (backend
   *  `ProfileCard.visibility`, ENG-444): a directory page carrying it would be
   *  a list of who went private. The single-profile read always carries it,
   *  see `ProfileDTO.visibility`. */
  visibility?: Visibility;
  openTo?: OpenToEntryDTO[];
  /** Neighbourhood / area shown as the profile's "hood". */
  location?: string;
  /** Neighbourhood matched out of `location` against the curated list — see
   *  the directory's `hoods` filter. `""`/absent when unset or unmatched. */
  hood?: string | null;
  /** Broad professional field(s) — drives the "What they do" filter. */
  discipline?: string[];
  /** Specific job(s) within `discipline` — drives the "Profession" filter. */
  profession?: string[];
  languages?: string[];
  /** Directory identity facets this member has published — powers the
   *  filter's per-option count badges. Not the identities themselves. */
  identityFacets?: string[];
  /** Years on QueerPulse, floor-rounded from `joinedAt`. */
  years?: number;
  /** Coarse "recently active" band: `"thisMonth"`, `"last3Months"`,
   *  `"dormant"`, or `null`. NEVER a timestamp: the backend stores a month and
   *  ships a bucket. `null` covers both "opted out" and "nothing recorded" and
   *  the UI must render both as nothing at all. */
  activityBand?: string | null;
  /** Member-controlled visibility toggles (backend `ProfileCard.photoVisible`).
   *  OWNER-ONLY (ENG-444): present only when the viewer is this member, absent
   *  on every other card and profile, so no response lists who hid what. The
   *  content they govern arrives already gated (a hidden photo is a null
   *  `avatarUrl`), so a non-owner view needs no flag to render it. */
  photoVisible?: boolean;
  /** Owner-only, same as `photoVisible`: gates `location`/`hood`, which reach
   *  a non-owner already emptied. */
  hoodVisible?: boolean;
  /** Owner-only, same as `photoVisible`: gates the vouchers list. A non-owner
   *  reads a hidden roster off `ProfileDTO.mutualVoucherCount === null` (see
   *  `profileToMember`). */
  vouchersVisible?: boolean;
}

/** A "People close by" card. Two fields a plain member card has no use for:
 *  `closeness` (the chip) and a `location` the backend gates per viewer
 *  exactly as it gates a directory card's. */
export interface RelatedMemberCardDTO extends MemberCardDTO {
  closeness?: RelatedClosenessDTO | null;
}

export interface MembersPage {
  items: MemberCardDTO[];
  total: number;
  page: number;
  pageSize: number;
  /** Per-option availability counts for the directory sidebar's filter groups,
   *  each counted with its own group's filter lifted — see
   *  `DirectoryFacetCounts`. Optional because the offset-paginated caller
   *  (global search) has no filter sidebar and the backend skips the work; a
   *  backend older than this build simply omits it and no badges render. */
  facets?: DirectoryFacetCounts;
}

export interface SocialLinkDTO {
  platform: string;
  urlOrHandle: string;
}
/** A work item's link, wire-shaped exactly like the backend's `WorkLinkDto`
 *  (see `replace-work.dto.ts`): `entity`/`slug` only apply to `kind: "ref"`,
 *  `href` only to `kind: "external"`. Kept looser than the domain `WorkLink`
 *  union (generic `string` fields, not narrowed to `WorkRefEntity`) so the
 *  adapter can defensively drop an entry this build doesn't recognise instead
 *  of crashing — see `toWorkLinks`. */
export interface WorkLinkDTO {
  kind: "ref" | "external";
  entity?: string;
  slug?: string;
  href?: string;
}
export interface WorkItemDTO {
  category: string;
  title: string;
  year: string;
  imageUrl?: string;
  /** Where the card points: 0–2 entries, each a platform ref or an
   *  off-platform URL. Matches `WorkView.links` / `WorkItemDto.links`
   *  server-side (`@ArrayMaxSize(2)`). Absent/empty when the item is
   *  unlinked. */
  links?: WorkLinkDTO[];
}

/** A member who responded to a board post. `avatarUrl` is already gated by the
 *  responder's own `photoVisible` server-side, so a null here means initials. */
export interface BoardResponderDTO {
  slug: string;
  first: string;
  /** Ungated (see `ProfileDTO.lastName`) — absent/null only when the member
   *  never set one, not because of any visibility toggle. */
  last?: string | null;
  initials: string;
  tint: string;
  avatarUrl: string | null;
}

/** A barter-board post by the member ("On the board"). The lifecycle fields
 *  (`status`/`closedNote`/`closedAt`/`expiresAt`/`createdAt`) are read-only —
 *  present on every item the GET profile response returns (see backend
 *  `BoardView`), but never sent back on the PUT /profiles/me/board replace
 *  (see `boardToDto`, which forwards `kind`/`title`/`slug`/`tags`) or accepted
 *  by the backend's `ReplaceBoardDto`. `status` only changes via the
 *  dedicated `PATCH /profiles/me/board/:slug/close`. */
export interface BoardItemDTO {
  kind: "looking" | "offering";
  title: string;
  /** Slug of the linked board post — anchors to #<slug> on the barter board. */
  slug: string;
  status?: "open" | "closed";
  closedNote?: string | null;
  closedAt?: string | null;
  expiresAt?: string;
  createdAt?: string;
  /** Curated tags driving reciprocal matching. Round-tripped on the PUT. */
  tags?: string[];
  /** Read-only. How many times the owner has renewed this post. */
  renewCount?: number;
  /** Read-only. Offers to help, and board-scoped hellos. */
  responseCount?: number;
  helloCount?: number;
  /** Read-only. The first few responders; `responseCount` drives the overflow. */
  responders?: BoardResponderDTO[];
}

/** A skill or service the member offers ("Skills & offerings"). */
export interface SkillItemDTO {
  name: string;
  /** Short meta line, e.g. "Available · React, TypeScript, Node" or "Trade · backend". */
  meta: string;
}

/** A group / circle / collective the member belongs to ("Groups & circles"). */
export interface GroupItemDTO {
  name: string;
  /** The member's role in the group, e.g. "Member", "Host", "Co-founder". */
  role: string;
}

/** A community the member has chosen to feature on their profile, resolved for
 *  display ("Communities"). */
export interface FeaturedCommunityRefDTO {
  slug: string;
  name: string;
  tagline: string;
  /** Absent from an older backend, which reads as a community. */
  kind?: CommunityKind;
  type: CommunityType;
  typeLabel: string;
  countLabel: string;
  role: "owner" | "mod" | "member";
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`, `communities/communityTags.data.ts`)
   *  — the profile's community card renders these as pills. */
  tags?: string[];
  /** Resolved cover-image URL, or null when the community has no cover — the
   *  card's letterhead ground. Same field the discover card DTO carries. */
  coverImageUrl?: string | null;
  /** The community's live roster activity this week. */
  activeThisWeek?: number;
}

export type ShapingKind = "film" | "book" | "song" | "moment";
/** A formative film/book/song/moment ("What shaped me"). */
export interface ShapingItemDTO {
  kind: ShapingKind;
  title: string;
  note: string;
}

/** Semantic activity type; the frontend maps each to an icon. */
export type ActivityKind =
  | "post"
  | "event"
  | "message"
  | "reading"
  | "edit"
  | "photo"
  | "music"
  /** Joined a public community. */
  | "community"
  /** Published a persona. */
  | "persona";
/** What the member did, sent beside `subject` so the frontend phrases the
 *  verb per language ("RSVP'd to", "Confirmou presença em"). */
export type ActivityAction =
  "rsvp" | "thread" | "communityPost" | "join" | "persona";
/** A recent public action, linking to where it happened ("Recent activity"). */
export interface ActivityItemDTO {
  kind: ActivityKind;
  /** The whole sentence, in English. What renders when `action` is absent. */
  title: string;
  sub?: string | null;
  /** When it happened (ISO). Absent on rows written before it was sent. */
  occurredAt?: string | null;
  /** Absent or null on older rows; the row then renders `title` whole. */
  action?: ActivityAction | null;
  /** The name part of `title` ("Bi Mosaic", a persona's title). */
  subject?: string | null;
  /** Path the activity links to, or `null` when it has none.
   *
   *  The backend stores a link only for a subject that is already public to
   *  the reader, and re-verifies that on every read. Rows written before links
   *  were stored are all `null`, so this must always be treated as optional. */
  to?: string | null;
}

export interface ProfileDTO extends MemberCardDTO {
  /** The profile tier, sent to EVERY viewer of a single profile (backend
   *  `FullProfileResponse.visibility`): the hero prints it and the limited
   *  note picks its words by it. Only list cards withhold it. */
  visibility: Visibility;
  /** How many of the viewer's own accepted connections vouched for this member
   *  (backend `FullProfileResponse.mutualVoucherCount`).
   *
   *  `null` is "no answer": the viewer is this member, or this member hid their
   *  voucher roster, in which case the count would be a partial roster. `0`
   *  always means the real answer is zero. Optional here defensively, so a
   *  backend older than this build does not crash the profile. */
  mutualVoucherCount?: number | null;
  bio?: string;
  /** Portuguese translation of `bio`. Ungated, same as `bio`. */
  bioPt?: string;
  openTo?: OpenToEntryDTO[];
  /** Private Interests preferences — not shown on the profile (Settings → Interests). */
  identities?: string[];
  lookingFor?: string[];
  /** Whether `lookingFor` is shown on the profile to other viewers.
   *  Owner-only; absent for other viewers (ENG-444). `profileToMember`
   *  derives a visitor's value from a non-empty `lookingFor`. */
  lookingForPublic?: boolean;
  /** Whether the member's trust network (vouchers/vouched-for) is hidden
   *  from other members. Admins can still see it for safety. */
  privateNetwork?: boolean;
  /** Whether the member has opted in to being featured on the admin-curated
   *  homepage. Only surfaced to the profile owner. */
  featuredConsent?: boolean;
  socials?: SocialLinkDTO[];
  work?: WorkItemDTO[];
  /** Whether the member is identity-verified (drives the "Verified member" badge). */
  verified?: boolean;
  /** ISO 8601 timestamp the member joined; the frontend formats it to a year. */
  joinedAt?: string;
  /** Free-text "what I'm in the middle of" status ("Now"). */
  now?: string;
  /** What the member is explicitly not here for, shown alongside `now`.
   *  Ungated, same as `now`. */
  notHereFor?: string;
  /** How fast this member answers hellos, or absent when too few to say. */
  respondsWithin?: RespondsWithin | null;
  /** Barter-board posts by this member ("On the board"). */
  board?: BoardItemDTO[];
  /** Skills/services offered on the barter board ("Skills & offerings"). */
  skills?: SkillItemDTO[];
  /** Groups, circles and collectives the member belongs to ("Groups & circles"). */
  groups?: GroupItemDTO[];
  /** Formative films/books/songs/moments ("What shaped me"). */
  shapings?: ShapingItemDTO[];
  /** Recent public activity across the platform ("Recent activity"). */
  activity?: ActivityItemDTO[];
  /** Related members ("People close by") — nearby in craft or neighbourhood. */
  related?: RelatedMemberCardDTO[];
  /** Communities the member has chosen to feature on their profile, resolved
   *  for display ("Communities"). */
  featuredCommunities?: FeaturedCommunityRefDTO[];
  /** True when the viewer only gets the limited card (network/private). */
  limited: boolean;
  /** ISO 8601 timestamp until which the member has self-hidden their profile,
   *  or `null` when not hidden. Owner-only — never sent to non-owner viewers
   *  (see backend `FullProfileResponse`'s `isOwner` conditional spread). */
  hiddenUntil?: string | null;
  /** Whether this member's own Ambassador tag is visible to others (roster,
   *  directory filter, invitee welcome line): the "Who sees what" sheet's
   *  ambassador-only toggle. Optional here defensively (a backend older than
   *  this build omits it), in which case it means visible (`true`). */
  isAmbassadorTagVisible?: boolean;
  /** This member's own active ambassador standing. Owner-only: `undefined`/
   *  `null` on any non-owner viewer's fetch and for a member who currently
   *  isn't an ambassador. */
  ambassador?: { since: string; focusArea: string } | null;
}

export interface VoucherDTO {
  slug: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string | null;
  note?: string;
  createdAt: string;
  /**
   * When true, this voucher vouched anonymously and the backend has shielded
   * their identity: `slug`/`firstName`/`lastName`/`avatarUrl` are empty. Render
   * an un-linked "Anonymous" face, never a link to `/members/`.
   */
  anonymous?: boolean;
}
export interface VouchersResponse {
  count: number;
  vouchers: VoucherDTO[];
}

/**
 * `tags` and `identities` are two different filters over two different columns
 * and must never be conflated — the directory's identity filter used to send its
 * selections as `tags`, which matched `profiles.tags` (skills: 'Illustration',
 * 'NestJS') and so returned zero members for every identity, always.
 *
 * - `tags` — skills/craft words, matched against `profiles.tags`.
 * - `identities` — directory identity facet ids (`lesbian`, `transNonBinary`, …),
 *   matched against each member's OPT-IN published set. Members who have not
 *   published an identity are not findable by it; the private list is never
 *   searched.
 */
export function getMembers(
  params: {
    query?: string;
    /** Field ids whose label matches the search term. Widens `query` (a
     *  member matches the text OR works in one of these), and is unrelated to
     *  the `disciplines` filter, which narrows. */
    searchDisciplines?: string[];
    /** Profession ids whose label matches the search term; widens `query`
     *  the same way `searchDisciplines` does. */
    searchProfessions?: string[];
    tags?: string[];
    identities?: string[];
    openTo?: string[];
    hoods?: string[];
    disciplines?: string[];
    professions?: string[];
    languages?: string[];
    /** The directory's "Ambassadors" switch → `?ambassador=1`. */
    ambassador?: boolean;
    /** Selected ambassador focus-area keys → `?focus=<csv>`. The backend
     *  ignores this without `ambassador` also set (Task B6). */
    focus?: string[];
    /** Server-side sort order; one of the `MemberSort` wire tokens
     *  (`recentlyJoined` | `recentlyActive` | `closestMutuals` | `aToZ` |
     *  `mostVouched`). */
    sort?: string;
    page?: number;
  } = {},
) {
  const q = new URLSearchParams();
  if (params.query) q.set("query", params.query);
  if (params.searchDisciplines?.length)
    q.set("searchDisciplines", params.searchDisciplines.join(","));
  if (params.searchProfessions?.length)
    q.set("searchProfessions", params.searchProfessions.join(","));
  if (params.tags?.length) q.set("tags", params.tags.join(","));
  if (params.identities?.length)
    q.set("identities", params.identities.join(","));
  if (params.openTo?.length) q.set("openTo", params.openTo.join(","));
  if (params.hoods?.length) q.set("hoods", params.hoods.join(","));
  if (params.disciplines?.length)
    q.set("disciplines", params.disciplines.join(","));
  if (params.professions?.length)
    q.set("professions", params.professions.join(","));
  if (params.languages?.length) q.set("languages", params.languages.join(","));
  if (params.ambassador) q.set("ambassador", "1");
  if (params.ambassador && params.focus?.length)
    q.set("focus", params.focus.join(","));
  if (params.sort) q.set("sort", params.sort);
  if (params.page) q.set("page", String(params.page));
  const qs = q.toString();
  return apiGet<MembersPage>(`/members${qs ? `?${qs}` : ""}`);
}

/** GET /profiles/:slug — accepts an `AbortSignal` (react-query forwards its
 *  `queryFn` signal here) so navigating away from a member profile mid-fetch
 *  cancels the underlying request instead of letting it run to completion. */
export const getProfile = (slug: string, signal?: AbortSignal) =>
  apiGet<ProfileDTO>(`/profiles/${slug}`, undefined, validateProfile, signal);

/** Fields the current member can edit on their own profile (PATCH /profiles/me). */
export interface UpdateProfileDTO {
  firstName?: string;
  lastName?: string;
  pronouns?: string;
  tagline?: string;
  bio?: string;
  /** Portuguese translation of `bio`. */
  bioPt?: string;
  location?: string;
  /** Storage key from an avatar upload, or `null`/`""` to clear it back to the
   *  Google OAuth fallback. */
  avatarUrl?: string | null;
  visibility?: Visibility;
  /** Free-text "what I'm in the middle of" status ("Now"); "" clears it. */
  now?: string;
  /** What the member is explicitly not here for, shown alongside `now`. */
  notHereFor?: string;
  /** Phonetic spelling of the member's name. */
  pronunciation?: string;
  openTo?: OpenToEntryDTO[];
  /** Private Interests preferences — not shown on the profile (Settings → Interests). */
  identities?: string[];
  lookingFor?: string[];
  lookingForPublic?: boolean;
  /** Whether the member's trust network (vouchers/vouched-for) is hidden
   *  from other members. Admins can still see it for safety. */
  privateNetwork?: boolean;
  /** Whether the member has opted in to being featured on the admin-curated
   *  homepage. Only meaningful when `visibility` is `"open"`. */
  featuredConsent?: boolean;
  tags?: string[];
  /** Broad professional field(s) — see `DISCIPLINES` in
   *  memberDirectoryFilter.data.ts. Implies its matching `profession`'s
   *  parent field is included too; the backend reconciles either way. */
  discipline?: string[];
  profession?: string[];
  languages?: string[];
  /** Ordered slugs of the communities the member has chosen to feature on
   *  their profile. */
  featuredCommunities?: string[];
  /** Member-controlled visibility toggle (backend `ProfileCard.photoVisible`) —
   *  see the read-side doc on `MemberCardDTO.photoVisible`. First wired up by
   *  the "Who sees what" sheet's instant-save field toggles. */
  photoVisible?: boolean;
  /** Member-controlled visibility toggle (backend `ProfileCard.hoodVisible`). */
  hoodVisible?: boolean;
  /** Member-controlled visibility toggle (backend `ProfileCard.vouchersVisible`). */
  vouchersVisible?: boolean;
  /** Member-controlled visibility toggle for their own Ambassador tag. See
   *  the read-side doc on `ProfileDTO.isAmbassadorTagVisible`. Only meaningful
   *  while the member is an active ambassador; harmless otherwise. */
  isAmbassadorTagVisible?: boolean;
  /** ISO 8601 timestamp until which the member has self-hidden their profile,
   *  or `null` to unhide. The profile rail's "Hide me for 24h" / "Bring me
   *  back" instant-save toggle. */
  hiddenUntil?: string | null;
}

/** Persist edits to the logged-in member's profile. Returns the saved profile. */
export const updateProfile = (dto: UpdateProfileDTO) =>
  apiPatch<ProfileDTO>("/profiles/me", dto);

// ── Profile sub-resources ────────────────────────────────────────────────────
// Each of these fully REPLACES the corresponding list on the logged-in member's
// profile (PUT semantics). The backend caps each list; we forward the caller's
// items and let the server enforce the limits documented in the comments.

/** Replace the member's social links (≤50). PUT /profiles/me/socials. */
export const replaceSocials = (items: SocialLinkDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/socials", { items });

/** Replace the member's selected work (≤100). PUT /profiles/me/work. */
export const replaceWork = (items: WorkItemDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/work", { items });

/** Replace the member's skills & offerings (≤100). PUT /profiles/me/skills. */
export const replaceSkills = (items: SkillItemDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/skills", { items });

/** Replace the member's barter-board posts (≤100). PUT /profiles/me/board. */
export const replaceBoard = (items: BoardItemDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/board", { items });

/** Mark one of the member's own board posts closed/found. Returns just that
 *  item (now closed), not the full profile — unlike `replaceBoard`'s
 *  full-replace PUT, this is the dedicated lifecycle action.
 *  PATCH /profiles/me/board/:slug/close. */
export const closeBoardItem = (slug: string, note?: string) =>
  apiPatch<BoardItemDTO>(
    `/profiles/me/board/${encodeURIComponent(slug)}/close`,
    { note },
  );

/** Renew one of the member's own board posts, or repost an expired one. Both
 *  actions are this endpoint; the UI only changes the label.
 *  PATCH /profiles/me/board/:slug/renew. */
export const renewBoardItem = (slug: string) =>
  apiPatch<BoardItemDTO>(
    `/profiles/me/board/${encodeURIComponent(slug)}/renew`,
    {},
  );

/** Offer to help with, or say hello about, another member's board post.
 *  POST /profiles/:slug/board/:postSlug/responses. */
export const respondToBoardItem = (
  memberSlug: string,
  postSlug: string,
  kind: "help" | "hello",
  note?: string,
) =>
  apiPost<{ kind: string; createdAt: string }>(
    `/profiles/${encodeURIComponent(memberSlug)}/board/${encodeURIComponent(
      postSlug,
    )}/responses`,
    { kind, note },
  );

/** Replace the member's formative films/books/songs/moments (≤4). PUT /profiles/me/shapings. */
export const replaceShapings = (items: ShapingItemDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/shapings", { items });

/** A group membership as the groups-PUT expects it (referenced by slug, not name). */
export interface GroupMembershipDTO {
  groupSlug: string;
  role: string;
}

/** Replace the member's group / circle memberships (≤50). PUT /profiles/me/groups. */
export const replaceGroups = (items: GroupMembershipDTO[]) =>
  apiPut<ProfileDTO>("/profiles/me/groups", { items });

export const vouchFor = (
  slug: string,
  input: {
    relationships?: VouchRelationship[];
    note?: string;
    anonymous?: boolean;
  } = {},
) =>
  apiPost<{ vouchCount: number }>(`/members/${slug}/vouch`, {
    ...(input.note ? { note: input.note } : {}),
    ...(input.relationships?.length
      ? { relationships: input.relationships }
      : {}),
    ...(input.anonymous ? { anonymous: true } : {}),
  });

export const unvouch = (slug: string) =>
  apiDelete<{ ok: true }>(`/members/${slug}/vouch`);

export const getVouchers = (slug: string) =>
  apiGet<VouchersResponse>(`/members/${slug}/vouchers`);

/**
 * One vouch the current user has given, as `GET /me/vouches/given` returns it
 * (`GivenVouchView`). Carries the vouched member's identity plus `createdAt`, so
 * callers can render a named/dated row — not just a bare slug.
 */
export interface GivenVouchDTO {
  slug: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string | null;
  note?: string;
  createdAt: string;
  anonymous?: boolean;
}

/** Vouches the current user has given, newest-first. */
export const getGivenVouches = () =>
  apiGet<GivenVouchDTO[]>("/me/vouches/given");
