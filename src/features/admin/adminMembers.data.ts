import type { AvatarTone } from "./ui";
import type { MemberRole } from "./api/adminMembers.api";
import type { StaffRoleId } from "./staffRoles.registry";
import { portraitByInitials } from "./adminVouchGraph.data";

/* ── Types ────────────────────────────────────────────────── */

export type MemberStatus = "active" | "review" | "frozen" | "limited";

export interface VouchAvatar {
  initials: string;
  tone: AvatarTone;
  avatarUrl?: string | null;
}

/** Which way a vouch runs relative to the center member: `inbound` = they
 *  vouched FOR the member, `outbound` = the member vouched FOR them, `mutual`
 *  = both. Drives how the drawer preview tells the two apart. */
export type VouchDirection = "inbound" | "outbound" | "mutual";

/** A node in the drawer trust-graph preview — a vouch avatar plus its
 *  direction relative to the member at the centre. */
export interface GraphNode extends VouchAvatar {
  direction: VouchDirection;
}

/**
 * i18n note: the status CHIP LABEL is derived, never stored — `verified`
 * (already a canonical boolean) plus `openReportsCount` (a real per-member
 * count) are all AdminMemberRows.tsx needs to resolve
 * `admin:members.status.verified` / `admin:members.status.openReports` at
 * render. This avoids baking an English "1 open report" phrase into data.
 */
export interface AdminMember {
  id: string;
  /** stable slug the trust-network graph keys on (`AdminVouchGraphModal`'s
   *  `focusSlug`) — distinct from `id` in live mode. */
  slug: string;
  name: string;
  initials: string;
  tone: AvatarTone;
  pronoun: string;
  verified: boolean;
  /** The member's platform role — drives the role badge on the row and the
   *  role control in the drawer. */
  role: MemberRole;
  /** The member's own profile photo (live mode). When absent, the row falls
   *  back to `useDemoPortrait()` — which yields a fixture face in demo mode
   *  and nothing in live mode — and then to initials. */
  avatarUrl?: string | null;
  /** Open reports against this member, when not verified. Null when the
   *  backend withholds it (the viewer's own row), so nothing shows a count. */
  openReportsCount?: number | null;
  /** tone for the status chip */
  statusTone: "jade" | "amber" | "coral" | "violet" | "plum" | "ghost";
  /** used by the "New this week" filter */
  newThisWeek: boolean;
  /** When the member joined, as an ISO timestamp. The demo roster sorts on it
   *  for the "Newest" and "Longest-standing" orders; a row without one sorts
   *  last. */
  joinedAt?: string;
  meta: string;
  vouchCount: number;
  /** the small stacked vouch avatars to preview on the row */
  vouchedBy: VouchAvatar[];
  /** Additive functional grants on top of `role` (e.g. `magazine_editor`) —
   *  drives the row's staff-role badges and the drawer's toggle list. */
  staffRoles: StaffRoleId[];
}

/** Canonical, stable flagged-member status id — the chip label resolves via
 *  `admin:members.flagged.status.<statusId>`, never a stored English string. */
export type FlaggedStatusId = "underReview" | "frozen" | "limited";

export interface FlaggedMember {
  id: string;
  /** Stable slug the moderation queue matches a report's `subjectId` on, and
   *  the trust-network graph keys on. Distinct from `id` in live mode; in the
   *  fixtures below it is the handle without its leading "@". */
  slug: string;
  handle: string;
  initials: string;
  tone: AvatarTone;
  /** The member's own profile photo (live mode). Fixtures omit it, so the row
   *  falls back to initials. */
  avatarUrl?: string | null;
  /** left category chip: a fixed reason id ("doxxing"/"spam") or a real
   *  per-member report count (`{ count }`), never a baked English string. */
  category:
    { kind: "doxxing" | "spam" } | { kind: "reportsCount"; count: number };
  categoryTone: "danger" | "amber" | "violet" | "coral";
  meta: string;
  statusId: FlaggedStatusId;
  statusTone: "danger" | "amber" | "violet" | "coral";
}

export interface DrawerStat {
  labelKey: string;
  value: string;
}

/** The glance stat that shows a member's open-report count; left out when
 *  the backend withholds that count (the viewer's own drawer). */
export const REPORTS_AGAINST_GLANCE_KEY = "admin:members.glance.reportsAgainst";

export interface ContributionItem {
  what: string;
  when: string;
}

export type CommTone = "jade" | "violet" | "plum" | "coral" | "amber" | "ghost";

/** A single entry in the "for & against" moderation timeline. */
export interface ModerationEntry {
  tone: "good" | "neutral" | "bad";
  title: string;
  meta: string;
  /** when set, the meta ends with a link (e.g. "view") to the audit log */
  metaLink?: string;
  note?: string;
}

export interface MemberDetail {
  id: string;
  /** The member's current platform role, for the drawer's role control. */
  role: MemberRole;
  /** A non-human house account — its role can't be changed, so the control is
   *  disabled with an explanation. */
  isSystem: boolean;
  /** True while the member is under an active suspension — gates the drawer's
   *  "Lift suspension" control. */
  suspended?: boolean;
  glance: DrawerStat[];
  graphNote: string;
  communities: { label: string; tone: CommTone }[];
  contributions: ContributionItem[];
  moderationTimeline: ModerationEntry[];
  removeBody: string;
  /** central node + surrounding bubbles for the vouch graph, each tagged with
   *  its direction (who trusts the member vs. who the member vouches for) */
  graph: {
    center: { initials: string; tone: AvatarTone; avatarUrl?: string | null };
    nodes: GraphNode[];
  };
  /** Additive functional grants on top of `role` (e.g. `magazine_editor`) —
   *  drives the drawer's "Roles & access" toggle list. */
  staffRoles: StaffRoleId[];
  /** The masked sign-in address, e.g. `a\u2022\u2022\u2022a@gmail.com`, which
   *  is what the drawer shows until somebody presses Reveal. `null` means the
   *  platform holds no address for this member, which the drawer says in words
   *  rather than leaving the field blank. */
  signInEmailMasked: string | null;
  /** False while an admin has paused this member's invites. Drives the
   *  drawer's Invites row. */
  hasInviteAccess: boolean;
  /** The member's pending, unexpired invites, named in the pause confirm.
   *  `null` when the backend did not send it. */
  pendingInviteCount: number | null;
}

/** Vanity total shown in the admin members header in demo mode. Also doubles
 *  as the demo `pageSize`, so `page * pageSize === total` after page 1 and
 *  `getNextPageParam` yields `undefined` — demo mode never fetches a page 2. */
export const ACTIVE_MEMBER_COUNT = 8412;

/* ── All members (directory) ─────────────────────────────── */

export const MEMBERS: AdminMember[] = [
  {
    id: "ines",
    slug: "ines",
    name: "Inês Martins",
    initials: "IM",
    tone: "jade",
    pronoun: "she/her",
    verified: true,
    role: "admin",
    statusTone: "jade",
    newThisWeek: false,
    joinedAt: "2023-03-14T10:00:00.000Z",
    meta: "Joined Mar 2023 · Founder, Maré Records · Trans & Friends · Queer Creatives",
    vouchCount: 21,
    vouchedBy: [
      { initials: "TM", tone: "violet", avatarUrl: portraitByInitials("TM") },
      { initials: "AL", tone: "coral", avatarUrl: portraitByInitials("AL") },
      { initials: "DO", tone: "coral", avatarUrl: portraitByInitials("DO") },
    ],
    staffRoles: [],
  },
  {
    id: "devon",
    slug: "devon",
    name: "Devon Okoro",
    initials: "DO",
    tone: "coral",
    pronoun: "they/them",
    verified: true,
    role: "member",
    statusTone: "jade",
    newThisWeek: false,
    joinedAt: "2025-06-09T10:00:00.000Z",
    meta: "Joined Jun 2025 · Illustrator · Queer Creatives",
    vouchCount: 10,
    vouchedBy: [
      { initials: "IM", tone: "jade", avatarUrl: portraitByInitials("IM") },
      { initials: "KS", tone: "plum", avatarUrl: portraitByInitials("KS") },
    ],
    staffRoles: ["magazine_editor"],
  },
  {
    id: "theo",
    slug: "theo",
    name: "Théo Mendes",
    initials: "TM",
    tone: "violet",
    pronoun: "he/him",
    verified: false,
    role: "member",
    openReportsCount: 1,
    statusTone: "coral",
    newThisWeek: false,
    joinedAt: "2024-09-21T10:00:00.000Z",
    meta: "Joined Sep 2024 · Community organiser · Lisbon Queers",
    vouchCount: 7,
    vouchedBy: [
      { initials: "IM", tone: "jade", avatarUrl: portraitByInitials("IM") },
      { initials: "SA", tone: "amber", avatarUrl: portraitByInitials("SA") },
    ],
    staffRoles: [],
  },
  {
    id: "sofia",
    slug: "sofia",
    name: "Sofia Almeida",
    initials: "SA",
    tone: "amber",
    pronoun: "she/they",
    verified: true,
    role: "moderator",
    statusTone: "jade",
    newThisWeek: false,
    joinedAt: "2024-01-17T10:00:00.000Z",
    meta: "Joined Jan 2024 · Nurse · mutual aid lead · Trans & Friends",
    vouchCount: 14,
    vouchedBy: [
      { initials: "DO", tone: "coral", avatarUrl: portraitByInitials("DO") },
      { initials: "TM", tone: "violet", avatarUrl: portraitByInitials("TM") },
    ],
    staffRoles: ["magazine_writer"],
  },
  {
    id: "kai",
    slug: "kai",
    name: "Kai Sousa",
    initials: "KS",
    tone: "plum",
    pronoun: "xe/xem",
    verified: true,
    role: "member",
    statusTone: "jade",
    newThisWeek: true,
    joinedAt: "2025-11-24T10:00:00.000Z",
    meta: "Joined Nov 2025 · DJ · night-life · Queer Creatives",
    vouchCount: 4,
    vouchedBy: [
      { initials: "SA", tone: "amber", avatarUrl: portraitByInitials("SA") },
    ],
    staffRoles: [],
  },
];

/* ── Flagged ─────────────────────────────────────────────── */

export const FLAGGED: FlaggedMember[] = [
  {
    id: "nightowl",
    slug: "nightowl",
    handle: "@nightowl",
    initials: "N",
    tone: "plum",
    category: { kind: "reportsCount", count: 4 },
    categoryTone: "danger",
    meta: "Joined Sep 2024 · Pattern: repeated DMs after blocks",
    statusId: "underReview",
    statusTone: "coral",
  },
  {
    id: "anon_4471",
    slug: "anon_4471",
    handle: "@anon_4471",
    initials: "A",
    tone: "anon",
    category: { kind: "doxxing" },
    categoryTone: "danger",
    meta: "New account · 1h old · 0 vouches · Auto-frozen pending review",
    statusId: "frozen",
    statusTone: "danger",
  },
  {
    id: "coin_daily",
    slug: "coin_daily",
    handle: "@coin_daily",
    initials: "CD",
    tone: "amber",
    category: { kind: "spam" },
    categoryTone: "amber",
    meta: "Joined last week · Crypto links across 6 threads",
    statusId: "limited",
    statusTone: "amber",
  },
];

/** A flagged row's chip tone narrowed to the tones an `AdminMember` status
 *  chip can carry. "danger" has no card equivalent, so it reads as coral, the
 *  same tone an unverified member with open reports already gets. */
const FLAGGED_TONE_TO_CARD_TONE: Record<
  FlaggedMember["statusTone"],
  AdminMember["statusTone"]
> = { danger: "coral", amber: "amber", violet: "violet", coral: "coral" };

/**
 * A flagged-only member as an `AdminMember` card, so the drawer can open on
 * someone the roster fixture never lists. Everything comes from the flagged
 * fixture itself: the handle stands in for a name (a flagged row carries no
 * real one), and the counts it has no data for stay at zero rather than being
 * invented into numbers that would read as real.
 */
export function cardForFlagged(flaggedMember: FlaggedMember): AdminMember {
  return {
    id: flaggedMember.id,
    slug: flaggedMember.slug,
    name: flaggedMember.handle,
    initials: flaggedMember.initials,
    tone: flaggedMember.tone,
    pronoun: "",
    verified: false,
    role: "member",
    avatarUrl: flaggedMember.avatarUrl ?? null,
    openReportsCount:
      flaggedMember.category.kind === "reportsCount"
        ? flaggedMember.category.count
        : undefined,
    statusTone: FLAGGED_TONE_TO_CARD_TONE[flaggedMember.statusTone],
    newThisWeek: false,
    meta: flaggedMember.meta,
    vouchCount: 0,
    vouchedBy: [],
    staffRoles: [],
  };
}

/* ── Drawer detail (keyed by member id) ──────────────────── */

/**
 * `signInEmailMasked` is deliberately absent from these fixtures.
 * {@link detailFor} derives it from the member's own name via
 * {@link demoSignInIdentity}, so the masked value on the drawer and the address
 * the demo reveal hands back can never disagree, and nobody has to keep a fake
 * address in step with a fixture's name by hand.
 */
export const MEMBER_DETAIL: Record<
  string,
  Omit<MemberDetail, "signInEmailMasked">
> = {
  ines: {
    id: "ines",
    role: "admin",
    isSystem: false,
    hasInviteAccess: true,
    pendingInviteCount: 2,
    glance: [
      { labelKey: "admin:members.glance.vouches", value: "21" },
      { labelKey: "admin:members.glance.memberFor", value: "3yr" },
      { labelKey: "admin:members.glance.reportsAgainst", value: "0" },
    ],
    graphNote:
      "21 members vouch for Inês, who vouches for 3 in return. A dense, mutual graph is a sign of deeply-held trust that no one should try to game.",
    communities: [
      { label: "Trans & Friends · moderator", tone: "jade" },
      { label: "Queer Creatives", tone: "violet" },
      { label: "Lisbon Queers", tone: "plum" },
    ],
    contributions: [
      {
        what: "Resolved a harassment report in Trans & Friends",
        when: "2 min ago",
      },
      {
        what: 'Hosted "Queer founders breakfast", 34 attended',
        when: "Jun 12",
      },
      { what: "Vouched for Marco Vieira", when: "May 30" },
      { what: "Published an essay in the Magazine", when: "Apr 18" },
    ],
    moderationTimeline: [
      {
        tone: "good",
        title: "No reports against this member",
        meta: "In 3 years of membership",
      },
      {
        tone: "neutral",
        title: "Filed a report (harassment), resolved",
        meta: "Jan 2026 · acted on by Júlia S. · ",
        metaLink: "view",
        note: '"Reported misgendering in a thread; the other member was warned."',
      },
      {
        tone: "good",
        title: "Verified identity",
        meta: "Mar 2023 · 2 vouches confirmed",
      },
    ],
    removeBody:
      "This ends Inês Martins's membership, hides their content, and notifies them with your reason and the right to appeal. Their vouches for others stay valid. This is logged in the audit trail under your name.",
    // Mutual + outbound listed first so the preview's node cap can never drop
    // a whole direction (mirrors the backend's interleave in getDetail).
    graph: {
      center: { initials: "IM", tone: "jade" },
      nodes: [
        // Vouch for each other.
        { initials: "SA", tone: "amber", direction: "mutual" },
        { initials: "DO", tone: "coral", direction: "mutual" },
        // Inês vouched for them.
        { initials: "MV", tone: "coral", direction: "outbound" },
        { initials: "JO", tone: "amber", direction: "outbound" },
        // Trust Inês.
        { initials: "TM", tone: "violet", direction: "inbound" },
        { initials: "AL", tone: "coral", direction: "inbound" },
        { initials: "KS", tone: "plum", direction: "inbound" },
        { initials: "NL", tone: "violet", direction: "inbound" },
        { initials: "RA", tone: "jade", direction: "inbound" },
        { initials: "PE", tone: "plum", direction: "inbound" },
        { initials: "YC", tone: "jade", direction: "inbound" },
        { initials: "BR", tone: "violet", direction: "inbound" },
      ],
    },
    staffRoles: [],
  },
};

/**
 * A demo member's fake sign-in address, masked and in full, from one source.
 *
 * DEMO ONLY. In live mode the server masks the real address and the reveal
 * endpoint returns the real value; this exists so the demo drawer can show the
 * same two-step flow with nobody's actual address in it. The domain is
 * `example.com` (the reserved documentation domain) so a demo screenshot can
 * never be mistaken for a leaked address.
 *
 * Both values come out of the same string on purpose: a hand-written masked
 * fixture beside a hand-written full one drifts the moment somebody renames a
 * demo member, and the drift would look exactly like a masking bug.
 */
export function demoSignInIdentity(member: AdminMember): {
  masked: string;
  email: string;
} {
  const [first = "", last = ""] = member.name.toLowerCase().split(" ");
  const localPart = last ? `${first}.${last}` : first;
  const email = `${localPart}@example.com`;
  const masked =
    localPart.length < 2
      ? "\u2022\u2022\u2022@example.com"
      : `${localPart[0]}\u2022\u2022\u2022${localPart[localPart.length - 1]}@example.com`;
  return { masked, email };
}

/** Fallback detail so any member opens a populated drawer. */
export function detailFor(member: AdminMember): MemberDetail {
  const found = MEMBER_DETAIL[member.id];
  const { masked } = demoSignInIdentity(member);
  if (found) return { ...found, signInEmailMasked: masked };
  const first = member.name.split(" ")[0];
  return {
    signInEmailMasked: masked,
    id: member.id,
    role: member.role,
    isSystem: false,
    // Demo heuristic: an unverified, flagged (coral) member stands in for a
    // suspended account so the "Lift suspension" control is exercisable in demo.
    suspended: !member.verified && member.statusTone === "coral",
    hasInviteAccess: true,
    pendingInviteCount: 0,
    glance: [
      {
        labelKey: "admin:members.glance.vouches",
        value: String(member.vouchCount),
      },
      {
        labelKey: "admin:members.glance.memberFor",
        value: member.newThisWeek ? "new" : "1yr+",
      },
      { labelKey: "admin:members.glance.reportsAgainst", value: "0" },
    ],
    graphNote: `${member.vouchCount} members have vouched for ${first}. A mutual graph is a sign of trust that no one should try to optimise.`,
    communities: [
      { label: "Trans & Friends", tone: "jade" },
      { label: "Queer Creatives", tone: "violet" },
    ],
    contributions: [
      { what: "Joined QueerPulse", when: "this year" },
      { what: "Posted in a community", when: "recently" },
    ],
    moderationTimeline: [
      {
        tone: "good",
        title: "No reports against this member",
        meta: "A clean record so far",
      },
      {
        tone: "good",
        title: "Verified identity",
        meta: `${member.newThisWeek ? "This month" : "On joining"} · vouches confirmed`,
      },
    ],
    removeBody: `This ends ${member.name}'s membership, hides their content, and notifies them with your reason and the right to appeal. Their vouches for others stay valid. This is logged in the audit trail under your name.`,
    graph: {
      center: { initials: member.initials, tone: member.tone },
      // Row avatars are the people who vouched FOR this member — all inbound.
      nodes: member.vouchedBy.length
        ? member.vouchedBy.map((avatar): GraphNode => ({
            ...avatar,
            direction: "inbound",
          }))
        : [{ initials: "?", tone: "anon", direction: "inbound" }],
    },
    staffRoles: member.staffRoles,
  };
}

/* ── Identity & privacy (sealed-lock card copy) ──────────── */
/** i18n Pattern A — platform policy copy, sole consumer is SealedIdentity in
 *  AdminMemberDrawerSections.tsx. */
export const SEALED_IDENTITY = {
  titleKey: "admin:members.sealed.title",
  bodyKey: "admin:members.sealed.body",
};
