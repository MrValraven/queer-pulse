import { isValidElement, type ReactNode } from "react";
import { memberRefToPerson, type Person } from "../../../shared/api/refs";
import { formatDate } from "../../../shared/lib/date";
import { orgBadgeInitials } from "../../../shared/lib/initials";
import type {
  MyTeamStatus,
  OpportunityCardDTO,
  OpportunityDetailDTO,
  SignupStatus,
  VolunteerSignupDTO,
} from "./volunteering.api";
import type { OrganizationOption } from "./useOrganizationOptions";
import type {
  VolunteerOpportunity,
  TeamMember,
} from "../volunteerOpportunities.types";
import { causeTint } from "../causes.data";
import {
  applyConfirmation,
  chromeLabel,
  commitmentLabel,
  partnershipText,
  recruitingBadge,
  volunteerEyebrow,
} from "../volunteerChrome";
import {
  defaultApplyRole,
  type PostOpportunityState,
} from "../usePostOpportunityForm";

// Map each backend DTO onto the EXISTING mock `VolunteerOpportunity` view-model
// the pages already render. Many view-model fields are prototype-only (colours,
// eyebrow, urgency copy, stat tiles, "spots" rows, applyConfirm) and are derived
// from the DTO or defaulted so nothing renders blank. ReactNode fields are fed
// plain API strings (wrapped in `<b>` only where the layout needs the styling).
// `.tsx` because the stat tiles need JSX to pick up the header's `.meta b` rule.
// The page chrome around those strings (eyebrow, badge, row labels, commitment
// level, partnership line, confirmation) comes from `volunteerChrome.tsx`,
// whose elements translate at render (DES-422).

// ── derived display bits ─────────────────────────────────────────────────────

// The view-model now carries the API's own lowercase cause values rather than a
// parallel Title-case union, so the two conversion maps this file used to hold
// (`CAUSE_TITLE`/`CAUSE_LOWER`) are gone along with the tint map. All three
// were hand-kept mirrors of a taxonomy that now lives once, in `causes.data.ts`:
// labels come from i18n at the point of render, which is also what makes the
// cause line on a card translate.

const TEAM_TINTS = [
  { bg: "rgba(var(--accent-rgb),.14)", color: "var(--accent-ink)" },
  { bg: "rgba(var(--jade-rgb),.16)", color: "var(--jade)" },
  // Theme-aware, matching `TEAM_POOL`'s plum entry: plum on plum vanished
  // on a dark card.
  { bg: "rgba(var(--line-rgb),.10)", color: "var(--text-strong)" },
];

/** Comma-separated input → trimmed, non-empty entries. Mirrors
 *  `usePostOpportunityForm`'s identical (file-local, unexported) helper. */
const splitCommas = (s: string) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

/** One entry per line → trimmed, non-empty entries. Mirrors
 *  `usePostOpportunityForm`'s identical (file-local, unexported) helper. */
const splitLines = (s: string) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

/** Best-effort plain text from a `why`/`goodFor` entry, which the mock data
 *  authors as inline-formatted JSX (`<b>`/`<em>`) — the edit form only
 *  offers plain text, so a mock entry loses its inline emphasis once
 *  edited. Live entries are already plain strings (see `detailToOpportunity`)
 *  and round-trip losslessly. */
function nodeToText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement(node)) {
    return nodeToText((node.props as { children?: ReactNode }).children);
  }
  return "";
}

/** A member ref → the mock `TeamMember` shape ("Who's already in"). */
function memberToTeam(
  ref: OpportunityDetailDTO["team"][number],
  i: number,
): TeamMember {
  const person: Person | null = memberRefToPerson(ref);
  const tint = TEAM_TINTS[i % TEAM_TINTS.length]!;
  return {
    initials: person?.initials ?? "",
    background: tint.bg,
    color: tint.color,
    // The inactive member's stand-in has no names to shorten, so it reads
    // the inactive label `memberRefToPerson` already put on it.
    name: !person
      ? ""
      : person.isInactiveMember
        ? person.name
        : `${person.firstName} ${person.lastName[0] ?? ""}.`.trim(),
    slug: ref.slug,
  };
}

// ── card → VolunteerOpportunity (list) ───────────────────────────────────────

/**
 * GET /volunteering card → the VolunteerPage `VolunteerOpportunity` view-model.
 * Only the card-facing fields are populated richly; the detail-only fields are
 * given safe placeholders (the list never reads them).
 */
export function cardToOpportunity(
  dto: OpportunityCardDTO,
): VolunteerOpportunity {
  // Tinted from the cause the poster led with; the rest ride along in order.
  const tint = causeTint(dto.causes[0]);
  const closed = dto.status === "closed";
  return {
    slug: dto.slug,
    org: dto.org,
    avatar: dto.partner?.logo || orgBadgeInitials(dto.org),
    background: tint.bg,
    color: tint.color,
    role: dto.role,
    causes: dto.causes,
    commit: dto.commit,
    time: dto.time,
    location: dto.location,
    skills: dto.skills ?? [],
    description: dto.desc,
    // ── detail header (defaulted; the card view doesn't read these) ──
    eyebrow: volunteerEyebrow(dto.org),
    urgent: recruitingBadge(closed),
    titleLead: `${dto.role} · `,
    titleEm: `${dto.org}.`,
    sub: dto.desc,
    stats: [],
    why: [],
    tasks: [],
    commitments: [],
    goodFor: [],
    teamIntro: "",
    team: [],
    applyRole: `${dto.role} · ${dto.org}`,
    spotsFilled: `${dto.spotsFilled} / ${dto.spotsTotal}`,
    spotsPct: dto.spotsPct,
    spots: [],
    applyConfirm: "",
    partner: dto.partner
      ? { name: dto.partner.name, text: "", slug: dto.partner.slug }
      : null,
    community: dto.community
      ? {
          name: dto.community.name,
          slug: dto.community.slug,
          avatarUrl: dto.community.avatarUrl,
        }
      : null,
  };
}

// ── detail → VolunteerOpportunity (full page) ────────────────────────────────

/**
 * GET /volunteering/:slug → the fully-populated `VolunteerOpportunity`. Layers
 * the rich body fields (why / tasks / commitments / team / apply) over the card
 * mapping. Prototype-only stat tiles + "spots" rows are synthesised from the
 * available numbers so the sidebar and header render without gaps.
 */
export function detailToOpportunity(
  dto: OpportunityDetailDTO,
): VolunteerOpportunity {
  const base = cardToOpportunity(dto);
  const spotsOpen = Math.max(dto.spotsTotal - dto.spotsFilled, 0);
  return {
    ...base,
    sub: dto.desc,
    stats: [
      { value: <b>{dto.time}</b>, label: chromeLabel("perWeek") },
      {
        value: <b>{commitmentLabel(dto.commit)}</b>,
        label: chromeLabel("commitment"),
      },
      { value: <b>{spotsOpen}</b>, label: chromeLabel("spotsOpen") },
    ],
    why: dto.why ?? [],
    tasks: (dto.tasks ?? []).map((task) => ({
      title: task.title,
      description: task.desc,
    })),
    commitments: (dto.commitments ?? []).map((c) => ({
      b: c.label,
      s: c.detail,
    })),
    goodFor: dto.goodFor ?? [],
    teamIntro: dto.teamIntro ?? "",
    team: (dto.team ?? []).map(memberToTeam),
    applyRole: dto.applyRole || base.applyRole,
    spots: [
      { label: chromeLabel("role"), value: dto.applyRole || base.applyRole },
      {
        label: chromeLabel("commitment"),
        value: <b>{commitmentLabel(dto.commit)}</b>,
      },
      { label: chromeLabel("perWeek"), value: dto.time },
      { label: chromeLabel("location"), value: dto.location },
    ],
    applyConfirm: applyConfirmation(dto.applyRole || base.applyRole),
    partner: dto.partner
      ? {
          name: dto.partner.name,
          text: partnershipText(dto.partner.name),
          slug: dto.partner.slug,
        }
      : null,
  };
}

// ── the detail page's view model ─────────────────────────────────────────────

export interface OpportunityResult {
  opportunity: VolunteerOpportunity | undefined;
  spotsFilled: number;
  spotsTotal: number;
  /** True when every spot is taken: apply is blocked (409 on the server). */
  isFull: boolean;
  status: "open" | "closed";
  /** The review tier: the poster, or an owner/mod of the community this
   *  opportunity is attributed to. Reveals the roster + manage entry point and
   *  withdraws the apply offer. */
  canReviewApplicants: boolean;
  /** Poster-only. Edit and close never widen to the community's organisers. */
  canEditOpportunity: boolean;
  /** The member to address about this opportunity, `null` when the API carried
   *  no poster (an erased poster) or when the source has no poster records
   *  (`OpportunitySourceCapabilities.hasPosterRecords` is false). */
  poster: Person | null;
  /** The viewer already signed up → the "you're on the list" state shows. */
  mySignup: boolean;
  /** True when the opportunity has a team on record. A signed-out reader is
   *  named nobody (`team` is empty), so this is what offers them the "see
   *  who's in" prompt. */
  hasTeam: boolean;
  /** SEC-112. The viewer's own place on the team (`invited`, `accepted`), or
   *  null. The demo source has no invites, so it is always null there. */
  myTeamStatus: MyTeamStatus;
  /** SEC-112. Poster-only: invited members who have not answered yet. */
  pendingTeam: Person[];
}

/** What `toOpportunityResult` needs: every view model field but `isFull`,
 *  which it derives. */
export type OpportunityResultFacts = Omit<OpportunityResult, "isFull">;

/**
 * The detail page's view model, built the same way by both volunteering
 * adapters. An opportunity is full once its filled count reaches its total; a
 * slug that resolves to no opportunity is never full.
 */
export function toOpportunityResult(
  facts: OpportunityResultFacts,
): OpportunityResult {
  return {
    opportunity: facts.opportunity,
    spotsFilled: facts.spotsFilled,
    spotsTotal: facts.spotsTotal,
    isFull:
      facts.opportunity !== undefined && facts.spotsFilled >= facts.spotsTotal,
    status: facts.status,
    canReviewApplicants: facts.canReviewApplicants,
    canEditOpportunity: facts.canEditOpportunity,
    poster: facts.poster,
    mySignup: facts.mySignup,
    hasTeam: facts.hasTeam,
    myTeamStatus: facts.myTeamStatus,
    pendingTeam: facts.pendingTeam,
  };
}

/** Parse a mock "18 / 24" spots string into its two numbers. A string without
 *  that pattern reads as zero of zero. */
export function spotsFromText(text: string): {
  filled: number;
  total: number;
} {
  const match = /(\d+)\s*\/\s*(\d+)/.exec(text);
  if (!match) return { filled: 0, total: 0 };
  return { filled: Number(match[1]), total: Number(match[2]) };
}

// ── opportunity ⇄ the shared create/edit form state ──────────────────────────

/** The current opportunity → the edit flow's starting form state — the same
 *  `PostOpportunityState` the create form uses, so editing renders the exact
 *  same fields (see `usePostOpportunityForm`'s `initial` argument). Contact
 *  `handle` isn't part of the detail DTO (creation-only, see
 *  `UpdateOpportunityDto`) so it's left blank; the edit form never shows it. */
export function opportunityToFormState(
  opp: VolunteerOpportunity,
): PostOpportunityState {
  return {
    org: opp.org,
    // Link mode needs a slug to select: a mock partner card without one has
    // nothing the picker could show, so it opens as typed text instead.
    orgMode: opp.partner?.slug || opp.community?.slug ? "link" : "text",
    role: opp.role,
    causes: opp.causes,
    commit: opp.commit,
    time: opp.time,
    location: opp.location,
    skills: opp.skills.join(", "),
    description: opp.description,
    spotsTotal: String(Number(/\/\s*(\d+)/.exec(opp.spotsFilled)?.[1] ?? 0)),
    applyRole: opp.applyRole,
    why: opp.why.map(nodeToText).join("\n"),
    goodFor: opp.goodFor.map(nodeToText).join("\n"),
    teamIntro: opp.teamIntro,
    team: opp.team
      .map((m) => m.slug)
      .filter((slug): slug is string => Boolean(slug)),
    partnerSlug: opp.partner?.slug ?? "",
    // One side only: the backend rejects a save that carries both slugs, and
    // a legacy row linked to both shows its partner in the picker, so the
    // partner wins here too.
    communitySlug: opp.partner?.slug ? "" : (opp.community?.slug ?? ""),
    handle: "",
    tasks: opp.tasks.length
      ? opp.tasks.map((t) => ({ title: t.title, description: t.description }))
      : [{ title: "", description: "" }],
    commitments: opp.commitments.length
      ? opp.commitments.map((c) => ({ label: c.b, detail: c.s }))
      : [{ label: "", detail: "" }],
  };
}

/**
 * The edit form's state applied to the currently-rendered opportunity, so the
 * detail page reflects a save immediately without waiting on a refetch —
 * load-bearing in demo mode, where there's no server to refetch from at all
 * (mirrors `useCloseOpportunity`'s reliance on mutation state over query
 * data for its demo-mode reflection). `organizationOptions` resolves the
 * picked `partnerSlug`/`communitySlug` back to a display name. `team`'s
 * roster display can't be rebuilt from the form's slugs alone (it needs each
 * member's name/initials/colour) so it's left as the last-fetched roster —
 * a live refetch on the next real load reconciles it.
 */
export function applyFormStateToOpportunity(
  base: VolunteerOpportunity,
  state: PostOpportunityState,
  organizationOptions: OrganizationOption[],
): VolunteerOpportunity {
  const skills = splitCommas(state.skills);
  const why = splitLines(state.why);
  const goodFor = splitLines(state.goodFor);
  const tasks = state.tasks
    .filter((t) => t.title.trim())
    .map((t) => ({ title: t.title.trim(), description: t.description.trim() }));
  const commitments = state.commitments
    .filter((c) => c.label.trim())
    .map((c) => ({ b: c.label.trim(), s: c.detail.trim() }));
  const spotsTotal = Number.parseInt(state.spotsTotal, 10);
  const filledMatch = /(\d+)\s*\/\s*\d+/.exec(base.spotsFilled);
  const filled = filledMatch ? Number(filledMatch[1]) : 0;
  const spotsOpen = Math.max(spotsTotal - filled, 0);
  const applyRole =
    state.applyRole.trim() || defaultApplyRole(state.role, state.org);
  const partnerOption = state.partnerSlug
    ? organizationOptions.find(
        (o) => o.kind === "partner" && o.slug === state.partnerSlug,
      )
    : undefined;
  const communityOption = state.communitySlug
    ? organizationOptions.find(
        (o) => o.kind === "community" && o.slug === state.communitySlug,
      )
    : undefined;

  return {
    ...base,
    org: state.org,
    // `base.avatar` is the linked partner's logo, so it stays while that same
    // partner is still picked; every other case goes back to initials.
    avatar:
      partnerOption && base.partner?.slug === partnerOption.slug
        ? base.avatar
        : orgBadgeInitials(state.org),
    role: state.role,
    causes: state.causes,
    commit: state.commit,
    time: state.time,
    location: state.location,
    skills,
    description: state.description,
    sub: state.description,
    eyebrow: volunteerEyebrow(state.org),
    titleLead: `${state.role} · `,
    titleEm: `${state.org}.`,
    stats: [
      { value: <b>{state.time}</b>, label: chromeLabel("perWeek") },
      {
        value: <b>{commitmentLabel(state.commit)}</b>,
        label: chromeLabel("commitment"),
      },
      { value: <b>{spotsOpen}</b>, label: chromeLabel("spotsOpen") },
    ],
    why,
    goodFor,
    tasks,
    commitments,
    teamIntro: state.teamIntro,
    spotsFilled: `${filled} / ${spotsTotal}`,
    spotsPct: spotsTotal > 0 ? Math.round((filled / spotsTotal) * 100) : 0,
    applyRole,
    spots: [
      { label: chromeLabel("role"), value: applyRole },
      {
        label: chromeLabel("commitment"),
        value: <b>{commitmentLabel(state.commit)}</b>,
      },
      { label: chromeLabel("perWeek"), value: state.time },
      { label: chromeLabel("location"), value: state.location },
    ],
    partner: partnerOption
      ? {
          name: partnerOption.name,
          text: partnershipText(partnerOption.name),
          slug: partnerOption.slug,
        }
      : null,
    // Picker options carry no avatar, so a newly picked community keeps the
    // current image only when it is the same one; any other badge falls back
    // to its initials until the next fetch.
    community: communityOption
      ? {
          name: communityOption.name,
          slug: communityOption.slug,
          avatarUrl:
            base.community?.slug === communityOption.slug
              ? base.community.avatarUrl
              : undefined,
        }
      : null,
  };
}

// ── signup roster (poster-only) ──────────────────────────────────────────────

export interface SignupRow {
  id: string;
  person: Person | null;
  name: string;
  initials: string;
  background: string;
  color: string;
  note: string | null;
  status: SignupStatus;
  when: string;
  /** Null until the poster confirms the session. `false` is a recorded
   *  no-show, which is confirmed, so the control does not come back. */
  attended: boolean | null;
  hoursContributed: number | null;
  /** Formatted like `when`, empty when the session is not confirmed yet. */
  completedWhen: string;
  /** The one condition the completion control appears on: accepted, and
   *  nobody has recorded the session yet. */
  isAwaitingCompletion: boolean;
}

/** A signup DTO → a render-ready row for the poster's roster / manage-applicants views.
 *  A nulled-out member ref gets an empty `name`; `useSignups` fills it with
 *  the translated placeholder at read time, so a language switch updates it. */
export function signupToRow(dto: VolunteerSignupDTO, i: number): SignupRow {
  const person = memberRefToPerson(dto.member);
  const tint = TEAM_TINTS[i % TEAM_TINTS.length]!;
  const when = dto.createdAt
    ? formatDate(new Date(dto.createdAt), undefined, {
        day: "numeric",
        month: "short",
      })
    : "";
  const completedWhen = dto.completedAt
    ? formatDate(new Date(dto.completedAt), undefined, {
        day: "numeric",
        month: "short",
      })
    : "";
  return {
    id: dto.id,
    person,
    name: person?.name ?? "",
    initials: person?.initials ?? "··",
    background: tint.bg,
    color: tint.color,
    note: dto.note,
    status: dto.status,
    when,
    attended: dto.attended,
    hoursContributed: dto.hoursContributed,
    completedWhen,
    isAwaitingCompletion: dto.status === "accepted" && dto.completedAt === null,
  };
}
