import type { TFunction } from "../../shared/i18n/types";
import type { AuditEntryDTO } from "./api/moderation.api";

/**
 * Audit-trail action code → catalog key (FE-ADM-26). The drawer used to render
 * `action.replace(/_/g, " ")`, which surfaced raw server codes as lowercase
 * English fragments ("hide content", "appeal overturned") in every locale.
 *
 * The `admin:members.timeline.action.*` family already labels every
 * `ModActionCode` for the member drawer's timeline, so those keys are reused
 * verbatim. Only the two codes the audit trail adds on top of the action set
 * (`created`, `appeal_overturned`) get their own `admin:moderation.action.*`
 * keys. Kept `Partial` because the DTO's `action` may widen server-side.
 */
export const AUDIT_ACTION_LABEL_KEY: Partial<Record<string, string>> = {
  created: "admin:moderation.action.created",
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
  appeal_overturned: "admin:moderation.action.appealOverturned",
  // PRD-360: a moderator opened the conversation around a message report.
  conversation_context_viewed:
    "admin:moderation.action.conversationContextViewed",
  // ENG-245: a staff "delete for everyone" on a member's message.
  message_deleted_by_staff: "admin:moderation.action.messageDeletedByStaff",
  // PRD-361: a moderator opened the file attached to a reported message.
  report_message_attachment_viewed:
    "admin:moderation.action.reportMessageAttachmentViewed",
  // Studio v1: grants name the member; takedown and restore name only the
  // release (the note carries its id), so the trail never ties a persona to
  // its owner.
  studio_access_granted: "admin:moderation.action.studioAccessGranted",
  studio_access_revoked: "admin:moderation.action.studioAccessRevoked",
  // A staff member dismissed a Studio access request; the trail names the
  // member, the same as a grant.
  studio_access_request_dismissed:
    "admin:moderation.action.studioAccessRequestDismissed",
  // Early access: an admin turned an unlaunched feature on or off for one
  // member; the note names the feature.
  early_access_granted: "admin:moderation.action.earlyAccessGranted",
  early_access_revoked: "admin:moderation.action.earlyAccessRevoked",
  // An admin paused or turned back on one member's invites; the note says
  // which.
  invite_access_changed: "admin:moderation.action.inviteAccessChanged",
  studio_release_taken_down: "admin:moderation.action.studioReleaseTakenDown",
  studio_release_restored: "admin:moderation.action.studioReleaseRestored",
  // Studio safety: the trail names only the claim and the track.
  studio_track_marked_explicit:
    "admin:moderation.action.studioTrackMarkedExplicit",
  studio_track_warning_added: "admin:moderation.action.studioTrackWarningAdded",
  studio_copyright_claim_accepted:
    "admin:moderation.action.studioCopyrightClaimAccepted",
  studio_copyright_claim_declined:
    "admin:moderation.action.studioCopyrightClaimDeclined",
  studio_copyright_claim_upheld:
    "admin:moderation.action.studioCopyrightClaimUpheld",
  studio_copyright_claim_rejected:
    "admin:moderation.action.studioCopyrightClaimRejected",
  // Studio v3: staff removed a reported persona post. Names the persona
  // only, like the release takedown rows.
  persona_post_removed: "admin:moderation.action.personaPostRemoved",
  // A staff look at an unfinished creator draft; the note names only the kind
  // and the id.
  creator_draft_viewed: "admin:moderation.action.creatorDraftViewed",
  // Pulse Live: staff ended or deleted a reported game, with a reason.
  quizshow_game_ended: "admin:moderation.action.quizshowGameEnded",
  quizshow_game_deleted: "admin:moderation.action.quizshowGameDeleted",
  // Pulse Live: staff published, unpublished or deleted a quiz template.
  quizshow_template_published:
    "admin:moderation.action.quizshowTemplatePublished",
  quizshow_template_unpublished:
    "admin:moderation.action.quizshowTemplateUnpublished",
  quizshow_template_deleted: "admin:moderation.action.quizshowTemplateDeleted",
  // Pulse Live quiz badges (C11)
  quiz_badge_attached: "admin:moderation.action.quizBadgeAttached",
  quiz_badge_detached: "admin:moderation.action.quizBadgeDetached",
  quiz_badge_awarded_after_game:
    "admin:moderation.action.quizBadgeAwardedAfterGame",
  quiz_game_win_revoked: "admin:moderation.action.quizGameWinRevoked",
  quiz_badge_definition_archived:
    "admin:moderation.action.quizBadgeDefinitionArchived",
  quiz_badge_definition_restored:
    "admin:moderation.action.quizBadgeDefinitionRestored",
  quiz_badge_definition_deleted:
    "admin:moderation.action.quizBadgeDefinitionDeleted",
  // Cinema v1: the 39 staff actions of the Cinema console. The trail names the
  // film, collection or request by id and never a member's watch history.
  cinema_access_granted: "admin:moderation.action.cinemaAccessGranted",
  cinema_access_revoked: "admin:moderation.action.cinemaAccessRevoked",
  cinema_access_request_dismissed:
    "admin:moderation.action.cinemaAccessRequestDismissed",
  cinema_title_created: "admin:moderation.action.cinemaTitleCreated",
  cinema_title_updated: "admin:moderation.action.cinemaTitleUpdated",
  cinema_title_upload_requested:
    "admin:moderation.action.cinemaTitleUploadRequested",
  cinema_title_published: "admin:moderation.action.cinemaTitlePublished",
  cinema_title_unpublished: "admin:moderation.action.cinemaTitleUnpublished",
  cinema_title_taken_down: "admin:moderation.action.cinemaTitleTakenDown",
  cinema_title_restored: "admin:moderation.action.cinemaTitleRestored",
  cinema_title_deleted: "admin:moderation.action.cinemaTitleDeleted",
  cinema_credit_added: "admin:moderation.action.cinemaCreditAdded",
  cinema_credit_updated: "admin:moderation.action.cinemaCreditUpdated",
  cinema_credit_removed: "admin:moderation.action.cinemaCreditRemoved",
  cinema_credit_removed_by_owner:
    "admin:moderation.action.cinemaCreditRemovedByOwner",
  cinema_credits_reordered: "admin:moderation.action.cinemaCreditsReordered",
  cinema_content_notes_replaced:
    "admin:moderation.action.cinemaContentNotesReplaced",
  cinema_caption_track_added: "admin:moderation.action.cinemaCaptionTrackAdded",
  cinema_caption_track_updated:
    "admin:moderation.action.cinemaCaptionTrackUpdated",
  cinema_caption_track_replaced:
    "admin:moderation.action.cinemaCaptionTrackReplaced",
  cinema_caption_track_removed:
    "admin:moderation.action.cinemaCaptionTrackRemoved",
  cinema_collection_created: "admin:moderation.action.cinemaCollectionCreated",
  cinema_collection_updated: "admin:moderation.action.cinemaCollectionUpdated",
  cinema_collection_titles_replaced:
    "admin:moderation.action.cinemaCollectionTitlesReplaced",
  cinema_collection_curators_replaced:
    "admin:moderation.action.cinemaCollectionCuratorsReplaced",
  cinema_collections_reordered:
    "admin:moderation.action.cinemaCollectionsReordered",
  cinema_collection_published:
    "admin:moderation.action.cinemaCollectionPublished",
  cinema_collection_unpublished:
    "admin:moderation.action.cinemaCollectionUnpublished",
  cinema_collection_deleted: "admin:moderation.action.cinemaCollectionDeleted",
  cinema_programme_week_saved:
    "admin:moderation.action.cinemaProgrammeWeekSaved",
  cinema_programme_week_deleted:
    "admin:moderation.action.cinemaProgrammeWeekDeleted",
  cinema_open_call_created: "admin:moderation.action.cinemaOpenCallCreated",
  cinema_open_call_updated: "admin:moderation.action.cinemaOpenCallUpdated",
  cinema_open_call_published: "admin:moderation.action.cinemaOpenCallPublished",
  cinema_open_call_unpublished:
    "admin:moderation.action.cinemaOpenCallUnpublished",
  cinema_open_call_deleted: "admin:moderation.action.cinemaOpenCallDeleted",
  cinema_submission_status_changed:
    "admin:moderation.action.cinemaSubmissionStatusChanged",
  cinema_submission_accepted:
    "admin:moderation.action.cinemaSubmissionAccepted",
  cinema_submission_declined:
    "admin:moderation.action.cinemaSubmissionDeclined",
};

/** The moderator-facing label for one audit entry. An unmapped code falls
 *  through to the raw code, so a new server action reads as an honest unknown
 *  rather than a fabricated label. */
export function auditActionLabel(
  action: AuditEntryDTO["action"],
  t: TFunction,
): string {
  const labelKey = AUDIT_ACTION_LABEL_KEY[action];
  return labelKey ? t(labelKey) : action;
}
