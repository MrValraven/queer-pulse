/* ===========================================================
   Start a Community — static option data, types, helpers.
   The community counterpart to List Your Business: a warm,
   narrative wizard that founds a member-owned community.
   =========================================================== */

import { leadingInitials } from "../../../shared/lib/initials";
import type { CommunityType } from "../../homepage/data/types";
import type { AccessTier } from "../membership.types";
import type { CommunityKind } from "../api/communities.api";
import type { TFunction } from "../../../shared/i18n/types";
import { isSharedValueKey, RULE_PRESET_KEYS } from "./sharedValueLibrary.data";

export const TOTAL_STEPS = 9;

/**
 * Character cap on `CommunityDraft.welcomeMessage`, mirroring the backend's
 * `@MaxLength(2000)` on `CreateCommunityDto.welcomeMessage`. Kept here so the
 * wizard and `EditCommunityModal` stop the founder at the same place the
 * server would, rather than letting them write past it into a 400.
 */
export const MAX_WELCOME_MESSAGE_LENGTH = 2000;

/** Character cap on `CommunityDraft.nowReading`, mirroring the backend's
 *  `@MaxLength(200)` on `CreateCommunityDto.nowReading`. */
export const MAX_NOW_READING_LENGTH = 200;

export type TintKey = "coral" | "jade" | "plum";

/** A person helping run the space (owner or co-steward). */
export interface Steward {
  key: string;
  /** Member slug — set for co-stewards picked from your connections; the owner may omit it. */
  slug?: string;
  name: string;
  initials: string;
  /** Profile photo, when the person has one; falls back to initials. */
  src?: string;
  tint: TintKey;
  role: "owner" | "mod";
}

export interface CommunityDraft {
  /** Chapter 1 — why */
  name: string;
  purpose: string;
  type: CommunityType | "";
  /** Chapter 2 — who */
  whoFor: string;
  /** Chapter 3 — safety */
  accessTier: AccessTier | "";
  rosterVisible: boolean;
  /** Chapter 4 — running */
  stewards: Steward[];
  features: string[]; // FEATURE_OPTIONS ids
  /** Chapter 5 — tone */
  rules: string[];
  /** The once-only greeting a new member reads right after joining. Optional
   *  and never gates the wizard: a community that says nothing here simply
   *  renders no welcome card. Plain text, capped at
   *  `MAX_WELCOME_MESSAGE_LENGTH` to match the backend's own validator. */
  welcomeMessage: string;
  /** The book a book club is reading right now; "" means none. Only a book
   *  club names a book, so a community draft leaves it "". */
  nowReading: string;
  /** Chapter 6 — feeling */
  tint: TintKey;
  /** Optional cover image — a `community-cover` storage key (or resolved URL
   *  when seeded from an existing community's detail DTO); "" means none. */
  coverImageUrl: string;
  /** Optional square identity mark — a `community-avatar` storage key (or a
   *  resolved URL when seeded from an existing community's detail DTO); ""
   *  means none and the surface falls back to the community's initials. */
  avatarImageUrl: string;
  tagline: string;
  /** Chapter 7 — people */
  invites: string[]; // member slugs of connections you're inviting
  /** Chapter 8 — confirm */
  handle: string;
  consent: boolean;
  /** Curated tag ids (⊆ `COMMUNITY_TAGS`, `communityTags.data.ts`), capped at
   *  `MAX_COMMUNITY_TAGS`. Pickable on chapter 1 — Why (`StepWhy`, alongside
   *  `type`) — and afterwards, the only editor, `EditCommunityModal`. */
  tags: string[];
}

/** A community founded this session (demo only — see createdCommunities.store.ts). */
export interface CreatedCommunity extends CommunityDraft {
  /** A community from the wizard, or a book club from the book club form. */
  kind: CommunityKind;
  type: CommunityType;
  accessTier: AccessTier;
  slug: string;
  ref: string; // e.g. QP-C-0003
  ownerSlug: string;
  createdAt: string; // human label, e.g. "just now"
}

/* ---------- Panel metadata ---------- */

/**
 * i18n Pattern A/B hybrid. The rail label/eyebrow/lead resolve as plain `t()`
 * keys; `titleKey` resolves through `t()` too, but the resulting string still
 * carries the source's own `⟪ ⟫` coral-emphasis markers (kept, rather than
 * switched to `<Translation>`'s `<em>` convention, so the catalog value can be
 * split by the existing `renderTitle()` in `StartCommunityChrome.tsx` without
 * a second markup dialect). See `docs/i18n/glossary-pt.md` for the pt-PT copy.
 */
export interface PanelMeta {
  key: string;
  threadKey: string; // short label on the founding-thread rail
  eyebrowKey: string;
  /** Resolves to a string still containing ⟪ ⟫ markers — see note above. */
  titleKey: string;
  leadKey: string;
}

export const PANELS: PanelMeta[] = [
  {
    key: "open",
    threadKey: "communities:start.panel.open.thread",
    eyebrowKey: "communities:start.panel.open.eyebrow",
    titleKey: "communities:start.panel.open.title",
    leadKey: "communities:start.panel.open.lead",
  },
  {
    key: "why",
    threadKey: "communities:start.panel.why.thread",
    eyebrowKey: "communities:start.panel.why.eyebrow",
    titleKey: "communities:start.panel.why.title",
    leadKey: "communities:start.panel.why.lead",
  },
  {
    key: "who",
    threadKey: "communities:start.panel.who.thread",
    eyebrowKey: "communities:start.panel.who.eyebrow",
    titleKey: "communities:start.panel.who.title",
    leadKey: "communities:start.panel.who.lead",
  },
  {
    key: "safety",
    threadKey: "communities:start.panel.safety.thread",
    eyebrowKey: "communities:start.panel.safety.eyebrow",
    titleKey: "communities:start.panel.safety.title",
    leadKey: "communities:start.panel.safety.lead",
  },
  {
    key: "running",
    threadKey: "communities:start.panel.running.thread",
    eyebrowKey: "communities:start.panel.running.eyebrow",
    titleKey: "communities:start.panel.running.title",
    leadKey: "communities:start.panel.running.lead",
  },
  {
    key: "tone",
    threadKey: "communities:start.panel.tone.thread",
    eyebrowKey: "communities:start.panel.tone.eyebrow",
    titleKey: "communities:start.panel.tone.title",
    leadKey: "communities:start.panel.tone.lead",
  },
  {
    key: "feeling",
    threadKey: "communities:start.panel.feeling.thread",
    eyebrowKey: "communities:start.panel.feeling.eyebrow",
    titleKey: "communities:start.panel.feeling.title",
    leadKey: "communities:start.panel.feeling.lead",
  },
  {
    key: "people",
    threadKey: "communities:start.panel.people.thread",
    eyebrowKey: "communities:start.panel.people.eyebrow",
    titleKey: "communities:start.panel.people.title",
    leadKey: "communities:start.panel.people.lead",
  },
  {
    key: "confirm",
    threadKey: "communities:start.panel.confirm.thread",
    eyebrowKey: "communities:start.panel.confirm.eyebrow",
    titleKey: "communities:start.panel.confirm.title",
    leadKey: "communities:start.panel.confirm.lead",
  },
];

/* ---------- Category options ---------- */

/**
 * i18n note: `labelKey`/`badgeKey` are wizard chrome (the "what kind of
 * space?" chip label, and the live-preview/confirm badge) — translated.
 * `typeLabel` is the plain-string field stored on the eventual community
 * record and read verbatim by already-shipped, untranslated consumers
 * (`CommunityCard.tsx`'s `community.typeLabel`, `useAllCommunities.ts`) —
 * kept as-is so a freshly founded community's badge matches every other
 * community's badge rendering.
 */
export interface CategoryOption {
  type: CommunityType;
  labelKey: string;
  badgeKey: string;
  typeLabel: string;
}
export const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    type: "social",
    labelKey: "communities:start.category.social.label",
    badgeKey: "communities:start.category.social.badge",
    typeLabel: "Social club",
  },
  {
    type: "arts",
    labelKey: "communities:start.category.arts.label",
    badgeKey: "communities:start.category.arts.badge",
    typeLabel: "Arts collective",
  },
  {
    type: "activism",
    labelKey: "communities:start.category.activism.label",
    badgeKey: "communities:start.category.activism.badge",
    typeLabel: "Activist group",
  },
  {
    type: "support",
    labelKey: "communities:start.category.support.label",
    badgeKey: "communities:start.category.support.badge",
    typeLabel: "Support circle",
  },
  {
    type: "sports",
    labelKey: "communities:start.category.sports.label",
    badgeKey: "communities:start.category.sports.badge",
    typeLabel: "Sports team",
  },
  {
    type: "professional",
    labelKey: "communities:start.category.professional.label",
    badgeKey: "communities:start.category.professional.badge",
    typeLabel: "Professional network",
  },
];

export function typeLabelFor(type: CommunityType | ""): string {
  return (
    CATEGORY_OPTIONS.find((c) => c.type === type)?.typeLabel ?? "Community"
  );
}

/**
 * A light-touch default: 1-2 curated tag ids (⊆ `COMMUNITY_TAGS`) worth
 * pre-checking when a founder picks a category on chapter 1 — Why. Purely a
 * suggestion — `StepWhy` merges these into the draft without locking them, so
 * the founder can freely remove or add before submitting. Edit-flow (post-
 * creation) never applies this; only the creation wizard does.
 */
export const TYPE_TAG_SUGGESTIONS: Record<CommunityType, string[]> = {
  social: ["nightlife-events"],
  arts: ["creative-collective"],
  activism: ["activism-mutual-aid", "politics-advocacy"],
  support: ["peer-support", "mental-health"],
  sports: ["sports-fitness"],
  professional: ["career-networking"],
};

/* ---------- Access tiers ---------- */

export interface AccessOption {
  tier: AccessTier;
  nameKey: string;
  findKey: string;
  joinKey: string;
  noteKey: string;
  private?: boolean;
}
export const ACCESS_OPTIONS: AccessOption[] = [
  {
    tier: "public",
    nameKey: "communities:start.access.public.name",
    findKey: "communities:start.access.public.find",
    joinKey: "communities:start.access.public.join",
    noteKey: "communities:start.access.public.note",
  },
  {
    tier: "request",
    nameKey: "communities:start.access.request.name",
    findKey: "communities:start.access.request.find",
    joinKey: "communities:start.access.request.join",
    noteKey: "communities:start.access.request.note",
  },
  {
    tier: "invite",
    nameKey: "communities:start.access.invite.name",
    findKey: "communities:start.access.invite.find",
    joinKey: "communities:start.access.invite.join",
    noteKey: "communities:start.access.invite.note",
  },
  {
    tier: "private",
    nameKey: "communities:start.access.private.name",
    findKey: "communities:start.access.private.find",
    joinKey: "communities:start.access.private.join",
    noteKey: "communities:start.access.private.note",
    private: true,
  },
];

/* ---------- Features ---------- */

// Only "discussion", "events" and "roster" correspond to a real tab/feature in
// the product — "rooms" and "library" were configurable here but never wired
// to anything, so they were dropped from the founder-facing toggle grid (and
// from EditCommunityModal's equivalent list, which reads this same array).
// The backend DTO/entity still accepts a wider enum (including "rooms" and
// "library") for backward compatibility with anything already persisted —
// that's fine to leave alone, it's just no longer offered as a choice here.
export interface FeatureOption {
  id: string;
  labelKey: string;
  descriptionKey: string;
  locked?: boolean;
}
export const FEATURE_OPTIONS: FeatureOption[] = [
  {
    id: "discussion",
    labelKey: "communities:start.feature.discussion.label",
    descriptionKey: "communities:start.feature.discussion.desc",
    locked: true,
  },
  {
    id: "events",
    labelKey: "communities:start.feature.events.label",
    descriptionKey: "communities:start.feature.events.desc",
  },
  {
    id: "roster",
    labelKey: "communities:start.feature.roster.label",
    descriptionKey: "communities:start.feature.roster.desc",
  },
];

/* ---------- Covenant rule presets ---------- */

/** Re-exported from the shared-value library, which owns the full catalogue
 *  these four are the default-on slice of. Kept exported here so the wizard's
 *  existing importers don't all have to move. */
export { RULE_PRESET_KEYS };

/** `draft.rules` holds raw library i18n keys while the wizard is in progress
 *  (so `StepTone`'s toggle/highlight logic can match on a stable, language-
 *  independent id, and so a mid-draft language switch re-renders the copy) —
 *  but the persisted community record stores plain text.
 *  Call this once, right before the draft leaves the wizard (create/update
 *  payload), to swap any still-keyed value for its translated copy. Anything
 *  the founder wrote themselves passes through untouched. */
export function resolvePresetRules(rules: string[], t: TFunction): string[] {
  return rules.map((rule) => (isSharedValueKey(rule) ? t(rule) : rule));
}

/** The enforcement ladder, shown as static context on the Tone chapter. */
export interface LadderStep {
  titleKey: string;
  descriptionKey: string;
}
export const ENFORCEMENT_LADDER: LadderStep[] = [
  {
    titleKey: "communities:start.ladder.quietWord.title",
    descriptionKey: "communities:start.ladder.quietWord.desc",
  },
  {
    titleKey: "communities:start.ladder.reminder.title",
    descriptionKey: "communities:start.ladder.reminder.desc",
  },
  {
    titleKey: "communities:start.ladder.pause.title",
    descriptionKey: "communities:start.ladder.pause.desc",
  },
];

/* ---------- Tints ---------- */

export interface TintOption {
  key: TintKey;
  labelKey: string;
}
export const TINT_OPTIONS: TintOption[] = [
  { key: "coral", labelKey: "communities:start.tint.coral" },
  { key: "jade", labelKey: "communities:start.tint.jade" },
  { key: "plum", labelKey: "communities:start.tint.plum" },
];

/* ---------- Helpers ---------- */

export function slugify(s: string): string {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "your-community"
  );
}

export function initialsOf(name: string): string {
  return leadingInitials(name, { fallback: "•" });
}

/** Build a reference like QP-C-0003 from a numeric seed. */
export function makeRef(seq: number): string {
  return `QP-C-${String(seq).padStart(4, "0")}`;
}
