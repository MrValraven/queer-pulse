import type { TFunction } from "../../shared/i18n/types";
import type { ReportSubjectType } from "../safety/reportReasons";
import type { AdminTone } from "./ui";
import {
  DEMO_SENT_AS_CAFE_LISBOA,
  SENT_AS_IDENTITY_DEMO_REPORT_ID,
} from "./adminReportConversationContext.data";

export type Severity = "emergency" | "high" | "medium" | "low";

/** i18n Pattern A. `labelKey` resolves the severity name shown on the AdminCat
 *  stripe; `stripe`/`category` are styling tokens, not language. */
export interface SeverityMeta {
  labelKey: string;
  stripe: string;
  category: "danger" | "coral" | "jade";
}

export const SEVERITY: Record<Severity, SeverityMeta> = {
  emergency: {
    labelKey: "admin:moderation.severity.emergency",
    stripe: "var(--danger)",
    category: "danger",
  },
  high: {
    labelKey: "admin:moderation.severity.high",
    stripe: "var(--danger)",
    category: "coral",
  },
  medium: {
    labelKey: "admin:moderation.severity.medium",
    stripe: "var(--amber)",
    category: "coral",
  },
  low: {
    labelKey: "admin:moderation.severity.low",
    stripe: "var(--jade)",
    category: "jade",
  },
};

/**
 * i18n note: most chips are one of a small fixed set of platform-defined
 * report categories (repeated verbatim across many report/appeal entries) —
 * chrome, resolved through `labelKey`. A few chips instead carry real content
 * (a community name) — those use `text` verbatim, never translated.
 */
export type ReportChip =
  | {
      tone: AdminTone;
      labelKey: string;
      /** `{token}` interpolation values for `labelKey`, e.g. a plural `count`. */
      values?: Record<string, string | number>;
      dot?: boolean;
    }
  | { tone: AdminTone; text: string; dot?: boolean };

/** Renders a chip's label: verbatim content chips pass through, chrome chips
 *  resolve through the catalog. Narrows the `ReportChip` union for consumers. */
export function chipLabel(chip: ReportChip, t: TFunction): string {
  return "text" in chip ? chip.text : t(chip.labelKey, chip.values);
}

/** Stable React `key` for a chip — the catalog key, or the verbatim text. */
export function chipKey(chip: ReportChip): string {
  return "text" in chip ? chip.text : chip.labelKey;
}

/** Real counts resolved at render, so the plural form follows the language. */
export function priorReportsText(prior: PriorReports, t: TFunction): string {
  return prior.kind === "count"
    ? t("admin:moderation.priorReports.count", { count: prior.count })
    : t("admin:moderation.priorReports.newAccount", { vouches: prior.vouches });
}

export interface ThreadMsg {
  author: string;
  initials: string;
  tone: "plum" | "coral" | "jade" | "violet" | "amber" | "anon";
  time: string;
  body: string;
  flagged?: boolean;
}

export interface DrawerPerson {
  role: string;
  name: string;
  initials: string;
  tone: "plum" | "coral" | "jade" | "violet" | "amber" | "anon";
  meta: string;
  verified?: boolean;
  anon?: boolean;
  chips?: ReportChip[];
  pronoun?: string;
}

/**
 * The ONE gathering photo an `event_photo` report is about, as the server
 * snapshotted it when the report was filed.
 *
 * Mirrors `PhotoSnapshotEvidence` in
 * `queerpulse-backend/src/reports/report-evidence.ts`, minus the fields the
 * drawer has no use for. There is deliberately no image URL on it: the bytes
 * are reached through the staff-only
 * `GET /mod/report-photo-evidence/<reportId>` route, keyed by the REPORT, so
 * the drawer builds that address from the report it is already showing and can
 * never be handed a link to some other member's photo.
 */
export interface ReportedPhoto {
  /** The `event_photos` row id. Shown to nobody; carried so a moderator's note
   *  or a follow-up can name the exact photo out of an album. */
  photoId: string;
  /** The uploader's own words under the image. Rendered as a quote, never as
   *  the image's alternative text: a caption can name or describe the person in
   *  the photo, and an accessible name is read aloud to anyone the screen
   *  reader is speaking to. */
  caption: string | null;
  /** When the photo was posted to the album (ISO). */
  uploadedAt: string;
}

/**
 * Business mailboxes, design section 9: the business, persona or company a
 * reported message was sent as, shown beside the human sender whatever
 * either attribution switch says a customer sees. Mirrors `SentAsIdentityDTO`
 * (`api/moderation.api.ts`) as its own view type so this file stays free of
 * an api import, matching `ThreadMsg`/`DrawerPerson`.
 *
 * `kind` and `displayName` read null when the identity row is gone; the
 * moderator still learns the message went out as an identity that no longer
 * exists.
 */
export interface SentAsIdentity {
  identityId: string;
  kind: "listing" | "subprofile" | "company" | null;
  displayName: string | null;
  handle: string | null;
}

export interface ReportDetail {
  /** Author byline for the reported content. */
  contentAuthor: string;
  /** Reported content excerpt shown verbatim in the drawer. */
  excerpt: string;
  /** Transparency note about deadname redaction, shown under the excerpt. */
  redactionNote?: string;
  thread: ThreadMsg[];
  people: DrawerPerson[];
  /** Business mailboxes, design section 9: the identity the reported message
   *  was sent as, rendered beside `contentAuthor` above. Present only on a
   *  `message` report whose message went out as an identity other than the
   *  sender's own profile. */
  sentAsIdentity?: SentAsIdentity;
  /** Listing-dispute enrichment (listing subjects only): the disputer's
   *  free-text reason for challenging the listing. Rendered when non-empty. */
  disputeReason?: string;
  /** Listing-dispute enrichment (listing subjects only): the ownership/claim
   *  evidence the lister pasted into the listing. Rendered when non-empty. */
  listingEvidence?: string;
  /** Listing-dispute enrichment (listing subjects only): an off-account contact
   *  address the disputer left, so a moderator can reach them. Non-empty only. */
  contactEmail?: string;
  /** Present only on an `event_photo` report filed after the snapshot existed.
   *  A report whose whole content is an image needs the image. */
  reportedPhoto?: ReportedPhoto;
  /** PRD-360: the staff conversation viewer can open the conversation around
   *  this (message) report. Every opening is audited server-side. */
  conversationContextAvailable?: boolean;
  /** The server snapshots this report carries that the drawer renders as
   *  evidence blocks, one entry per recognised snapshot (see
   *  `AdminReportEvidence.tsx`). Absent when there are none. */
  evidenceSnapshots?: ReportEvidenceSnapshot[];
}

/**
 * The reported message as the server snapshotted it when the report was filed
 * (`MessageSnapshotEvidence` in queerpulse-backend `reports/report-evidence.ts`),
 * minus the ids the drawer has no use for. No URL on it: the bytes of an
 * attachment come from the staff-only `GET /mod/report-message-attachment/<reportId>`.
 */
export interface ReportedMessageSnapshot {
  body: string;
  /** `user` | `gif` | `image` | `document`; null on a snapshot filed before
   *  the field existed. */
  kind: string | null;
  attachment: {
    fileName: string | null;
    mimeType: string | null;
    sizeBytes: number | null;
    /** A platform-stored file the staff route can serve (an uploaded image or
     *  document, never an external GIF). */
    hasStoredFile: boolean;
  } | null;
  /** When the message was sent (ISO). */
  sentAt: string;
  editedAt: string | null;
  /** When the snapshot was taken, i.e. the report was filed (ISO). Null on a
   *  snapshot filed before the field existed. */
  capturedAt: string | null;
  /** The sender had already deleted it when the report was filed. */
  wasDeletedWhenReported: boolean;
}

/**
 * PRD-356: the reported group as the server snapshotted it when the report was
 * filed (`GroupSnapshotEvidence` in queerpulse-backend `reports/report-evidence.ts`).
 * The owner is already surfaced as the report's content author (the subject
 * resolver seats the group's current owner there), so this snapshot carries
 * `ownerId`/`memberIds` for a moderator's own cross-check rather than for the
 * drawer to redraw them.
 */
export interface ReportedGroupSnapshot {
  title: string;
  description: string | null;
  ownerId: string;
  memberCount: number;
  memberIds: string[];
  /** When the snapshot was taken, i.e. the report was filed (ISO). */
  capturedAt: string;
}

/**
 * LOC-F12: the reported home as the server snapshotted it when the report was
 * filed (`HousingSnapshotEvidence` in queerpulse-backend
 * `reports/report-evidence.ts`, `type: 'housing-snapshot'`). The snapshot
 * stores no photos, so the drawer shows the words and the facts.
 */
export interface ReportedHomeSnapshot {
  title: string;
  blurb: string | null;
  /** Monthly rent in euros; null when the snapshot lacks it. */
  rentEuros: number | null;
  city: string | null;
  area: string | null;
  /** The lister's account id; null once that account was erased. */
  listerId: string | null;
  /** When the home was first listed (ISO). */
  listedAt: string;
  /** When the snapshot was taken, i.e. the report was filed (ISO). */
  capturedAt: string;
}

/**
 * LOC-F12: ONE room shared inside a housing group, as the server snapshotted
 * it when the report was filed (`GroupListingSnapshotEvidence`,
 * `type: 'group-listing-snapshot'`). This one matters most: removing a group
 * room hard-deletes the row, so the snapshot can be all that is left of it.
 */
export interface ReportedGroupRoomSnapshot {
  title: string;
  description: string | null;
  groupName: string | null;
  neighbourhood: string | null;
  /** Monthly rent in euros. */
  priceEuros: number | null;
  accessibilityInfo: string | null;
  /** The poster's account id; null for an unattributed or erased poster. */
  posterId: string | null;
  /** When the room was shared in the group (ISO). */
  listedAt: string;
  /** When the snapshot was taken, i.e. the report was filed (ISO). */
  capturedAt: string;
}

/**
 * One evidence block the drawer renders, discriminated by `kind`. A new
 * snapshot shape joins as a new member here, a parse branch in
 * `evidenceSnapshotsFrom` (`api/moderation.adapters.ts`) and a `case` in
 * `ReportEvidenceSnapshots` (`AdminReportEvidence.tsx`).
 */
export type ReportEvidenceSnapshot =
  | {
      kind: "message";
      message: ReportedMessageSnapshot;
    }
  | {
      kind: "group";
      group: ReportedGroupSnapshot;
    }
  | {
      kind: "home";
      home: ReportedHomeSnapshot;
    }
  | {
      kind: "groupRoom";
      room: ReportedGroupRoomSnapshot;
    };

/** Real per-member counts, resolved via `admin:moderation.priorReports.*` at
 *  render — never a baked "N prior reports" string. */
export type PriorReports =
  { kind: "count"; count: number } | { kind: "newAccount"; vouches: number };

/**
 * ADM-22: reporter credibility — the mirror of `PriorReports` on the filer's
 * side rather than the reported party's. Deliberately a raw `filed`/
 * `dismissed` count pair (never a derived score/tier) so a moderator can
 * weigh it themselves. `{ kind: "new" }` is a genuinely first-time reporter
 * (0 prior resolved reports) — rendered as "New reporter" rather than a 0/0
 * that reads as a red flag. `ModReport.reporterCredibility` itself stays
 * `undefined` for an anonymous or already-erased reporter — there is no
 * identity to attach any track record, "new" or otherwise, to. */
export type ReporterCredibility =
  { kind: "new" } | { kind: "history"; filed: number; dismissed: number };

/** Resolves a reporter-credibility line at render, so the plural/wording
 *  follows the language — mirrors `priorReportsText`. */
export function reporterCredibilityText(
  credibility: ReporterCredibility,
  t: TFunction,
): string {
  return credibility.kind === "new"
    ? t("admin:moderation.reporterCredibility.new")
    : t("admin:moderation.reporterCredibility.history", {
        filed: credibility.filed,
        dismissed: credibility.dismissed,
      });
}

export interface ModReport {
  id: string;
  /** What kind of thing the report is about (member, post, listing, …) — gates
   *  which drawer actions apply (see `modActionsFor`): account-level actions
   *  like restrict/ban only make sense, and only succeed server-side, for a
   *  `"member"` report. */
  subjectType: ReportSubjectType;
  /** The exact server-side `subjectId` string this report carries — the same
   *  literal value "prior reports" are counted against. Powers the "view this
   *  member's report history" click-through (COM-6). In demo mode this is a
   *  stand-in id, not a real backend key. */
  subjectId: string;
  severity: Severity;
  /** Stronger square category label (AdminCat). Not currently rendered in the
   *  demo UI (ReportCard shows the severity label instead) but kept to mirror
   *  the live DTO shape (see api/moderation.adapters.ts). */
  category: string;
  chips: ReportChip[];
  title: string;
  /** Optional coral-emphasised tail of the title. */
  titleEm?: string;
  /** Optional plain tail of the title after the emphasised part. */
  titleAfter?: string;
  preview: string;
  reporterName: string;
  reportedName: string;
  community?: string;
  priorReports?: PriorReports;
  /** ADM-22: reporter credibility — undefined for an anonymous/erased
   *  reporter (no identity to show a track record for). */
  reporterCredibility?: ReporterCredibility;
  age: string;
  risk: { tone: AdminTone; key: string };
  /** Server-computed SLA deadline (severity-tiered), ISO timestamp (COM-8). */
  slaDueAt?: string;
  /** Null/undefined = unassigned. Populated once a moderator self-assigns
   *  the report (COM-5). */
  assignedModeratorId?: string | null;
  assignedModeratorName?: string;
  detail?: ReportDetail;
}

export interface AppealSupporter {
  initials: string;
  name: string;
  tone: "plum" | "coral" | "jade" | "violet" | "amber";
}

export interface AppealOriginal {
  action: string;
  by: string;
  when: string;
  reason: string;
  category: "danger" | "coral" | "jade";
}

export interface Appeal {
  id: string;
  /** The original report this appeal contests, when resolvable (COM-11) —
   *  lets the review drawer fetch and show the ORIGINAL reported content, not
   *  just the moderator's self-reported reason. Absent for a "cold" appeal
   *  with no linked report, and in the demo seed (no backing report data to
   *  fetch). */
  reportId?: string;
  severity: Severity;
  chips: ReportChip[];
  title: string;
  preview: string;
  appealBy: string;
  /** Pronoun shown beside the member handle in the drawer. */
  pronoun: string;
  /** Avatar tint + initials for the appealing member. */
  initials: string;
  tone: "plum" | "coral" | "jade" | "violet" | "amber";
  community?: string;
  age: string;
  status: { tone: AdminTone; key: string };
  original: AppealOriginal;
  /** The member's own argument, shown as a coral-bordered serif quote. */
  argument: string;
  supporters: AppealSupporter[];
  /**
   * When the Code of Conduct's published 7-day decision window closes on this
   * appeal (TS-11). Optional because the demo seed predates the deadline and
   * carries none; live rows always have one.
   */
  slaDueAt?: string;
  /** Awaiting and already past that window. */
  isOverdue?: boolean;
  /** When it was decided, on the decided tab. */
  decidedAt?: string | null;
  /** The moderator's decision text, once there is one. */
  decision?: string | null;
}

/**
 * One permanent ban waiting on a second moderator (TS-12), as the queue renders
 * it. Mirrors `BanRatificationDTO` with the timestamps kept raw so the card can
 * format them per locale.
 */
export interface Ratification {
  id: string;
  targetName: string;
  targetUserId: string;
  requestedByName: string;
  requestedById: string | null;
  /** The first moderator's exact member-facing reason. This is the field that
   *  makes the queue usable: nobody should put their name to a removal without
   *  reading why it was asked for. */
  note: string | null;
  reasonCode: string | null;
  interimAction: string;
  requestedAt: string;
  expiresAt: string;
  isExpired: boolean;
  status: "pending" | "ratified" | "declined" | "expired" | "withdrawn";
  decidedByName: string | null;
  decidedAt: string | null;
  decisionNote: string | null;
  reportId: string | null;
}

export interface ResolvedItem {
  id: string;
  severity: Severity;
  chips: ReportChip[];
  /** Stronger square outcome label (AdminCat). */
  outcome: string;
  outcomeTone: "danger" | "coral" | "jade";
  title: string;
  preview: string;
  closed: string;
  /** One or two "X notified" lines, depending on who was informed. */
  notified: string[];
  status: { tone: AdminTone; key: string };
}

/* ── Open queue: 2 emergencies first, then everything else ──────────────── */

export const EMERGENCY_REPORTS: ModReport[] = [
  {
    id: "r-emerg-1",
    subjectType: "member",
    subjectId: "reblanco",
    severity: "emergency",
    category: "Emergency",
    chips: [
      { tone: "danger", labelKey: "admin:moderation.chip.outingDoxxing" },
    ],
    title: "A member's",
    titleEm: "private trans status",
    titleAfter: "was posted in a public thread",
    preview:
      '"Everyone should know that [name] used to go by…" Reported as deliberate outing in the Lisbon Queers open forum.',
    reporterName: "anonymous",
    reportedName: "@reblanco",
    priorReports: { kind: "count", count: 1 },
    age: "26m",
    risk: { tone: "danger", key: "admin:moderation.risk.atRisk" },
    slaDueAt: new Date(Date.now() - 5 * 60_000).toISOString(),
    detail: {
      contentAuthor: "RB · @reblanco · in Lisbon Queers · public thread",
      excerpt:
        '"Everyone should know that @[redacted name] used to go by a different name before transitioning, just so you all have the full picture of who you’re dealing with."',
      redactionNote:
        "A deadname has been automatically redacted from this view. The affected member’s legacy identity is never shown to moderators.",
      thread: [
        {
          author: "Ana L.",
          initials: "AL",
          tone: "jade",
          time: "2:14pm",
          body: "does anyone have a recommendation for a trans-friendly GP near Arroios?",
        },
        {
          author: "@reblanco",
          initials: "RB",
          tone: "coral",
          time: "2:21pm · reported",
          flagged: true,
          body: "Everyone should know that @[redacted] used to go by…",
        },
        {
          author: "Théo M.",
          initials: "TM",
          tone: "violet",
          time: "2:23pm",
          body: "this is completely out of line, please take this down",
        },
      ],
      people: [
        {
          role: "Reporter",
          name: "Anonymous reporter",
          initials: "?",
          tone: "anon",
          anon: true,
          meta: "Reporting is anonymous by design. Their identity is protected from you and from the reported member.",
          chips: [
            {
              tone: "ghost",
              labelKey: "admin:moderation.chip.identityShielded",
            },
          ],
        },
        {
          role: "Reported",
          name: "@reblanco",
          initials: "RB",
          tone: "coral",
          pronoun: "he/him",
          meta: "Member since Mar 2024 · 6 vouches · 1 prior report (resolved: warned for hostile tone, Jan 2026).",
          chips: [
            {
              tone: "coral",
              labelKey: "admin:moderation.priorReports.count",
              values: { count: 1 },
            },
            { tone: "ghost", text: "Lisbon Queers" },
          ],
        },
      ],
    },
  },
  {
    id: "r-emerg-2",
    subjectType: "member",
    subjectId: "anon_4471",
    severity: "emergency",
    category: "Emergency",
    chips: [
      { tone: "danger", labelKey: "admin:moderation.chip.outingDoxxing" },
    ],
    title: "Home address shared in a DM screenshot",
    preview:
      'A throwaway account posted what appears to be a member’s home address with a threat to "show up." Reporter fears for physical safety.',
    reporterName: "Mara L.",
    reportedName: "@anon_4471",
    priorReports: { kind: "newAccount", vouches: 0 },
    reporterCredibility: { kind: "new" },
    age: "1h",
    risk: { tone: "danger", key: "admin:moderation.risk.atRisk" },
    slaDueAt: new Date(Date.now() + 40 * 60_000).toISOString(),
  },
];

export const OTHER_REPORTS: ModReport[] = [
  // Studio v1 demo: a copyright report on a Studio release, so demo admin
  // shows the queue row's cover thumbnail and the drawer's takedown panel.
  // The subject is the Studio fixture's default release
  // (`DEMO_DEFAULT_RELEASE_ID` in `studio/api/studioDemoMe.data.ts`), written
  // out here so the admin chunk does not import the Studio fixture.
  {
    id: "r-studio-release",
    subjectType: "studio_release",
    subjectId: "demo-release-cidade-dos-santos",
    severity: "medium",
    category: "Copyright",
    chips: [{ tone: "amber", labelKey: "admin:moderation.category.copyright" }],
    title: "Cidade dos santos",
    preview:
      "Reporter says the opening track samples a recording they hold the rights to, with no credit or permission.",
    reporterName: "Joana P.",
    reportedName: "Mariana Sol",
    priorReports: { kind: "count", count: 0 },
    reporterCredibility: { kind: "new" },
    age: "25m",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
    slaDueAt: new Date(Date.now() + 300 * 60_000).toISOString(),
  },
  // Studio v3 demo: a report on a persona post, so demo admin shows the
  // queue thumbnail and the drawer's Remove post panel.
  {
    id: "r-persona-post",
    subjectType: "persona_post",
    // Mariana's third post carries a photo, for the thumbnail and the
    // drawer's photo.
    subjectId: "demo-post-mariana-3",
    severity: "low",
    category: "Spam",
    chips: [{ tone: "amber", labelKey: "admin:moderation.category.spam" }],
    // As the live mapping builds it: the reason as the title, the
    // resolver's "<persona>: <body>" excerpt as the preview, and the
    // persona's creator as the reported member (moderator-only).
    title: "Spam",
    preview:
      "Mariana Sol: track 9 has a new version now with the whole recording of my grandmother humming and thank you for every save this month honestly",
    reporterName: "Rui C.",
    reportedName: "tiago",
    priorReports: { kind: "count", count: 0 },
    reporterCredibility: { kind: "new" },
    age: "3h",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
    slaDueAt: new Date(Date.now() + 600 * 60_000).toISOString(),
  },
  // PRD-360 / PRD-361 demo: a message report on an unsent photo, so demo mode
  // shows the message evidence block and the audited conversation viewer
  // (fixture in `adminReportConversationContext.data.ts`).
  {
    id: "r-msg-unsent",
    subjectType: "message",
    subjectId: "demo-message-unsent-photo",
    severity: "high",
    category: "Harassment",
    chips: [{ tone: "coral", labelKey: "admin:moderation.chip.harassment" }],
    title: "Explicit photo sent in a DM, then deleted",
    preview:
      "Member says someone sent an explicit photo after being told no, then deleted it for everyone a minute later.",
    reporterName: "Ana L.",
    reportedName: "@nightowl",
    priorReports: { kind: "count", count: 4 },
    reporterCredibility: { kind: "history", filed: 1, dismissed: 0 },
    age: "2h",
    risk: { tone: "coral", key: "admin:moderation.risk.high" },
    slaDueAt: new Date(Date.now() + 120 * 60_000).toISOString(),
    detail: {
      contentAuthor: "@nightowl · direct message",
      excerpt: "Photo",
      thread: [],
      conversationContextAvailable: true,
      evidenceSnapshots: [
        {
          kind: "message",
          message: {
            body: "Photo",
            kind: "image",
            attachment: {
              fileName: null,
              mimeType: "image/jpeg",
              sizeBytes: null,
              hasStoredFile: false,
            },
            sentAt: new Date(Date.now() - 160 * 60_000).toISOString(),
            editedAt: null,
            capturedAt: new Date(Date.now() - 118 * 60_000).toISOString(),
            wasDeletedWhenReported: true,
          },
        },
      ],
      people: [
        {
          role: "Reporter",
          name: "Ana L.",
          initials: "AL",
          tone: "jade",
          meta: "Member since 2023 · received the photo.",
        },
        {
          role: "Reported",
          name: "@nightowl",
          initials: "RC",
          tone: "coral",
          meta: "Member since Jan 2026 · 4 prior reports.",
        },
      ],
    },
  },
  // Business mailboxes, design section 9 (I2 fix): a message sent through a
  // staffed mailbox identity, so the drawer's "Sent as" line and the
  // conversation viewer's per-message tag both have a demo case to render
  // (fixture in `adminReportConversationContext.data.ts`).
  {
    id: SENT_AS_IDENTITY_DEMO_REPORT_ID,
    subjectType: "message",
    subjectId: "demo-message-sent-as-cafe-lisboa",
    severity: "medium",
    category: "Harassment",
    chips: [{ tone: "amber", labelKey: "admin:moderation.chip.harassment" }],
    title: "Rude reply from a business mailbox",
    preview:
      "Customer says the reply from Café Lisboa was dismissive after asking about a refund.",
    reporterName: "Sofia M.",
    reportedName: "@nightowl",
    priorReports: { kind: "count", count: 0 },
    reporterCredibility: { kind: "new" },
    age: "40m",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
    slaDueAt: new Date(Date.now() + 200 * 60_000).toISOString(),
    detail: {
      contentAuthor: "@nightowl · direct message",
      excerpt: "we don't do refunds, read the listing next time",
      thread: [],
      conversationContextAvailable: true,
      sentAsIdentity: DEMO_SENT_AS_CAFE_LISBOA,
      people: [
        {
          role: "Reporter",
          name: "Sofia M.",
          initials: "SM",
          tone: "jade",
          meta: "Member since 2024 · asked about a refund.",
        },
        {
          role: "Reported",
          name: "@nightowl",
          initials: "RC",
          tone: "coral",
          meta: "Staffs Café Lisboa · member since Jan 2026.",
        },
        // Mirrors the backend's own `people` enrichment
        // (`SENT_AS_PERSON_ROLE`, queerpulse-backend
        // `moderation.service.ts` `buildDetail`), so the demo roster reads
        // exactly as live mode's would.
        {
          role: "sent as",
          name: "Café Lisboa",
          initials: "CL",
          tone: "plum",
          meta: "listing identity",
        },
      ],
    },
  },
  {
    id: "r-harass",
    subjectType: "member",
    subjectId: "nightowl",
    severity: "high",
    category: "Harassment",
    chips: [{ tone: "coral", labelKey: "admin:moderation.chip.harassment" }],
    title: "Repeated unwanted DMs after being asked to stop",
    preview:
      "Member reports 14 messages in 2 days from the same person despite blocking. Pattern of escalation.",
    reporterName: "Tomás R.",
    reportedName: "@nightowl",
    priorReports: { kind: "count", count: 4 },
    reporterCredibility: { kind: "history", filed: 2, dismissed: 0 },
    age: "3h",
    risk: { tone: "coral", key: "admin:moderation.risk.high" },
    slaDueAt: new Date(Date.now() - 90 * 60_000).toISOString(),
  },
  {
    id: "r-vouch",
    subjectType: "member",
    subjectId: "vouch-ring-5",
    severity: "medium",
    category: "Vouch-abuse",
    chips: [{ tone: "violet", labelKey: "admin:moderation.chip.vouchAbuse" }],
    title: "Cluster of accounts vouching for each other in a ring",
    preview:
      "Five new accounts created within an hour, each vouching for the others to fast-track verification. Possible coordinated entry.",
    reporterName: "system",
    reportedName: "5 accounts",
    community: "Queer Creatives",
    age: "5h",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
  },
  {
    id: "r-spam",
    subjectType: "member",
    subjectId: "coin_daily",
    severity: "medium",
    category: "Spam",
    chips: [{ tone: "amber", labelKey: "admin:moderation.chip.spam" }],
    title: "Crypto promo links posted across 6 event threads",
    preview:
      "Same external link dropped into unrelated event discussions. Likely a compromised or bad-faith account.",
    reporterName: "3 members",
    reportedName: "@coin_daily",
    age: "8h",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
  },
  /* TS-06 demo: one member reported five times inside ten minutes by five
     different people. The flat queue showed this as five unrelated rows with
     five SLA clocks; it now collapses into a single cluster whose header says
     "5 open reports" AND "from 5 different members", which is the pair of
     numbers that separates a real emergency from a pile-on. Live mode gets the
     same counts from the server. */
  {
    id: "r-brigade-1",
    subjectType: "member",
    subjectId: "lua-vento",
    severity: "medium",
    category: "Off-topic",
    chips: [{ tone: "amber", labelKey: "admin:moderation.chip.offTopic" }],
    title: "Kept arguing in a thread about a venue's door policy",
    preview:
      "Member says the discussion went in circles and got personal. Reported minutes after a heated exchange.",
    reporterName: "Iris N.",
    reportedName: "@lua-vento",
    community: "Lisbon Queers",
    age: "12m",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
  },
  {
    id: "r-brigade-2",
    subjectType: "member",
    subjectId: "lua-vento",
    severity: "medium",
    category: "Off-topic",
    chips: [{ tone: "amber", labelKey: "admin:moderation.chip.offTopic" }],
    title: "Same thread, second report",
    preview: "Reported for derailing the thread. Filed four minutes later.",
    reporterName: "Pedro C.",
    reportedName: "@lua-vento",
    community: "Lisbon Queers",
    age: "10m",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
  },
  {
    id: "r-brigade-3",
    subjectType: "member",
    subjectId: "lua-vento",
    severity: "low",
    category: "Spam",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.spam" }],
    title: "Same thread, third report",
    preview: "Reported as spam by someone else in the same conversation.",
    reporterName: "Nadia B.",
    reportedName: "@lua-vento",
    community: "Lisbon Queers",
    age: "9m",
    risk: { tone: "jade", key: "admin:moderation.risk.low" },
  },
  {
    id: "r-brigade-4",
    subjectType: "member",
    subjectId: "lua-vento",
    severity: "low",
    category: "Off-topic",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.offTopic" }],
    title: "Same thread, fourth report",
    preview: "Reported minutes after the third, wording almost identical.",
    reporterName: "Kai S.",
    reportedName: "@lua-vento",
    community: "Lisbon Queers",
    age: "7m",
    risk: { tone: "jade", key: "admin:moderation.risk.low" },
  },
  {
    id: "r-brigade-5",
    subjectType: "member",
    subjectId: "lua-vento",
    severity: "low",
    category: "Off-topic",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.offTopic" }],
    title: "Same thread, fifth report",
    preview: "Fifth report in ten minutes, all from people in the same thread.",
    reporterName: "Vera D.",
    reportedName: "@lua-vento",
    community: "Lisbon Queers",
    age: "6m",
    risk: { tone: "jade", key: "admin:moderation.risk.low" },
  },
  {
    id: "r-listing-dispute",
    subjectType: "listing",
    subjectId: "rosa-amarga-cafe",
    severity: "medium",
    category: "Listing dispute",
    chips: [
      { tone: "amber", labelKey: "admin:moderation.chip.listingDispute" },
    ],
    title: "Ownership of a café listing is being disputed",
    preview:
      'A member says the "Rosa Amarga" café listing was claimed by someone who does not run it, and has offered proof they are the actual owner.',
    reporterName: "Bruna T.",
    reportedName: "rosa-amarga-cafe",
    community: "Porto Queers",
    reporterCredibility: { kind: "history", filed: 1, dismissed: 1 },
    age: "11h",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
    detail: {
      contentAuthor: "rosa-amarga-cafe · listed by @lreis",
      excerpt:
        '"Rosa Amarga, a queer-owned café in Cedofeita. Coffee, zines and a small library. Open Wed–Sun."',
      disputeReason:
        "I've run Rosa Amarga since we opened in 2022. This listing was created by someone who used to work a few shifts here and left last year. They've listed themselves as the owner and set the contact to their own number. I'd like the listing corrected and the ownership handed back to the café.",
      listingEvidence:
        "Business registration (NIF 5xx xxx xxx) in my name, the lease for the Rua de Cedofeita space, and the café's verified Instagram (@rosaamarga) which links back to this profile. Happy to send scans to the safety team.",
      contactEmail: "ines@rosaamarga.pt",
      thread: [],
      people: [
        {
          role: "Reporter",
          name: "Bruna T.",
          initials: "BT",
          tone: "plum",
          meta: "Member since 2022 · says she is the café's actual owner.",
        },
        {
          role: "Lister",
          name: "@lreis",
          initials: "LR",
          tone: "coral",
          meta: "Created the listing 3 weeks ago · former staff member.",
        },
      ],
    },
  },
  // LOC-F12: one report on a home and one on a room shared in a housing
  // group, so demo mode shows both housing snapshot blocks in the drawer.
  {
    id: "r-housing-scam",
    subjectType: "housing",
    subjectId: "bright-room-arroios",
    severity: "high",
    category: "Report",
    chips: [{ tone: "coral", labelKey: "admin:moderation.category.report" }],
    title: "Home asks for a deposit before any viewing",
    preview:
      "Member says the lister wants two months' rent by bank transfer before showing the room, and stopped replying once asked for a video call.",
    reporterName: "Marta P.",
    reportedName: "@casa-arroios",
    priorReports: { kind: "count", count: 1 },
    reporterCredibility: { kind: "history", filed: 2, dismissed: 0 },
    age: "3h",
    risk: { tone: "coral", key: "admin:moderation.risk.high" },
    slaDueAt: new Date(Date.now() + 90 * 60_000).toISOString(),
    detail: {
      contentAuthor: "@casa-arroios · home listing",
      excerpt: "Bright double room in Arroios, bills included",
      thread: [],
      evidenceSnapshots: [
        {
          kind: "home",
          home: {
            title: "Bright double room in Arroios, bills included",
            blurb:
              "Queer-run flat, two flatmates, cat on site. Deposit of two months by transfer to hold the room, keys sent by post.",
            rentEuros: 520,
            city: "Lisbon",
            area: "Arroios",
            listerId: "8c2f4e71-3b6a-4d0e-9f15-2a7c9d4b6e10",
            listedAt: new Date(Date.now() - 6 * 24 * 60 * 60_000).toISOString(),
            capturedAt: new Date(Date.now() - 180 * 60_000).toISOString(),
          },
        },
      ],
      people: [
        {
          role: "Reporter",
          name: "Marta P.",
          initials: "MP",
          tone: "jade",
          meta: "Member since 2024 · enquired about the room.",
        },
        {
          role: "Reported",
          name: "@casa-arroios",
          initials: "CA",
          tone: "coral",
          meta: "Listed 6 days ago · 1 prior report.",
        },
      ],
    },
  },
  {
    id: "r-group-room",
    subjectType: "group_listing",
    subjectId: "5d9a0c3e-7f21-4b8d-a6e4-0c1b2f3d4e5a",
    severity: "medium",
    category: "Discrimination",
    chips: [
      { tone: "amber", labelKey: "admin:moderation.category.discrimination" },
    ],
    title: "Room in a housing group turns away trans flatmates",
    preview:
      "Member says the room's poster told them in a message that the flat is for cis women only, against the group's affirming pledge.",
    reporterName: "Leo R.",
    reportedName: "@joana-m",
    priorReports: { kind: "count", count: 0 },
    reporterCredibility: { kind: "new" },
    age: "5h",
    risk: { tone: "amber", key: "admin:moderation.risk.medium" },
    slaDueAt: new Date(Date.now() + 240 * 60_000).toISOString(),
    detail: {
      contentAuthor: "@joana-m · room in Porto Housing Circle",
      excerpt: "Single room near Bolhão, quiet flat",
      thread: [],
      evidenceSnapshots: [
        {
          kind: "groupRoom",
          room: {
            title: "Single room near Bolhão, quiet flat",
            description:
              "Single room in a three-bedroom flat. Looking for someone tidy who works from home now and then.",
            groupName: "Porto Housing Circle",
            neighbourhood: "Bonfim",
            priceEuros: 410,
            accessibilityInfo:
              "Second floor, stairs only. Bathroom door is 70 cm wide.",
            posterId: "f3a81b2c-6d4e-4f07-8b9a-1c2d3e4f5a6b",
            listedAt: new Date(Date.now() - 2 * 24 * 60 * 60_000).toISOString(),
            capturedAt: new Date(Date.now() - 300 * 60_000).toISOString(),
          },
        },
      ],
      people: [
        {
          role: "Reporter",
          name: "Leo R.",
          initials: "LR",
          tone: "jade",
          meta: "Member of Porto Housing Circle · asked about the room.",
        },
        {
          role: "Reported",
          name: "@joana-m",
          initials: "JM",
          tone: "coral",
          meta: "Shared the room 2 days ago · no prior reports.",
        },
      ],
    },
  },
  {
    id: "r-offtopic",
    subjectType: "post",
    subjectId: "post-trans-friends-logistics",
    severity: "low",
    category: "Off-topic",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.offTopic" }],
    title: "A heated but non-abusive disagreement was reported",
    preview:
      'Two members argued about event logistics. Reported as "hostile" but reads as a tense exchange, not a code-of-care breach.',
    reporterName: "Sofia D.",
    reportedName: "Trans & Friends",
    community: "Trans & Friends",
    reporterCredibility: { kind: "history", filed: 3, dismissed: 2 },
    age: "14h",
    risk: { tone: "jade", key: "admin:moderation.risk.low" },
  },
];

/* ── Appeals ─────────────────────────────────────────────────────────────── */

/**
 * A demo deadline `days` from now, as an ISO string. Negative days are already
 * past.
 *
 * Computed at module load rather than hardcoded because these fixtures outlive
 * any date written into them: a frozen "due 2026-01-09" reads as years overdue
 * the moment the demo is opened later, which would make every appeal in the
 * seed look like a failure of the very promise the feature is about.
 */
function demoDueInDays(days: number): string {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

export const APPEALS: Appeal[] = [
  {
    id: "a-1",
    severity: "medium",
    chips: [
      { tone: "amber", labelKey: "admin:moderation.chip.appealRestriction" },
    ],
    title: '"I was muted for a joke my friends were in on"',
    preview:
      "Member restricted for 7 days asks for a second look, says context was missed. Two members have written in support.",
    appealBy: "@dovgrey",
    pronoun: "they/them",
    initials: "DG",
    tone: "coral",
    community: "Lisbon Queers",
    age: "2d",
    status: { tone: "amber", key: "admin:moderation.status.awaiting" },
    // TS-11 demo deadlines. Relative to load rather than a frozen date, so the
    // "due in / past its window" line reads correctly whenever the demo is
    // opened rather than showing a deadline years in the past.
    slaDueAt: demoDueInDays(5),
    isOverdue: false,
    decidedAt: null,
    decision: null,
    original: {
      action: "Restricted · 7 days",
      by: "Inês M.",
      when: "2 days ago",
      reason:
        '"Hostile comment in a public thread: restricted for a week after a prior warning."',
      category: "coral",
    },
    argument:
      '"That thread was three close friends roasting each other. We do it constantly. Whoever reported it doesn\'t know us. I get how it looked from outside, but muting me for a week feels heavy for an inside joke. Ask Théo or Sofia, they were there."',
    supporters: [
      { initials: "TM", name: "Théo M.", tone: "violet" },
      { initials: "SA", name: "Sofia A.", tone: "jade" },
    ],
  },
  {
    id: "a-2",
    severity: "low",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.appealRemoval" }],
    title: "Removed member says the report was retaliation",
    preview:
      "Claims the person who reported them was the original aggressor. Requests the full thread be re-read.",
    appealBy: "@marsh.k",
    pronoun: "she/her",
    initials: "MK",
    tone: "jade",
    community: "Newly Arrived",
    age: "3d",
    status: { tone: "jade", key: "admin:moderation.status.awaiting" },
    // Deliberately past its window: without one overdue appeal in the seed,
    // the overdue chip and the "Past its window" filter are invisible offline.
    slaDueAt: demoDueInDays(-1),
    isOverdue: true,
    decidedAt: null,
    decision: null,
    original: {
      action: "Removed content",
      by: "Júlia S.",
      when: "3 days ago",
      reason: '"Reported for an aggressive reply in a housing thread."',
      category: "danger",
    },
    argument:
      "\"The person who reported me started it. They'd been needling me for days. I snapped once and got removed; they're still posting. I'm not asking for them to be punished, just for someone to read the whole thread, not only my last message.\"",
    supporters: [],
  },
  {
    id: "a-3",
    severity: "low",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.appealWarning" }],
    title: '"The link I shared was a mutual-aid fund, not spam"',
    preview:
      "Member warned for spam says the link was a member fundraiser shared on request. Offers to repost with context.",
    appealBy: "@studio.vera",
    pronoun: "she/her",
    initials: "SV",
    tone: "amber",
    community: "Trans & Friends",
    age: "20h",
    status: { tone: "jade", key: "admin:moderation.status.awaiting" },
    slaDueAt: demoDueInDays(6),
    isOverdue: false,
    decidedAt: null,
    decision: null,
    original: {
      action: "Warned · spam",
      by: "Sofia A.",
      when: "20h ago",
      reason: '"Posted an external link in a support thread."',
      category: "coral",
    },
    argument:
      "\"It was a GoFundMe for a member's top surgery, posted because someone asked how to help. I should've added context, that's on me, but calling it spam stings. Happy to repost it properly.\"",
    supporters: [{ initials: "KS", name: "Kai S.", tone: "plum" }],
  },
];

/* ── Pending ratifications (TS-12) ───────────────────────────────────────── */

/**
 * Two permanent bans waiting on a second moderator.
 *
 * The seed exists because without it the feature is invisible offline: a queue
 * that only ever fills when a real moderator asks for a real ban cannot be
 * demonstrated, reviewed, or designed against. Both rows carry the first
 * moderator's actual words, which is the field the whole surface is built
 * around — nobody should put their name to removing an account without reading
 * why it was asked for.
 */
export const PENDING_RATIFICATIONS: Ratification[] = [
  {
    id: "br-1",
    targetName: "Rui Andrade",
    targetUserId: "demo-user-rui",
    requestedByName: "Inês M.",
    requestedById: "demo-mod-ines",
    note: "Third account traced to the same person after two bans for targeting trans members in DMs. Evidence is in the linked report: same phrasing, same three targets, new handle each time.",
    reasonCode: "harassment",
    interimAction: "suspended_pending_ratification",
    requestedAt: demoDueInDays(-1),
    expiresAt: demoDueInDays(2),
    isExpired: false,
    status: "pending",
    decidedByName: null,
    decidedAt: null,
    decisionNote: null,
    reportId: "r-2",
  },
  {
    id: "br-2",
    targetName: "Unknown member",
    targetUserId: "demo-user-unknown",
    requestedByName: "Júlia S.",
    requestedById: "demo-mod-julia",
    note: "Posted another member's address and workplace in a public thread after being asked twice to take it down.",
    reasonCode: "doxxing",
    interimAction: "suspended_pending_ratification",
    requestedAt: demoDueInDays(-2),
    // Hours from lapsing, so the "about to lapse" state is visible offline.
    expiresAt: demoDueInDays(0.2),
    isExpired: false,
    status: "pending",
    decidedByName: null,
    decidedAt: null,
    decisionNote: null,
    reportId: null,
  },
];

/* ── Resolved ────────────────────────────────────────────────────────────── */

export const RESOLVED: ResolvedItem[] = [
  {
    id: "re-1",
    severity: "low",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.resolved" }],
    outcome: "Restricted · 7 days",
    outcomeTone: "jade",
    title: "Harassment in Trans & Friends",
    preview:
      'Resolved by Inês M., "Repeated DMs after a clear no. Restricted for 7 days; member notified with the policy excerpt."',
    closed: "Closed 2 min ago",
    notified: ["Member notified"],
    status: { tone: "jade", key: "admin:moderation.status.logged" },
  },
  {
    id: "re-2",
    severity: "low",
    chips: [{ tone: "jade", labelKey: "admin:moderation.chip.resolved" }],
    outcome: "Dismissed",
    outcomeTone: "coral",
    title: 'Reported "spam" was a member’s own event',
    preview:
      'Dismissed by Júlia S., "Genuine community event, not promotion. No action; reporter thanked for caution."',
    closed: "Closed 1h ago",
    notified: ["Member notified", "Reporter notified"],
    status: { tone: "jade", key: "admin:moderation.status.logged" },
  },
  {
    id: "re-3",
    severity: "emergency",
    chips: [{ tone: "danger", labelKey: "admin:moderation.chip.resolved" }],
    outcome: "Removed + banned · 9 min response",
    outcomeTone: "danger",
    title: "Doxxing with intent to intimidate",
    preview:
      'Resolved by Júlia S., "Address + threat. Content removed within 9 minutes, account banned, member offered safety resources."',
    closed: "Closed yesterday",
    notified: ["Affected member supported"],
    status: { tone: "jade", key: "admin:moderation.status.logged" },
  },
];

/* ── Drawer action grid ──────────────────────────────────────────────────── */

export type ActionKind = "neutral" | "protect" | "destruct";

export interface ModAction {
  id: string;
  labelKey: string;
  descriptionKey: string;
  kind: ActionKind;
  /** Past-tense phrase catalog key, used in the confirmation toast. */
  doneKey: string;
}

export const MOD_ACTIONS: ModAction[] = [
  {
    id: "dismiss",
    labelKey: "admin:moderation.actions.dismiss.label",
    descriptionKey: "admin:moderation.actions.dismiss.desc",
    kind: "neutral",
    doneKey: "admin:moderation.actions.dismiss.done",
  },
  {
    id: "hide",
    labelKey: "admin:moderation.actions.hide.label",
    descriptionKey: "admin:moderation.actions.hide.desc",
    kind: "protect",
    doneKey: "admin:moderation.actions.hide.done",
  },
  {
    id: "warn",
    labelKey: "admin:moderation.actions.warn.label",
    descriptionKey: "admin:moderation.actions.warn.desc",
    kind: "neutral",
    doneKey: "admin:moderation.actions.warn.done",
  },
  {
    id: "restrict",
    labelKey: "admin:moderation.actions.restrict.label",
    descriptionKey: "admin:moderation.actions.restrict.desc",
    kind: "neutral",
    doneKey: "admin:moderation.actions.restrict.done",
  },
  {
    id: "remove",
    labelKey: "admin:moderation.actions.remove.label",
    descriptionKey: "admin:moderation.actions.remove.desc",
    kind: "destruct",
    doneKey: "admin:moderation.actions.remove.done",
  },
  {
    id: "ban",
    labelKey: "admin:moderation.actions.ban.label",
    descriptionKey: "admin:moderation.actions.ban.desc",
    kind: "destruct",
    doneKey: "admin:moderation.actions.ban.done",
  },
];

/**
 * The action tiles that apply to a report's subject. Since TS-03 that is all of
 * them: `restrict` and `ban` resolve a content report to its AUTHOR server-side
 * (`account-enforcement.service.ts`) instead of 400ing, so a post that outs
 * someone can now be acted on without leaving the queue. The backend still
 * answers 400 when the subject genuinely has no author, such as a venue report
 * describing a place in prose, an unclaimed listing, or an erased author.
 *
 * ENG-484: `hide` and `remove` act on content, and `SUBJECT_TYPES_WITHOUT_CONTENT`
 * names the three subjects with none of their own to hide: a `conversation` is
 * a whole group chat (its messages are moderated per `message`), an `identity`
 * is a business mailbox (the business behind it is moderated as
 * `listing`/`business`/`company`), and a `venue` is a place described in
 * prose. The backend mirrors this same allowlist with a typed 400
 * (`moderation.service.ts`); this filter only keeps the tiles from showing in
 * the single-report drawer. The bulk decision modal keeps offering both tiles
 * for every subject and leans on that typed refusal per row.
 *
 * A `studio_release` is taken down and restored from its own panel
 * (AdminStudioReleaseActions), so the generic hide and remove tiles stay off it.
 * A `persona_post` is removed from its own panel (AdminPersonaPostActions).
 * A `studio_track` is marked or warned from the Studio flag review (Track
 * reports), so the generic tiles stay off it too.
 * A `quizshow_answer` is hidden from its game by the hosts, and the stored
 * answer ages out with the session, so the generic tiles stay off it as well.
 * A `quizshow_game` is ended or deleted from its own panel (staff act on the
 * game itself, Task 7), so the generic tiles stay off it too.
 * A `cinema_title` is taken down from the Cinema console
 * (AdminCinemaTitleReportActions), so the generic tiles stay off it too.
 */
const SUBJECT_TYPES_WITHOUT_CONTENT = new Set<ReportSubjectType>([
  "venue",
  "conversation",
  "identity",
  "studio_release",
  "studio_track",
  "persona_post",
  "quizshow_answer",
  "quizshow_game",
  "cinema_title",
]);

export function modActionsFor(subjectType: ReportSubjectType): ModAction[] {
  if (!SUBJECT_TYPES_WITHOUT_CONTENT.has(subjectType)) return MOD_ACTIONS;
  return MOD_ACTIONS.filter(
    (action) => action.id !== "hide" && action.id !== "remove",
  );
}

export interface ModReason {
  id: string;
  labelKey: string;
}

export const MOD_REASONS: ModReason[] = [
  { id: "outing", labelKey: "admin:moderation.reasons.outing" },
  { id: "doxxing", labelKey: "admin:moderation.reasons.doxxing" },
  { id: "harassment", labelKey: "admin:moderation.reasons.harassment" },
  { id: "other", labelKey: "admin:moderation.reasons.other" },
];
