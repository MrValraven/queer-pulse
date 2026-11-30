/**
 * The single, shared reason taxonomy for the whole reporting → moderation loop
 * (spec 04). It replaces the four per-surface string arrays that used to live in
 * ReportPage / feed.data / ReportReplyModal / FlagModal. `reasonCode` is stable
 * and server-owned; the human labels are localized here on the client.
 *
 * In live mode the authoritative list comes from `GET /reports/reasons`
 * (see reports.api.ts + useReportReasons); this module is the demo fallback and
 * the label source both modes render.
 */

/** What can be reported. `subjectType` + `subjectId` identify the target. */
export type ReportSubjectType =
  | "member"
  | "post"
  | "reply"
  | "venue"
  | "message"
  | "community"
  | "housing"
  | "flatmate"
  | "landlord"
  | "listing"
  | "event"
  | "business"
  | "company"
  | "job"
  | "subprofile"
  // A review, addressed by its uuid, on ANY of the three surfaces that carry
  // one: a directory listing (`listing_reviews`), an employer
  // (`company_reviews`) or a home (`housing_reviews`). One code covers all
  // three on purpose, so a moderator's takedown means the same thing wherever
  // the review sits and the taxonomy does not grow a value per vertical.
  //
  // ONE SUBJECT COVERS THE REVIEW AND THE REPLY UNDER IT. The reviewed party's
  // single public answer lives on the review row and is not separately
  // reportable: a reply read without the review it answers is not the same
  // statement. The backend's `review` resolver therefore shows a moderator
  // both halves and refuses an account action when a reply exists, since
  // nothing on the wire says which half was reported.
  | "review"
  | "magazine_comment"
  // ONE photograph in a gathering's album (`event_photos`). `event` already
  // existed and is the wrong grain: acting on it takes down the whole gathering
  // over one image. Until this existed, a photo of an identifiable person at a
  // queer event could be removed only by its uploader or an organizer, who on
  // the reports that matter most are the people being complained about.
  | "event_photo"
  // ONE tenant's recommendation of a landlord (`landlord_recommendations`).
  // Same grain problem, sharper: `landlord` reports the whole entry, and these
  // recommendations are how tenants warn each other, so acting on a complaint
  // about one took down every other tenant's warning with it.
  | "landlord_recommendation"
  // ONE volunteering opportunity (`volunteer_opportunities`), addressed by the
  // opportunity's SLUG, the same handle `GET /volunteering/:slug` and the
  // public opportunity page use.
  //
  // Nothing in this taxonomy reached the volunteering directory before, so a
  // scam posting, an unsafe placement or a host organization that is not
  // affirming could only be raised through the Contact form: a different
  // queue, with no subject attached, that the moderation console cannot
  // cluster or resolve against the listing. `job` is the nearest-looking
  // neighbour and the wrong one, because a `job` subject is a slug in the paid
  // work directory, a different table entirely.
  //
  // Mirrors the backend `ReportSubjectType.Volunteering`, backed by
  // `AddVolunteeringReportSubjectAndAnonymousFloodKey1813000000000`.
  | "volunteering"
  // PRD-356: a GROUP messaging conversation, addressed by the conversation's
  // own uuid (never a DM — a DM has no group-shaped "report this thread"
  // control; reporting a DM counterpart still files as `member`). Shaped on
  // `community`, the closest analogue: a group is a body of member-authored
  // conversation with an owner who answers for it, exactly like a community
  // and its owner. Mirrors the backend `ReportSubjectType.Conversation`,
  // backed by `AddGroupConsentInvitesAndDissolve` (adds the value to
  // `reports_subject_type_enum`).
  | "conversation"
  // Business mailboxes (spec 2026-09-20): a business, persona or company
  // identity, addressed by its uuid, reported by one of its CUSTOMERS
  // (current or former) from a thread with it. The identity's own staff get
  // 403, and nobody else can even open the thread this report grows out of.
  // Mirrors the backend `ReportSubjectType.Identity`, backed by migration
  // `AddIdentityReportSubject1821281000000`.
  | "identity"
  // PRD-443: ONE room shared inside a housing group (`group_listings`),
  // addressed by the room's uuid. `housing` names a member listing by slug in
  // a different table, so a group room had no report control at all. Mirrors
  // the backend `ReportSubjectType.GroupListing`, backed by migration
  // `AddGroupListingReportSubject1829500200000`.
  | "group_listing"
  // Studio v1 (2026-10-08): ONE published Studio release, addressed by its
  // uuid. Staff take it down and restore it from the report drawer's Studio
  // panel. Mirrors the backend `ReportSubjectType.StudioRelease`.
  | "studio_release"
  // Studio safety (2026-10-14): ONE Studio track, addressed by its uuid.
  // Staff mark it explicit, add a content warning, or take its release down
  // from the flag review's Track reports. A `copyright` reason routes to the
  // claim form and is never filed. Mirrors `ReportSubjectType.StudioTrack`.
  | "studio_track"
  // Studio v3 (2026-10-13): ONE persona post (an "update"), addressed by its
  // uuid. Staff remove it from the report drawer's post panel. Mirrors the
  // backend `ReportSubjectType.PersonaPost`.
  | "persona_post"
  // Pulse Live (2026-10-19): ONE player-written answer in a live game (a party answer), addressed by its uuid. Hosts hide it in the game; staff act on the account. Mirrors the backend ReportSubjectType.QuizshowAnswer.
  | "quizshow_answer"
  // Pulse Live (2026-10-20): ONE live game that is not tied to an event, addressed by its session id. Anyone with a player row may report it, removed players included. Staff end or delete the game from the report drawer's own panel. Mirrors the backend ReportSubjectType.QuizshowGame.
  | "quizshow_game"
  // Community badges (contract section 7): ONE gift on a member's name line,
  // addressed by the gift's uuid. Only the recipient may file it. It goes to
  // platform moderation alone and stays out of the community reports queue.
  // Mirrors the backend `ReportSubjectType.CommunityGift`.
  | "community_gift"
  // Cinema v1 (2026-11-30): ONE film or short in the Cinema catalogue,
  // addressed by the title's uuid. Upholding a report takes the film down
  // with `report_upheld`. Mirrors the backend `ReportSubjectType.CinemaTitle`.
  | "cinema_title";

export type ReasonCode =
  | "outing"
  | "doxxing"
  | "harassment"
  | "hate_speech"
  | "unwanted_contact"
  | "impersonation"
  | "discrimination"
  | "spam"
  | "off_topic"
  | "venue_safety"
  | "venue_staff"
  | "venue_accessibility"
  | "housing_unsafe"
  | "housing_scam"
  | "funding_scam"
  | "not_affirming"
  | "off_platform"
  // System-filed listing codes, NEVER member-selectable. `ListingsService`
  // sets them when it files through the reports pipeline: `listing_dispute`
  // when somebody contests a listing, `listing_owner_notify` for the
  // owner-outreach task a suggested listing enqueues. They are deliberately
  // absent from every `SUBJECT_REASONS` entry, mirroring the backend, which
  // also keeps them out of the `REASON_CODES` list `POST /reports` validates
  // against. They are here because reports carrying them DO reach the
  // moderation queue, and a code the label tables cannot resolve renders a
  // blank title on a live row.
  | "listing_dispute"
  | "listing_owner_notify"
  // Studio safety: lyrics that attack people for who they are (severity and
  // transparency read it as `hate_speech`), and an explicit track the
  // artist left unmarked.
  | "hateful_lyrics"
  | "untagged_explicit"
  // Someone else's music or artwork used without permission (Studio v1).
  | "copyright"
  // Studio purchases: an artist persona that took a buyer's payment and did
  // not confirm it. Offered on a persona (subprofile) report only.
  | "payment_never_confirmed"
  | "other";

/** Stable code → human label. Labels are the only thing that gets localized. */
export const REASON_LABELS: Record<ReasonCode, string> = {
  outing: "Outing / sharing private identity without consent",
  doxxing: "Sharing personal or location data (doxxing)",
  harassment: "Targeted harassment or threats",
  hate_speech: "Hate speech or a slur",
  unwanted_contact: "Unwanted contact after being asked to stop",
  impersonation: "Misrepresentation or impersonation",
  discrimination: "Discrimination or misgendering",
  spam: "Spam or self-promotion",
  off_topic: "Off-topic or disruptive",
  venue_safety: "A harassment or safety incident at the space",
  venue_staff: "Staff didn't intervene when needed",
  venue_accessibility: "An accessibility problem",
  housing_unsafe: "Unsafe, discriminatory, or misrepresented housing",
  housing_scam: "Scam or fake listing",
  funding_scam: "Scam, fake fundraiser or fake grant",
  not_affirming: "Not LGBTQ+ affirming: broke the community pledge",
  off_platform: "Asked to pay or move off-platform",
  // System-filed (see the `ReasonCode` union). Labelled so any code to label
  // lookup is total, never offered as a report option.
  listing_dispute: "Dispute or claim of a business listing",
  listing_owner_notify: "Owner outreach: suggested listing",
  copyright: "Uses someone else's music or artwork without permission",
  hateful_lyrics: "Hateful lyrics",
  untagged_explicit: "Explicit but not marked",
  payment_never_confirmed: "Took my payment and did not confirm it",
  other: "Something else, explained in detail",
};

/**
 * Stable code → catalog key. `reasonCode` is the value that gets stored on the
 * report (server-owned, stable across languages) — never the translated label.
 * `ReportPage.tsx` and `FlagModal.tsx` (the two in-namespace consumers) resolve
 * these with `t()` at render time instead of reading `REASON_LABELS` directly.
 * `REASON_LABELS` itself is left untouched: `forum`/`feed`/`admin` (outside this
 * sweep's scope) still depend on its plain-English shape.
 */
export const REASON_LABEL_KEYS: Record<ReasonCode, string> = {
  outing: "safety:reason.outing",
  doxxing: "safety:reason.doxxing",
  harassment: "safety:reason.harassment",
  hate_speech: "safety:reason.hateSpeech",
  unwanted_contact: "safety:reason.unwantedContact",
  impersonation: "safety:reason.impersonation",
  discrimination: "safety:reason.discrimination",
  spam: "safety:reason.spam",
  off_topic: "safety:reason.offTopic",
  venue_safety: "safety:reason.venueSafety",
  venue_staff: "safety:reason.venueStaff",
  venue_accessibility: "safety:reason.venueAccessibility",
  housing_unsafe: "safety:reason.housingUnsafe",
  housing_scam: "safety:reason.housingScam",
  funding_scam: "safety:reason.fundingScam",
  not_affirming: "safety:reason.notAffirming",
  off_platform: "safety:reason.offPlatform",
  listing_dispute: "safety:reason.listingDispute",
  listing_owner_notify: "safety:reason.listingOwnerNotify",
  copyright: "safety:reason.copyright",
  hateful_lyrics: "safety:reason.hatefulLyrics",
  untagged_explicit: "safety:reason.untaggedExplicit",
  payment_never_confirmed: "safety:reason.paymentNeverConfirmed",
  other: "safety:reason.other",
};

/**
 * Which reason codes are offered per subject type. Every subject also gets
 * `other`. Emergency severity (outing / doxxing / threat) is derived
 * server-side — the reporter never chooses it.
 */
export const SUBJECT_REASONS: Record<ReportSubjectType, ReasonCode[]> = {
  // `hate_speech` sits beside `harassment` here for the same reason it does on
  // `post`: reporting a PERSON for a slur had no code of its own, so it had to
  // be filed as `discrimination`. Severity lands the same either way, but the
  // taxonomy the transparency report and the moderator queue read then said
  // the platform receives no hate-speech reports about people, only about
  // their posts, which is a false picture of what members are living through.
  member: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "unwanted_contact",
    "impersonation",
    "discrimination",
    "other",
  ],
  post: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    // Funding & Grants: a fake fundraiser or a grant that asks for a fee. Same
    // severity band as `housing_scam` server-side.
    "funding_scam",
    "spam",
    "off_topic",
    "other",
  ],
  reply: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "spam",
    "off_topic",
    // Funding & Grants: a reply under a fundraiser or an open call can push
    // its own payment route or a fake grant. Mirrors the backend's `Reply`
    // set; shown only on Funding & Grants threads (`withFundingScamFor`).
    "funding_scam",
    "other",
  ],
  venue: [
    "venue_safety",
    "discrimination",
    "venue_staff",
    "venue_accessibility",
    "other",
  ],
  message: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "unwanted_contact",
    "spam",
    "other",
  ],
  // A whole community, reported by a member or by somebody looking in from
  // outside. Shaped on `post`, the closest analogue: a community is a body of
  // member-authored posting, and the harms it can carry are the harms a post
  // can carry. `outing` and `doxxing` are the load-bearing additions. A
  // community whose culture is to name who turned up, or to circulate
  // somebody's address, transition status or old name, is exactly the shape
  // that needs the one-hour emergency band, and while this list held three
  // codes the worst a reporter could say about it was `hate_speech`, which
  // tops out at medium.
  community: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "spam",
    "off_topic",
    "other",
  ],
  // `outing` and `doxxing` lead all three housing subjects for the reason they
  // lead `member` and `message`: a landlord threatening to tell somebody's
  // family, or a flatmate posting their address, transition status or old
  // name, is the central physical danger in queer housing, and it is the only
  // thing here that earns the one-hour emergency band. Without them a housing
  // report topped out at high.
  housing: [
    "outing",
    "doxxing",
    "housing_scam",
    "housing_unsafe",
    "not_affirming",
    "discrimination",
    "off_platform",
    "harassment",
    "other",
  ],
  flatmate: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "not_affirming",
    "discrimination",
    "impersonation",
    "unwanted_contact",
    "other",
  ],
  landlord: [
    "outing",
    "doxxing",
    "not_affirming",
    "discrimination",
    "harassment",
    "hate_speech",
    "impersonation",
    "spam",
    "other",
  ],
  // Business-directory listing (`src/features/marketing/listBusiness`), mirrors
  // the backend's `ReportSubjectType.Listing` reason set exactly — no new
  // codes: `housing_scam`'s "Scam or fake listing" label covers a listing
  // that doesn't exist / is fraudulent, `spam` covers self-promotion abuse,
  // `venue_safety` covers a safety incident at the business, `discrimination`
  // covers discriminatory or otherwise inappropriate content/practices, and
  // `other` (with free-text detail) covers inaccurate/outdated info.
  listing: ["housing_scam", "spam", "venue_safety", "discrimination", "other"],
  // An event (`src/features/myevents` report-an-event flow). No new codes:
  // `hate_speech` and `harassment` cover an abusive/threatening event or
  // its promotion, `discrimination` covers an exclusionary event, `spam`
  // covers self-promotion abuse, `venue_safety` covers a harassment or
  // safety incident at the gathering, `off_topic` covers "this shouldn't be
  // here", and `other` (free-text detail) covers anything else. Mirrors the
  // backend `ReportSubjectType.Event` reason set exactly.
  event: [
    "hate_speech",
    "harassment",
    "discrimination",
    "venue_safety",
    "spam",
    "off_topic",
    "other",
  ],
  // A business-directory business/company/job posting (`src/features/economy`).
  // Same shape as `listing` — `housing_scam`'s "Scam or fake listing" label
  // covers a fake/fraudulent business, `spam` covers self-promotion abuse,
  // `venue_safety` covers a safety incident, `discrimination` covers
  // discriminatory content/practices, and `other` covers inaccurate info.
  business: ["housing_scam", "spam", "venue_safety", "discrimination", "other"],
  // An employer/company profile. `housing_scam` ("Scam or fake listing")
  // covers a fake company, `discrimination` a discriminatory employer,
  // `harassment` targeted abuse, `spam` self-promotion abuse, `other` else.
  company: ["housing_scam", "discrimination", "harassment", "spam", "other"],
  // A job posting. `housing_scam` ("Scam or fake listing") covers a fake/
  // fraudulent job, `spam` self-promotion abuse, `discrimination` a
  // discriminatory ad, `harassment` targeted abuse, `other` anything else.
  job: ["housing_scam", "spam", "discrimination", "harassment", "other"],
  // A member subprofile / persona (`src/features/subprofiles`). Person-shaped
  // like `member`/`flatmate`: `harassment`, `impersonation` (a persona
  // impersonating someone), `discrimination`, `spam`, and `other`.
  subprofile: [
    "harassment",
    "impersonation",
    "discrimination",
    "spam",
    "payment_never_confirmed",
    "other",
  ],
  // A directory-listing review. Mirrors the backend's
  // `ReportSubjectType.Review` reason set exactly, with no new codes:
  // `harassment` covers an abusive review, `hate_speech` a slur,
  // `discrimination` a discriminatory one, `housing_scam` ("Scam or fake
  // listing") a fake/planted review, `spam` self-promotion abuse, and `other`
  // (free-text) anything else.
  review: [
    "harassment",
    "hate_speech",
    "discrimination",
    "housing_scam",
    "spam",
    "other",
  ],
  // A public reader comment on a magazine article (CNT-10). Mirrors the
  // backend's `ReportSubjectType.MagazineComment` reason set exactly — same
  // shape as `reply`.
  magazine_comment: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "spam",
    "off_topic",
    "other",
  ],
  // One photograph in a gathering's album. Mirrors the backend's
  // `ReportSubjectType.EventPhoto` set exactly. `outing` and `doxxing` lead
  // deliberately, and not only for ordering: they are the only two codes
  // `deriveSeverity` maps to the emergency band, and a photograph of a face at
  // a queer event outs somebody in a way a paragraph of text cannot. A list
  // without them would route exactly the report this control exists for into
  // the ordinary queue, which is the failure this catalogue exists to prevent.
  // `venue_safety` is absent because a photo is not an incident at a place,
  // and `off_topic` because an album has no topic to be off.
  event_photo: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "impersonation",
    "spam",
    "other",
  ],
  // One tenant's recommendation of a landlord. Mirrors the backend's
  // `ReportSubjectType.LandlordRecommendation` set exactly, which is the
  // `landlord` set unchanged: a complaint about a single recommendation raises
  // exactly what a complaint about the whole entry raises, and the only thing
  // that differs is how much a moderator takes down when they act. Identical
  // sets also mean a moderator reading both never has to learn which codes
  // exist at which grain.
  landlord_recommendation: [
    "outing",
    "doxxing",
    "not_affirming",
    "discrimination",
    "harassment",
    "hate_speech",
    "impersonation",
    "spam",
    "other",
  ],
  // A volunteering opportunity. Mirrors the backend `SUBJECT_REASONS`
  // entry for `ReportSubjectType.Volunteering` exactly, in the same order.
  //
  // `not_affirming` sits high because volunteering is unpaid time handed to an
  // organization on the strength of it being safe to be queer around, and the
  // pledge is what that promise is made of. `venue_safety` is here because a
  // shift puts a member in a room with strangers at a real address on a stated
  // date. `outing` and `doxxing` lead because they are the only two codes
  // `deriveSeverity` maps to the emergency band, and an opportunity page is the
  // poster's prose about who is involved: a page naming the people who run an
  // HIV service or a trans support group outs them to everyone who reads it.
  volunteering: [
    "outing",
    "doxxing",
    "not_affirming",
    "discrimination",
    "venue_safety",
    "harassment",
    "housing_scam",
    "spam",
    "other",
  ],
  // PRD-356: a group conversation. Shaped on `community` exactly (same codes,
  // same order) rather than on `message`: a group report is about the group
  // itself (its name, its description, who its owner lets in), the way a
  // community report is about the community, not about one message in it. As
  // of this change the backend's `reason-catalogue.ts` had not yet landed its
  // own `conversation` entry (a sibling change in flight); this list is
  // expected to be reconciled against it once it does, and should match
  // exactly, since `GET /reports/reasons` renders the server's list in live
  // mode and this is only the demo-mode fallback + label source.
  conversation: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "spam",
    "off_topic",
    "other",
  ],
  // A business, persona or company, reported by a customer from their
  // thread with it. Mirrors the backend's `SUBJECT_REASONS[ReportSubjectType
  // .Identity]` exactly, order included: the two thread-shaped codes lead
  // (`harassment`, `hate_speech`) because a customer reporting a business is
  // almost always reporting what happened inside the conversation itself,
  // then `unwanted_contact` for a business that keeps writing after being
  // asked to stop, `housing_scam` ("Scam or fake listing") for a fake or
  // fraudulent business, `spam` for self-promotion abuse, `venue_safety` for
  // an incident at the business's own space, `discrimination` for
  // discriminatory conduct, and `other` for anything else. `outing` and
  // `doxxing` are absent on purpose: those codes describe what a PERSON did
  // to another person, and the person behind a business reply stays
  // reachable and reportable on their own profile, unaffected by this
  // subject.
  identity: [
    "harassment",
    "hate_speech",
    "unwanted_contact",
    "housing_scam",
    "spam",
    "venue_safety",
    "discrimination",
    "other",
  ],
  // PRD-443: one room inside a housing group. Mirrors the backend's
  // `SUBJECT_REASONS[ReportSubjectType.GroupListing]`, which is the `housing`
  // set unchanged: a group room is the same kind of advert for the same kind
  // of home, so a reader raises the same concerns about it.
  group_listing: [
    "outing",
    "doxxing",
    "housing_scam",
    "housing_unsafe",
    "not_affirming",
    "discrimination",
    "off_platform",
    "harassment",
    "other",
  ],
  // A Studio release (Studio v1). Order as the backend's reason catalogue
  // lists it, plus `copyright` (coordinator amendment, 2026-10-08): someone
  // else's music or cover art used without permission. `outing` and
  // `doxxing` are here because lyrics and liner notes can name people. The
  // live list comes from GET /reports/reasons; this is the fallback.
  studio_release: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "impersonation",
    "copyright",
    "discrimination",
    "untagged_explicit",
    "spam",
    "other",
  ],
  // A Studio track (Studio safety). Order as the backend's reason catalogue
  // lists it. `copyright` stays offered so the report modal can route it to
  // the claim form; filing it answers 422 `studio_use_copyright_claim`.
  studio_track: [
    "hateful_lyrics",
    "untagged_explicit",
    "impersonation",
    "harassment",
    "outing",
    "spam",
    "copyright",
    "other",
  ],
  // A persona post (Studio v3). Order as the backend's reason catalogue
  // lists it. The live list comes from GET /reports/reasons; this is the
  // fallback. `outing` and `doxxing` lead because a post can name people or
  // places.
  persona_post: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "impersonation",
    "discrimination",
    "spam",
    "other",
  ],
  // A player-written answer in a Pulse Live game. Order as the backend's
  // reason catalogue lists it.
  quizshow_answer: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "spam",
    "other",
  ],
  // A live game that is not tied to an event (Pulse Live). Order as the
  // backend's reason catalogue lists it.
  quizshow_game: [
    "hate_speech",
    "harassment",
    "discrimination",
    "outing",
    "doxxing",
    "untagged_explicit",
    "spam",
    "other",
  ],
  // A community gift note (contract section 7). Mirrors the backend's
  // `SUBJECT_REASONS[ReportSubjectType.CommunityGift]` in the same order.
  // `outing` and `doxxing` stay on the list because a note can name people
  // or places.
  community_gift: [
    "harassment",
    "hate_speech",
    "discrimination",
    "outing",
    "doxxing",
    "spam",
    "other",
  ],
  // A Cinema film or short. Mirrors the backend's
  // `SUBJECT_REASONS[ReportSubjectType.CinemaTitle]` in contract 4.10 order.
  // `copyright` is filed as a report: `copyrightClaimRouteFor` answers null
  // for every subject outside Studio.
  cinema_title: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "impersonation",
    "copyright",
    "discrimination",
    "untagged_explicit",
    "spam",
    "other",
  ],
};

export interface ReasonOption {
  code: ReasonCode;
  label: string;
}

/**
 * `funding_scam` is offered on posts and replies server-side, and belongs on
 * Funding & Grants threads alone: every other surface reporting a post or a
 * reply leaves it out.
 */
export function withFundingScamFor<Option extends { code: string }>(
  options: readonly Option[],
  isFundingThread: boolean,
): Option[] {
  return isFundingThread
    ? [...options]
    : options.filter((option) => option.code !== "funding_scam");
}

/** The reason options a given surface should render, as `{ code, label }`. */
export function reasonsFor(subjectType: ReportSubjectType): ReasonOption[] {
  return SUBJECT_REASONS[subjectType].map((code) => ({
    code,
    label: REASON_LABELS[code],
  }));
}
