import type { Formatters } from "../../../shared/i18n/format";
import type { TFunction, TranslateOptions } from "../../../shared/i18n/types";
import { OPEN_CALLS_TOPIC_TAG } from "../../forum/funding/funding.data";
import { formatLisbonDeadline } from "../../forum/funding/fundingDates";
import {
  CINEMA_CREDIT_ROLES,
  type CinemaCreditRole,
} from "../../cinema/api/cinema.types";
import { STUDIO_CREDIT_ROLES } from "../../studio/api/studio.types";
import { STUDIO_PURCHASE_DECLINE_REASONS } from "../../studio/api/studioPurchases.types";
import type { NotifType } from "../notifications.types";
import type { BellNotificationKind } from "./notificationKinds.generated";

/**
 * ENG-409. Thirty-one kinds the backend has been writing (its
 * `NotificationType` enum in `src/notifications/entities/notification.entity.ts`)
 * that this client had no entry for, so every one of them rendered the
 * unknown-kind fallback, "You have a new notification." They live here, in
 * their own module, to keep `formatNotification.ts` under its function-length
 * cap; `formatNotification.ts` spreads the category map below into
 * `KIND_CATEGORY`.
 *
 * The kind names themselves come from the backend: `BellNotificationKind` is
 * generated from its kind spec into `notificationKinds.generated.ts`. This
 * list stays hand-picked, because it decides which kinds the lifecycle copy
 * below handles, and `LifecycleNotificationKind` keeps only the picks that
 * are real bell kinds. A misspelled pick therefore drops out of the type, and
 * its key in `LIFECYCLE_KIND_CATEGORY` fails the build as an unknown property.
 *
 * Every copy token below reads only a field the backend's per-type
 * `clientPayloadKeys` (its kind spec in `src/notifications/kinds/`) forwards,
 * and every token is read defensively: several emit sites started writing
 * their named fields only recently, and rows stored before the backend
 * forwarded those fields keep the older payload, so a row missing a field
 * still reads as a whole sentence.
 */
type HandPickedLifecycleKind =
  // The community fan-outs and staff notices.
  | "community_new_post"
  | "community_announcement"
  | "community_resource_added"
  | "community_member_removed"
  | "community_archived"
  | "community_frozen"
  | "community_unfrozen"
  | "community_role_changed"
  | "community_ownership_transferred"
  // PRD-514. An owner offered the member a community (to the offered member),
  // and the offered member declined (to the owner who offered it). Both carry
  // the other member as `actorId` and name the community.
  | "community_ownership_offered"
  | "community_ownership_offer_declined"
  | "community_owner_review_requested"
  // Staff duty mail: a staff member was put in charge of a lead.
  | "lead_assigned"
  // Staff duty mail: a Cultural Production task, or a guide's batch of tasks,
  // was assigned to a staff member.
  | "cultural_task_assigned"
  | "cultural_task_batch_assigned"
  | "community_tag_request_resolved"
  // A host's announcement to a gathering's guests.
  | "event_announcement"
  // The verdict on a forum thread its author sent to review.
  | "forum_thread_reviewed"
  // PRD-408. A thread's author credited the member as its co-author. Carries
  // the author as `actorId` unless the byline is masked (anonymous or
  // QueerPulse Official), plus `threadSlug` and `threadTitle`.
  | "forum_co_author_credit"
  // A member motion screened by platform staff, and the staff alert for one.
  | "governance_motion_approved"
  | "governance_motion_rejected"
  | "governance_motion_ready_for_review"
  // The LOC-19 approval queues plus the housing listing decision.
  | "group_listing_decided"
  | "landlord_suggestion_decided"
  | "landlord_intro_request_decided"
  | "reading_group_proposal_decided"
  | "housing_listing_decision"
  // Business directory claims and corrections.
  | "listing_claim_approved"
  | "listing_claim_declined"
  | "listing_edit_suggestion_accepted"
  | "venue_event_attachment"
  // PRD-433. A business listing the member suggested: live, a question for
  // them, sent back to review, or removed.
  | "listing_suggestion_live"
  | "listing_suggestion_needs_info"
  | "listing_suggestion_sent_back"
  | "listing_suggestion_removed"
  // Personas.
  | "persona_endorsed"
  | "persona_followed"
  | "subprofile_invite"
  | "subprofile_co_owner_joined"
  | "subprofile_deleted"
  | "subprofile_member_removed"
  // Funding & Grants (P3). A saved open call is about to close (stage `7d` or
  // `1d`), or its deadline moved. System-driven, no actor; the payload carries
  // `threadSlug`, `threadTitle`, `deadline` and, for the reminder, `stage`.
  | "funding_deadline_soon"
  | "funding_deadline_changed"
  // Studio v2. A persona the member follows published a release in Studio.
  // Bundled on the persona; the payload names the persona and the newest
  // release, and carries no actor (the human behind a persona stays unnamed).
  | "studio_release_published"
  // Studio open pages. Our team took one of the member's releases down, or
  // decided on their dispute about one. Always delivered, no actor. The
  // payload names the release only (`releaseId`, `releaseTitle`, and
  // `outcome` on a decision); the reason and the reply are read on the
  // release page, which the row opens.
  | "studio_release_taken_down"
  | "studio_release_dispute_decided"
  // Studio safety. A copyright claim about a track: accepted (to the owners;
  // the track is withheld), declined and countered (to the claimant),
  // decided (to both; `recipientRole` and `outcome` pick the sentence),
  // withdrawn (to the owners), and our team marking a track (`change`).
  // In-app only, always delivered, no actor; payloads name the track only.
  | "studio_copyright_claim_accepted"
  | "studio_copyright_claim_declined"
  | "studio_copyright_claim_countered"
  | "studio_copyright_claim_decided"
  | "studio_copyright_claim_withdrawn"
  | "studio_track_marked"
  // Studio discovery. A persona of the member's was credited on a track, or
  // a credit the member's persona asked for was accepted. Both carry persona
  // names only; the member behind either persona never reaches the payload.
  | "studio_credit_requested"
  | "studio_credit_accepted"
  // Studio v3. A musician or DJ persona the member follows posted an update.
  // Bundled on the persona; the payload names the persona and carries the
  // first 80 characters of the newest post, and no actor.
  | "persona_post"
  // Studio artist kinds. A persona the member follows published an episode
  // of a podcast show. Bundled like studio_release_published; the payload
  // names the persona, the show and the newest episode, and no actor.
  | "studio_episode_published"
  // Studio collaborative playlists. The counterpart member is the actor (the
  // owner on an invite or a pick, the invitee on an answer); the payload
  // names the playlist, and the persona on a pick.
  | "studio_playlist_editor_invite"
  | "studio_playlist_editor_invite_accepted"
  | "studio_playlist_editor_invite_declined"
  | "studio_playlist_editor_added"
  // Studio purchases. Payment records: a payment waiting for the persona's
  // members (bundled on the persona), and the buyer's answer. They name
  // personas and item titles only and leave the buyer out.
  | "studio_purchase_claimed"
  | "studio_purchase_confirmed"
  | "studio_purchase_declined"
  | "studio_purchase_expired"
  // Studio landing v2. Our team opened Studio for the member (empty payload),
  // asked to play a track by a persona the member runs on the Studio page
  // (bundled on the persona), or the track went live there (bundled on the
  // persona too). Persona and track names only; no actor.
  | "studio_access_granted"
  | "studio_landing_preview_requested"
  | "studio_landing_preview_live"
  // Cinema. Our team opened Cinema for the member (empty payload), answered a
  // submission (names the film and the decision), or a persona the member
  // runs was credited on a film (names the persona, the role and the film).
  // None bundles and none carries an actor.
  | "cinema_access_granted"
  | "cinema_submission_decided"
  | "cinema_credited"
  // Meet the team: the payload names a persona and a listing only.
  | "listing_team_invite"
  | "listing_team_request"
  | "listing_team_accepted"
  // Members on the business team: the invited member and the business side.
  // The payload names a listing and a member only; no actor.
  | "listing_team_member_invite"
  | "listing_team_member_accepted";

/** The hand-picked lifecycle kinds, held to the generated bell kind list. */
export type LifecycleNotificationKind = Extract<
  BellNotificationKind,
  HandPickedLifecycleKind
>;

/**
 * Which tab each of these kinds files under, following the neighbours already
 * in `KIND_CATEGORY`: activity inside a community or a persona is
 * "community", news about a gathering is "events", and the platform's word on
 * something the member submitted (or duty mail for staff) is "platform".
 */
export const LIFECYCLE_KIND_CATEGORY: Record<
  LifecycleNotificationKind,
  NotifType
> = {
  community_new_post: "community",
  community_announcement: "community",
  community_resource_added: "community",
  community_member_removed: "community",
  community_archived: "community",
  // Staff notices about their own community's state, the same tab as the
  // space-request decisions.
  community_frozen: "community",
  community_unfrozen: "community",
  community_role_changed: "community",
  community_ownership_transferred: "community",
  community_ownership_offered: "community",
  community_ownership_offer_declined: "community",
  // Staff duty mail that deep-links into a console, the same tab as
  // community_report_filed.
  community_owner_review_requested: "platform",
  // Staff duty mail, the same tab as community_owner_review_requested.
  lead_assigned: "platform",
  // Staff duty mail, the same tab as lead_assigned.
  cultural_task_assigned: "platform",
  cultural_task_batch_assigned: "platform",
  community_tag_request_resolved: "community",
  event_announcement: "events",
  // A gathering listed at the member's venue is gathering news.
  venue_event_attachment: "events",
  forum_thread_reviewed: "platform",
  // A fellow member putting your name on their thread is activity between
  // members, the same tab as subprofile_credit.
  forum_co_author_credit: "community",
  governance_motion_approved: "platform",
  governance_motion_rejected: "platform",
  governance_motion_ready_for_review: "platform",
  group_listing_decided: "platform",
  landlord_suggestion_decided: "platform",
  landlord_intro_request_decided: "platform",
  reading_group_proposal_decided: "platform",
  housing_listing_decision: "platform",
  listing_claim_approved: "platform",
  listing_claim_declined: "platform",
  listing_edit_suggestion_accepted: "platform",
  // The platform's word on a listing the member suggested, the same tab as
  // listing_approved.
  listing_suggestion_live: "platform",
  listing_suggestion_needs_info: "platform",
  listing_suggestion_sent_back: "platform",
  listing_suggestion_removed: "platform",
  // Persona activity, the same tab as subprofile_credit/persona_update.
  persona_endorsed: "community",
  persona_followed: "community",
  subprofile_invite: "community",
  subprofile_co_owner_joined: "community",
  subprofile_deleted: "community",
  subprofile_member_removed: "community",
  // A saved call's deadline news, the tab housing_listing_expiring uses.
  funding_deadline_soon: "platform",
  funding_deadline_changed: "platform",
  // New music from a persona the member follows, the same tab as
  // persona_update.
  studio_release_published: "community",
  // An update from a persona the member follows, the same tab as
  // studio_release_published.
  persona_post: "community",
  // A new episode from a persona the member follows, beside new releases.
  studio_episode_published: "community",
  // The platform's word on the member's own release, the same tab as
  // moderation_outcome.
  studio_release_taken_down: "platform",
  studio_release_dispute_decided: "platform",
  // Our team's word on a claim or a track, the same tab as the takedowns.
  studio_copyright_claim_accepted: "platform",
  studio_copyright_claim_declined: "platform",
  studio_copyright_claim_countered: "platform",
  studio_copyright_claim_decided: "platform",
  studio_copyright_claim_withdrawn: "platform",
  studio_track_marked: "platform",
  // Requests about a persona the member owns, the same tab as
  // subprofile_invite.
  studio_credit_requested: "community",
  studio_credit_accepted: "community",
  // Invitations between members and persona co-owner news, the same tab as
  // subprofile_invite.
  studio_playlist_editor_invite: "community",
  studio_playlist_editor_invite_accepted: "community",
  studio_playlist_editor_invite_declined: "community",
  studio_playlist_editor_added: "community",
  // Payment records for the persona's members and for the buyer, the same
  // tab as the persona rows above.
  studio_purchase_claimed: "community",
  studio_purchase_confirmed: "community",
  studio_purchase_declined: "community",
  studio_purchase_expired: "community",
  // Our team's word on the member's Studio access, the platform tab; requests
  // about a persona the member runs, the same tab as the credit rows.
  studio_access_granted: "platform",
  studio_landing_preview_requested: "community",
  studio_landing_preview_live: "community",
  // Cinema: our team's word on the member's access and on a submission, the
  // platform tab; a credit on a persona the member runs, the same tab as
  // `studio_credit_requested`.
  cinema_access_granted: "platform",
  cinema_submission_decided: "platform",
  cinema_credited: "community",
  // Meet the team: the payload names a persona and a listing only.
  listing_team_invite: "community",
  listing_team_request: "community",
  listing_team_accepted: "community",
  // Members on the business team, the same tab as the persona rows.
  listing_team_member_invite: "community",
  listing_team_member_accepted: "community",
};

export function isLifecycleKind(
  type: string,
): type is LifecycleNotificationKind {
  return Object.prototype.hasOwnProperty.call(LIFECYCLE_KIND_CATEGORY, type);
}

/**
 * The payload field each outcome-bearing kind branches its copy on, and the
 * closed set of values that have their own sentence. A value outside the set
 * (or a missing field) keeps the flat `type.<kind>.*` copy, the same one-step
 * degradation `volunteerApplicationDecidedKeyFor` and its siblings use.
 */
const OUTCOME_FIELDS: Partial<
  Record<LifecycleNotificationKind, { field: string; values: string[] }>
> = {
  // Studio safety: what our team changed on the track.
  studio_track_marked: {
    field: "change",
    values: ["explicit", "content_warning"],
  },
  forum_thread_reviewed: {
    field: "decision",
    values: ["approved", "rejected"],
  },
  // Cinema: our team's answer on a submission.
  cinema_submission_decided: {
    field: "decision",
    values: ["accepted", "declined"],
  },
  // `hidden` (PRD-463) is the post-publication takedown on
  // /admin/housing-groups; un-hiding sends `live` again.
  group_listing_decided: {
    field: "decision",
    values: ["live", "question", "declined", "hidden"],
  },
  landlord_suggestion_decided: {
    field: "decision",
    values: ["live", "review", "removed"],
  },
  landlord_intro_request_decided: {
    field: "decision",
    values: ["accepted", "declined"],
  },
  reading_group_proposal_decided: {
    field: "decision",
    values: ["approved", "declined"],
  },
  housing_listing_decision: {
    field: "decision",
    values: ["approve", "request_changes", "reject", "take_down"],
  },
  community_role_changed: {
    field: "role",
    values: ["owner", "co_owner", "mod", "member"],
  },
  funding_deadline_soon: { field: "stage", values: ["7d", "1d"] },
};

function payloadString(payload: unknown, field: string): string | undefined {
  if (typeof payload !== "object" || payload === null) return undefined;
  const value = (payload as Record<string, unknown>)[field];
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

/**
 * The kinds whose sentence ends on a named thing ("…: {title}."). A row with
 * no value for that field reads a whole sentence of its own, written without
 * the name, so no fallback phrase ever has to stand in at the end of one.
 */
const NO_VALUE_VARIANTS: Partial<
  Record<LifecycleNotificationKind, { field: string; variant: string }>
> = {
  community_resource_added: { field: "title", variant: "untitled" },
  community_tag_request_resolved: { field: "label", variant: "unlabelled" },
  venue_event_attachment: { field: "eventTitle", variant: "untitled" },
};

/**
 * The mirror image of `NO_VALUE_VARIANTS`: kinds whose original sentence
 * names nothing, and whose payload gained a name on the backend later. A row
 * carrying the field reads the `.<variant>` sentence that names it; a row
 * stored before the backend forwarded the field keeps the original flat
 * sentence.
 */
const NAMED_VARIANTS: Partial<
  Record<LifecycleNotificationKind, { field: string; variant: string }>
> = {
  persona_endorsed: { field: "subprofileName", variant: "named" },
  persona_followed: { field: "subprofileName", variant: "named" },
  governance_motion_approved: { field: "title", variant: "titled" },
  governance_motion_rejected: { field: "title", variant: "titled" },
  governance_motion_ready_for_review: { field: "title", variant: "titled" },
  listing_claim_approved: { field: "listingName", variant: "named" },
  listing_claim_declined: { field: "listingName", variant: "named" },
};

/**
 * The catalog subkey one of these kinds (or `event_reminder` / `event_rsvp`) reads its copy
 * from. Any other type passes through unchanged.
 *
 * `event_reminder` is here for PRD-404: the backend now writes the
 * gathering's `eventTitle`, and a row that carries it names the gathering
 * (`event_reminder.titled`). Rows written before that change carry no title
 * and keep the original sentence.
 *
 * `event_rsvp` follows the same pattern: a host's RSVP row that carries the
 * `eventTitle` names the event (`event_rsvp.titled`), and a row stored before
 * the backend forwarded it keeps the flat "your event" sentence. The
 * personalized `.textNamed` variant exists under both keys.
 */
export function lifecycleKeyFor(type: string, payload: unknown): string {
  if (type === "event_reminder" || type === "event_rsvp") {
    return payloadString(payload, "eventTitle") ? `${type}.titled` : type;
  }
  if (!isLifecycleKind(type)) return type;
  // The incoming owner gets their own sentence; everyone else, and every
  // row stored before `youAreNowOwner` reached the client, keeps the neutral
  // "changed hands" one.
  if (type === "community_ownership_transferred") {
    const isYou =
      (payload as { youAreNowOwner?: unknown } | null)?.youAreNowOwner === true;
    return isYou ? `${type}.you` : type;
  }
  // Studio safety: one kind reaches two audiences, so the row names its
  // audience and the outcome picks the sentence; anything else reads the
  // kind's neutral sentence.
  if (type === "studio_copyright_claim_decided") {
    const role = payloadString(payload, "recipientRole");
    const outcome = payloadString(payload, "outcome");
    const isKnown =
      (role === "owner" || role === "claimant") &&
      (outcome === "upheld" || outcome === "rejected");
    return isKnown ? `${type}.${role}.${outcome}` : type;
  }
  const named = NAMED_VARIANTS[type];
  if (named) {
    return payloadString(payload, named.field)
      ? `${type}.${named.variant}`
      : type;
  }
  const noValue = NO_VALUE_VARIANTS[type];
  if (noValue) {
    return payloadString(payload, noValue.field)
      ? type
      : `${type}.${noValue.variant}`;
  }
  const outcome = OUTCOME_FIELDS[type];
  if (!outcome) return type;
  const value = payloadString(payload, outcome.field);
  return value && outcome.values.includes(value) ? `${type}.${value}` : type;
}

/**
 * The payload tokens each kind's copy interpolates. Each one is resolved to
 * the payload's own value when it is a non-empty string, or else to
 * `type.<kind>.<token>Fallback`, so no row ever shows a bare `{token}`. The
 * three fields in `NO_VALUE_VARIANTS` are absent here: a row missing one reads
 * its own variant sentence, which never interpolates that field.
 *
 * The moderator's words to the member (`reason`, `reviewNote`, a rejected
 * motion's `note`) are absent too: they travel on the row's own `reason`
 * field (see `notificationReason.ts`), and every `.meta` of these kinds is
 * the kind's short label (PRD-402).
 */
const TOKEN_FIELDS: Partial<Record<LifecycleNotificationKind, string[]>> = {
  community_new_post: ["communityName"],
  community_announcement: ["communityName"],
  community_resource_added: ["communityName"],
  community_member_removed: ["communityName"],
  community_archived: ["communityName"],
  community_frozen: ["communityName"],
  community_unfrozen: ["communityName"],
  community_role_changed: ["communityName"],
  community_ownership_transferred: ["communityName"],
  community_ownership_offered: ["communityName"],
  community_ownership_offer_declined: ["communityName"],
  community_owner_review_requested: ["communityName"],
  // The task or guide title sits at the end of the row; a payload without
  // it reads the kind's fallback phrase.
  cultural_task_assigned: ["taskTitle"],
  cultural_task_batch_assigned: ["guideTitle"],
  // The gathering's title sits mid-sentence in both `.text` and
  // `.textNamed`, so a row stored before the backend forwarded the title
  // reads "one of your gatherings" there.
  event_announcement: ["title"],
  forum_thread_reviewed: ["title"],
  // The thread's title sits at the end of both `.text` and `.textNamed`, so a
  // row missing it reads "a thread" there.
  forum_co_author_credit: ["threadTitle"],
  group_listing_decided: ["listingTitle", "groupName"],
  landlord_suggestion_decided: ["landlordName"],
  landlord_intro_request_decided: ["landlordName"],
  reading_group_proposal_decided: ["book"],
  housing_listing_decision: ["title"],
  venue_event_attachment: ["listingName"],
  // PRD-433. The business's public name sits mid-sentence in every one of
  // these, so a row missing it reads "the place you suggested" there.
  listing_suggestion_live: ["listingName"],
  listing_suggestion_needs_info: ["listingName"],
  listing_suggestion_sent_back: ["listingName"],
  listing_suggestion_removed: ["listingName"],
  subprofile_invite: ["subprofileName"],
  subprofile_co_owner_joined: ["subprofileName"],
  subprofile_deleted: ["subprofileName"],
  subprofile_member_removed: ["subprofileName"],
  funding_deadline_soon: ["threadTitle"],
  funding_deadline_changed: ["threadTitle"],
  studio_release_published: ["subprofileName", "releaseTitle"],
  persona_post: ["subprofileName", "excerpt"],
  studio_episode_published: ["subprofileName", "releaseTitle", "trackTitle"],
  // The title opens the takedown sentence and closes the decision one; a
  // row missing it reads "One of your releases" or "your release" there.
  studio_release_taken_down: ["releaseTitle"],
  studio_release_dispute_decided: ["releaseTitle"],
  // Studio safety: every sentence names the track; a row missing it reads
  // the kind's fallback phrase.
  studio_copyright_claim_accepted: ["trackTitle"],
  studio_copyright_claim_declined: ["trackTitle"],
  studio_copyright_claim_countered: ["trackTitle"],
  studio_copyright_claim_decided: ["trackTitle"],
  studio_copyright_claim_withdrawn: ["trackTitle"],
  studio_track_marked: ["trackTitle"],
  studio_credit_requested: [
    "requestingPersonaName",
    "creditedPersonaName",
    "trackTitle",
  ],
  studio_credit_accepted: ["creditedPersonaName", "trackTitle"],
  studio_playlist_editor_invite: ["playlistName"],
  studio_playlist_editor_invite_accepted: ["playlistName"],
  studio_playlist_editor_invite_declined: ["playlistName"],
  studio_playlist_editor_added: ["playlistName", "personaName"],
  // Studio purchases: every sentence names the artist and the item; a row
  // missing either reads the kind's fallback phrase.
  studio_purchase_claimed: ["artistName", "itemTitle"],
  studio_purchase_confirmed: ["artistName", "itemTitle"],
  studio_purchase_declined: ["artistName", "itemTitle"],
  studio_purchase_expired: ["artistName", "itemTitle"],
  // Studio landing v2: a row missing either name reads the kind's fallback
  // phrase. `studio_access_granted` has an empty payload and no tokens.
  studio_landing_preview_requested: ["personaName", "trackTitle"],
  studio_landing_preview_live: ["mainPersonaName", "trackTitle"],
  // Cinema: a row missing a name reads the kind's fallback phrase.
  // `cinema_access_granted` has an empty payload and no tokens, and the
  // `role` of `cinema_credited` resolves in `applyLifecycleTokens`.
  cinema_submission_decided: ["filmTitle"],
  cinema_credited: ["personaName", "filmTitle"],
  // Meet the team: the payload names a persona and a listing only.
  listing_team_invite: ["listingName", "personaName"],
  listing_team_request: ["listingName", "personaName"],
  listing_team_accepted: ["listingName", "personaName"],
  // Members on the business team: a row missing a name reads the kind's
  // fallback phrase.
  listing_team_member_invite: ["listingName"],
  listing_team_member_accepted: ["listingName", "memberName"],
};

/** Studio credit role slug to its `notifications:studioCreditRole.*` key. */
const STUDIO_CREDIT_ROLE_CATALOG_KEY: Record<string, string> = {
  featured: "featured",
  producer: "producer",
  "co-writer": "coWriter",
  mixing: "mixing",
  mastering: "mastering",
  remix: "remix",
  "cover-art": "coverArt",
  other: "other",
};

/** Cinema credit role slug to its `notifications:cinemaCreditRole.*` key. A
 *  total record, so a role added to the contract fails to compile until it is
 *  named here. */
const CINEMA_CREDIT_ROLE_CATALOG_KEY: Record<CinemaCreditRole, string> = {
  director: "director",
  co_director: "coDirector",
  writer: "writer",
  producer: "producer",
  cinematographer: "cinematographer",
  editor: "editor",
  composer: "composer",
  cast: "cast",
  other: "other",
};

/**
 * The business-listing fields a member can suggest a correction to, mirroring
 * `EDIT_SUGGESTION_FIELDS` in the backend's
 * `src/listings/dto/create-edit-suggestion.dto.ts`. `other` is absent on
 * purpose: it names no field, so it reads as the generic fallback phrase.
 */
const EDIT_SUGGESTION_FIELDS = new Set<string>([
  "hours",
  "address",
  "phone",
  "website",
  "description",
]);

/**
 * PRD-514. Both ownership offer sentences open on the other member: the owner
 * who offered, or the member who declined. A row whose actor did not resolve
 * (an erased or inactive account) still reads as a whole sentence through the
 * kind's `nameFallback`; a resolved actor renders the `textNamed` variant. A
 * no-op for every other type, so `formatNotification` calls it
 * unconditionally.
 */
export function applyOwnershipOfferNameToken(
  type: string,
  tokens: TranslateOptions,
  t: TFunction,
  actorDisplayName: string | undefined,
): void {
  if (
    type !== "community_ownership_offered" &&
    type !== "community_ownership_offer_declined"
  ) {
    return;
  }
  tokens.name =
    actorDisplayName?.trim() || t(`notifications:type.${type}.nameFallback`);
}

/**
 * Overwrites, on `tokens`, every payload value these kinds interpolate with
 * its defensively resolved form (see `TOKEN_FIELDS`). A no-op for any other
 * type, so `formatNotification` can call it unconditionally.
 */
export function applyLifecycleTokens(
  type: string,
  payload: unknown,
  tokens: TranslateOptions,
  t: TFunction,
): void {
  if (!isLifecycleKind(type)) return;
  for (const field of TOKEN_FIELDS[type] ?? []) {
    tokens[field] =
      payloadString(payload, field) ??
      t(`notifications:type.${type}.${field}Fallback`);
  }
  if (type === "studio_credit_requested" || type === "studio_credit_accepted") {
    // The role arrives as a slug and reads in the member's language through
    // the notifications catalog's own role labels (the studio namespace is
    // not loaded on the bell); a slug this client cannot name reads as the
    // kind's fallback phrase.
    const role = payloadString(payload, "role");
    tokens.role =
      role && (STUDIO_CREDIT_ROLES as readonly string[]).includes(role)
        ? t(
            `notifications:studioCreditRole.${STUDIO_CREDIT_ROLE_CATALOG_KEY[role]}`,
          )
        : t(`notifications:type.${type}.roleFallback`);
  }
  if (type === "cinema_credited") {
    // The role arrives as a contract slug (`co_director`) and reads in the
    // member's language through the notifications catalog; a slug this client
    // cannot name reads as the neutral `other` role.
    const role = payloadString(payload, "role");
    tokens.role =
      role && (CINEMA_CREDIT_ROLES as readonly string[]).includes(role)
        ? t(
            `notifications:cinemaCreditRole.${CINEMA_CREDIT_ROLE_CATALOG_KEY[role as CinemaCreditRole]}`,
          )
        : t("notifications:cinemaCreditRole.other");
  }
  if (type === "studio_purchase_declined") {
    // The decline reason arrives as a code and reads in the buyer's language
    // through the notifications catalog; a code this client cannot name (or
    // a row without one) reads the kind's fallback phrase. The artist's
    // written note never reaches the bell.
    const reason = payloadString(payload, "declineReason");
    tokens.reason =
      reason &&
      (STUDIO_PURCHASE_DECLINE_REASONS as readonly string[]).includes(reason)
        ? t(`notifications:purchaseDeclineReason.${reason}`)
        : t("notifications:type.studio_purchase_declined.reasonFallback");
  }
  if (type === "listing_edit_suggestion_accepted") {
    // `field` arrives as a machine value (`hours`); the copy needs the
    // member-facing name of that part of their listing.
    const field = payloadString(payload, "field");
    tokens.field =
      field && EDIT_SUGGESTION_FIELDS.has(field)
        ? t(
            `notifications:type.listing_edit_suggestion_accepted.field.${field}`,
          )
        : t(
            "notifications:type.listing_edit_suggestion_accepted.fieldFallback",
          );
  }
}

/**
 * The deadline a funding notification names, as a Lisbon date and time: the
 * reminders run on Lisbon time, and the facts panel shows the same clock. A
 * row with no readable deadline, or rendered without formatters, reads the
 * kind's own fallback phrase.
 */
export function fundingDeadlineToken(
  type: string,
  payload: unknown,
  t: TFunction,
  fmt?: Formatters,
): string {
  const deadline = payloadString(payload, "deadline");
  if (!fmt || !deadline || Number.isNaN(Date.parse(deadline))) {
    return t(`notifications:type.${type}.dateFallback`);
  }
  return formatLisbonDeadline(fmt, deadline);
}

/**
 * The open-calls topic's name in the reader's language, for a
 * `topic_new_post` row about it; null for every other row.
 */
export function openCallsTopicLabel(
  type: string,
  payload: unknown,
  t: TFunction,
): string | null {
  if (type !== "topic_new_post") return null;
  return payloadString(payload, "topicSlug") === OPEN_CALLS_TOPIC_TAG
    ? t("notifications:type.topic_new_post.openCallsLabel")
    : null;
}

/** The text key of a row: a persona that shares its show's name reads
 *  "Late Bloomers published X." (studio_episode_published only; the plural
 *  forms follow `count`). The fallbacks differ, so equal tokens are real names. */
export function textVariantOf(
  type: string,
  tokens: TranslateOptions,
): "text" | "textSameName" {
  return type === "studio_episode_published" &&
    typeof tokens.subprofileName === "string" &&
    tokens.subprofileName === tokens.releaseTitle
    ? "textSameName"
    : "text";
}
