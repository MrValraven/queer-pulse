import { communityHref } from "../../../app/routeMap";
import {
  authorDisplayName,
  isInactiveMemberRef,
  memberRefToPerson,
  type MemberRefDTO,
} from "../../../shared/api/refs";
import type { Formatters } from "../../../shared/i18n/format";
import { activeLocale } from "../../../shared/i18n/locale";
import { markdownLitePlainText } from "../../../shared/markdown/markdownLitePlainText";
import type { TFunction } from "../../../shared/i18n/types";
import { gatheringWhen } from "../../gatherings/gatheringSchedule";
import { splitCinemaPostText } from "../../cinema/share/cinemaPostText";
import { CINEMA_SHARE_LABEL_KEY } from "../../cinema/share/cinemaShareLabel";
import { splitStudioPostText } from "../../studio/share/studioPostText";
import { studioShareLabelKey } from "../../studio/share/studioShareLabel";
import type { Community } from "../../homepage/data/types";
import type {
  CommunityDetail,
  Person,
  Reply,
  Thread,
  Tint,
} from "../communityDetails";
import type {
  CommunityEvent,
  LivingCommunity,
  ModReport,
  ModRequest,
  Post,
  PostReply,
  Reaction,
  RosterMember,
  SpaceCardModel,
} from "../community.model";
import { memberCountLabel } from "../memberCountLabel";
import type { CommunityDraft } from "../startCommunity/startCommunity.data";
import { knownCommunityTagIds } from "../communityTags.data";
import type {
  AccessTier,
  CommunityCardDTO,
  CommunityKind,
  CommunityDetailDTO,
  CommunityJoinRequestDTO,
  CommunityPostDTO,
  CommunityPulseEventDTO,
  CommunityPulseOpportunityDTO,
  CommunityPulseThreadDTO,
  CommunityReactionSummary,
  CommunityReplyDTO,
  CommunityReportDTO,
  CommunityType,
  CreateCommunityDto,
  RosterEntryDTO,
  SubcommunityCardDTO,
  UpdateCommunityDto,
} from "./communities.api";

// Map each backend DTO onto the EXISTING mock view-model types the pages
// already render. Prototype-only fields the API can't supply (day/month event
// chips, sister-community graphs, moments, resources…) are defaulted so nothing
// renders blank — the same graceful-default approach as `profileToMember`.

/** Short grid label per community type (the discover cards use these). */
const TYPE_SHORT: Record<CommunityType, string> = {
  social: "Social",
  arts: "Arts",
  activism: "Activism",
  support: "Support",
  sports: "Sports",
  professional: "Professional",
};

/** The short grid label a card shows for a community type. Exported so the
 *  edit modal's live card preview labels the letterhead exactly the way the
 *  saved card will, instead of re-deriving its own wording. */
export function shortTypeLabel(type: CommunityType): string {
  return TYPE_SHORT[type] ?? "Community";
}

/** Join-CTA label per access tier, matching the mock grid copy. */
function joinLabelFor(tier: AccessTier, translate: TFunction): string {
  return tier === "public"
    ? translate("communities:card.join.public")
    : tier === "invite"
      ? translate("communities:card.join.invite")
      : translate("communities:card.join.request");
}

/**
 * Relative times are NOT resolved here. An adapter runs once, outside a render,
 * with no locale bound to it — a hand-rolled `"4mo"` token baked in at map time
 * is English forever and goes stale as the page stays open. So every mapper
 * below carries the raw ISO `createdAt` through onto the view-model and the
 * render layer turns it into words via `useCommunityTime()` (which wraps the
 * shared `relativeAgo` + `Intl.RelativeTimeFormat`). See `communityTime.ts`.
 */

/** Format an ISO date to the "Founded March 2025" line the detail hero shows.
 *  Month + year, written the way the active language writes it (EN "March
 *  2025", PT "março de 2025"). It reads `activeLocale()` because an adapter
 *  runs outside React and cannot reach the provider's language via a hook. */
function foundedLabel(iso: string, translate: TFunction): string {
  const timestamp = iso ? Date.parse(iso) : Number.NaN;
  if (Number.isNaN(timestamp)) {
    return translate("communities:detail.foundedRecently");
  }
  const date = new Intl.DateTimeFormat(activeLocale(), {
    month: "long",
    year: "numeric",
  }).format(timestamp);
  return translate("communities:detail.founded", { date });
}

/** Map a (possibly null) member ref to the community's local `Person` shape.
 *  The shared `memberRefToPerson` carries the same slug/name/initials/tint; the
 *  community `Tint` union is a subset of `AvatarTint` so we narrow with a cast. */
export function refToPerson(
  ref: MemberRefDTO | null | undefined,
  translate: TFunction,
): Person {
  const p = memberRefToPerson(ref, translate);
  if (!p) {
    return {
      initials: "?",
      name: translate("communities:common.someMember"),
      tint: "plum",
    };
  }
  if (isInactiveMemberRef(ref)) return inactiveCommunityPerson(p.name);
  return {
    initials: p.initials,
    name: p.name,
    tint: p.tint as Tint,
    slug: p.slug,
    avatarUrl: p.avatarUrl,
  };
}

/** The inactive member's stand-in as a community `Person`: the label as its
 *  name, and no slug, photo or initials. */
function inactiveCommunityPerson(name: string): Person {
  return { initials: "", name, tint: "plum", isInactiveMember: true };
}

/** GET /communities card → the discover-grid `Community` view-model. */
export function cardDtoToCommunity(
  dto: CommunityCardDTO,
  translate: TFunction,
): Community {
  return {
    slug: dto.slug,
    // An older backend sends no kind, so the row reads as a community and
    // links under `/community/`. A book club links under `/book-club/`.
    kind: dto.kind ?? "community",
    href: communityHref(dto),
    type: dto.type,
    typeLabel: shortTypeLabel(dto.type),
    name: dto.name,
    description: dto.tagline,
    count: memberCountLabel(dto.accessTier, dto.memberCount, translate),
    joinLabel: joinLabelFor(dto.accessTier, translate),
    dashed: dto.accessTier === "private",
    privateBadge: dto.accessTier === "private",
    // Carry the raw tier through so consumers can filter on join policy (e.g.
    // onboarding only suggests instantly-joinable "public" communities) without
    // re-deriving it from the presentational flags above.
    accessTier: dto.accessTier,
    // Carry the viewer's membership through so the discover grid can show the
    // joined state without a second lookup — the detail page reads the same
    // `myRole` off its DTO. Dropping it here is what made the grid always show
    // "Join" even for communities you're already in.
    myRole: dto.myRole,
    // Carry the raw weekly-activity count through so the discover grid's
    // "Busy this week" toggle / "Most active" sort can read it client-side
    // (see the `Community.activeThisWeek` doc comment for why).
    activeThisWeek: dto.activeThisWeek,
    coverImageUrl: dto.coverImageUrl,
    // Curated tag ids for the card pills — absent/empty when none picked yet.
    tags: dto.tags,
    // The community's square identity mark (PRD-146), which every card draws on
    // the shoulder's bottom edge. Carried here for the same reason the cover is:
    // the grid renders it straight off the list response, with no second fetch.
    // Null when the community set none, and the card then draws nothing.
    avatarImageUrl: dto.avatarImageUrl ?? null,
  };
}

/** One `GET /communities/:slug/subcommunities` item to a Spaces-tab card.
 *  An older backend sends no `isMember`, so it falls back to `myRole`, which
 *  is what the badge read before the field existed. */
export function spaceCardDtoToModel(
  dto: SubcommunityCardDTO,
  translate: TFunction,
): SpaceCardModel {
  return {
    ...cardDtoToCommunity(dto, translate),
    isMember: dto.isMember ?? dto.myRole != null,
  };
}

/** The detail DTO also carries card fields, so reuse the card mapping. */
export function detailDtoToCommunity(
  dto: CommunityDetailDTO,
  translate: TFunction,
): Community {
  return cardDtoToCommunity(dto, translate);
}

/** GET /communities/:slug → the `CommunityDetail` "info" object. Event-chip,
 *  cadence and topic-thread copy are prototype-only, defaulted gracefully. */
export function detailDtoToDetail(
  dto: CommunityDetailDTO,
  translate: TFunction,
): CommunityDetail {
  const badge = TYPE_SHORT[dto.type] ?? "Community";
  const organiser = {
    ...refToPerson(dto.owner, translate),
    bio: "",
    role: translate("communities:detail.sidebar.organiser"),
  };
  return {
    badge,
    founded: foundedLabel(dto.createdAt, translate),
    cadence: translate("communities:detail.cadenceDefault"),
    about: [dto.purpose],
    whoFor: [dto.whoFor],
    tags: [badge],
    organiser,
    nextEvent: {
      dd: "-",
      mm: translate("communities:detail.nextEvent.soonChip"),
      title: translate("communities:detail.nextEvent.tbaTitle"),
      meta: translate("communities:detail.nextEvent.checkEventsTab"),
      spots: translate("communities:detail.nextEvent.openToMembers"),
      tba: true,
    },
    topicThread: {
      votes: 0,
      title: translate("communities:detail.topicThread.welcomeTitle", {
        name: dto.name,
      }),
      // No timestamp exists for this synthetic thread, so it carries the
      // "recently" idiom as a translated phrase rather than an ISO date.
      time: translate("communities:detail.topicThread.recently"),
      // The welcome thread is written by the space itself, not a member, so
      // it carries the community's own byline rather than a person.
      author: {
        initials: dto.name.slice(0, 2).toUpperCase(),
        name: dto.name,
        tint: "plum",
      },
      replyCount: 0,
      post: dto.purpose,
      replies: [],
    },
    frozen: dto.frozen ?? false,
    nowReading: dto.nowReading ?? null,
  };
}

/** GET /communities/:slug → the enriched `LivingCommunity`. Roster and posts
 *  arrive from their own endpoints (filled in by the detail page); events,
 *  resources, moments and reports have no endpoint yet → empty defaults. */
export function detailDtoToLiving(dto: CommunityDetailDTO): LivingCommunity {
  return {
    slug: dto.slug,
    accessTier: dto.accessTier,
    rules: dto.rules ?? [],
    resources: [],
    events: [],
    roster: [],
    pinned: [],
    pulse: [],
    moments: [],
    stats: {
      members: dto.memberCount,
      activeThisWeek: dto.activeThisWeek,
      postsThisWeek: dto.postsThisWeek,
    },
    joinRequests: [],
    reports: [],
    frozen: dto.frozen ?? false,
    features: dto.features,
    rosterVisible: dto.rosterVisible,
    // The subcommunity fields default to "a top-level community that hosts no
    // spaces", so a backend that predates them reads the way it always did.
    frozenReason: dto.frozenReason ?? null,
    parent: dto.parent
      ? {
          slug: dto.parent.slug,
          name: dto.parent.name,
          avatarImageUrl: dto.parent.avatarImageUrl ?? null,
          isMember: dto.parent.isMember === true,
        }
      : null,
    inheritedRules: dto.inheritedRules ?? null,
    allowsSubcommunities: dto.allowsSubcommunities ?? false,
    subcommunityCount: dto.subcommunityCount ?? 0,
    givingMethodCount: dto.givingMethodCount ?? 0,
    isArchived: dto.archived ?? false,
  };
}

/** The 4-key reaction summary → the local `Reaction` (mine → reacted). */
function summaryToReaction(s: CommunityReactionSummary): Reaction {
  return { key: s.key, count: s.count, reacted: s.mine };
}

/** GET .../posts/:id/replies item → a Pulse `PostReply`. Exported so the
 *  single-post permalink page can append a loaded-more reply to the post's
 *  embedded preview in the SAME shape the preview already carries. */
export function replyDtoToPostReply(
  dto: CommunityReplyDTO,
  translate: TFunction,
): PostReply {
  return {
    id: dto.id,
    author: {
      ...refToPerson(dto.author, translate),
      flair: dto.authorFlair ?? null,
      hasRecentGift: dto.authorHasRecentGift ?? false,
    },
    text: dto.text,
    createdAt: dto.createdAt,
    editedAt: dto.editedAt,
    deleted: dto.deleted,
    canEdit: dto.canEdit,
    canDelete: dto.canDelete,
    canRestore: dto.canRestore,
    canViewHistory: dto.canViewHistory,
  };
}

/** GET /communities/:slug/posts item → a Pulse `Post`. */
export function postDtoToPost(
  dto: CommunityPostDTO,
  slug: string,
  translate: TFunction,
): Post {
  return {
    id: dto.id,
    author: {
      ...refToPerson(dto.author, translate),
      flair: dto.authorFlair ?? null,
      hasRecentGift: dto.authorHasRecentGift ?? false,
    },
    body: dto.body,
    image: dto.image ?? undefined,
    kind: dto.kind,
    pinned: dto.pinned,
    reactions: dto.reactions.map(summaryToReaction),
    replies: dto.replies.map((reply) => replyDtoToPostReply(reply, translate)),
    replyCount: dto.replyCount,
    createdAt: dto.createdAt,
    communitySlug: slug,
    editedAt: dto.editedAt,
    deleted: dto.deleted,
    canEdit: dto.canEdit,
    canDelete: dto.canDelete,
    canRestore: dto.canRestore,
    canViewHistory: dto.canViewHistory,
  };
}

/** Split a posts page into the pinned / non-pinned lists the Pulse tab reads. */
export function postsToPulse(
  posts: CommunityPostDTO[],
  slug: string,
  translate: TFunction,
): { pinned: Post[]; pulse: Post[] } {
  const mapped = posts.map((post) => postDtoToPost(post, slug, translate));
  return {
    pinned: mapped.filter((p) => p.pinned),
    pulse: mapped.filter((p) => !p.pinned),
  };
}

/** GET /communities/:slug/roster entry → a `RosterMember`. */
export function rosterEntryToRosterMember(
  dto: RosterEntryDTO,
  translate: TFunction,
): RosterMember {
  return {
    ...refToPerson(dto.member, translate),
    role: dto.role,
    flair: dto.flair ?? null,
    hasRecentGift: dto.hasRecentGift ?? false,
  };
}

/** A pending join request → the mod-tools `ModRequest`. */
export function joinRequestToModRequest(
  dto: CommunityJoinRequestDTO,
  translate: TFunction,
): ModRequest {
  return {
    id: dto.id,
    person: refToPerson(dto.member, translate),
    note: dto.note ?? undefined,
    createdAt: dto.createdAt,
  };
}

/** The reported content's author as the queue row draws it. `refToPerson`
 *  substitutes a translated "some member" for an absent ref, which would need
 *  a translator here and would also read as a real person: on this surface an
 *  absent author means the account was erased, and the row says so itself. */
function reportAuthorPerson(
  ref: MemberRefDTO | null | undefined,
): Person | undefined {
  const person = memberRefToPerson(ref);
  if (!person) return undefined;
  // No translator here, so the stand-in carries an empty name and the flag;
  // the queue row resolves the label at render.
  if (person.isInactiveMember) return inactiveCommunityPerson("");
  return {
    initials: person.initials,
    name: person.name,
    tint: person.tint as Tint,
    slug: person.slug,
    avatarUrl: person.avatarUrl,
  };
}

/** `GET /communities/:slug/reports` item → the mod-tools `ModReport`.
 *
 *  Carries everything the row needs to be judged: the reported body, who
 *  wrote it, how urgent it is, whether the SLA window has closed, and the
 *  thread to open. `reporter` stays unset, because the backend deliberately
 *  keeps who filed a report away from a community moderator. Takes no
 *  translator, so `useCommunityReports` maps a whole page with a bare
 *  `.map()`. `ModReportedPosts` resolves `reasonCode` to a label at render
 *  time via `REASON_LABEL_KEYS`. */
export function communityReportToModReport(dto: CommunityReportDTO): ModReport {
  const content = dto.content;
  return {
    id: dto.id,
    createdAt: dto.createdAt,
    reasonCode: dto.reasonCode,
    severity: dto.severity,
    slaDueAt: dto.slaDueAt,
    isOverdue: dto.isOverdue,
    subjectType: dto.subjectType,
    subjectId: dto.subjectId,
    postExcerpt: content?.excerpt || undefined,
    isExcerptTruncated: content?.isExcerptTruncated ?? false,
    author: reportAuthorPerson(content?.author),
    threadPostId: content?.postId,
    isContentDeleted: content?.isDeleted ?? false,
    isContentHidden: content?.isHidden ?? false,
    isContentRemoved: content?.isRemoved ?? false,
    isContentMissing: content === null,
  };
}

/** The post body's first line, trimmed, as the discussion thread's heading.
 *  Community posts have no title (sub-project #2 decision: derive from body).
 *  A shared Studio link stays out of it; a post that is only the link takes
 *  the card's label ("Studio release"). A shared Cinema film link follows the
 *  same rule, so a one-line film post never takes the URL as its title. */
export function threadHeadingFromBody(
  body: string,
  translate: TFunction,
): string {
  const { target, visibleText: studioVisibleText } = splitStudioPostText(body, {
    isMarkdown: false,
  });
  const { target: cinemaTarget, visibleText } = splitCinemaPostText(
    studioVisibleText,
    { isMarkdown: false },
  );
  // The body is markdown-lite: the heading is its first line as a reader
  // sees it, without the bold, list or quote marks around it.
  const plainText = markdownLitePlainText(visibleText);
  const firstLine =
    plainText
      .split("\n")
      .map((line) => line.trim())
      .find(Boolean) ?? plainText.trim();
  if (!firstLine && target) {
    return translate(studioShareLabelKey(target.kind));
  }
  if (!firstLine && cinemaTarget) {
    return translate(CINEMA_SHARE_LABEL_KEY);
  }
  return firstLine.length > 120 ? `${firstLine.slice(0, 119)}…` : firstLine;
}

function postReplyToThreadReply(reply: PostReply): Reply {
  return {
    id: reply.id,
    createdAt: reply.createdAt,
    initials: reply.author.initials,
    name: reply.author.name,
    tint: reply.author.tint,
    authorSlug: reply.author.slug,
    flair: reply.author.flair ?? null,
    hasRecentGift: reply.author.hasRecentGift ?? false,
    text: reply.text,
    editedAt: reply.editedAt,
    deleted: reply.deleted,
    canEdit: reply.canEdit,
    canDelete: reply.canDelete,
    canRestore: reply.canRestore,
    canViewHistory: reply.canViewHistory,
  };
}

/** GET .../posts/:id/replies item ("load more replies") → the Thread widget's
 *  `Reply` view-model — the same two-step DTO→PostReply→Reply mapping
 *  `postToThread` already applies to the embedded preview, so a loaded-more
 *  reply renders identically to one that arrived in the post's own payload. */
export function replyDtoToThreadReply(
  dto: CommunityReplyDTO,
  translate: TFunction,
): Reply {
  return postReplyToThreadReply(replyDtoToPostReply(dto, translate));
}

/** A community `Post` → the Discussion widget's `Thread` view-model. Heading is
 *  the first body line; `votes` is the Heart-reaction count (the discussion
 *  upvote arrow maps to a Heart toggle). */
export function postToThread(post: Post, translate: TFunction): Thread {
  const heart = post.reactions.find((reaction) => reaction.key === "heart");
  return {
    id: post.id,
    votes: heart?.count ?? 0,
    voted: heart?.reacted ?? false,
    pinned: post.pinned ?? false,
    createdAt: post.createdAt,
    title: threadHeadingFromBody(post.body, translate),
    author: post.author,
    time: post.time,
    replyCount: post.replyCount ?? post.replies.length,
    post: post.body,
    replies: post.replies.map(postReplyToThreadReply),
    editedAt: post.editedAt,
    deleted: post.deleted,
    canEdit: post.canEdit,
    canDelete: post.canDelete,
    canRestore: post.canRestore,
    canViewHistory: post.canViewHistory,
  };
}

/** Start-a-Community wizard draft → the POST /communities payload.
 *  Co-stewards (non-owner) are sent as `stewards` (seeded as mods); the invite
 *  seeds are forwarded as `invites` (accepted but not persisted server-side). */
export function draftToCreateDto(draft: CommunityDraft): CreateCommunityDto {
  return {
    name: draft.name.trim(),
    purpose: draft.purpose.trim(),
    type: draft.type || "social",
    whoFor: draft.whoFor.trim(),
    accessTier: draft.accessTier || "public",
    rosterVisible: draft.rosterVisible,
    features: draft.features,
    rules: draft.rules,
    tagline: draft.tagline.trim(),
    coverImageUrl: draft.coverImageUrl || null,
    // Both optional on the wizard and both cleared with an explicit null, the
    // same shape `coverImageUrl` uses: "" and null mean "no avatar" / "no
    // greeting" to the backend, and it normalises either to null on write.
    avatarImageUrl: draft.avatarImageUrl || null,
    welcomeMessage: draft.welcomeMessage.trim() || null,
    // Only a reading group names a book, so every other founding leaves the
    // field out of the payload entirely.
    ...(draft.nowReading.trim() ? { nowReading: draft.nowReading.trim() } : {}),
    handle: draft.handle.trim(),
    stewards: draft.stewards
      .filter((s) => s.role !== "owner" && s.key !== "owner")
      .map((s) => s.key),
    invites: draft.invites,
    // Picked on chapter 1 of the wizard (`StepWhy`'s `CommunityTagPicker`).
    // `tags` is optional on `CreateCommunityDto`, so leaving it out of this
    // payload type-checked while founding every community with no tags at
    // all: the backend stores `dto.tags ?? []`. Same field the edit modal
    // already sends through `draftToUpdateDto`. A draft saved before the
    // `book-club` tag was retired may still hold it, so unknown ids drop.
    tags: knownCommunityTagIds(draft.tags),
  };
}

/** The exact set of fields an owner/mod may edit (backend whitelist). One clean
 *  interface for the edit modal to seed from, in both demo and live mode. */
export interface EditableCommunityFields {
  name: string;
  tagline: string;
  type: CommunityType;
  whoFor: string;
  purpose: string;
  accessTier: AccessTier;
  rosterVisible: boolean;
  features: string[];
  rules: string[];
  /** Resolved cover URL (or "" for none) — round-trips through the edit modal's
   *  `ImageUploadField`; the backend rewrites the `/files/*` URL back to a key. */
  coverImageUrl: string;
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`), capped at `MAX_COMMUNITY_TAGS`. */
  tags: string[];
  /** Resolved avatar URL (or "" for none) — the community's square identity
   *  mark. Round-trips through the edit modal's `ImageUploadField` exactly
   *  like `coverImageUrl` above, on the `community-avatar` upload kind. */
  avatarImageUrl: string;
  /** The once-only greeting a new member reads after joining (or "" for none).
   *  The detail DTO serves it to owner/co-owner/mod only, which is exactly the
   *  audience that can open this form. */
  welcomeMessage: string;
  /** The book a reading group is on right now (or "" for none). The edit
   *  modal shows it only while the community carries the `book-club` tag. */
  nowReading: string;
}

/** Live seed: the authoritative current values straight off the detail DTO. */
export function dtoToEditable(
  dto: CommunityDetailDTO,
): EditableCommunityFields {
  return {
    name: dto.name,
    tagline: dto.tagline,
    type: dto.type,
    whoFor: dto.whoFor,
    purpose: dto.purpose,
    accessTier: dto.accessTier,
    rosterVisible: dto.rosterVisible,
    features: dto.features,
    rules: dto.rules,
    coverImageUrl: dto.coverImageUrl ?? "",
    tags: dto.tags ?? [],
    avatarImageUrl: dto.avatarImageUrl ?? "",
    welcomeMessage: dto.welcomeMessage ?? "",
    nowReading: dto.nowReading ?? "",
  };
}

/** Merge a demo edit patch onto the discover-grid `Community` view-model.
 *  `count` is left as-is: the raw member number isn't recoverable here, so an
 *  access-tier change only re-derives the private/join affordances. */
export function applyCommunityOverride(
  community: Community,
  patch: UpdateCommunityDto,
  translate: TFunction,
): Community {
  const next: Community = { ...community };
  if (patch.name !== undefined) next.name = patch.name;
  if (patch.tagline !== undefined) next.description = patch.tagline;
  if (patch.type !== undefined) {
    next.type = patch.type;
    next.typeLabel = TYPE_SHORT[patch.type] ?? community.typeLabel;
  }
  if (patch.accessTier !== undefined) {
    next.accessTier = patch.accessTier;
    next.privateBadge = patch.accessTier === "private";
    next.dashed = patch.accessTier === "private";
    next.joinLabel = joinLabelFor(patch.accessTier, translate);
  }
  if (patch.tags !== undefined) next.tags = patch.tags;
  return next;
}

/** Merge a demo edit patch onto the `CommunityDetail` "info" view-model. */
export function applyDetailOverride(
  detail: CommunityDetail,
  patch: UpdateCommunityDto,
): CommunityDetail {
  const badge =
    patch.type !== undefined
      ? (TYPE_SHORT[patch.type] ?? detail.badge)
      : detail.badge;
  return {
    ...detail,
    badge,
    tags: patch.type !== undefined ? [badge] : detail.tags,
    about: patch.purpose !== undefined ? [patch.purpose] : detail.about,
    whoFor: patch.whoFor !== undefined ? [patch.whoFor] : detail.whoFor,
    nowReading:
      patch.nowReading !== undefined ? patch.nowReading : detail.nowReading,
  };
}

/** Merge a demo edit patch onto the enriched `LivingCommunity` (rules, tier,
 *  and the tab-visibility toggles — so a demo owner flipping "events"/"roster"
 *  or "show roster to members" off in `EditCommunityModal` sees the hub tabs
 *  react the same way a live edit does). */
export function applyLivingOverride(
  living: LivingCommunity | undefined,
  patch: UpdateCommunityDto,
): LivingCommunity | undefined {
  if (!living) return living;
  return {
    ...living,
    rules: patch.rules !== undefined ? patch.rules : living.rules,
    accessTier:
      patch.accessTier !== undefined ? patch.accessTier : living.accessTier,
    features: patch.features !== undefined ? patch.features : living.features,
    rosterVisible:
      patch.rosterVisible !== undefined
        ? patch.rosterVisible
        : living.rosterVisible,
  };
}

/** Seed the shared wizard-draft shape from the current editable values. The
 *  steward/invite/handle/consent/tint fields are inert here — the edit modal
 *  never shows them and `draftToUpdateDto` never sends them. */
export function editableToDraft(
  editable: EditableCommunityFields,
): CommunityDraft {
  return {
    name: editable.name,
    purpose: editable.purpose,
    type: editable.type,
    whoFor: editable.whoFor,
    accessTier: editable.accessTier,
    rosterVisible: editable.rosterVisible,
    stewards: [],
    features: editable.features,
    rules: editable.rules,
    tint: "coral",
    coverImageUrl: editable.coverImageUrl,
    avatarImageUrl: editable.avatarImageUrl,
    welcomeMessage: editable.welcomeMessage,
    nowReading: editable.nowReading,
    tagline: editable.tagline,
    invites: [],
    handle: "",
    consent: true,
    tags: editable.tags,
  };
}

/** A recent discussion thread filed to this community — the sidebar's
 *  "Recent discussions" card (`GET /communities/:slug/pulse`). */
export interface CommunityPulseThread {
  id: string;
  slug: string;
  title: string;
  authorName: string;
  replyCount: number;
}

/** An open volunteer opportunity filed to this community — the sidebar's
 *  "Open opportunities" card (`GET /communities/:slug/pulse`). */
export interface CommunityPulseOpportunity {
  slug: string;
  role: string;
  org: string;
}

/** `GET /communities/:slug/pulse`'s `upcomingEvents` lane → an Events-tab row.
 *  `fmt` drives localized day/month/weekday labels (no English-only hardcoding
 *  here — this is live data, unlike the demo mock's own English-only registry,
 *  see `nextGathering.ts`); `goingLabel` is the already-translated spots string
 *  (reuses the gatherings feature's own `spots.going`/`spots.openToAll` copy —
 *  see `useCommunityPulse`).
 *
 *  `endAt` is optional because the two lanes that feed this differ: the
 *  prospective-member list (`GET /communities/:slug/upcoming-gatherings`)
 *  carries it, the pulse lane does not. Both lanes now show a gathering that
 *  is UNDERWAY, so a three-day festival reaches this row on its second day and
 *  the `dd`/`mm` pill alone would state its opening day as the whole story. */
export function pulseEventToCommunityEvent(
  dto: CommunityPulseEventDTO & { endAt?: string | null },
  fmt: Formatters,
  t: TFunction,
  goingLabel: string,
  onlineLabel: string,
): CommunityEvent {
  const start = new Date(dto.startAt);
  const end = dto.endAt ? new Date(dto.endAt) : null;
  const venue = dto.venue ?? (dto.isOnline ? onlineLabel : null);
  // `gatheringWhen` is the one place that decides how a schedule reads, so this
  // row agrees with the gathering's own page. Asked for a weekday alone it
  // answers "Friday", exactly what this line said before spans existed; across
  // two or more days it falls back to a dated range ("29 Sep to 2 Oct"),
  // because "Tuesday to Friday" would not say which week. No timezone is
  // available on either lane's DTO, so the days read on the reader's clock.
  const when = gatheringWhen(start, end, fmt, t, { weekday: "long" });
  return {
    id: dto.slug,
    dd: fmt.date(start, { day: "numeric" }),
    mm: fmt.date(start, { month: "short" }),
    title: dto.title,
    meta: venue ? `${when.dateText} · ${venue}` : when.dateText,
    spots: goingLabel,
    slug: dto.slug,
    endAt: end,
    ...(dto.hostedAs === "guest" && dto.leadCommunity
      ? { leadCommunityName: dto.leadCommunity.name }
      : {}),
  };
}

/** `recentThreads` lane → the sidebar's compact thread row. */
export function pulseThreadToCard(
  dto: CommunityPulseThreadDTO,
  translate: TFunction,
): CommunityPulseThread {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    authorName: authorDisplayName(dto.author, translate),
    replyCount: dto.replyCount,
  };
}

/** `openOpportunities` lane → the sidebar's compact opportunity row. */
export function pulseOpportunityToCard(
  dto: CommunityPulseOpportunityDTO,
): CommunityPulseOpportunity {
  return { slug: dto.slug, role: dto.role, org: dto.org };
}

/** Edit-modal draft → the PATCH /communities/:slug payload. Editable fields
 *  only: no handle/slug (frozen), no stewards/invites. `kind` is the edited
 *  row's kind: only a book club names a book, and a missing kind reads as a
 *  community. */
export function draftToUpdateDto(
  draft: CommunityDraft,
  kind: CommunityKind = "community",
): UpdateCommunityDto {
  return {
    name: draft.name.trim(),
    purpose: draft.purpose.trim(),
    type: draft.type || "social",
    whoFor: draft.whoFor.trim(),
    accessTier: draft.accessTier || "public",
    rosterVisible: draft.rosterVisible,
    features: draft.features,
    rules: draft.rules,
    tagline: draft.tagline.trim(),
    // "" clears the cover; a resolved URL round-trips (the backend's ownership
    // interceptor rewrites our own `/files/*` URL back to the stored key).
    coverImageUrl: draft.coverImageUrl || null,
    // Same "" clears / resolved URL round-trips contract as the cover. The
    // caller strips either image field when it is UNCHANGED, so a moderator
    // saving an unrelated edit never replays an image key they did not upload.
    avatarImageUrl: draft.avatarImageUrl || null,
    // "" clears the greeting; the backend strips the value to plain text on
    // write, so what is sent here is the member's words verbatim.
    welcomeMessage: draft.welcomeMessage.trim() || null,
    // "" clears the book, the same contract as the greeting above. The book
    // belongs to a book club, so a community update always clears it.
    nowReading: kind === "book_club" ? draft.nowReading.trim() || null : null,
    tags: knownCommunityTagIds(draft.tags),
  };
}
