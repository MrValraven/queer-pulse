import type { IconType } from "react-icons";
import {
  FiActivity,
  FiAlertCircle,
  FiArchive,
  FiAtSign,
  FiAward,
  FiBookmark,
  FiBriefcase,
  FiClipboard,
  FiClock,
  FiCornerUpLeft,
  FiCreditCard,
  FiDownload,
  FiEdit,
  FiEdit3,
  FiEyeOff,
  FiFeather,
  FiFileText,
  FiFilm,
  FiFlag,
  FiGift,
  FiGrid,
  FiHash,
  FiHeadphones,
  FiHeart,
  FiHelpCircle,
  FiHome,
  FiInbox,
  FiKey,
  FiLayers,
  FiLifeBuoy,
  FiLink,
  FiList,
  FiMail,
  FiMap,
  FiMapPin,
  FiMessageCircle,
  FiMessageSquare,
  FiMic,
  FiMusic,
  FiRadio,
  FiRepeat,
  FiRotateCcw,
  FiRss,
  FiSearch,
  FiSend,
  FiShield,
  FiShoppingBag,
  FiSlash,
  FiStar,
  FiSun,
  FiTag,
  FiThumbsUp,
  FiTrash2,
  FiUserCheck,
  FiUserMinus,
  FiUserPlus,
  FiUserX,
  FiUsers,
  FiXCircle,
} from "react-icons/fi";
import {
  LuArrowLeftRight,
  LuBadgeCheck,
  LuBookOpenText,
  LuBuilding2,
  LuCalendarCheck,
  LuCalendarCog,
  LuCalendarPlus,
  LuCalendarX,
  LuCoins,
  LuCopyright,
  LuCrown,
  LuDisc3,
  LuGavel,
  LuHandHeart,
  LuHandshake,
  LuHeartHandshake,
  LuHourglass,
  LuLightbulb,
  LuListMusic,
  LuMedal,
  LuMegaphone,
  LuNewspaper,
  LuPartyPopper,
  LuPodcast,
  LuScale,
  LuShieldAlert,
  LuShieldCheck,
  LuSnowflake,
  LuSparkles,
  LuStore,
  LuTicket,
  LuTrophy,
  LuVote,
} from "react-icons/lu";
import { collabResponseKey } from "./communityCollabNotifications";
import type { NotificationIconTone } from "../notifications.types";
import type { NotificationKind } from "./formatNotification";
import { lifecycleKeyFor } from "./notificationKindCopy";
import { safeSpaceReviewKeyFor } from "./safeSpaceReviewCopy";

/**
 * The glyph every known notification kind renders with when its row has no
 * actor avatar. A full `Record` over `NotificationKind` (the core kinds and
 * the lifecycle kinds together), so a new kind without a glyph fails to
 * compile.
 *
 * Feather is the house set; Lucide fills the themes Feather has no drawing
 * for (an open book, a ticket, a ballot, a disc, a handshake).
 *
 * The per-kind overrides in `notifications.adapters.ts` (reports, security,
 * intake, persona handoff, queue health, ban evasion, leads, cultural tasks)
 * still run after this map. The entries here agree with their default glyph,
 * so a row reads the same whichever path draws it.
 */
export const NOTIFICATION_KIND_ICONS: Record<NotificationKind, IconType> = {
  // People and connections.
  connection_request: FiUserPlus,
  connection_accepted: LuHandshake,
  vouch_received: LuHeartHandshake,
  introduction_made: FiLink,
  mention: FiAtSign,
  forum_reply: FiCornerUpLeft,
  promoted_to_member: LuPartyPopper,
  persona_endorsed: FiThumbsUp,
  persona_followed: FiHeart,

  // Events.
  event_invite: LuTicket,
  event_invite_request: FiUserPlus,
  event_invite_request_declined: LuCalendarX,
  event_invite_accepted: LuCalendarCheck,
  event_reminder: FiClock,
  waitlist_promoted: LuTicket,
  event_cancelled: LuCalendarX,
  event_updated: LuCalendarCog,
  event_cohost_invite: LuCalendarPlus,
  event_lineup_invite: FiMic,
  event_lineup_accepted: FiMic,
  event_lineup_declined: FiMic,
  event_community_invite: LuHandshake,
  event_community_invite_response: LuHandshake,
  event_rsvp: LuCalendarCheck,
  event_nearly_full: LuHourglass,
  event_announcement: LuMegaphone,
  venue_event_attachment: FiMapPin,

  // Go together.
  go_together_pair_invite: FiUserPlus,
  go_together_group_ready: FiMap,
  go_together_unmatched: FiSearch,
  go_together_member_left: FiUserMinus,
  go_together_meet_again: FiUsers,
  go_together_mutual: LuHandshake,

  // Communities.
  community_reply: FiCornerUpLeft,
  community_banned: FiSlash,
  community_post_removed: FiTrash2,
  forum_thread_reply: FiMessageSquare,
  topic_new_post: FiHash,
  join_request_received: FiUserPlus,
  join_request_approved: FiUsers,
  join_request_declined: FiUsers,
  invite_accepted: FiUserCheck,
  community_invite_received: FiMail,
  community_new_post: FiMessageSquare,
  community_announcement: LuMegaphone,
  community_resource_added: FiBookmark,
  community_member_removed: FiUserMinus,
  community_archived: FiArchive,
  community_frozen: LuSnowflake,
  community_unfrozen: FiSun,
  community_role_changed: LuCrown,
  community_ownership_transferred: LuCrown,
  community_ownership_offered: LuCrown,
  community_ownership_offer_declined: LuCrown,
  community_owner_review_requested: LuScale,
  community_tag_request_resolved: FiTag,
  community_badge_earned: FiAward,
  community_gift_received: FiGift,
  community_space_request_approved: FiGrid,
  community_space_request_declined: FiGrid,
  community_support_offered: FiLifeBuoy,
  group_added: FiUsers,
  group_invite: FiUserPlus,

  // Forum and governance.
  forum_thread_reviewed: FiMessageSquare,
  forum_co_author_credit: FiEdit3,
  governance_motion_approved: LuVote,
  governance_motion_rejected: LuVote,
  governance_motion_ready_for_review: LuGavel,
  reading_group_proposal_decided: LuBookOpenText,
  roadmap_status: LuLightbulb,

  // Businesses and the directory.
  listing_review: FiStar,
  review_replied: FiMessageCircle,
  job_application: FiBriefcase,
  listing_approved: LuStore,
  listing_co_manager_invite: FiUserPlus,
  listing_co_manager_invite_accepted: FiUserCheck,
  listing_co_manager_invite_declined: FiUserX,
  listing_owner_offer: FiKey,
  listing_claim_approved: FiKey,
  listing_claim_declined: FiKey,
  listing_edit_suggestion_accepted: FiEdit,
  listing_suggestion_live: FiMapPin,
  listing_suggestion_needs_info: FiHelpCircle,
  listing_suggestion_sent_back: FiRotateCcw,
  listing_suggestion_removed: FiXCircle,
  listing_team_invite: FiUserPlus,
  listing_team_request: FiUserPlus,
  listing_team_accepted: FiUsers,
  listing_team_member_invite: FiUserPlus,
  listing_team_member_accepted: FiUserCheck,
  group_listing_decided: FiList,
  safe_space_vouch: LuHeartHandshake,
  safe_space_review: LuShieldCheck,
  barter_proposal_received: LuArrowLeftRight,

  // Housing.
  housing_listing_match: FiHome,
  housing_viewing_requested: FiKey,
  housing_viewing_decided: FiKey,
  housing_viewing_cancelled: FiKey,
  housing_join_decided: FiHome,
  housing_listing_expiring: LuHourglass,
  housing_listing_decision: FiHome,
  landlord_suggestion_decided: LuBuilding2,
  landlord_intro_request_decided: LuBuilding2,

  // Personas.
  subprofile_credit: LuBadgeCheck,
  persona_update: LuSparkles,
  persona_import_ready: FiDownload,
  subprofile_creator_changed: FiRepeat,
  subprofile_invite: FiUserPlus,
  subprofile_co_owner_joined: FiUserCheck,
  subprofile_deleted: FiTrash2,
  subprofile_member_removed: FiUserMinus,
  persona_post: FiRss,

  // Studio.
  studio_release_published: LuDisc3,
  studio_episode_published: LuPodcast,
  studio_release_taken_down: FiEyeOff,
  studio_release_dispute_decided: LuScale,
  studio_copyright_claim_accepted: LuCopyright,
  studio_copyright_claim_declined: LuCopyright,
  studio_copyright_claim_countered: LuCopyright,
  studio_copyright_claim_decided: LuCopyright,
  studio_copyright_claim_withdrawn: LuCopyright,
  studio_track_marked: FiTag,
  studio_credit_requested: FiMusic,
  studio_credit_accepted: FiMusic,
  studio_playlist_editor_invite: LuListMusic,
  studio_playlist_editor_invite_accepted: LuListMusic,
  studio_playlist_editor_invite_declined: LuListMusic,
  studio_playlist_editor_added: LuListMusic,
  studio_purchase_claimed: FiShoppingBag,
  studio_purchase_confirmed: FiShoppingBag,
  studio_purchase_declined: FiShoppingBag,
  studio_purchase_expired: FiShoppingBag,
  studio_access_granted: FiHeadphones,
  studio_landing_preview_requested: FiRadio,
  studio_landing_preview_live: FiRadio,
  cinema_access_granted: FiFilm,
  cinema_submission_decided: FiFilm,
  cinema_credited: FiFilm,

  // Magazine.
  magazine_issue_published: LuNewspaper,
  magazine_piece_message: FiMail,
  magazine_piece_commissioned: FiFeather,
  magazine_piece_stage_changed: FiFileText,
  magazine_piece_published: LuNewspaper,
  magazine_pitch_passed: FiFileText,
  writer_application_approved: FiFeather,
  writer_application_declined: FiFeather,
  story_submission_decided: FiFileText,

  // Recognition.
  xp_level_up: LuTrophy,
  badge_earned: FiAward,
  ambassador_granted: LuMedal,
  ambassador_revoked: LuMedal,
  changemaker_nomination_approved: FiStar,
  changemaker_nomination_dismissed: FiStar,

  // Volunteering and funding.
  volunteer_application_received: LuHandHeart,
  volunteer_application_decided: LuHandHeart,
  volunteer_team_invite: LuHandHeart,
  volunteer_team_accepted: LuHandHeart,
  volunteer_team_declined: LuHandHeart,
  volunteer_team_left: LuHandHeart,
  funding_deadline_soon: LuCoins,
  funding_deadline_changed: LuCoins,

  // Safety and moderation.
  report_filed: FiFlag,
  community_report_filed: FiFlag,
  report_resolved: FiFlag,
  report_received: FiFlag,
  appeal_resolved: LuScale,
  moderation_outcome: LuShieldAlert,
  moderation_queue_alert: FiActivity,
  concern_update: FiAlertCircle,
  ban_evasion_escalation_raised: FiUserX,
  ban_evasion_escalation_resolved: FiArchive,

  // Staff duty mail.
  admin_queue_item: FiLayers,
  lead_assigned: FiUserCheck,
  cultural_task_assigned: FiClipboard,
  cultural_task_batch_assigned: FiClipboard,

  // Account and requests to the platform.
  security_new_sign_in: FiShield,
  account_export_ready: FiShield,
  account_deletion_final_warning: FiShield,
  dsar_resolved: FiShield,
  intake_reviewed: FiInbox,
  verification_update: FiUserCheck,
  submission_decided: FiSend,
  card_expiring: FiCreditCard,
};

/**
 * The colour family every known notification kind's icon tile draws with,
 * one per area of the app (see `NotificationIconTone`). A full `Record` over
 * `NotificationKind`, so a new kind without a tone fails to compile.
 *
 * The alert-coloured overrides in `notifications.adapters.ts` (an emergency
 * report, a critical, warning or recovered queue alert) leave the tone off,
 * so their own wash stays.
 */
export const NOTIFICATION_KIND_TONES: Record<
  NotificationKind,
  NotificationIconTone
> = {
  // People and connections.
  connection_request: "violet",
  connection_accepted: "violet",
  vouch_received: "violet",
  introduction_made: "violet",
  mention: "violet",
  forum_reply: "violet",
  promoted_to_member: "violet",
  persona_endorsed: "violet",
  persona_followed: "violet",

  // Events.
  event_invite: "coral",
  event_invite_request: "coral",
  event_invite_request_declined: "coral",
  event_invite_accepted: "coral",
  event_reminder: "coral",
  waitlist_promoted: "coral",
  event_cancelled: "coral",
  event_updated: "coral",
  event_cohost_invite: "coral",
  event_lineup_invite: "coral",
  event_lineup_accepted: "coral",
  event_lineup_declined: "coral",
  event_community_invite: "coral",
  event_community_invite_response: "coral",
  event_rsvp: "coral",
  event_nearly_full: "coral",
  event_announcement: "coral",
  venue_event_attachment: "coral",

  // Go together.
  go_together_pair_invite: "coral",
  go_together_group_ready: "coral",
  go_together_unmatched: "coral",
  go_together_member_left: "coral",
  go_together_meet_again: "coral",
  go_together_mutual: "coral",

  // Communities.
  community_reply: "violet",
  community_banned: "violet",
  community_post_removed: "violet",
  forum_thread_reply: "violet",
  topic_new_post: "violet",
  join_request_received: "violet",
  join_request_approved: "violet",
  join_request_declined: "violet",
  invite_accepted: "violet",
  community_invite_received: "violet",
  community_new_post: "violet",
  community_announcement: "violet",
  community_resource_added: "violet",
  community_member_removed: "violet",
  community_archived: "violet",
  community_frozen: "violet",
  community_unfrozen: "violet",
  community_role_changed: "violet",
  community_ownership_transferred: "violet",
  community_ownership_offered: "violet",
  community_ownership_offer_declined: "violet",
  community_owner_review_requested: "violet",
  community_tag_request_resolved: "violet",
  community_badge_earned: "amber",
  community_gift_received: "amber",
  community_space_request_approved: "violet",
  community_space_request_declined: "violet",
  community_support_offered: "jade",
  group_added: "violet",
  group_invite: "violet",

  // Forum and governance.
  forum_thread_reviewed: "violet",
  forum_co_author_credit: "violet",
  governance_motion_approved: "violet",
  governance_motion_rejected: "violet",
  governance_motion_ready_for_review: "violet",
  reading_group_proposal_decided: "violet",
  roadmap_status: "violet",

  // Businesses and the directory.
  listing_review: "jade",
  review_replied: "jade",
  job_application: "jade",
  listing_approved: "jade",
  listing_co_manager_invite: "jade",
  listing_co_manager_invite_accepted: "jade",
  listing_co_manager_invite_declined: "jade",
  listing_owner_offer: "jade",
  listing_claim_approved: "jade",
  listing_claim_declined: "jade",
  listing_edit_suggestion_accepted: "jade",
  listing_suggestion_live: "jade",
  listing_suggestion_needs_info: "jade",
  listing_suggestion_sent_back: "jade",
  listing_suggestion_removed: "jade",
  listing_team_invite: "jade",
  listing_team_request: "jade",
  listing_team_accepted: "jade",
  listing_team_member_invite: "jade",
  listing_team_member_accepted: "jade",
  group_listing_decided: "jade",
  safe_space_vouch: "jade",
  safe_space_review: "jade",
  barter_proposal_received: "jade",

  // Housing.
  housing_listing_match: "jade",
  housing_viewing_requested: "jade",
  housing_viewing_decided: "jade",
  housing_viewing_cancelled: "jade",
  housing_join_decided: "jade",
  housing_listing_expiring: "jade",
  housing_listing_decision: "jade",
  landlord_suggestion_decided: "jade",
  landlord_intro_request_decided: "jade",

  // Personas.
  subprofile_credit: "rose",
  persona_update: "rose",
  persona_import_ready: "rose",
  subprofile_creator_changed: "rose",
  subprofile_invite: "rose",
  subprofile_co_owner_joined: "rose",
  subprofile_deleted: "rose",
  subprofile_member_removed: "rose",
  persona_post: "rose",

  // Studio.
  studio_release_published: "rose",
  studio_episode_published: "rose",
  studio_release_taken_down: "rose",
  studio_release_dispute_decided: "rose",
  studio_copyright_claim_accepted: "rose",
  studio_copyright_claim_declined: "rose",
  studio_copyright_claim_countered: "rose",
  studio_copyright_claim_decided: "rose",
  studio_copyright_claim_withdrawn: "rose",
  studio_track_marked: "rose",
  studio_credit_requested: "rose",
  studio_credit_accepted: "rose",
  studio_playlist_editor_invite: "rose",
  studio_playlist_editor_invite_accepted: "rose",
  studio_playlist_editor_invite_declined: "rose",
  studio_playlist_editor_added: "rose",
  studio_purchase_claimed: "rose",
  studio_purchase_confirmed: "rose",
  studio_purchase_declined: "rose",
  studio_purchase_expired: "rose",
  studio_access_granted: "rose",
  studio_landing_preview_requested: "rose",
  studio_landing_preview_live: "rose",
  cinema_access_granted: "rose",
  cinema_submission_decided: "jade",
  cinema_credited: "rose",

  // Magazine.
  magazine_issue_published: "rose",
  magazine_piece_message: "rose",
  magazine_piece_commissioned: "rose",
  magazine_piece_stage_changed: "rose",
  magazine_piece_published: "rose",
  magazine_pitch_passed: "rose",
  writer_application_approved: "rose",
  writer_application_declined: "rose",
  story_submission_decided: "rose",

  // Recognition.
  xp_level_up: "amber",
  badge_earned: "amber",
  ambassador_granted: "amber",
  ambassador_revoked: "amber",
  changemaker_nomination_approved: "amber",
  changemaker_nomination_dismissed: "amber",

  // Volunteering and funding.
  volunteer_application_received: "jade",
  volunteer_application_decided: "jade",
  volunteer_team_invite: "jade",
  volunteer_team_accepted: "jade",
  volunteer_team_declined: "jade",
  volunteer_team_left: "jade",
  funding_deadline_soon: "jade",
  funding_deadline_changed: "jade",

  // Safety and moderation.
  report_filed: "plum",
  community_report_filed: "plum",
  report_resolved: "plum",
  report_received: "plum",
  appeal_resolved: "plum",
  moderation_outcome: "plum",
  moderation_queue_alert: "plum",
  concern_update: "plum",
  ban_evasion_escalation_raised: "plum",
  ban_evasion_escalation_resolved: "plum",

  // Staff duty mail.
  admin_queue_item: "plum",
  lead_assigned: "plum",
  cultural_task_assigned: "plum",
  cultural_task_batch_assigned: "plum",

  // Account and requests to the platform.
  security_new_sign_in: "plum",
  account_export_ready: "plum",
  account_deletion_final_warning: "plum",
  dsar_resolved: "plum",
  intake_reviewed: "plum",
  verification_update: "plum",
  submission_decided: "jade",
  card_expiring: "plum",
};

/**
 * Kinds that are good news for the reader whatever their payload says:
 * something was approved, accepted, earned, opened or went live for them.
 */
const ALWAYS_CELEBRATED_KINDS: ReadonlySet<NotificationKind> =
  new Set<NotificationKind>([
    "connection_accepted",
    "vouch_received",
    "safe_space_vouch",
    "introduction_made",
    "promoted_to_member",
    "event_invite_accepted",
    "event_lineup_accepted",
    "volunteer_team_accepted",
    "waitlist_promoted",
    "join_request_approved",
    "invite_accepted",
    "listing_approved",
    "xp_level_up",
    "badge_earned",
    "community_badge_earned",
    "community_gift_received",
    "writer_application_approved",
    "changemaker_nomination_approved",
    "magazine_piece_commissioned",
    "magazine_piece_published",
    "listing_co_manager_invite_accepted",
    "community_space_request_approved",
    "ambassador_granted",
    "go_together_group_ready",
    "go_together_mutual",
    "forum_co_author_credit",
    "governance_motion_approved",
    "listing_claim_approved",
    "listing_edit_suggestion_accepted",
    "listing_suggestion_live",
    "persona_endorsed",
    "persona_followed",
    "subprofile_co_owner_joined",
    "studio_credit_accepted",
    "studio_playlist_editor_invite_accepted",
    "studio_playlist_editor_added",
    "studio_purchase_confirmed",
    "studio_access_granted",
    "cinema_access_granted",
    "studio_landing_preview_live",
    "listing_team_accepted",
    "listing_team_member_accepted",
  ]);

/**
 * Core kinds whose news turns on one payload field, and that field. The
 * resolved `${kind}.${value}` matches the catalog key `formatNotification`
 * picks for the row.
 */
const CORE_OUTCOME_FIELD: Partial<Record<NotificationKind, string>> = {
  housing_viewing_decided: "decision",
  housing_join_decided: "decision",
  volunteer_application_decided: "status",
  story_submission_decided: "decision",
  verification_update: "decision",
  intake_reviewed: "status",
};

/**
 * The outcome keys that are good news for the reader. Each one is a catalog
 * key under `notifications:type.*`, so its EN copy can be read beside it.
 */
const CELEBRATED_OUTCOME_KEYS: ReadonlySet<string> = new Set<string>([
  "housing_viewing_decided.accepted",
  "housing_join_decided.accepted",
  "volunteer_application_decided.accepted",
  "story_submission_decided.accepted",
  "story_submission_decided.commissioned",
  "verification_update.approved",
  "intake_reviewed.resolved",
  "event_community_invite_response.accepted",
  "safe_space_review.nomination_awarded",
  "safe_space_review.nomination_awarded.owner",
  "safe_space_review.badge_restored.owner",
  "submission_decided.partner_application.accepted",
  "submission_decided.barter_proposal.accepted",
  "submission_decided.resource_suggestion.accepted",
  "community_role_changed.owner",
  "community_role_changed.co_owner",
  "community_role_changed.mod",
  "community_ownership_transferred.you",
  "forum_thread_reviewed.approved",
  "group_listing_decided.live",
  "landlord_suggestion_decided.live",
  "landlord_intro_request_decided.accepted",
  "reading_group_proposal_decided.approved",
  "housing_listing_decision.approve",
  "studio_copyright_claim_decided.owner.rejected",
  "studio_copyright_claim_decided.claimant.upheld",
  "cinema_submission_decided.accepted",
]);

/** A string payload field, or `undefined` when it is missing or not a string. */
function payloadText(payload: unknown, field: string): string | undefined {
  if (typeof payload !== "object" || payload === null) return undefined;
  const value = (payload as Record<string, unknown>)[field];
  return typeof value === "string" && value !== "" ? value : undefined;
}

/**
 * The outcome-bearing key of a row: the same `${kind}.${outcome}` shape the
 * catalog uses, or the bare kind when the payload names no outcome.
 */
function outcomeKeyOf(kind: NotificationKind, payload: unknown): string {
  if (kind === "safe_space_review") return safeSpaceReviewKeyFor(payload);
  if (kind === "event_community_invite_response") {
    return collabResponseKey(payload);
  }
  if (kind === "submission_decided") {
    const submissionKind = payloadText(payload, "kind");
    const outcome = payloadText(payload, "outcome");
    return submissionKind && outcome
      ? `${kind}.${submissionKind}.${outcome}`
      : kind;
  }
  const outcomeField = CORE_OUTCOME_FIELD[kind];
  if (outcomeField) {
    const outcome = payloadText(payload, outcomeField);
    return outcome ? `${kind}.${outcome}` : kind;
  }
  return lifecycleKeyFor(kind, payload);
}

/**
 * Whether a row is good news for its reader: approved, accepted, earned, live,
 * joined. A decided kind celebrates only on its positive outcomes. Declines,
 * removals, cancellations, warnings, staff duty mail and rows that ask the
 * reader to answer something all stay plain.
 */
export function isCelebrationNotification(
  kind: NotificationKind,
  payload: unknown,
): boolean {
  if (ALWAYS_CELEBRATED_KINDS.has(kind)) return true;
  return CELEBRATED_OUTCOME_KEYS.has(outcomeKeyOf(kind, payload));
}
