import type { Formatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { isStaffRoleId } from "../staffRoles.registry";
import type { AvatarTone } from "../ui";
import {
  REPORTS_AGAINST_GLANCE_KEY,
  type AdminMember,
  type CommTone,
  type DrawerStat,
  type FlaggedMember,
  type FlaggedStatusId,
  type GraphNode,
  type MemberDetail,
  type ModerationEntry,
  type VouchAvatar,
} from "../adminMembers.data";
import type {
  AdminMemberCardDTO,
  AdminMemberCommunityRole,
  AdminMemberDetailDTO,
  AdminMemberModerationEntryDTO,
  FlaggedMemberDTO,
  ModerationState,
  VouchAvatarDTO,
  VouchGraphNodeDTO,
} from "./adminMembers.api";

/**
 * Maps the admin-members DTOs (`adminMembers.api.ts`, D1) onto the EXISTING
 * `AdminMember` / `FlaggedMember` / `MemberDetail` view models the
 * grid/drawer components already render (`adminMembers.data.ts`). Follows the
 * `(dto, t, fmt)` shape of `adminCommunities.adapters.ts`: the backend emits
 * data + primitives only (a `joinedAt` ISO string, a stable `moderationState`
 * code, …) and this file is solely responsible for composing every
 * user-facing sentence and resolving every enum → tone/label, so no English
 * ever gets baked into the view model itself.
 *
 * i18n scope rule (docs/i18n/extraction-brief.md §1, mirrored from
 * `adminCommunities.adapters.ts`): chrome this code authors and classifies
 * (the "Joined {date}" meta prefix, glance labels, timeline titles) resolves
 * through `t()`; real API content a report/report-detail/contribution already
 * carries as free text (`latestReportDetail`, a contribution's own `detail`)
 * is left as-is, exactly like the communities adapter leaves a queue item's
 * `detail`/`reasonCode` label untranslated.
 */

const MILLISECONDS_PER_MINUTE = 60_000;
const MILLISECONDS_PER_HOUR = 3_600_000;
const MILLISECONDS_PER_DAY = 86_400_000;
const MILLISECONDS_PER_WEEK = 7 * MILLISECONDS_PER_DAY;
const MILLISECONDS_PER_YEAR = 365 * MILLISECONDS_PER_DAY;
const DAYS_UNTIL_NO_LONGER_NEW = 30;

/** "Mar 2023" (EN) / "mar. 2023" (PT) from an ISO timestamp, locale-aware via
 *  the caller's `Formatters`; "" if the timestamp doesn't parse. Mirrors
 *  `adminCommunities.adapters.ts`'s `monthYearLabel`. */
function monthYearLabel(isoTimestamp: string, fmt: Formatters): string {
  const parsedDate = new Date(isoTimestamp);
  if (Number.isNaN(parsedDate.getTime())) return "";
  return fmt.date(parsedDate, { month: "short", year: "numeric" });
}

/** "Joined Mar 2023" (or "" when `isoTimestamp` doesn't parse, so callers can
 *  filter it out of a joined meta line without a stray " · "). */
function joinedMetaSegment(
  isoTimestamp: string,
  t: TFunction,
  fmt: Formatters,
): string {
  const dateLabel = monthYearLabel(isoTimestamp, fmt);
  if (!dateLabel) return "";
  return t("admin:members.meta.joined", { date: dateLabel });
}

/* ── Card → AdminMember (member directory grid) ──────────────────────────── */

/**
 * `VouchAvatar` plus the vouching member's stable slug. The shared view model
 * in `adminMembers.data.ts` predates the DTO's `slug`, so the adapter widens
 * the row here rather than dropping a field the backend already sends: the
 * roster's avatar stack keys on it instead of on an array index.
 */
export interface VouchAvatarRow extends VouchAvatar {
  slug: string;
}

function vouchAvatarDtoToRow(vouchAvatarDto: VouchAvatarDTO): VouchAvatarRow {
  return {
    initials: vouchAvatarDto.initials,
    tone: vouchAvatarDto.tone,
    avatarUrl: vouchAvatarDto.avatarUrl,
    slug: vouchAvatarDto.slug,
  };
}

/**
 * The identity/standing fields the list DTO and the detail DTO both carry, so
 * one member card can be built from either. `AdminMemberCardDTO` and
 * `AdminMemberDetailDTO` satisfy this structurally; the pieces that differ
 * (the meta line's own sources, and where the vouch avatars come from) stay
 * with each caller.
 */
type MemberCardFieldsDTO = Pick<
  AdminMemberCardDTO,
  | "id"
  | "slug"
  | "name"
  | "initials"
  | "tone"
  | "pronouns"
  | "verified"
  | "role"
  | "avatarUrl"
  | "openReportCount"
  | "joinedAt"
  | "vouchCount"
  | "staffRoles"
>;

/** Everything an `AdminMember` row needs except its vouch avatars: the shared
 *  half of {@link cardDtoToMember} and {@link detailDtoToMemberCard}, so the
 *  status tone, the "new this week" window and the staff-role narrowing are
 *  derived in exactly one place. */
function memberCardFrom(
  memberDto: MemberCardFieldsDTO,
  meta: string,
): Omit<AdminMember, "vouchedBy"> {
  return {
    id: memberDto.id,
    slug: memberDto.slug,
    name: memberDto.name,
    initials: memberDto.initials,
    tone: memberDto.tone,
    pronoun: memberDto.pronouns ?? "",
    verified: memberDto.verified,
    role: memberDto.role,
    avatarUrl: memberDto.avatarUrl,
    // Null is a withheld count (the viewer's own row) and stays null, so the
    // chips can leave it out; a zero count reads as no count.
    openReportsCount:
      memberDto.openReportCount === null
        ? null
        : memberDto.openReportCount || undefined,
    statusTone: memberDto.verified ? "jade" : "coral",
    newThisWeek:
      Date.now() - Date.parse(memberDto.joinedAt) < MILLISECONDS_PER_WEEK,
    joinedAt: memberDto.joinedAt,
    meta,
    vouchCount: memberDto.vouchCount,
    staffRoles: memberDto.staffRoles.filter(isStaffRoleId),
  };
}

export function cardDtoToMember(
  cardDto: AdminMemberCardDTO,
  t: TFunction,
  fmt: Formatters,
): AdminMember {
  const metaSegments = [
    joinedMetaSegment(cardDto.joinedAt, t, fmt),
    cardDto.tagline ?? "",
    ...cardDto.communities,
  ].filter((segment) => segment.length > 0);
  return {
    ...memberCardFrom(cardDto, metaSegments.join(" · ")),
    vouchedBy: cardDto.vouchedBy.map(vouchAvatarDtoToRow),
  };
}

/* ── Flagged queue ────────────────────────────────────────────────────────── */

type FlaggedCategory = FlaggedMember["category"];

const FLAGGED_CATEGORY_TONE: Record<
  FlaggedCategory["kind"],
  FlaggedMember["categoryTone"]
> = {
  doxxing: "danger",
  spam: "amber",
  reportsCount: "danger",
};

const MODERATION_STATE_TO_STATUS_ID: Record<ModerationState, FlaggedStatusId> =
  {
    under_review: "underReview",
    frozen: "frozen",
    limited: "limited",
  };

const FLAGGED_STATUS_TONE: Record<
  FlaggedStatusId,
  FlaggedMember["statusTone"]
> = {
  underReview: "coral",
  frozen: "danger",
  limited: "amber",
};

/** `topReasonCode` is a free-form server string; only "doxxing"/"spam" get a
 *  fixed reason chip, everything else (including `null`) falls back to the
 *  member's real open-report count rather than baking an unmapped code into
 *  the view. */
function flaggedCategoryFor(flaggedDto: FlaggedMemberDTO): FlaggedCategory {
  if (flaggedDto.topReasonCode === "doxxing") return { kind: "doxxing" };
  if (flaggedDto.topReasonCode === "spam") return { kind: "spam" };
  return { kind: "reportsCount", count: flaggedDto.openReportCount };
}

/** The queue row needs the member's stable slug to deep-link into the
 *  moderation queue (`?subjectId=`), so `FlaggedMember` carries one and the
 *  DTO's is passed straight through. */
export function flaggedDtoToMember(
  flaggedDto: FlaggedMemberDTO,
  t: TFunction,
  fmt: Formatters,
): FlaggedMember {
  const category = flaggedCategoryFor(flaggedDto);
  const statusId = MODERATION_STATE_TO_STATUS_ID[flaggedDto.moderationState];
  const metaSegments = [
    joinedMetaSegment(flaggedDto.joinedAt, t, fmt),
    flaggedDto.latestReportDetail ?? "",
  ].filter((segment) => segment.length > 0);
  return {
    id: flaggedDto.id,
    slug: flaggedDto.slug,
    handle: flaggedDto.handle,
    initials: flaggedDto.initials,
    tone: flaggedDto.tone,
    avatarUrl: flaggedDto.avatarUrl,
    category,
    categoryTone: FLAGGED_CATEGORY_TONE[category.kind],
    meta: metaSegments.join(" · "),
    statusId,
    statusTone: FLAGGED_STATUS_TONE[statusId],
  };
}

/* ── Detail drawer ────────────────────────────────────────────────────────── */

/** "New" (<30d), "{count}mo", or "{count}yr" — a compact "member for" glance
 *  value, all resolved through `t()` so the abbreviation itself is never
 *  baked-in English. */
function memberForGlanceValue(joinedAtIso: string, t: TFunction): string {
  const joinedAtMs = Date.parse(joinedAtIso);
  if (Number.isNaN(joinedAtMs)) return t("admin:members.glance.memberFor.new");
  const nowMs = Date.now();
  const elapsedDays = (nowMs - joinedAtMs) / MILLISECONDS_PER_DAY;
  if (elapsedDays < DAYS_UNTIL_NO_LONGER_NEW) {
    return t("admin:members.glance.memberFor.new");
  }
  const elapsedYears = Math.floor((nowMs - joinedAtMs) / MILLISECONDS_PER_YEAR);
  if (elapsedYears >= 1) {
    return t("admin:members.glance.memberFor.years", { count: elapsedYears });
  }
  const elapsedMonths = Math.max(1, Math.floor(elapsedDays / 30));
  return t("admin:members.glance.memberFor.months", { count: elapsedMonths });
}

function glanceFor(
  detailDto: AdminMemberDetailDTO,
  t: TFunction,
): DrawerStat[] {
  const stats: DrawerStat[] = [
    {
      labelKey: "admin:members.glance.vouches",
      value: String(detailDto.vouchCount),
    },
    {
      labelKey: "admin:members.glance.memberFor",
      value: memberForGlanceValue(detailDto.joinedAt, t),
    },
  ];
  // A withheld count (the viewer's own detail) gets no stat: printing it
  // would state a number the backend never sent.
  if (detailDto.openReportCount !== null) {
    stats.push({
      labelKey: REPORTS_AGAINST_GLANCE_KEY,
      value: String(detailDto.openReportCount),
    });
  }
  return stats;
}

/** "21 members vouch for Inês" — or, once the member has vouched for others,
 *  "…, who vouches for 3 in return". Composed (never fabricated: only the real
 *  inbound `vouchCount`, outbound `outboundVouchCount`, and the member's own
 *  first name go into the sentence). Plurals key off the inbound count. */
function graphNoteFor(detailDto: AdminMemberDetailDTO, t: TFunction): string {
  const firstName = detailDto.name.split(" ")[0] || detailDto.name;
  const noteKey =
    detailDto.outboundVouchCount > 0
      ? "admin:members.detail.graphNoteMutual"
      : "admin:members.detail.graphNote";
  return t(noteKey, {
    count: detailDto.vouchCount,
    given: detailDto.outboundVouchCount,
    name: firstName,
  });
}

function removeBodyFor(detailDto: AdminMemberDetailDTO, t: TFunction): string {
  return t("admin:members.detail.removeBody", { name: detailDto.name });
}

/** The role suffix on a community chip. Complete over every seat, so a new
 *  role fails the build here; a plain member gets no suffix. */
const COMMUNITY_ROLE_LABEL_KEY: Record<
  AdminMemberCommunityRole,
  string | null
> = {
  owner: "admin:members.communities.role.owner",
  co_owner: "admin:members.communities.role.coOwner",
  mod: "admin:members.communities.role.mod",
  member: null,
};

const COMMUNITY_TONES: CommTone[] = [
  "jade",
  "violet",
  "plum",
  "coral",
  "amber",
];

/** Deterministic tone from a community's name, so a chip keeps the same
 *  colour across renders without the backend storing one — mirrors
 *  `adminCommunities.adapters.ts`'s `avatarToneForSlug`. */
function communityToneFor(communityName: string): CommTone {
  let hash = 0;
  for (
    let characterIndex = 0;
    characterIndex < communityName.length;
    characterIndex += 1
  ) {
    hash = (hash * 31 + communityName.charCodeAt(characterIndex)) % 1_000_003;
  }
  return COMMUNITY_TONES[hash % COMMUNITY_TONES.length]!;
}

function communityDtoToChip(
  communityDto: AdminMemberDetailDTO["communities"][number],
  t: TFunction,
): MemberDetail["communities"][number] {
  const roleLabelKey = COMMUNITY_ROLE_LABEL_KEY[communityDto.role];
  return {
    label: roleLabelKey
      ? `${communityDto.name} · ${t(roleLabelKey)}`
      : communityDto.name,
    tone: communityToneFor(communityDto.name),
  };
}

/** Only "vouch" is emitted by the backend today (`admin-members.service.ts`);
 *  any other `kind` (the DTO leaves it a free-form string) falls back to a
 *  generic, honest title rather than surfacing an unmapped code. */
const CONTRIBUTION_TITLE_KEY: Partial<Record<string, string>> = {
  vouch: "admin:members.contributions.kind.vouch",
};

/** A contribution's own `detail` (e.g. "Vouched for Marco Vieira") is real,
 *  backend-composed content — left as-is, exactly like a queue item's
 *  `detail` in `adminCommunities.adapters.ts`'s `queueItemTitle`. Only the
 *  generic fallback (no `detail`) is chrome this file authors. */
function contributionTitle(
  contributionDto: AdminMemberDetailDTO["contributions"][number],
  t: TFunction,
): string {
  if (contributionDto.detail) return contributionDto.detail;
  return t(
    CONTRIBUTION_TITLE_KEY[contributionDto.kind] ??
      "admin:members.contributions.kind.other",
  );
}

/** "2 minutes ago" while recent, then "Jun 12" once it's more than a week
 *  old — fully `Intl`-localized via `fmt`, no catalog strings needed since
 *  `Intl.RelativeTimeFormat`/`Intl.DateTimeFormat` already carry the locale. */
function contributionWhen(isoTimestamp: string, fmt: Formatters): string {
  const atMs = Date.parse(isoTimestamp);
  if (Number.isNaN(atMs)) return "";
  const elapsedMs = Date.now() - atMs;
  const elapsedMinutes = Math.round(elapsedMs / MILLISECONDS_PER_MINUTE);
  if (elapsedMinutes < 60) return fmt.relativeTime(-elapsedMinutes, "minute");
  const elapsedHours = Math.round(elapsedMs / MILLISECONDS_PER_HOUR);
  if (elapsedHours < 24) return fmt.relativeTime(-elapsedHours, "hour");
  const elapsedDays = Math.round(elapsedMs / MILLISECONDS_PER_DAY);
  if (elapsedDays < 7) return fmt.relativeTime(-elapsedDays, "day");
  return fmt.date(new Date(atMs), { month: "short", day: "numeric" });
}

/** Every `action` the backend can emit (`mod-action.dto.ts`'s
 *  `MOD_ACTION_CODES`, plus `admin-members.service.ts`'s own
 *  "verified"/"no_reports"/"appeal_upheld"/"suspension_lifted"). Kept
 *  `Partial` since the DTO leaves `action` an untyped string. */
const MODERATION_ACTION_TITLE_KEY: Partial<Record<string, string>> = {
  dismiss: "admin:members.timeline.action.dismiss",
  warn: "admin:members.timeline.action.warn",
  hide_content: "admin:members.timeline.action.hideContent",
  remove_content: "admin:members.timeline.action.removeContent",
  restrict: "admin:members.timeline.action.restrict",
  suspend: "admin:members.timeline.action.suspend",
  ban: "admin:members.timeline.action.ban",
  shield: "admin:members.timeline.action.shield",
  escalate: "admin:members.timeline.action.escalate",
  appeal_upheld: "admin:members.timeline.action.appealUpheld",
  suspension_lifted: "admin:members.timeline.action.suspensionLifted",
  verified: "admin:members.timeline.action.verified",
  no_reports: "admin:members.timeline.action.noReports",
  // Report-less rows written directly against a member (ADM-9's Cite
  // action, and `AdminMembersService.updateRole`/`grantStaffRole`/
  // `revokeStaffRole`) only started reaching this per-member timeline once
  // it began reading rows by `targetUserId` too, not just by `reportId`.
  evidence_cited: "admin:members.timeline.action.evidenceCited",
  role_changed: "admin:members.timeline.action.roleChanged",
  staff_role_granted: "admin:members.timeline.action.staffRoleGranted",
  staff_role_revoked: "admin:members.timeline.action.staffRoleRevoked",
  // An admin paused or turned back on the member's invites; the note says
  // which.
  invite_access_changed: "admin:members.timeline.action.inviteAccessChanged",
};

function moderationEntryTitle(
  moderationEntryDto: AdminMemberModerationEntryDTO,
  t: TFunction,
): string {
  return t(
    MODERATION_ACTION_TITLE_KEY[moderationEntryDto.action] ??
      "admin:members.timeline.action.other",
  );
}

/** "no_reports" is stamped with "now" purely so it sorts into the timeline
 *  (see the backend's own comment on it — there is no real historical `at`
 *  for "nothing has happened yet"), so it gets a dateless, generic meta
 *  rather than a misleading "just now". */
function moderationEntryMeta(
  moderationEntryDto: AdminMemberModerationEntryDTO,
  t: TFunction,
  fmt: Formatters,
): string {
  if (moderationEntryDto.action === "no_reports") {
    return t("admin:members.timeline.noReportsMeta");
  }
  const dateLabel = monthYearLabel(moderationEntryDto.at, fmt);
  if (moderationEntryDto.action === "verified") {
    return t("admin:members.timeline.verifiedMeta", { date: dateLabel });
  }
  if (moderationEntryDto.actorName) {
    return t("admin:members.timeline.actedByMeta", {
      date: dateLabel,
      name: moderationEntryDto.actorName,
    });
  }
  return dateLabel;
}

/** The backend writes `invite_access_changed`'s note in English, one of two
 *  fixed strings; each maps to its catalog line. Any other note shows as
 *  written. */
const INVITE_ACCESS_NOTE_KEY: Partial<Record<string, string>> = {
  "Invites paused": "admin:members.timeline.note.invitesPaused",
  "Invites turned back on": "admin:members.timeline.note.invitesResumed",
};

function moderationEntryNote(
  moderationEntryDto: AdminMemberModerationEntryDTO,
  t: TFunction,
): string | undefined {
  const note = moderationEntryDto.note ?? undefined;
  if (note === undefined) return undefined;
  if (moderationEntryDto.action !== "invite_access_changed") return note;
  const noteKey = INVITE_ACCESS_NOTE_KEY[note];
  return noteKey ? t(noteKey) : note;
}

function moderationEntryDtoToEntry(
  moderationEntryDto: AdminMemberModerationEntryDTO,
  t: TFunction,
  fmt: Formatters,
): ModerationEntry {
  return {
    tone: moderationEntryDto.tone,
    title: moderationEntryTitle(moderationEntryDto, t),
    meta: moderationEntryMeta(moderationEntryDto, t, fmt),
    // Only entries tied to a real report get a "view" link into the audit
    // log; there is nothing to link to otherwise.
    metaLink: moderationEntryDto.reportId
      ? t("admin:members.timeline.viewCta")
      : undefined,
    note: moderationEntryNote(moderationEntryDto, t),
  };
}

function vouchAvatarDtoToAvatar(vouchAvatarDto: VouchAvatarDTO): {
  initials: string;
  tone: AvatarTone;
  avatarUrl: string | null;
} {
  return {
    initials: vouchAvatarDto.initials,
    tone: vouchAvatarDto.tone,
    avatarUrl: vouchAvatarDto.avatarUrl,
  };
}

/** Graph node = a vouch avatar plus which way the vouch runs. */
function graphNodeDtoToNode(graphNodeDto: VouchGraphNodeDTO): GraphNode {
  return {
    initials: graphNodeDto.initials,
    tone: graphNodeDto.tone,
    avatarUrl: graphNodeDto.avatarUrl,
    direction: graphNodeDto.direction,
  };
}

/**
 * GET /admin/members/:id → the same `AdminMember` card a roster row renders.
 *
 * The flagged queue can open the drawer on someone who is not on the loaded
 * roster page, and the drawer's head/footer read the card view model, so the
 * detail response doubles as the card's source. It carries every field
 * {@link memberCardFrom} needs; only the meta line and the vouch avatars are
 * composed differently. Communities arrive as objects rather than names (and
 * there is no tagline), and the stacked avatars come off the vouch graph,
 * where the people who vouched FOR the member are the inbound and mutual
 * nodes.
 */
export function detailDtoToMemberCard(
  detailDto: AdminMemberDetailDTO,
  t: TFunction,
  fmt: Formatters,
): AdminMember {
  const metaSegments = [
    joinedMetaSegment(detailDto.joinedAt, t, fmt),
    ...detailDto.communities.map((communityDto) => communityDto.name),
  ].filter((segment) => segment.length > 0);
  return {
    ...memberCardFrom(detailDto, metaSegments.join(" · ")),
    vouchedBy: detailDto.graph.nodes
      .filter((graphNodeDto) => graphNodeDto.direction !== "outbound")
      .map(vouchAvatarDtoToRow),
  };
}

/** GET /admin/members/:id → the drawer's `MemberDetail`. */
export function detailDtoToMember(
  detailDto: AdminMemberDetailDTO,
  t: TFunction,
  fmt: Formatters,
): MemberDetail {
  return {
    id: detailDto.id,
    role: detailDto.role,
    isSystem: detailDto.isSystem,
    suspended: detailDto.suspended ?? false,
    glance: glanceFor(detailDto, t),
    graphNote: graphNoteFor(detailDto, t),
    communities: detailDto.communities.map((communityDto) =>
      communityDtoToChip(communityDto, t),
    ),
    contributions: detailDto.contributions.map((contributionDto) => ({
      what: contributionTitle(contributionDto, t),
      when: contributionWhen(contributionDto.at, fmt),
    })),
    moderationTimeline: detailDto.moderationTimeline.map((moderationEntryDto) =>
      moderationEntryDtoToEntry(moderationEntryDto, t, fmt),
    ),
    removeBody: removeBodyFor(detailDto, t),
    graph: {
      center: vouchAvatarDtoToAvatar(detailDto.graph.center),
      nodes: detailDto.graph.nodes.map(graphNodeDtoToNode),
    },
    staffRoles: detailDto.staffRoles.filter(isStaffRoleId),
    signInEmailMasked: detailDto.signInEmailMasked,
    // Missing means a backend older than the invite lever: it cannot pause
    // anyone, so the member can invite, and the pending count is unknown.
    hasInviteAccess: detailDto.hasInviteAccess ?? true,
    pendingInviteCount: detailDto.pendingInviteCount ?? null,
  };
}
