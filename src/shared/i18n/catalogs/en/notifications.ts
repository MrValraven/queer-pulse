import type { Catalog } from "../../types";

/**
 * Notification row copy, keyed by the backend's `notifications_type_enum`
 * value. The API sends `type` + a structured `payload` and no display text, so
 * these strings — not the server — are what a member actually reads. That is
 * what keeps the API language-neutral. See `features/notifications/api/
 * formatNotification.ts`.
 *
 * `type.unknown.*` is the safe fallback for a kind this build doesn't know
 * (the backend enum can grow without a frontend deploy). Keep it truthful and
 * contentless — it must read sensibly for *any* future notification.
 *
 * The payloads carry only opaque IDs (`senderId`, `eventId`, …) and no display
 * names, so this copy deliberately never promises a name. If the backend later
 * enriches a payload, these strings can adopt `{token}` interpolation with no
 * code change.
 */
export const notifications: Catalog = {
  "type.connection_request.text": "Someone would like to connect with you.",
  "type.connection_request.textNamed":
    "<profile>{name}</profile> would like to connect with you.",
  "type.connection_request.meta": "Connection request",

  "type.connection_accepted.text": "Your connection request was accepted.",
  "type.connection_accepted.textNamed":
    "<profile>{name}</profile> accepted your connection request.",
  "type.connection_accepted.meta": "Connection",

  "type.vouch_received.text": "Someone vouched for you.",
  "type.vouch_received.textNamed": "<profile>{name}</profile> vouched for you.",
  "type.vouch_received.meta": "Vouch",

  // Sent to the space's owner when a member vouches for it. An anonymous vouch
  // resolves no actor and keeps the generic `.text` (never names them).
  "type.safe_space_vouch.text": "Someone vouched for your safe space.",
  "type.safe_space_vouch.textNamed":
    "<profile>{name}</profile> vouched for your safe space.",
  "type.safe_space_vouch.meta": "Safe space",
  "type.safe_space_review.text": "There's an update on a safe-space review.",
  "type.safe_space_review.meta": "Safe-space review",
  "type.safe_space_review.nomination_acknowledged.text":
    "Your nomination of {placeName} is with a reviewer.",
  "type.safe_space_review.nomination_acknowledged.meta":
    "Safe-space nomination",
  "type.safe_space_review.nomination_declined.text":
    "We reviewed {placeName} and aren't adding the badge for now.",
  "type.safe_space_review.nomination_declined.meta": "Safe-space nomination",
  "type.safe_space_review.nomination_awarded.text":
    "{placeName} is now a verified safe space. Thank you for nominating it.",
  "type.safe_space_review.nomination_awarded.meta": "Safe-space nomination",
  "type.safe_space_review.nomination_awarded.owner.text":
    "{placeName} now carries the QueerPulse safe-space badge.",
  "type.safe_space_review.nomination_awarded.owner.meta": "Safe-space badge",
  "type.safe_space_review.badge_suspended.text":
    "The safe-space badge on {placeName} is paused while we review it. Someone from the review team will be in touch.",
  "type.safe_space_review.badge_suspended.meta": "Safe-space badge",
  "type.safe_space_review.badge_restored.text":
    "The review of {placeName} is finished. Thank you for raising it.",
  "type.safe_space_review.badge_restored.meta": "Safe-space review",
  "type.safe_space_review.badge_restored.owner.text":
    "The review is finished and the safe-space badge on {placeName} is live again.",
  "type.safe_space_review.badge_restored.owner.meta": "Safe-space badge",
  "type.safe_space_review.flag_review_opened.text":
    "The safe-space badge on {placeName} is paused while we look into what you raised.",
  "type.safe_space_review.flag_review_opened.meta": "Safe-space review",
  "type.safe_space_review.flag_resolved.text":
    "The review team has finished looking at what you raised about {placeName}.",
  "type.safe_space_review.flag_resolved.meta": "Safe-space review",
  "type.safe_space_review.queue_overdue.text":
    "The safe-space review queue has items waiting past their deadline.",
  "type.safe_space_review.queue_overdue.meta": "Safe-space queue",
  "type.safe_space_review.placeNameFallback": "this place",

  // Sent when a new home goes live that matches a saved search with alerts on.
  // System-driven (no actor); `title`/`area` come from the payload.
  "type.housing_listing_match.text":
    "A new home in {area} matches your saved search: {title}.",
  "type.housing_listing_match.meta": "Housing alert",

  // PRD-240. The viewing lifecycle, which raised no notification at all before
  // this: a lister learned somebody wanted to see their home only by opening
  // /local/housing/viewings, and a requester never learned they were accepted.
  //
  // These rows carry a real actor (the requester, the lister, whoever
  // cancelled) and so show that person's avatar, but they are deliberately NOT
  // in `PERSONALIZED_KINDS`: a `textNamed` string can interpolate `{name}` and
  // nothing else, and which HOME this is about matters more to a lister with
  // three rooms listed than the requester's first name does. So the copy names
  // the listing and lets the avatar name the person. That also rules out
  // "Someone asked...", which reads as a bug beside a named face.
  "type.housing_viewing_requested.text": "New viewing request for {title}.",
  "type.housing_viewing_requested.meta": "Viewing request",

  // Three outcomes on one type, keyed by `payload.decision`.
  //
  // DIRECTION-NEUTRAL ON PURPOSE, and this is load-bearing rather than a style
  // choice. A viewing is a negotiation either side can answer: `accept`,
  // `propose` and `decline` are each guarded by `if (viewing.proposedBy ===
  // role) throw`, so the acting party is whoever did NOT make the proposal on
  // the table. That is the lister on the first pass and the REQUESTER once the
  // lister has counter-proposed. So "your viewing request was declined" is
  // wrong half the time, and it is wrong precisely for the lister, who never
  // made a request. The recipient is named by the avatar; the copy names the
  // home and the outcome.
  //
  // For the same reason the accepted string does not mention the address
  // unlock, true though it is: an accepted viewing is one of the three gates
  // that release the exact address, but only to the requester. Telling a lister
  // the address to their own home is now visible would read as nonsense.
  "type.housing_viewing_decided.accepted.text":
    "The viewing of {title} was accepted.",
  "type.housing_viewing_decided.declined.text":
    "The viewing of {title} was declined.",
  "type.housing_viewing_decided.proposed.text":
    "A different time was proposed for the viewing of {title}.",
  // Fallback for a row whose payload carries no decision this build knows.
  "type.housing_viewing_decided.text":
    "There is an update on the viewing of {title}.",
  "type.housing_viewing_decided.meta": "Viewing",

  "type.housing_viewing_cancelled.text":
    "The viewing of {title} was cancelled.",
  "type.housing_viewing_cancelled.meta": "Viewing",

  // PRD-242. The outcome of a co-op or vetted housing-group application. One
  // pair of strings covers both surfaces: `payload.kind` picks the deep link,
  // and `{name}` already names the co-op or the group, so splitting the copy by
  // kind would write the same sentence twice.
  "type.housing_join_decided.accepted.text":
    "Your request to join {name} was accepted.",
  "type.housing_join_decided.declined.text":
    "Your request to join {name} was declined.",
  "type.housing_join_decided.text":
    "There is a decision on your request to join {name}.",
  "type.housing_join_decided.meta": "Housing",

  // PRD-244. The one warning that arrives BEFORE a listing lapses. Deliberately
  // carries no date token: `expiresAt` is on the wire as a raw ISO string and
  // the bell has no formatter for it, so interpolating it would print
  // "2026-11-05T00:00:00.000Z" to a member. The listing page has the date.
  "type.housing_listing_expiring.text":
    "Your listing {title} is about to expire. Extend it to keep it on the board.",
  "type.housing_listing_expiring.meta": "Housing",

  "type.funding_deadline_soon.text": "{threadTitle} closes soon ({date}).",
  "type.funding_deadline_soon.meta": "Funding",
  "type.funding_deadline_soon.7d.text":
    "{threadTitle} closes in 7 days ({date}).",
  "type.funding_deadline_soon.7d.meta": "Funding",
  "type.funding_deadline_soon.1d.text":
    "{threadTitle} closes tomorrow ({date}).",
  "type.funding_deadline_soon.1d.meta": "Funding",
  "type.funding_deadline_soon.threadTitleFallback": "A call you saved",
  "type.funding_deadline_soon.dateFallback": "date to be confirmed",
  "type.funding_deadline_changed.text":
    "{threadTitle}: deadline moved to {date}.",
  "type.funding_deadline_changed.meta": "Funding",
  "type.funding_deadline_changed.threadTitleFallback": "A call you saved",
  "type.funding_deadline_changed.dateFallback": "a new date",

  "type.promoted_to_member.text": "You're a full member now. Welcome in.",
  "type.promoted_to_member.meta": "Membership",

  // `new_message` (in-app "You have a new message" row) was retired: DM alerts
  // live only in the message-icon unread badge and push, never here.

  "type.introduction_made.text": "An introduction you made went through.",
  "type.introduction_made.textNamed":
    "An introduction you made for <profile>{name}</profile> went through.",
  "type.introduction_made.meta": "Introduction",

  "type.mention.text": "You were mentioned in a discussion.",
  "type.mention.textNamed":
    "<profile>{name}</profile> mentioned you in a discussion.",
  "type.mention.meta": "Mention",
  "type.mention.gathering.text": "You were mentioned in an event.",
  "type.mention.gathering.textNamed":
    "<profile>{name}</profile> mentioned you in an event.",
  "type.mention.gathering.meta": "Mention",

  // `mention` rows branch by `payload.entityKind` — what was actually
  // @-mentioned, not who. The plain `type.mention.*` above covers a member
  // (and any older row from before `entityKind` existed); these cover the
  // rest.
  "type.mention.community.text":
    "Your community c/{entityRef} was mentioned in a discussion.",
  "type.mention.community.textNamed":
    "<profile>{name}</profile> mentioned your community c/{entityRef}.",
  "type.mention.community.meta": "Community mention",

  "type.mention.business.text":
    "Your business b/{entityRef} was mentioned in a discussion.",
  "type.mention.business.textNamed":
    "<profile>{name}</profile> mentioned your business b/{entityRef}.",
  "type.mention.business.meta": "Business mention",

  "type.mention.event.text":
    "Your event e/{entityRef} was mentioned in a discussion.",
  "type.mention.event.textNamed":
    "<profile>{name}</profile> mentioned your event e/{entityRef}.",
  "type.mention.event.meta": "Event mention",

  "type.mention.thread.text":
    "Your thread t/{entityRef} was mentioned in a discussion.",
  "type.mention.thread.textNamed":
    "<profile>{name}</profile> mentioned your thread t/{entityRef}.",
  "type.mention.thread.meta": "Thread mention",

  "type.forum_reply.text": "Someone replied to your comment.",
  "type.forum_reply.textNamed":
    "<profile>{name}</profile> replied to your comment.",
  "type.forum_reply.meta": "Reply",

  "type.event_invite.text": "You have an invitation to an event.",
  "type.event_invite.textNamed":
    "<profile>{name}</profile> invited you to an event.",
  "type.event_invite.meta": "Event invitation",

  // A member asked to bring a connection; the hosts approve or decline.
  "type.event_invite_request.text":
    "Someone asked to bring a connection to {eventTitle}.",
  "type.event_invite_request.textNamed":
    "<profile>{name}</profile> asked to bring a connection to {eventTitle}.",
  "type.event_invite_request.meta": "Invite request",
  "type.event_invite_request_declined.text":
    "The hosts of {eventTitle} didn't approve your invite.",
  "type.event_invite_request_declined.meta": "Invite request",
  "type.event_invite_accepted.text":
    "Someone accepted your invite to {eventTitle}.",
  "type.event_invite_accepted.textNamed":
    "<profile>{name}</profile> accepted your invite to {eventTitle}.",
  "type.event_invite_accepted.meta": "Invite accepted",

  "type.event_cohost_invite.text": "You've been invited to co-host an event.",
  "type.event_cohost_invite.textNamed":
    "<profile>{name}</profile> invited you to co-host an event.",
  "type.event_cohost_invite.meta": "Co-host invitation",

  "type.event_lineup_invite.text": "You've been invited to an event's lineup.",
  "type.event_lineup_invite.textNamed":
    "<profile>{name}</profile> invited you to an event's lineup.",
  "type.event_lineup_invite.meta": "Lineup invitation",
  "type.event_lineup_accepted.text": "Someone joined your event's lineup.",
  "type.event_lineup_accepted.textNamed":
    "<profile>{name}</profile> joined your event's lineup.",
  "type.event_lineup_accepted.meta": "Lineup",
  "type.event_lineup_declined.text": "Someone declined your lineup invite.",
  "type.event_lineup_declined.textNamed":
    "<profile>{name}</profile> declined your lineup invite.",
  "type.event_lineup_declined.meta": "Lineup",

  // PRD-18. Reaches members who saved a gathering or said maybe, never anyone
  // who already holds a seat. Pluralised on `count`, mirrored from the
  // payload's `seatsRemaining`.
  // Flat form for a row that arrived without a seat count: it still has to
  // read as a sentence rather than leaving "{seatsRemaining}" on screen.
  "type.event_nearly_full.text": "An event you were looking at is nearly full.",
  "type.event_nearly_full.text_one":
    "An event you were looking at has 1 spot left.",
  "type.event_nearly_full.text_other":
    "An event you were looking at has {seatsRemaining} spots left.",
  "type.event_nearly_full.meta": "Last few spots",

  "type.event_reminder.text": "An event you're going to is coming up.",
  "type.event_reminder.meta": "Event reminder",
  "type.event_reminder.titled.text":
    "An event you're going to is coming up: {eventTitle}.",
  "type.event_reminder.titled.meta": "Event reminder",

  "type.waitlist_promoted.text": "A spot opened up. You're off the waitlist.",
  "type.waitlist_promoted.meta": "Event waitlist",

  "type.event_cancelled.text": "An event you're going to has been cancelled.",
  "type.event_cancelled.meta": "Event update",

  "type.event_updated.text": "Details changed for an event you're going to.",
  "type.event_updated.meta": "Event update",
  "type.event_updated.time.text":
    "The start time changed for an event you're going to.",
  "type.event_updated.time.meta": "Event update",
  "type.event_updated.location.text":
    "The location changed for an event you're going to.",
  "type.event_updated.location.meta": "Event update",

  // Platform-wide coverage sweep. Personalized kinds carry a
  // `<profile>{name}</profile>` `textNamed` slot; the system-driven ones
  // (join approved/declined, listing approved, report/appeal/roadmap updates)
  // have no actor and so only a generic `.text`.
  "type.event_rsvp.text": "Someone RSVP'd to your event.",
  "type.event_rsvp.textNamed":
    "<profile>{name}</profile> RSVP'd to your event.",
  "type.event_rsvp.meta": "Event RSVP",
  "type.event_rsvp.titled.text": "Someone RSVP'd to {eventTitle}.",
  "type.event_rsvp.titled.textNamed":
    "<profile>{name}</profile> RSVP'd to {eventTitle}.",
  "type.event_rsvp.titled.meta": "Event RSVP",

  "type.community_reply.text": "Someone replied to your post.",
  "type.community_reply.textNamed":
    "<profile>{name}</profile> replied to your post.",
  "type.community_reply.meta": "Reply",

  "type.forum_thread_reply.text": "Someone replied to your thread.",
  "type.forum_thread_reply.textNamed":
    "<profile>{name}</profile> replied to your thread.",
  "type.forum_thread_reply.meta": "Reply",

  // Sent to a member who follows a topic when a new post lands on it (a
  // tagged forum thread). {topicLabel} comes from the payload.
  "type.topic_new_post.text":
    "Someone posted in a topic you follow: {topicLabel}.",
  "type.topic_new_post.textNamed":
    "<profile>{name}</profile> posted in a topic you follow: {topicLabel}.",
  "type.topic_new_post.meta": "Topic update",
  "type.topic_new_post.openCallsLabel": "Open funding calls",

  "type.join_request_received.text": "Someone asked to join your community.",
  "type.join_request_received.textNamed":
    "<profile>{name}</profile> asked to join your community.",
  "type.join_request_received.meta": "Join request",

  "type.join_request_approved.text":
    "You're in. Your request to join was approved.",
  "type.join_request_approved.meta": "Join request",

  "type.join_request_declined.text":
    "Your request to join wasn't accepted this time.",
  "type.join_request_declined.meta": "Join request",

  "type.job_application.text": "Someone applied to your job posting.",
  "type.job_application.textNamed":
    "<profile>{name}</profile> applied to your job posting.",
  "type.job_application.meta": "Job application",

  "type.listing_approved.text": "Your business listing is live.",
  "type.listing_approved.meta": "Listing approved",

  "type.report_resolved.text": "We've followed up on a report you filed.",
  "type.report_resolved.meta": "Report update",
  // PRD-289. The reporter's own receipt, written when they file. Before this
  // their first in-app word about their own report was `report_resolved`, up
  // to seven days later at the low severity band, so anyone who dismissed the
  // success toast held no record at all. Token-free on purpose: the payload
  // carries the case reference, and a sentence interpolating it renders broken
  // on any row whose payload allowlist entry has not landed.
  "type.report_received.text": "Your report is with the safety team.",
  "type.report_received.meta": "Report filed",

  // Duty mail for whoever can act on a new report. The bell never names the
  // reporter, so this copy never promises one. The `.emergency.*` variants are
  // outing and doxxing, the two reasons carrying a 1-hour SLA.
  "type.report_filed.text": "A new report is waiting in the moderation queue.",
  "type.report_filed.meta": "Report filed",
  "type.report_filed.emergency.text":
    "An urgent report needs a decision within the hour.",
  "type.report_filed.emergency.meta": "Urgent report",

  "type.community_report_filed.text":
    "Something in {communityName} has been reported.",
  "type.community_report_filed.meta": "Report in your community",
  // OPS-05. Reaches a community's owner, co-owners and moderators when
  // platform staff offer that community a hand. In-app and web push only:
  // QueerPulse sends no email, so this copy promises none. The row deep-links
  // to the mod-tools pane where the offer is read in full and answered.
  "type.community_support_offered.text":
    "Someone from QueerPulse has offered {communityName} a hand.",
  "type.community_support_offered.meta": "An offer of support",
  // Task 6. Both close the loop back to the community that asked for spaces.
  "type.community_space_request_approved.text":
    "Spaces are on for {communityName}. You can open the first one from mod tools.",
  "type.community_space_request_approved.meta": "Space request approved",
  "type.community_space_request_approved.communityFallback": "your community",
  "type.community_space_request_declined.text":
    "The QueerPulse team declined the request for spaces in {communityName}.",
  "type.community_space_request_declined.meta": "Space request declined",
  "type.community_space_request_declined.communityFallback": "your community",
  "type.ambassador_granted.text":
    "You're now a QueerPulse Ambassador. Welcome to the circle.",
  "type.ambassador_granted.meta": "Ambassador · {focus}",
  "type.ambassador_granted.metaFallback": "Ambassador",
  "type.ambassador_revoked.text":
    "Your QueerPulse Ambassador status has ended. Thank you for everything you brought.",
  "type.ambassador_revoked.meta": "Ambassador",
  "type.community_report_filed.emergency.text":
    "An urgent report in {communityName} needs a decision within the hour.",
  "type.community_report_filed.emergency.meta": "Urgent report",

  // ── Ban-evasion escalations (PRD-31) ─────────────────────────────────────
  // The two rows that close the loop on a community moderator asking platform
  // staff to look at a join request. THE SAME RULE GOVERNS BOTH AS GOVERNS THE
  // FLAG ITSELF: neither may say more than it knows.
  //
  // The staff row is a work item. It names the community and says a moderator
  // asked. It never names the applicant and never hints at an answer, because
  // nobody has looked yet.
  //
  // The moderator's row says the escalation is closed and stops. What staff
  // found is the cross-community judgement the one-bit flag exists to withhold,
  // and the payload deliberately carries no note, no resolver and no verdict,
  // so the copy must not fill that silence with an implication. The second
  // sentence exists to say the obvious thing out loud: closing the escalation
  // decided nothing about the request, and the moderator still decides.
  //
  // Both are in-app only. QueerPulse sends no email, so neither may say
  // anything is on its way by any other channel.
  "type.ban_evasion_escalation_raised.text":
    "A moderator has asked platform staff to look at a join request in {communityName}.",
  "type.ban_evasion_escalation_raised.meta": "Ban evasion escalation",
  "type.ban_evasion_escalation_raised.communityFallback": "a community",
  "type.ban_evasion_escalation_resolved.text":
    "Platform staff have closed the escalation you raised in {communityName}. The decision on the join request is still yours.",
  "type.ban_evasion_escalation_resolved.meta": "Escalation closed",
  "type.ban_evasion_escalation_resolved.communityFallback":
    "the community you moderate",

  // ── Removed from a community (TS-10) ─────────────────────────────────────
  // The payload names no moderator, so this copy does not either. It does
  // carry the terms, because the bell is the only place the member can read
  // them: QueerPulse sends no email, and there is no way to message a
  // community's moderators. A timed bar and a permanent one get separate
  // sentences rather than one hedged string.
  // PRD-147. The author's own bell row for a takedown. Eight variants, because
  // the reason and the cited rule are each optional and the copy must not
  // promise either when it is absent. Names no moderator: the payload carries
  // no actor, following `community_banned`.
  "type.community_post_removed.post.meta": "A post was taken down",
  "type.community_post_removed.post.reason.meta": "A post was taken down",
  "type.community_post_removed.post.reason.text":
    "A moderator took your post in {communityName} down. The reason given: {reason}",
  "type.community_post_removed.post.reasonRule.meta": "A post was taken down",
  "type.community_post_removed.post.reasonRule.text":
    "A moderator took your post in {communityName} down, under its rule “{ruleText}”. The reason given: {reason}",
  "type.community_post_removed.post.rule.meta": "A post was taken down",
  "type.community_post_removed.post.rule.text":
    "A moderator took your post in {communityName} down, under its rule “{ruleText}”.",
  "type.community_post_removed.post.text":
    "A moderator took your post in {communityName} down. No reason was recorded.",
  "type.community_post_removed.reply.meta": "A reply was taken down",
  "type.community_post_removed.reply.reason.meta": "A reply was taken down",
  "type.community_post_removed.reply.reason.text":
    "A moderator took your reply in {communityName} down. The reason given: {reason}",
  "type.community_post_removed.reply.reasonRule.meta": "A reply was taken down",
  "type.community_post_removed.reply.reasonRule.text":
    "A moderator took your reply in {communityName} down, under its rule “{ruleText}”. The reason given: {reason}",
  "type.community_post_removed.reply.rule.meta": "A reply was taken down",
  "type.community_post_removed.reply.rule.text":
    "A moderator took your reply in {communityName} down, under its rule “{ruleText}”.",
  "type.community_post_removed.reply.text":
    "A moderator took your reply in {communityName} down. No reason was recorded.",
  "type.community_banned.permanent.text":
    "You have been removed from {communityName}. The reason given: {reason}",
  "type.community_banned.permanent.meta": "Removed from a community",
  "type.community_banned.permanent.rule.text":
    "You have been removed from {communityName} under its rule \u201c{ruleText}\u201d. The reason given: {reason}",
  "type.community_banned.permanent.rule.meta": "Removed from a community",
  "type.community_banned.timed.text":
    "You cannot post in {communityName} until {expiresAt}. The reason given: {reason}",
  "type.community_banned.timed.meta": "Paused in a community",
  "type.community_banned.timed.rule.text":
    "You cannot post in {communityName} until {expiresAt}, under its rule \u201c{ruleText}\u201d. The reason given: {reason}",
  "type.community_banned.timed.rule.meta": "Paused in a community",
  "type.community_banned.whenFallback": "a date that was not recorded",

  // ── Account and security (ID-06) ─────────────────────────────────────────
  // The only rows in this catalog about the ACCOUNT rather than the community.
  //
  // Two rules govern the wording, and both are about what a member reads on a
  // lock screen before they have decided to unlock the phone:
  //  - Nothing here names QueerPulse's subject matter, another member, or any
  //    content. A push preview that outs somebody is a harm this feature would
  //    have created rather than prevented.
  //  - Nothing here promises an email. QueerPulse delivers none. The channels
  //    are this bell and Web Push, which is what "here and on your phone"
  //    means in the settings copy.
  //
  // `{deviceLabel}` is the coarse server-stored name ("Chrome on macOS") and
  // `{when}` is resolved by `signInTimeToken` in the member's own language.
  "type.security_new_sign_in.text":
    "Your account was signed in to on {deviceLabel}, {when}. If that was you, nothing to do.",
  "type.security_new_sign_in.deviceFallback": "a device we don't recognise",
  "type.security_new_sign_in.meta": "New device signed in",
  // Used when the sign-in time cannot be read from the payload. Vague on
  // purpose: a wrong time on a security alert is worse than no time.
  "type.security_new_sign_in.whenFallback": "recently",
  // The lock-screen line for the same alert. Deliberately shorter and vaguer
  // than the bell copy: a push preview is read by whoever is holding the phone,
  // so it names no device and no time, only that there is something to open.

  "type.account_export_ready.text":
    "Your data export has finished and is ready to download.",
  "type.account_export_ready.meta": "Export ready",

  // `{daysRemaining}` comes straight from the payload. Phrased around what the
  // member can still do, because for these few days they still can.
  // Flat form, for a row whose payload carries no readable day count. The
  // plural forms below win whenever it does.
  "type.account_deletion_final_warning.text":
    "Your account is scheduled for deletion soon. You can still cancel until then.",
  "type.account_deletion_final_warning.text_one":
    "Your account is deleted in {daysRemaining} day. You can still cancel until then.",
  "type.account_deletion_final_warning.text_other":
    "Your account is deleted in {daysRemaining} days. You can still cancel until then.",
  "type.account_deletion_final_warning.meta": "Deletion scheduled",

  // A membership card thirty days from expiry (SUS-07). `{communityName}` and
  // `{daysRemaining}` come straight from the payload; `daysRemaining` is also
  // mirrored onto `count` so CLDR picks the plural.
  //
  // Two sets, because the two say different things to do. The `.renewable`
  // pair is used where the issuing programme lets a member renew their own
  // card, so the copy points at the button waiting for them. The plain pair is
  // used where it does not, so the copy points at the community instead of at
  // a control that is not there.
  //
  // Nothing here mentions any channel outside the app: the card, the count and
  // the action all live on the member's own cards page.
  "type.card_expiring.text":
    "Your membership card expires soon. The community issues the new one.",
  "type.card_expiring.text_one":
    "Your {communityName} card expires in {daysRemaining} day. The community issues the new one.",
  "type.card_expiring.text_other":
    "Your {communityName} card expires in {daysRemaining} days. The community issues the new one.",
  "type.card_expiring.meta": "Card expiring",
  "type.card_expiring.renewable.text":
    "Your membership card expires soon. You can renew it yourself.",
  "type.card_expiring.renewable.text_one":
    "Your {communityName} card expires in {daysRemaining} day. You can renew it yourself.",
  "type.card_expiring.renewable.text_other":
    "Your {communityName} card expires in {daysRemaining} days. You can renew it yourself.",
  "type.card_expiring.renewable.meta": "Card expiring",

  "type.appeal_resolved.text": "There's a decision on your appeal.",
  "type.appeal_resolved.meta": "Appeal update",

  // PRD-140. A community moderator inviting a member in. The type was absent
  // from the client's `NotificationKind` union, so this row rendered the
  // generic unknown copy: an invitation arrived as an unnamed nudge. The
  // community's name now travels in the payload so the row can be acted on.
  "type.community_invite_received.text":
    "You have been invited to {communityName}.",
  "type.community_invite_received.textNamed":
    "<profile>{name}</profile> invited you to {communityName}.",
  "type.community_invite_received.meta": "Community invitation",
  "type.invite_accepted.text": "Someone you invited just joined.",
  "type.invite_accepted.textNamed":
    "<profile>{name}</profile> joined on your invite.",
  "type.invite_accepted.meta": "Invite accepted",

  "type.listing_review.text": "Someone reviewed your business.",
  "type.listing_review.textNamed":
    "<profile>{name}</profile> reviewed your business.",
  "type.listing_review.meta": "New review",

  "type.roadmap_status.text": "There's an update on an idea you shared.",
  "type.roadmap_status.meta": "Roadmap update",

  // A shipped magazine issue (CON-05). `{issueNumber}` and `{issueTitle}` come
  // straight from the payload. This replaced an email digest, so the copy names
  // the page and nothing else: nothing is on its way anywhere.
  "type.magazine_issue_published.text":
    "Issue {issueNumber} is out: {issueTitle}. See what's in it.",
  "type.magazine_issue_published.meta": "New issue",

  // The magazine desk speaking to the WRITER of one piece (PRD-121), plus the
  // pre-existing `magazine_piece_message` kind, which had no copy at all and
  // so rendered the unknown-kind fallback for months.
  //
  // `titleFallback` is shared by all three PRD-121 rows through
  // `pieceTitleToken`, the same way the listing Q&A shares one subject
  // fallback: it is read inside quote marks in every sentence, so it has to
  // read like a title.
  "type.magazine_piece_commissioned.text":
    "You have a new piece to write: \u201C{title}\u201D.",
  "type.magazine_piece_commissioned.meta": "New assignment",
  "type.magazine_piece_commissioned.titleFallback": "Untitled",

  // The eight stage labels mirror the backend's `PieceStage` machine values,
  // which is what the payload carries. Translated here rather than borrowed
  // from the `magazine` namespace: that catalog is a separate lazily-loaded
  // chunk a member reading their bell has no reason to have loaded, and the
  // desk's own stage chips are a deliberately untranslated editorial
  // vocabulary while a bell row is member-facing copy. Same call
  // `type.verification_update.level.*` already made. The fallback covers a
  // stage added on the backend before this catalog learns about it, so a
  // writer never reads `sensitivity_read` on screen.
  "type.magazine_piece_stage_changed.text":
    "Your piece \u201C{title}\u201D moved to a new stage: {stage}.",
  "type.magazine_piece_stage_changed.meta": "Piece update",
  "type.magazine_piece_stage_changed.stage.commissioned": "Commissioned",
  "type.magazine_piece_stage_changed.stage.drafting": "Drafting",
  "type.magazine_piece_stage_changed.stage.in_review": "In review",
  "type.magazine_piece_stage_changed.stage.edit": "Edit",
  "type.magazine_piece_stage_changed.stage.sensitivity_read":
    "Sensitivity read",
  "type.magazine_piece_stage_changed.stage.layout": "Layout",
  "type.magazine_piece_stage_changed.stage.ready": "Ready to publish",
  "type.magazine_piece_stage_changed.stage.published": "Published",
  "type.magazine_piece_stage_changed.stageFallback": "A new stage",

  "type.magazine_piece_published.text":
    "Your piece \u201C{title}\u201D is live in the magazine.",
  "type.magazine_piece_published.meta": "Published",
  "type.magazine_pitch_passed.text":
    "The desk passed on your pitch \u201C{title}\u201D. Open your pitches to read the note.",
  "type.magazine_pitch_passed.meta": "Pitch answered",

  // `textNamed` carries the `<profile>` slot, like every other entry in
  // `PERSONALIZED_KINDS`. This row names no piece because the backend's
  // `PAYLOAD_ALLOWLIST` has no entry for `magazine_piece_message`, so
  // `pieceId`/`messageId` are stripped before the client sees them. The
  // message body never reaches a bell and no copy here may quote it.
  "type.magazine_piece_message.text":
    "You have a new message about a piece on the magazine desk.",
  "type.magazine_piece_message.textNamed":
    "<profile>{name}</profile> sent you a message about a piece on the desk.",
  "type.magazine_piece_message.meta": "Desk message",

  // PRD-334: someone added the member to a group chat. Kept out of
  // `PERSONALIZED_KINDS` so `text` can carry both the adder's name and the
  // group title; the row's avatar still links the adder's profile.
  "type.group_added.text": "{name} added you to {groupTitle}.",
  "type.group_added.meta": "Group chat",
  "type.group_added.groupFallback": "a group",
  "type.group_added.nameFallback": "Someone",

  // PRD-353: an owner/admin invited the member to a group chat rather than
  // seating them outright (their `invite_only` preference, or a prior left/
  // removed row). Shares `group_added`'s own title/name fallbacks above,
  // resolved by the same `groupTitleToken` helper (formatNotification.ts).
  "type.group_invite.text": "{name} invited you to {groupTitle}.",
  "type.group_invite.meta": "Group invite",

  // Concern outcome — headline per terminal status (resolved/dismissed); the
  // flat keys are the fallback for an unrecognised status.
  "type.concern_update.text": "There's an update on a concern you raised.",
  "type.concern_update.meta": "Concern update",
  "type.concern_update.resolved.text":
    "The concern you raised has been reviewed and resolved.",
  "type.concern_update.resolved.meta": "Concern update",
  "type.concern_update.dismissed.text":
    "The concern you raised has been reviewed and closed.",
  "type.concern_update.dismissed.meta": "Concern update",
  // PRD-261: the bell used to fire only on a terminal outcome, so a submitter
  // heard nothing while their concern was being worked on. `reviewing` now
  // fires too. Built at runtime by `concernUpdateKeyFor`, so neither key
  // appears as a literal anywhere: an unused-key scan will call both dead.
  "type.concern_update.reviewing.text":
    "Someone is looking at the concern you raised.",
  "type.concern_update.reviewing.meta": "Concern update",

  // ── Intake outcomes ──────────────────────────────────────────────────────
  // Every form in the backend's `intake_submissions` table EXCEPT a governance
  // concern, which keeps the `concern_update` copy above. These used to borrow
  // it, so a member who sent Culture a playlist was told their "concern" had
  // been reviewed. `{form}` is resolved by `intakeFormToken` from the payload's
  // `kind`, so the row names the form they actually filled in.
  "type.intake_reviewed.text": "We've reviewed what you sent us.",
  "type.intake_reviewed.meta": "Submission reviewed",
  "type.intake_reviewed.resolved.text":
    "We've reviewed {form} and we're taking it forward.",
  "type.intake_reviewed.resolved.meta": "Submission reviewed",
  "type.intake_reviewed.dismissed.text":
    "We've reviewed {form}. We're not taking it further this time.",
  "type.intake_reviewed.dismissed.meta": "Submission reviewed",
  // One per backend intake kind. Each reads as the object of "We've reviewed
  // …", so they stay lowercase and name the thing rather than the form.
  "type.intake_reviewed.form.grant": "your micro-grant application",
  "type.intake_reviewed.form.suggest_edit": "your suggested edit",
  "type.intake_reviewed.form.sober_host": "your alcohol-free listing",
  "type.intake_reviewed.form.panel_signup": "your panel sign-up",
  "type.intake_reviewed.form.incubator_cohort":
    "your incubator cohort application",
  "type.intake_reviewed.form.incubator_mentor": "your mentor sign-up",
  "type.intake_reviewed.form.incubator_session": "your session request",
  "type.intake_reviewed.form.culture_suggest_pick": "your suggested pick",
  "type.intake_reviewed.form.culture_post_project": "your project post",
  "type.intake_reviewed.form.culture_submit_work": "the work you submitted",
  "type.intake_reviewed.form.culture_submit_playlist": "your playlist",
  // Used when the payload names a form this catalog has not learned yet.
  "type.intake_reviewed.formFallback": "what you sent us",

  // ── Data-subject request outcome ─────────────────────────────────────────
  // A statutory data right, reported back as one. This also used to borrow
  // `concern_update`. `{reference}` is the member's own case number, the same
  // string the data-request page lists in their history, which is where the row
  // links. Nothing here promises an email: QueerPulse sends none.
  "type.dsar_resolved.text":
    "There's a decision on the data request you filed.",
  "type.dsar_resolved.meta": "Data request",
  "type.dsar_resolved.resolved.text":
    "Your data request is complete. Reference: {reference}.",
  "type.dsar_resolved.resolved.meta": "Data request",
  "type.dsar_resolved.rejected.text":
    "Your data request was reviewed and couldn't be granted. Reference: {reference}.",
  "type.dsar_resolved.rejected.meta": "Data request",
  // Used when the case number cannot be read from the payload, so the sentence
  // stays whole rather than ending in "Reference: .".
  "type.dsar_resolved.referenceFallback": "not recorded",

  // An admin manually adjusted the member's verification standing
  // (VerificationService.override). Names only the level they were moved to;
  // {level} is one of the four labels just below.
  "type.verification_update.text":
    "Your verification level was updated to {level}.",
  "type.verification_update.meta": "Verification update",
  "type.verification_update.level.none": "None",
  "type.verification_update.level.email": "Email",
  "type.verification_update.level.phone": "Phone",
  "type.verification_update.level.id_verified": "ID-verified",
  // Fallback for a `toLevel` this build doesn't recognise (a future ladder
  // rung an old client doesn't know) — keeps the row honest instead of
  // interpolating a raw enum value.
  "type.verification_update.levelFallback": "a new level",

  // A member's own verification request was approved
  // (VerificationService.decideRequest). Reuses the same {level} labels as
  // the override copy above, sourced from `requestedLevel` since an approval
  // always grants the level that was requested.
  "type.verification_update.approved.text":
    "Your verification request was approved. You're now verified to {level}.",
  "type.verification_update.approved.meta": "Verification update",

  // A member's own verification request was declined
  // (VerificationService.decideRequest). No level changed, so the copy never
  // names one. The admin's reason travels on the row's own `reason` field.
  "type.verification_update.rejected.text":
    "Your verification request was declined.",
  "type.verification_update.rejected.meta": "Verification update",

  // Moderation outcome: headline per action; the moderator's member-facing note
  // ("the reason the member reads") travels on the row's own `reason` field. Tapping opens the appeal
  // page. The flat keys are the fallback for an unrecognised action.
  "type.moderation_outcome.text":
    "There's a decision from the moderation team.",
  "type.moderation_outcome.meta": "Moderation decision",
  "type.moderation_outcome.warn.text":
    "You've received a warning from the moderation team.",
  "type.moderation_outcome.warn.meta": "Moderation decision",
  "type.moderation_outcome.suspend.text": "Your account has been suspended.",
  "type.moderation_outcome.suspend.meta": "Moderation decision",
  "type.moderation_outcome.ban.text":
    "Your account has been permanently suspended.",
  "type.moderation_outcome.ban.meta": "Moderation decision",
  "type.moderation_outcome.hide_content.text":
    "The moderation team hid something you shared.",
  "type.moderation_outcome.hide_content.meta": "Moderation decision",
  "type.moderation_outcome.remove_content.text":
    "The moderation team removed something you shared.",
  "type.moderation_outcome.remove_content.meta": "Moderation decision",
  "type.moderation_outcome.restrict.text":
    "Your account has been restricted for a while.",
  "type.moderation_outcome.restrict.meta": "Moderation decision",
  // A lifted restriction is good news, and the generic
  // "there's a decision from the moderation team" line reads as more bad news
  // arriving. It gets its own sentence for that reason.
  "type.moderation_outcome.restriction_lifted.text":
    "Your restriction has been lifted.",
  "type.moderation_outcome.restriction_lifted.meta": "Moderation decision",
  "type.moderation_outcome.safe_space.text":
    "There's an update on a safe-space review.",
  "type.moderation_outcome.safe_space.meta": "Safe-space review",

  // A fellow member credited a persona of yours as a collaborator on one of
  // their items (personas discovery Phase 5, Moment 6). The first live kind
  // whose `.actions` the adapter populates — see `notificationDtoToView`.
  "type.subprofile_credit.text":
    "{subprofileName} credited you on {itemTitle}.",
  "type.subprofile_credit.meta": "Persona credit",

  // PRD-208. New work from a persona this member follows. Names the PERSONA
  // and never the human behind it: the payload carries no actor key at all, so
  // an unlinked persona stays pseudonymous. `{subprofileName}` is the payload's
  // own field name, the same one `subprofile_credit` above interpolates.
  // CLDR-pluralised: `formatNotification` mirrors the payload's `newItemCount`
  // onto `count`, and the flat `.text` covers a row that arrived without one.
  "type.persona_update.text": "{subprofileName} published something new.",
  "type.persona_update.text_one":
    "{subprofileName} published a new piece of work.",
  "type.persona_update.text_other":
    "{subprofileName} published {count} new pieces of work.",
  "type.persona_update.meta": "Persona you follow",
  // Podcast feed import: new episodes from a connected feed wait for review.
  // CLDR-pluralised: `formatNotification` mirrors `newItemCount` onto `count`.
  // Names the persona, which the payload always carries.
  "type.persona_import_ready.text":
    "New episodes are ready to review on {subprofileName}.",
  "type.persona_import_ready.text_one":
    "A new episode is ready to review on {subprofileName}.",
  "type.persona_import_ready.text_other":
    "{count} new episodes are ready to review on {subprofileName}.",
  "type.persona_import_ready.meta": "Podcast import",
  "type.subprofile_creator_changed.text":
    "{newCreatorName} is now the creator of {subprofileName}.",
  "type.subprofile_creator_changed.textYou":
    "You're now the creator of {subprofileName}.",
  "type.subprofile_creator_changed.meta": "Persona ownership",

  // Sent when the XP/badge awarding engine credits a member across a level
  // threshold. System-driven (no actor); {level}/{name} come from the payload.
  "type.xp_level_up.text": "You reached Level {level}, {name}.",
  "type.xp_level_up.meta": "Level up",

  // Sent when the XP/badge awarding engine grants a member a badge.
  // System-driven (no actor); {badgeName} comes from the payload.
  "type.badge_earned.text": "You earned the {badgeName} badge.",
  "type.badge_earned.meta": "Badge earned",
  "type.badge_earned.quizText": "You won the {badgeName} badge at {eventName}.",
  "type.community_badge_earned.text":
    "You earned the {badgeName} badge in {communityName}.",
  "type.community_badge_earned.meta": "Community badge",
  "type.community_badge_earned.communityFallback": "your community",
  "type.community_badge_earned.badgeNameFallback": "new",
  "type.community_gift_received.text":
    "You got a {giftName} gift in {communityName}.",
  "type.community_gift_received.textNamed":
    "<profile>{name}</profile> sent you a {giftName} gift in {communityName}.",
  "type.community_gift_received.meta": "Community gift",
  "type.community_gift_received.communityFallback": "your community",

  "type.writer_application_approved.text":
    "Your writer application was approved. You can submit stories now.",
  "type.writer_application_approved.meta": "Writer application",
  "type.writer_application_declined.text":
    "Your writer application wasn't accepted this time.",
  "type.writer_application_declined.meta": "Writer application",

  // A staff decision on a story a member sent the magazine. {workingTitle} is
  // the member's OWN headline, read back to them. The desk's reply note is not
  // in the payload — it waits on their submissions tracker.
  "type.story_submission_decided.accepted.text":
    "The magazine accepted \u201C{workingTitle}\u201D. Open your submissions to read the desk's reply.",
  "type.story_submission_decided.accepted.meta": "Story submission",
  "type.story_submission_decided.commissioned.text":
    "\u201C{workingTitle}\u201D has been commissioned. Open your submissions to read the desk's reply.",
  "type.story_submission_decided.commissioned.meta": "Story submission",
  "type.story_submission_decided.declined.text":
    "\u201C{workingTitle}\u201D wasn't taken this time. Open your submissions to read the desk's reply.",
  "type.story_submission_decided.declined.meta": "Story submission",
  "type.story_submission_decided.text":
    "The magazine has decided on \u201C{workingTitle}\u201D.",
  "type.story_submission_decided.meta": "Story submission",

  "type.volunteer_application_received.text":
    "Someone applied to volunteer for one of your opportunities.",
  "type.volunteer_application_received.meta": "Volunteer application",
  "type.volunteer_application_decided.accepted.text":
    "Your volunteer application was accepted.",
  "type.volunteer_application_decided.accepted.meta": "Volunteer application",
  "type.volunteer_application_decided.declined.text":
    "Your volunteer application wasn't accepted this time.",
  "type.volunteer_application_decided.declined.meta": "Volunteer application",
  "type.volunteer_application_decided.text":
    "There's an update on your volunteer application.",
  "type.volunteer_application_decided.meta": "Volunteer application",

  "type.changemaker_nomination_approved.text":
    "Your nomination of {nomineeName} was approved. We're starting their story.",
  "type.changemaker_nomination_approved.meta": "Changemaker nomination",
  "type.changemaker_nomination_dismissed.text":
    "Your nomination of {nomineeName} wasn't taken forward this time.",
  "type.changemaker_nomination_dismissed.meta": "Changemaker nomination",

  // A swap proposal on one of your skill-exchange posts. The payload carries
  // the listing id and the offer line only, so the meta names which swap and
  // the row sends you to the inbox to read what they actually wrote. The offer
  // sits in `meta` rather than in `textNamed`, whose only interpolation slot is
  // `{name}` (see `NotificationItem`).
  "type.barter_proposal_received.text":
    "Someone proposed a swap on your skill exchange post.",
  "type.barter_proposal_received.textNamed":
    "<profile>{name}</profile> proposed a swap on your skill exchange post.",
  "type.barter_proposal_received.meta": "Skill exchange · {listingOffer}",
  "type.barter_proposal_received.offerFallback": "a swap you posted",

  "type.community_new_post.text": "New post in {communityName}.",
  "type.community_new_post.meta": "Community post",
  "type.community_new_post.communityNameFallback": "a community you're in",
  "type.community_announcement.text": "New announcement in {communityName}.",
  "type.community_announcement.meta": "Announcement",
  "type.community_announcement.communityNameFallback": "a community you're in",
  "type.community_resource_added.text":
    "A new resource was added to {communityName}: {title}.",
  "type.community_resource_added.meta": "New resource",
  "type.community_resource_added.communityNameFallback": "your community",
  "type.community_resource_added.untitled.text":
    "A new resource was added to {communityName}.",
  "type.community_resource_added.untitled.meta": "New resource",
  "type.community_member_removed.text":
    "You were removed from {communityName}.",
  "type.community_member_removed.meta": "Removed from a community",
  "type.community_member_removed.communityNameFallback": "a community",
  "type.community_archived.text": "{communityName} has been archived.",
  "type.community_archived.meta": "Community archived",
  "type.community_archived.communityNameFallback": "A community you're in",
  "type.community_frozen.text": "{communityName} has been frozen.",
  "type.community_frozen.meta": "Community frozen",
  "type.community_frozen.communityNameFallback": "Your community",
  "type.community_unfrozen.text": "{communityName} is no longer frozen.",
  "type.community_unfrozen.meta": "Community unfrozen",
  "type.community_unfrozen.communityNameFallback": "Your community",
  "type.community_role_changed.text":
    "Your role in {communityName} has changed.",
  "type.community_role_changed.meta": "Community role",
  "type.community_role_changed.owner.text":
    "You're now the owner of {communityName}.",
  "type.community_role_changed.owner.meta": "Community role",
  "type.community_role_changed.co_owner.text":
    "You're now a co-owner of {communityName}.",
  "type.community_role_changed.co_owner.meta": "Community role",
  "type.community_role_changed.mod.text":
    "You're now a moderator of {communityName}.",
  "type.community_role_changed.mod.meta": "Community role",
  "type.community_role_changed.member.text":
    "You no longer hold a staff role in {communityName}.",
  "type.community_role_changed.member.meta": "Community role",
  "type.community_role_changed.communityNameFallback": "a community",
  "type.community_ownership_transferred.text":
    "Ownership of {communityName} has changed hands.",
  "type.community_ownership_transferred.meta": "Community ownership",
  "type.community_ownership_transferred.communityNameFallback":
    "a community you're part of",
  "type.community_ownership_transferred.you.text":
    "Ownership of {communityName} has passed to you.",
  "type.community_ownership_transferred.you.meta": "Community ownership",
  "type.community_owner_review_requested.text":
    "A member of {communityName} has asked for a review of its owner.",
  "type.community_owner_review_requested.meta": "Owner review",
  "type.community_owner_review_requested.communityNameFallback": "a community",
  "type.community_tag_request_resolved.text":
    "The QueerPulse team has reviewed your tag suggestion: {label}.",
  "type.community_tag_request_resolved.meta": "Tag suggestion",
  "type.community_tag_request_resolved.unlabelled.text":
    "The QueerPulse team has reviewed your tag suggestion.",
  "type.community_tag_request_resolved.unlabelled.meta": "Tag suggestion",
  "type.event_announcement.text": "A host posted an update about {title}.",
  "type.event_announcement.textNamed":
    "<profile>{name}</profile> posted an update about {title}.",
  "type.event_announcement.meta": "Message from the host",
  "type.event_announcement.titleFallback": "one of your events",
  "type.forum_thread_reviewed.text": "Your thread “{title}” has been reviewed.",
  "type.forum_thread_reviewed.meta": "Thread review",
  "type.forum_thread_reviewed.approved.text":
    "Your thread “{title}” was approved and is now published.",
  "type.forum_thread_reviewed.approved.meta": "Thread review",
  "type.forum_thread_reviewed.rejected.text":
    "Your thread “{title}” wasn't approved for publishing.",
  "type.forum_thread_reviewed.rejected.meta": "Thread review",
  "type.forum_thread_reviewed.titleFallback": "Untitled",
  "type.governance_motion_approved.text":
    "Your motion was approved and is now open for a vote.",
  "type.governance_motion_approved.meta": "Governance motion",
  "type.governance_motion_approved.titled.text":
    "Your motion “{title}” was approved and is now open for a vote.",
  "type.governance_motion_approved.titled.meta": "Governance motion",
  "type.governance_motion_rejected.text":
    "Your motion wasn't put to a vote this time.",
  "type.governance_motion_rejected.meta": "Governance motion",
  "type.governance_motion_rejected.titled.text":
    "Your motion “{title}” wasn't put to a vote this time.",
  "type.governance_motion_rejected.titled.meta": "Governance motion",
  "type.governance_motion_ready_for_review.text":
    "A motion has enough co-signatures and is ready for review.",
  "type.governance_motion_ready_for_review.meta": "Motion to review",
  "type.governance_motion_ready_for_review.titled.text":
    "The motion “{title}” has enough co-signatures and is ready for review.",
  "type.governance_motion_ready_for_review.titled.meta": "Motion to review",
  "type.group_listing_decided.text": "{listingTitle} has been reviewed.",
  "type.group_listing_decided.meta": "Group listing",
  "type.group_listing_decided.live.text":
    "{listingTitle} is live in {groupName}.",
  "type.group_listing_decided.live.meta": "Group listing",
  "type.group_listing_decided.question.text":
    "{listingTitle} needs an answer from you before it goes live.",
  "type.group_listing_decided.question.meta": "Group listing",
  "type.group_listing_decided.hidden.text":
    "{listingTitle} was hidden from {groupName} by moderators.",
  "type.group_listing_decided.hidden.meta": "Group listing",
  "type.group_listing_decided.declined.text":
    "{listingTitle} won't be published in {groupName}.",
  "type.group_listing_decided.declined.meta": "Group listing",
  "type.group_listing_decided.listingTitleFallback": "Your listing",
  "type.group_listing_decided.groupNameFallback": "your group",
  "type.landlord_suggestion_decided.text":
    "Your landlord suggestion has been reviewed.",
  "type.landlord_suggestion_decided.meta": "Landlord suggestion",
  "type.landlord_suggestion_decided.live.text":
    "{landlordName} is now in the landlord directory. Thanks for the suggestion.",
  "type.landlord_suggestion_decided.live.meta": "Landlord suggestion",
  "type.landlord_suggestion_decided.review.text":
    "{landlordName} is held back from the landlord directory for now.",
  "type.landlord_suggestion_decided.review.meta": "Landlord suggestion",
  "type.landlord_suggestion_decided.removed.text":
    "{landlordName} was removed from the landlord directory.",
  "type.landlord_suggestion_decided.removed.meta": "Landlord suggestion",
  "type.landlord_suggestion_decided.landlordNameFallback":
    "The landlord you suggested",
  "type.listing_suggestion_live.text":
    "{listingName} is now live in the directory. Thanks for the suggestion.",
  "type.listing_suggestion_live.meta": "Suggested listing",
  "type.listing_suggestion_live.listingNameFallback": "The place you suggested",
  "type.listing_suggestion_needs_info.text":
    "{listingName} needs more information before it can go live. Send us what you know about it.",
  "type.listing_suggestion_needs_info.meta": "Suggested listing",
  "type.listing_suggestion_needs_info.listingNameFallback":
    "The place you suggested",
  "type.listing_suggestion_sent_back.text": "{listingName} is back in review.",
  "type.listing_suggestion_sent_back.meta": "Suggested listing",
  "type.listing_suggestion_sent_back.listingNameFallback":
    "The place you suggested",
  "type.listing_suggestion_removed.text":
    "{listingName} was removed from the directory.",
  "type.listing_suggestion_removed.meta": "Suggested listing",
  "type.listing_suggestion_removed.listingNameFallback":
    "The place you suggested",
  "type.landlord_intro_request_decided.text":
    "There's a decision on your request for an introduction to {landlordName}.",
  "type.landlord_intro_request_decided.meta": "Introduction request",
  "type.landlord_intro_request_decided.accepted.text":
    "Your request for an introduction to {landlordName} was accepted.",
  "type.landlord_intro_request_decided.accepted.meta": "Introduction request",
  "type.landlord_intro_request_decided.declined.text":
    "Your request for an introduction to {landlordName} wasn't accepted.",
  "type.landlord_intro_request_decided.declined.meta": "Introduction request",
  "type.landlord_intro_request_decided.landlordNameFallback": "a landlord",
  "type.reading_group_proposal_decided.text":
    "There's a decision on your book club proposal for {book}.",
  "type.reading_group_proposal_decided.meta": "Book club proposal",
  "type.reading_group_proposal_decided.approved.text":
    "Your book club for {book} was approved and it's ready.",
  "type.reading_group_proposal_decided.approved.meta": "Book club proposal",
  "type.reading_group_proposal_decided.declined.text":
    "Your book club proposal for {book} wasn't approved.",
  "type.reading_group_proposal_decided.declined.meta": "Book club proposal",
  "type.reading_group_proposal_decided.bookFallback": "the book you proposed",
  "type.housing_listing_decision.text": "{title} has been reviewed.",
  "type.housing_listing_decision.meta": "Housing",
  "type.housing_listing_decision.approve.text":
    "{title} is now live on the housing board.",
  "type.housing_listing_decision.approve.meta": "Housing",
  "type.housing_listing_decision.request_changes.text":
    "{title} needs a change before it can go live.",
  "type.housing_listing_decision.request_changes.meta": "Housing",
  "type.housing_listing_decision.reject.text":
    "{title} won't be published on the housing board.",
  "type.housing_listing_decision.reject.meta": "Housing",
  "type.housing_listing_decision.take_down.text":
    "{title} was taken down from the housing board.",
  "type.housing_listing_decision.take_down.meta": "Housing",
  "type.housing_listing_decision.titleFallback": "Your housing listing",
  "type.listing_claim_approved.text":
    "Your claim was approved. You now manage this listing.",
  "type.listing_claim_approved.meta": "Listing claim",
  "type.listing_claim_approved.named.text":
    "Your claim on {listingName} was approved. You now manage this listing.",
  "type.listing_claim_approved.named.meta": "Listing claim",
  "type.listing_claim_declined.text":
    "Your claim on a listing wasn't approved.",
  "type.listing_claim_declined.meta": "Listing claim",
  "type.listing_claim_declined.named.text":
    "Your claim on {listingName} wasn't approved.",
  "type.listing_claim_declined.named.meta": "Listing claim",
  "type.listing_edit_suggestion_accepted.text":
    "A suggested correction to your listing's {field} was accepted.",
  "type.listing_edit_suggestion_accepted.meta": "Listing correction",
  "type.listing_edit_suggestion_accepted.field.hours": "opening hours",
  "type.listing_edit_suggestion_accepted.field.address": "address",
  "type.listing_edit_suggestion_accepted.field.phone": "phone number",
  "type.listing_edit_suggestion_accepted.field.website": "website",
  "type.listing_edit_suggestion_accepted.field.description": "description",
  "type.listing_edit_suggestion_accepted.fieldFallback": "details",
  "type.venue_event_attachment.text":
    "{eventTitle} has been listed at {listingName}.",
  "type.venue_event_attachment.meta": "Event at your venue",
  "type.venue_event_attachment.untitled.text":
    "An event has been listed at {listingName}.",
  "type.venue_event_attachment.untitled.meta": "Event at your venue",
  "type.venue_event_attachment.listingNameFallback": "your venue",
  "type.persona_endorsed.text": "Someone endorsed one of your personas.",
  "type.persona_endorsed.meta": "Persona endorsement",
  "type.persona_endorsed.named.text":
    "Someone endorsed your persona {subprofileName}.",
  "type.persona_endorsed.named.meta": "Persona endorsement",
  "type.persona_followed.text":
    "Someone started following one of your personas.",
  "type.persona_followed.meta": "New follower",
  "type.persona_followed.named.text":
    "Someone started following your persona {subprofileName}.",
  "type.persona_followed.named.meta": "New follower",
  "type.subprofile_invite.text":
    "You've been invited to co-own {subprofileName}.",
  "type.subprofile_invite.textNamed":
    "<profile>{name}</profile> invited you to co-own {subprofileName}.",
  "type.subprofile_invite.meta": "Persona invitation",
  "type.subprofile_invite.subprofileNameFallback": "a persona",
  "type.subprofile_co_owner_joined.text":
    "Someone joined {subprofileName} as a co-owner.",
  "type.subprofile_co_owner_joined.textNamed":
    "<profile>{name}</profile> joined {subprofileName} as a co-owner.",
  "type.subprofile_co_owner_joined.meta": "Persona co-owner",
  "type.subprofile_co_owner_joined.subprofileNameFallback":
    "one of your personas",
  "type.subprofile_deleted.text":
    "{subprofileName} was deleted by its creator.",
  "type.subprofile_deleted.meta": "Persona deleted",
  "type.subprofile_deleted.subprofileNameFallback": "A persona you co-owned",
  "type.subprofile_member_removed.text":
    "You were removed as a co-owner of {subprofileName}.",
  "type.subprofile_member_removed.meta": "Persona co-owner",
  "type.subprofile_member_removed.subprofileNameFallback": "a persona",
  "type.unknown.text": "You have a new notification.",
  "type.unknown.meta": "Notification",

  // Notifications page chrome
  "page.title": "Notifications",
  "page.markAllRead": "Mark all as read",
  "page.markReadError":
    "We couldn't mark that as read. It's still waiting for you. Try again in a moment.",
  "page.markAllReadError":
    "We couldn't mark those as read. They're still waiting for you. Try again in a moment.",
  // PRD-224: an inline action (accept, decline) deletes its row server-side,
  // so it stays gone on every device. The error puts the row back, and says so.
  "page.dismissError":
    "We couldn't clear that notification. It's still in your list. Try again in a moment.",
  // The bell's X only hides a row from the bell (it stays on the page, marked
  // read). The page's X asks first, then deletes the row on every device.
  "page.hiddenFromBellToast":
    "Hidden from this menu. It's still on your Notifications page.",
  "page.hideError":
    "We couldn't hide that notification. Try again in a moment.",
  "page.deletedToast": "Notification deleted",
  "page.deleteError":
    "We couldn't delete that notification. It's still in your list. Try again in a moment.",
  "page.deleteConfirm.title": "Delete this notification?",
  "page.deleteConfirm.description":
    "It will be removed from your notifications on every device. This can't be undone.",
  "page.deleteConfirm.confirm": "Delete notification",
  "page.deleteConfirm.cancel": "Keep it",
  "page.dayRecent": "Today & recent",
  "page.dayEarlier": "Earlier",
  "page.empty.title": "All caught up",
  "page.empty.description": "No notifications in this category.",
  "page.error.title": "We couldn't load your notifications",
  "page.error.description":
    "Something went wrong reaching the server. This isn't an empty inbox. Try again in a moment.",
  "page.error.retry": "Try again",
  "page.loadMoreCta": "Load more notifications",
  "page.loadingMore": "Loading…",

  // The nav bell's popover of recent notifications
  "popover.seeAll": "See all notifications",
  "popover.emptyDescription":
    "New activity from your people and communities shows up here.",

  // Filter tabs (data.tsx's notificationTabs + the link-style Mentions tab)
  // ── Bundled rows (SOC-10) ─────────────────────────────────────────────────
  // Appended after the row's own text, so "Ana replied" becomes
  // "Ana replied and 39 others". One row for one conversation: forty replies to
  // a thread used to be forty rows, forty unread, and forty taps to clear.
  "bundle.others_one": "and 1 other",
  "bundle.others_other": "and {count} others",

  "tabs.all": "All",
  "tabs.events": "Events",
  "tabs.community": "Community",
  "tabs.platform": "Platform",
  "tabs.mentions": "Mentions",

  // Shared action-button labels across the demo notification list
  // Accessible names for the icon-only X: the bell's hides, the page's deletes.
  "actions.hideFromBell": "Hide from this menu",
  "actions.delete": "Delete notification",
  "row.unread": "Unread",
  "row.reasonLead": "Reason from the moderators:",
  "row.reasonLeadMember": "Reason from the member who asked:",
  "row.reasonLeadQuestion": "The moderators' question:",
  "row.reasonLeadGiftNote": "Their note:",
  "actions.viewThread": "View thread",
  "actions.viewEvent": "View event",
  "actions.viewProfile": "View profile",
  "actions.accept": "Accept",
  "actions.decline": "Decline",
  // PRD-15. Confirmations for the two answers the "wants to connect" row now
  // carries. The row is removed once the server agrees, so these say what
  // actually happened rather than what was attempted.
  "actions.acceptedToast": "Connected with {name}",
  "actions.declinedToast": "Politely declined",
  "actions.readNow": "Read now",
  "actions.seeDetails": "See details",
  "actions.wearBadge": "Wear this badge",
  "actions.woreBadgeToast":
    "You're wearing {badgeName} in {communityName} now.",
  "actions.openBadges": "Open badges",
  "actions.openGifts": "Open your gifts",
  "actions.reportGift": "Report gift",
  // PRD-31: the demo ban-evasion row sends its moderator back to their own
  // join queue, which is where the decision on the request still waits.
  "actions.openRequestsQueue": "Open the requests queue",
  "actions.seeBarterBoard": "See barter board",
  "actions.viewReplies": "View replies",
  "actions.readReport": "Read report",
  // Actions on a subprofile_credit notification (personas discovery Phase 5,
  // Moment 6) — the first live kind with actions at all.
  "actions.makePersona": "Make a persona for this",
  "actions.seeTheWork": "See the work",
  "actions.reviewEpisodes": "Review episodes",

  // Demo notification list (notificationsList.data.tsx) — mirrors, per row,
  // what `formatNotification` produces for the analogous live `type`, but with
  // richer flavour text. Proper nouns (event/community/feature names, quoted
  // post titles) stay as `{token}` values, never translated.
  "list.2.text":
    "Your RSVP for <strong>{title}</strong> has been confirmed. The event is on {date} at {venue}.",
  "list.2.meta": "Event",
  "list.3.text":
    "<strong>{name}</strong> invited you to join the <strong>{group}</strong> book club.",
  "list.3.meta": "Book club · Invitation",
  "list.3.joinedToast": "Joined the {group} book club",
  "list.3.declinedToast": "Invitation declined",
  "list.4.text":
    "<strong>{name}</strong> mentioned you in the Forum thread: “{quote}”",
  "list.4.meta": "Forum · Mention",
  "list.5.text":
    "<strong>{title}</strong> is now available. Cover story: {cover}",
  "list.5.meta": "Magazine · June 2026",
  "list.6.text":
    "Reminder: <strong>{group}</strong> reading group meets {when} at {time} in Mouraria. {spots}",
  "list.6.meta": "Reading group · Reminder",
  "list.6.spots_one": "{count} spot still open.",
  "list.6.spots_other": "{count} spots still open.",
  "list.7.text": "<strong>{name}</strong> accepted your connection request.",
  "list.7.meta": "Connection",
  "list.8.text":
    "New platform feature: <strong>{feature}</strong> now supports service bundles. You can offer multi-session packages.",
  "list.8.meta": "Platform update",
  "list.9.text":
    "The <strong>{event}</strong> you attended has a follow-up discussion scheduled for {date}.",
  "list.9.meta": "Event · Follow-up",
  "list.11.text_one":
    'Your post in the Forum ("{postTitle}") received {count} reply.',
  "list.11.text_other":
    'Your post in the Forum ("{postTitle}") received {count} replies.',
  "list.11.meta": "Forum · Activity",
  "list.12.text":
    "The <strong>{report}</strong> has been published. Moderation stats and finances are now live.",
  "list.12.meta": "Governance · Quarterly report",
  "list.13.text":
    "<strong>{subprofileName}</strong> credited you on {itemTitle}.",
  "list.13.meta": "Persona credit",

  // Mentions thread (MentionsPanel.tsx / mentions.data.tsx)
  "mentions.day.today": "Today",
  "mentions.day.yesterday": "Yesterday",
  "mentions.day.thisWeek": "This week",
  "mentions.tabs.all": "All",
  "mentions.tabs.unread": "Unread",
  "mentions.tabs.posts": "In posts",
  "mentions.tabs.articles": "In articles",
  "mentions.tabs.events": "In events",
  "mentions.unreadSummary_one": "{count} unread",
  "mentions.unreadSummary_other": "{count} unread",
  "mentions.oldestFrom": "· oldest from {when}",
  "mentions.ago.justNow": "just now",
  "mentions.ago.unknown": "recently",
  "mentions.allCaughtUp": "All caught up",
  "mentions.markAllRead": "Mark all read",
  "mentions.markAllReadToast": "All marked as read",
  "mentions.empty.title": "No mentions here",
  "mentions.loadErrorBody":
    "We couldn't load your mentions. Anything waiting for you is still there. Try again in a moment.",
  "mentions.empty.description":
    "Nothing in this view right now. When someone tags you, it’ll show up here. No need to go looking.",
  // Live has no mentions inbox endpoint yet — shown instead of a silent empty
  // list so the surface reads as honestly unfinished, not broken (MentionsPanel).
  "mentions.composer.placeholder": "Reply to {name}…",
  "mentions.row.read": "Read",
  "mentions.row.going": "Going",
  "mentions.row.rsvpGoingToast": "You’re going · {name}’s invite",
  "mentions.row.rsvpWithdrawnToast": "RSVP withdrawn",
  "mentions.row.genericToast": "{label} · {name}",
  "mentions.row.unavailable": "The original text is no longer available.",
  "mentions.actions.reply": "Reply",
  "mentions.actions.openThread": "Open thread",
  "mentions.actions.markRead": "Mark read",
  "mentions.actions.openArticle": "Open article",
  "mentions.actions.rsvp": "RSVP",
  "mentions.actions.openPost": "Open post",
  "mentions.where.prefix": "In",
  "mentions.context.reply": "in a reply",
  "mentions.context.articleComment": "in an article comment",
  "mentions.context.namedInvite": "in {name} invite",
  "mentions.context.communityPost": "in a {community} post",
  "mentions.context.thread": "in a thread",
  "mentions.context.gathering": "in an event",
  "mentions.context.eventInvite": "in an event invite",
  "mentions.context.communityReply": "in a {community} reply",
  // Live inbox (GET /mentions) — day bucket + fallbacks when the backend row
  // carries no resolved source label / actor (MentionsPanel via mentions.adapters).
  "mentions.day.earlier": "Earlier",
  "mentions.liveContext.community": "in a community post",
  "mentions.liveContext.generic": "mentioned you",
  "mentions.liveWhere.fallback": "the conversation",
  "mentions.liveWhere.gathering": "the event",
  "mentions.liveActor.unknown": "Someone",

  // Notification deep-link preview (NotificationDeepLinkPage.tsx / Cards.tsx)
  "deepLink.sentReply.you": "You",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // W0-NOTIF-B — PRD-47 - the personalised variant of the review-reply row. `review_replied` is now in PERSONALIZED_KINDS in notifications.adapters.ts (the set W0-NOTIF's note called NAMED_KINDS; PERSONALIZED_KINDS is its real name), so an actor-bearing row can read as a sentence with the replier's name in it instead of saying 'Someone replied' next to their face and profile link. It DEGRADES CORRECTLY WITH NO ACTOR and needs no extra key for that: NotificationItem only reaches `actor.textKey` inside its `if (dto.actor)` branch, so a moderator-written reply, a co-manager's reply, and a reply from a business owner whose public page does not name them all keep the generic type.review_replied.text, which already carries {subjectLabel}. The named string does NOT carry the business name, and cannot: NotificationItem passes {name} and nothing else into a textNamed string, the same constraint type.barter_proposal_received.textNamed hit. The reviewed thing is still one click away through sourceHref, which resolves 'listing' + listingSlug to the business page the reply is published on. COORDINATOR NOTE: if you want the business name back on a named row, the place for it is type.review_replied.meta (currently 'Reply to your review'), which formatNotification does interpolate {subjectLabel} into. That key belongs to W0-NOTIF's manifest, so it is deliberately not redefined here rather than clobbered. Nothing here says anything is emailed or on its way: QueerPulse sends no email.
  // W0-NOTIF: PRD-48. The two shared rows behind the intake primitive. `submission_decided` branches on payload.kind AND payload.outcome, laid out exactly like type.volunteer_application_decided.* (a key set per outcome plus a flat fallback), with one extra step because it has two discriminators: `<kind>.<outcome>` when both are known, `<kind>` when only the kind is, and flat when neither is. Every .meta is the kind's short label, and the reviewer's note travels on the row's own `reason` field: these intakes have no member-facing tracker page and QueerPulse sends NO email, so the bell is the only place the reviewer's reason can be read at all. `submissionSubjectToken` falls `{subjectLabel}` back to the per-kind phrase the sentence is written around. A declined outcome is written plainly, with no apology and no hint that it might yet change. No string here says anything is on its way, is being emailed, or will arrive in an inbox. `review_replied` has no textNamed key on purpose: `review_replied` is not in NAMED_KINDS in notifications.adapters.ts (a file this agent does not own), so the personalised variant would be dead copy until that one-line edit lands.
  "type.review_replied.textNamed":
    "<profile>{name}</profile> replied to your review.",
  "type.submission_decided.text": "There is news about something you sent in.",
  "type.submission_decided.meta": "Submission",
  "type.submission_decided.subjectFallback": "something you sent in",
  "type.submission_decided.partner_application.subjectFallback":
    "your organisation",
  "type.submission_decided.partner_application.text":
    "There is a decision on your partner application for {subjectLabel}.",
  "type.submission_decided.partner_application.meta": "Partner application",
  "type.submission_decided.partner_application.accepted.text":
    "Your partner application for {subjectLabel} was accepted.",
  "type.submission_decided.partner_application.accepted.meta":
    "Partner application",
  "type.submission_decided.partner_application.declined.text":
    "Your partner application for {subjectLabel} was not accepted.",
  "type.submission_decided.partner_application.declined.meta":
    "Partner application",
  "type.submission_decided.partner_application.archived.text":
    "Your partner application for {subjectLabel} was closed without a decision.",
  "type.submission_decided.partner_application.archived.meta":
    "Partner application",
  "type.submission_decided.barter_proposal.subjectFallback": "a listing",
  "type.submission_decided.barter_proposal.text":
    "There is an answer to your swap proposal on {subjectLabel}.",
  "type.submission_decided.barter_proposal.meta": "Swap proposal",
  "type.submission_decided.barter_proposal.accepted.text":
    "Your swap proposal on {subjectLabel} was accepted.",
  "type.submission_decided.barter_proposal.accepted.meta": "Swap proposal",
  "type.submission_decided.barter_proposal.declined.text":
    "Your swap proposal on {subjectLabel} was turned down.",
  "type.submission_decided.barter_proposal.declined.meta": "Swap proposal",
  "type.submission_decided.barter_proposal.archived.text":
    "Your swap proposal on {subjectLabel} was closed. That listing is no longer open.",
  "type.submission_decided.barter_proposal.archived.meta": "Swap proposal",
  "type.submission_decided.resource_suggestion.subjectFallback": "a resource",
  "type.submission_decided.resource_suggestion.text":
    "There is a decision on your suggestion of {subjectLabel}.",
  "type.submission_decided.resource_suggestion.meta": "Resource suggestion",
  "type.submission_decided.resource_suggestion.accepted.text":
    "Your suggestion of {subjectLabel} is now in the resources directory.",
  "type.submission_decided.resource_suggestion.accepted.meta":
    "Resource suggestion",
  "type.submission_decided.resource_suggestion.declined.text":
    "Your suggestion of {subjectLabel} was not added to the directory.",
  "type.submission_decided.resource_suggestion.declined.meta":
    "Resource suggestion",
  "type.submission_decided.resource_suggestion.archived.text":
    "Your suggestion of {subjectLabel} was closed without a decision.",
  "type.submission_decided.resource_suggestion.archived.meta":
    "Resource suggestion",
  "type.review_replied.text":
    "Someone replied to your review of {subjectLabel}.",
  "type.review_replied.meta": "Reply to your review",
  "type.review_replied.subjectFallback": "something you reviewed",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // W0-NOTIF-B — PRD-47 - the personalised variant of the review-reply row. `review_replied` is now in PERSONALIZED_KINDS in notifications.adapters.ts (the set W0-NOTIF's note called NAMED_KINDS; PERSONALIZED_KINDS is its real name), so an actor-bearing row can read as a sentence with the replier's name in it instead of saying 'Someone replied' next to their face and profile link. It DEGRADES CORRECTLY WITH NO ACTOR and needs no extra key for that: NotificationItem only reaches `actor.textKey` inside its `if (dto.actor)` branch, so a moderator-written reply, a co-manager's reply, and a reply from a business owner whose public page does not name them all keep the generic type.review_replied.text, which already carries {subjectLabel}. The named string does NOT carry the business name, and cannot: NotificationItem passes {name} and nothing else into a textNamed string, the same constraint type.barter_proposal_received.textNamed hit. The reviewed thing is still one click away through sourceHref, which resolves 'listing' + listingSlug to the business page the reply is published on. COORDINATOR NOTE: if you want the business name back on a named row, the place for it is type.review_replied.meta (currently 'Reply to your review'), which formatNotification does interpolate {subjectLabel} into. That key belongs to W0-NOTIF's manifest, so it is deliberately not redefined here rather than clobbered. Nothing here says anything is emailed or on its way: QueerPulse sends no email.
  // W0-NOTIF: PRD-48. The two shared rows behind the intake primitive. `submission_decided` branches on payload.kind AND payload.outcome, laid out exactly like type.volunteer_application_decided.* (a key set per outcome plus a flat fallback), with one extra step because it has two discriminators: `<kind>.<outcome>` when both are known, `<kind>` when only the kind is, and flat when neither is. Every .meta is the kind's short label, and the reviewer's note travels on the row's own `reason` field: these intakes have no member-facing tracker page and QueerPulse sends NO email, so the bell is the only place the reviewer's reason can be read at all. `submissionSubjectToken` falls `{subjectLabel}` back to the per-kind phrase the sentence is written around. A declined outcome is written plainly, with no apology and no hint that it might yet change. No string here says anything is on its way, is being emailed, or will arrive in an inbox. `review_replied` has no textNamed key on purpose: `review_replied` is not in NAMED_KINDS in notifications.adapters.ts (a file this agent does not own), so the personalised variant would be dead copy until that one-line edit lands.

  // ── Admin-authored listings: ownership offers and co-manager seats ────────
  // Four rows off one feature. `listing_co_manager_invite` goes to the person
  // being invited; `_accepted` and `_declined` go back to whoever invited
  // them; `listing_owner_offer` goes to the member a staff-authored listing
  // has been put in the name of. All four interpolate {name} and
  // {listingName}, and all four share the two fallbacks below (see
  // `listingNameToken` and `listingActorNameToken` in formatNotification.ts),
  // so a row whose actor or business is missing still reads as a whole
  // sentence and never shows a bare brace token. None of them carries an
  // answer: the offer is accepted, and the affirming pledge agreed to, on the
  // member's own places panel. Nothing here says anything is emailed or on
  // its way: QueerPulse sends no email.
  "type.listing_co_manager_invite.text":
    "{name} invited you to help manage {listingName}.",
  "type.listing_co_manager_invite.meta": "Co-manager invite",
  "type.listing_co_manager_invite_accepted.text":
    "{name} accepted your invite to co-manage {listingName}.",
  "type.listing_co_manager_invite_accepted.meta": "Co-manager invite accepted",
  "type.listing_co_manager_invite_declined.text":
    "{name} declined your invite to co-manage {listingName}.",
  "type.listing_co_manager_invite_declined.meta": "Co-manager invite declined",
  "type.listing_owner_offer.text":
    "{name} has offered you ownership of {listingName}.",
  "type.listing_owner_offer.meta": "Ownership offer",
  "type.listing_co_manager_invite.listingNameFallback": "this listing",
  "type.listing_co_manager_invite.nameFallback": "Someone",
  // The same four sentences with the actor as a profile link, used whenever
  // the row resolves an actor (`PERSONALIZED_KINDS` in notifications.adapters).
  "type.listing_co_manager_invite.textNamed":
    "<profile>{name}</profile> invited you to help manage {listingName}.",
  "type.listing_co_manager_invite_accepted.textNamed":
    "<profile>{name}</profile> accepted your invite to co-manage {listingName}.",
  "type.listing_co_manager_invite_declined.textNamed":
    "<profile>{name}</profile> declined your invite to co-manage {listingName}.",
  "type.listing_owner_offer.textNamed":
    "<profile>{name}</profile> has offered you ownership of {listingName}.",

  // Go together.
  "type.go_together_group_ready.meta": "Go together group",
  "type.go_together_group_ready.text": "Your group for {eventTitle} is ready",
  "type.go_together_meet_again.meta": "Go together feedback",
  "type.go_together_meet_again.text":
    "Want to meet your group from {eventTitle} again?",
  "type.go_together_member_left.meta": "Go together group",
  "type.go_together_member_left.text":
    "Someone left your group for {eventTitle}",
  "type.go_together_mutual.meta": "New connection",
  "type.go_together_mutual.text":
    "You and someone from {eventTitle} both want to meet again",
  "type.go_together_mutual.textNamed":
    "You and <profile>{name}</profile> both want to meet again",
  "type.go_together_pair_invite.meta": "Go together invite",
  "type.go_together_pair_invite.text":
    "Someone wants to go together to {eventTitle}",
  "type.go_together_pair_invite.textNamed":
    "<profile>{name}</profile> wants to go to {eventTitle} together",
  "type.go_together_pair_invite.textNamedEarlier":
    "<profile>{name}</profile> asked you earlier to go to {eventTitle} together",
  "type.go_together_pair_invite.textEarlier":
    "Someone asked you earlier to go to {eventTitle} together",
  "type.go_together_unmatched.meta": "Go together update",
  "type.go_together_unmatched.text":
    "We haven't found a group for {eventTitle} yet. We'll keep looking",
  "type.go_together_unmatched.textFinal":
    "We weren't able to place you in a group for {eventTitle}",
  "type.go_together_unmatched.textHostOff":
    "The host switched Go together off for {eventTitle}",
  "type.forum_co_author_credit.text":
    "You were credited as co-author on “{threadTitle}”.",
  "type.forum_co_author_credit.textNamed":
    "<profile>{name}</profile> credited you as co-author on “{threadTitle}”.",
  "type.forum_co_author_credit.meta": "Co-author credit",
  "type.forum_co_author_credit.threadTitleFallback": "a thread",

  // Guest communities (2026-10-08). The invite reaches the guest community's
  // owners, co-owners and mods; the answer reaches the gathering's organisers
  // and has a line per decision (`collabResponseKey`).
  "type.event_community_invite.text":
    "{communityName} has an invitation to host an event together.",
  "type.event_community_invite.textNamed":
    "<profile>{name}</profile> invited {communityName} to host {eventTitle} together.",
  "type.event_community_invite.meta": "Collab invitation",
  "type.event_community_invite_response.text":
    "{communityName} answered your collab invite.",
  "type.event_community_invite_response.textNamed":
    "<profile>{name}</profile> answered your collab invite for {communityName}.",
  "type.event_community_invite_response.meta": "Collab",
  "type.event_community_invite_response.accepted.text":
    "{communityName} accepted your collab invite for {eventTitle}.",
  "type.event_community_invite_response.accepted.textNamed":
    "<profile>{name}</profile> accepted your collab invite for {communityName}.",
  "type.event_community_invite_response.accepted.meta": "Collab accepted",
  "type.event_community_invite_response.declined.text":
    "{communityName} declined your collab invite for {eventTitle}.",
  "type.event_community_invite_response.declined.textNamed":
    "<profile>{name}</profile> declined your collab invite for {communityName}.",
  "type.event_community_invite_response.declined.meta": "Collab declined",
  // Studio v2. A persona this member follows released something in Studio.
  // Names the persona only (no actor key). Bundled on
  // the persona: `formatNotification` sets `count` from `otherActorCount`.
  "type.studio_release_published.text":
    "{subprofileName} released {releaseTitle}.",
  "type.studio_release_published.text_one":
    "{subprofileName} released {releaseTitle}.",
  "type.studio_release_published.text_other":
    "{subprofileName} released {count} new releases.",
  "type.studio_release_published.meta": "Artist you follow",
  "type.studio_release_published.subprofileNameFallback": "Someone you follow",
  "type.studio_release_published.releaseTitleFallback": "a new release",
  // Studio artist kinds. A persona this member follows published an episode
  // of a show. Names the persona only (no actor key). One row per show:
  // `formatNotification` sets `count` from `otherActorCount`.
  "type.studio_episode_published.text":
    "{subprofileName} published {trackTitle} on {releaseTitle}.",
  "type.studio_episode_published.text_one":
    "{subprofileName} published {trackTitle} on {releaseTitle}.",
  "type.studio_episode_published.text_other":
    "{subprofileName} published {count} new episodes of {releaseTitle}.",
  "type.studio_episode_published.textSameName":
    "{subprofileName} published {trackTitle}.",
  "type.studio_episode_published.textSameName_one":
    "{subprofileName} published {trackTitle}.",
  "type.studio_episode_published.textSameName_other":
    "{subprofileName} published {count} new episodes.",
  "type.studio_episode_published.meta": "Podcast you follow",
  "type.studio_episode_published.subprofileNameFallback": "Someone you follow",
  "type.studio_episode_published.releaseTitleFallback": "a show you follow",
  "type.studio_episode_published.trackTitleFallback": "a new episode",
  // Studio v3. A musician or DJ persona this member follows posted an update.
  // Names the persona only (no actor key). Bundled on the persona:
  // `formatNotification` sets `count` from `otherActorCount`. The one-post
  // line ends on the member's own words, so it adds no full stop.
  "type.persona_post.text": "{subprofileName} posted an update: {excerpt}",
  "type.persona_post.text_one": "{subprofileName} posted an update: {excerpt}",
  "type.persona_post.text_other": "{subprofileName} posted {count} updates.",
  "type.persona_post.meta": "Persona you follow",
  "type.persona_post.subprofileNameFallback": "Someone you follow",
  "type.persona_post.excerptFallback": "open it to read the rest",
  "actions.readUpdate": "Read the update",
  // Studio open pages. Our team took one of the member's releases down, or
  // decided on their dispute. No actor; the reason and the staff reply are
  // read on the release page, which the row opens.
  "type.studio_release_taken_down.text":
    "{releaseTitle} was taken down after a report.",
  "type.studio_release_taken_down.meta": "Studio release",
  "type.studio_release_taken_down.releaseTitleFallback": "One of your releases",
  "type.studio_release_dispute_decided.text":
    "Our team decided on your dispute about {releaseTitle}.",
  "type.studio_release_dispute_decided.meta": "Studio dispute",
  "type.studio_release_dispute_decided.releaseTitleFallback": "your release",
  // Studio safety: copyright claims and the marks our team puts on a track.
  // In-app only, no push copy.
  "type.studio_copyright_claim_accepted.text":
    "{trackTitle} is offline while our team reviews a copyright claim.",
  "type.studio_copyright_claim_accepted.meta": "Studio claim",
  "type.studio_copyright_claim_accepted.trackTitleFallback":
    "One of your tracks",
  "type.studio_copyright_claim_declined.text":
    "Our team declined your copyright claim about {trackTitle}.",
  "type.studio_copyright_claim_declined.meta": "Studio claim",
  "type.studio_copyright_claim_declined.trackTitleFallback": "a Studio track",
  "type.studio_copyright_claim_countered.text":
    "The artist sent a counter-notice to your claim about {trackTitle}.",
  "type.studio_copyright_claim_countered.meta": "Studio claim",
  "type.studio_copyright_claim_countered.trackTitleFallback": "a Studio track",
  "type.studio_copyright_claim_decided.text":
    "Our team decided on the copyright claim about {trackTitle}.",
  "type.studio_copyright_claim_decided.meta": "Studio claim",
  "type.studio_copyright_claim_decided.trackTitleFallback": "a Studio track",
  "type.studio_copyright_claim_decided.owner.upheld.text":
    "Our team upheld the copyright claim about {trackTitle}.",
  "type.studio_copyright_claim_decided.owner.upheld.meta": "Studio claim",
  "type.studio_copyright_claim_decided.owner.rejected.text":
    "Our team rejected the copyright claim about {trackTitle}. It's back online.",
  "type.studio_copyright_claim_decided.owner.rejected.meta": "Studio claim",
  "type.studio_copyright_claim_decided.claimant.upheld.text":
    "Our team upheld your copyright claim about {trackTitle}.",
  "type.studio_copyright_claim_decided.claimant.upheld.meta": "Studio claim",
  "type.studio_copyright_claim_decided.claimant.rejected.text":
    "Our team rejected your copyright claim about {trackTitle}.",
  "type.studio_copyright_claim_decided.claimant.rejected.meta": "Studio claim",
  "type.studio_copyright_claim_withdrawn.text":
    "The copyright claim about {trackTitle} was withdrawn.",
  "type.studio_copyright_claim_withdrawn.meta": "Studio claim",
  "type.studio_copyright_claim_withdrawn.trackTitleFallback": "your track",
  "type.studio_track_marked.text": "Our team updated {trackTitle}.",
  "type.studio_track_marked.meta": "Studio track",
  "type.studio_track_marked.trackTitleFallback": "your track",
  "type.studio_track_marked.explicit.text":
    "Our team marked {trackTitle} explicit.",
  "type.studio_track_marked.explicit.meta": "Studio track",
  "type.studio_track_marked.content_warning.text":
    "Our team added a content warning to {trackTitle}.",
  "type.studio_track_marked.content_warning.meta": "Studio track",
  "actions.listenNow": "Listen now",
  // Studio discovery: persona credits. The role arrives as a slug and is
  // named through the studio role labels (notificationKindCopy.ts). A
  // request row bundles on the credited persona: `formatNotification` sets
  // `count` from `otherActorCount`, so a bundle reads as several requests.
  "type.studio_credit_requested.text":
    "{requestingPersonaName} credited {creditedPersonaName} as {role} on {trackTitle}.",
  "type.studio_credit_requested.text_one":
    "{requestingPersonaName} credited {creditedPersonaName} as {role} on {trackTitle}.",
  "type.studio_credit_requested.text_other":
    "{creditedPersonaName} has {count} new credit requests.",
  "type.studio_credit_requested.meta": "Credit request",
  "type.studio_credit_requested.requestingPersonaNameFallback": "A persona",
  "type.studio_credit_requested.creditedPersonaNameFallback": "your persona",
  "type.studio_credit_requested.trackTitleFallback": "a track",
  "type.studio_credit_requested.roleFallback": "a collaborator",
  "type.studio_credit_accepted.text":
    "{creditedPersonaName} accepted the credit as {role} on {trackTitle}.",
  "type.studio_credit_accepted.meta": "Credit accepted",
  "type.studio_credit_accepted.creditedPersonaNameFallback": "A persona",
  "type.studio_credit_accepted.trackTitleFallback": "your track",
  "type.studio_credit_accepted.roleFallback": "a collaborator",
  // Studio landing v2 (2026-10-28)
  "type.studio_access_granted.text": "Studio is open for you. Come and listen.",
  "type.studio_access_granted.meta": "Studio access",
  "type.studio_landing_preview_requested.text":
    "Our team would like to play {trackTitle} by {personaName} on the Studio page.",
  "type.studio_landing_preview_requested.text_one":
    "Our team would like to play {trackTitle} by {personaName} on the Studio page.",
  "type.studio_landing_preview_requested.text_other":
    "Our team would like to play {count} tracks by {personaName} on the Studio page.",
  "type.studio_landing_preview_requested.meta": "Studio page request",
  "type.studio_landing_preview_requested.personaNameFallback": "your persona",
  "type.studio_landing_preview_requested.trackTitleFallback": "a track",
  "type.studio_landing_preview_live.text":
    "{trackTitle} by {mainPersonaName} is approved for the Studio page.",
  "type.studio_landing_preview_live.text_one":
    "{trackTitle} by {mainPersonaName} is approved for the Studio page.",
  "type.studio_landing_preview_live.text_other":
    "{count} of your tracks are approved for the Studio page.",
  "type.studio_landing_preview_live.meta": "Approved for the Studio page",
  "type.studio_landing_preview_live.mainPersonaNameFallback": "an artist",
  "type.studio_landing_preview_live.trackTitleFallback": "A track",
  // Studio purchases
  "type.studio_purchase_claimed.text":
    "Someone says they paid {artistName} for {itemTitle}. Check it and confirm.",
  "type.studio_purchase_claimed.text_one":
    "Someone says they paid {artistName} for {itemTitle}. Check it and confirm.",
  "type.studio_purchase_claimed.text_other":
    "You have {count} payments to confirm for {artistName}.",
  "type.studio_purchase_claimed.meta": "Payment to confirm",
  "type.studio_purchase_claimed.artistNameFallback": "your artist page",
  "type.studio_purchase_claimed.itemTitleFallback": "your music",
  "type.studio_purchase_confirmed.text":
    "{artistName} confirmed your payment for {itemTitle}. It's ready to download.",
  "type.studio_purchase_confirmed.meta": "Purchase confirmed",
  "type.studio_purchase_confirmed.artistNameFallback": "An artist",
  "type.studio_purchase_confirmed.itemTitleFallback": "this music",
  "type.studio_purchase_declined.text":
    "{artistName} declined your payment for {itemTitle}: {reason}.",
  "type.studio_purchase_declined.meta": "Purchase declined",
  "type.studio_purchase_declined.artistNameFallback": "An artist",
  "type.studio_purchase_declined.itemTitleFallback": "this music",
  "type.studio_purchase_declined.reasonFallback":
    "see your purchases for the reason",
  "type.studio_purchase_expired.text":
    "Your claim for {itemTitle} by {artistName} expired after 30 days without an answer.",
  "type.studio_purchase_expired.meta": "Purchase expired",
  "type.studio_purchase_expired.artistNameFallback": "an artist",
  "type.studio_purchase_expired.itemTitleFallback": "this music",
  "purchaseDeclineReason.payment_not_found": "the payment was not found",
  "purchaseDeclineReason.amount_different": "the amount was different",
  "purchaseDeclineReason.other": "another reason",
  "actions.openPurchases": "Open your purchases",
  "actions.reviewPayments": "Review payments",
  "studioCreditRole.featured": "Featured",
  "studioCreditRole.producer": "Producer",
  "studioCreditRole.coWriter": "Co-writer",
  "studioCreditRole.mixing": "Mixing",
  "studioCreditRole.mastering": "Mastering",
  "studioCreditRole.remix": "Remix",
  "studioCreditRole.coverArt": "Cover art",
  "studioCreditRole.other": "Other",
  "actions.reviewCredit": "Review credit",
  "actions.answerLandingPreview": "Answer the request",
  "actions.openStudio": "Open Studio",
  // Studio collaborative playlists. The actor is the counterpart member: the
  // owner on an invite or a pick, the invitee on an answer. `{name}` comes
  // from the actor; `{playlistName}` and `{personaName}` from the payload.
  "type.studio_playlist_editor_invite.text":
    "You've been invited to edit the playlist {playlistName}.",
  "type.studio_playlist_editor_invite.textNamed":
    "<profile>{name}</profile> invited you to edit the playlist {playlistName}.",
  "type.studio_playlist_editor_invite.meta": "Playlist invite",
  "type.studio_playlist_editor_invite.playlistNameFallback": "a playlist",
  "type.studio_playlist_editor_invite_accepted.text":
    "Someone accepted your invite to edit {playlistName}.",
  "type.studio_playlist_editor_invite_accepted.textNamed":
    "<profile>{name}</profile> accepted your invite to edit {playlistName}.",
  "type.studio_playlist_editor_invite_accepted.meta":
    "Playlist invite accepted",
  "type.studio_playlist_editor_invite_accepted.playlistNameFallback":
    "your playlist",
  "type.studio_playlist_editor_invite_declined.text":
    "Someone declined your invite to edit {playlistName}.",
  "type.studio_playlist_editor_invite_declined.textNamed":
    "<profile>{name}</profile> declined your invite to edit {playlistName}.",
  "type.studio_playlist_editor_invite_declined.meta":
    "Playlist invite declined",
  "type.studio_playlist_editor_invite_declined.playlistNameFallback":
    "your playlist",
  "type.studio_playlist_editor_added.text":
    "You can now edit {playlistName}, a playlist shown as {personaName}.",
  "type.studio_playlist_editor_added.textNamed":
    "<profile>{name}</profile> made you an editor of {playlistName}, shown as {personaName}.",
  "type.studio_playlist_editor_added.meta": "Playlist editor",
  "type.studio_playlist_editor_added.playlistNameFallback": "a playlist",
  "type.studio_playlist_editor_added.personaNameFallback": "your persona",

  // ── Meet the team (2026-10-19) ──
  "type.listing_team_invite.text":
    "{listingName} invited {personaName} to its team.",
  "type.listing_team_invite.meta": "Team invite",
  "type.listing_team_invite.listingNameFallback": "A business",
  "type.listing_team_invite.personaNameFallback": "your persona",
  "type.listing_team_request.text":
    "{personaName} asked to join the team at {listingName}.",
  "type.listing_team_request.meta": "Team request",
  "type.listing_team_request.personaNameFallback": "A persona",
  "type.listing_team_request.listingNameFallback": "your business",
  "type.listing_team_accepted.text":
    "{personaName} is now on the team at {listingName}.",
  "type.listing_team_accepted.meta": "Now on the team",
  "type.listing_team_accepted.personaNameFallback": "A persona",
  "type.listing_team_accepted.listingNameFallback": "a business",
  "type.listing_team_member_invite.text":
    "{listingName} invited you to join its team.",
  "type.listing_team_member_invite.meta": "Team invite for you",
  "type.listing_team_member_invite.listingNameFallback": "A business",
  "type.listing_team_member_accepted.text":
    "{memberName} accepted the team invite for {listingName}.",
  "type.listing_team_member_accepted.meta": "Invite accepted",
  "type.listing_team_member_accepted.memberNameFallback": "A member",
  "type.listing_team_member_accepted.listingNameFallback": "your business",
  "type.lead_assigned.text": "You were put in charge of a lead.",
  "type.lead_assigned.textNamed":
    "<profile>{name}</profile> put you in charge of a lead.",
  "type.lead_assigned.meta": "Leads",
  "type.cultural_task_assigned.text": "You were assigned a task: {taskTitle}.",
  "type.cultural_task_assigned.textNamed":
    "<profile>{name}</profile> assigned you a task: {taskTitle}.",
  "type.cultural_task_assigned.meta": "Cultural Production",
  "type.cultural_task_assigned.taskTitleFallback": "open it to see the title",
  "type.cultural_task_batch_assigned.text":
    "You were assigned the tasks from the {guideTitle} guide.",
  "type.cultural_task_batch_assigned.textNamed":
    "<profile>{name}</profile> assigned you the tasks from the {guideTitle} guide.",
  "type.cultural_task_batch_assigned.meta": "Cultural Production",
  "type.cultural_task_batch_assigned.guideTitleFallback": "event",
  "actions.reviewTeamInvite": "Review invite",
  "actions.reviewTeamRequest": "Review request",
  "type.community_ownership_offered.text":
    "{name} has offered you ownership of {communityName}. Open it to accept or decline.",
  "type.community_ownership_offered.meta": "Ownership offer",
  "type.community_ownership_offered.communityNameFallback":
    "a community you're part of",
  "type.community_ownership_offer_declined.text":
    "{name} declined your offer of {communityName}. You still own it.",
  "type.community_ownership_offer_declined.meta": "Ownership offer",
  "type.community_ownership_offer_declined.communityNameFallback":
    "your community",
  "type.community_ownership_offered.textNamed":
    "<profile>{name}</profile> has offered you ownership of {communityName}. Open it to accept or decline.",
  "type.community_ownership_offered.nameFallback": "The owner",
  "type.community_ownership_offer_declined.textNamed":
    "<profile>{name}</profile> declined your offer of {communityName}. You still own it.",
  "type.community_ownership_offer_declined.nameFallback":
    "The member you offered it to",
  // Book club variants (communityKindCopy.ts picks these on a book club)
  "bookClub.type.mention.community.text":
    "Your book club c/{entityRef} was mentioned in a discussion.",
  "bookClub.type.mention.community.textNamed":
    "<profile>{name}</profile> mentioned your book club c/{entityRef}.",
  "bookClub.type.mention.community.meta": "Book club mention",
  "bookClub.type.join_request_received.text":
    "Someone asked to join your book club.",
  "bookClub.type.join_request_received.textNamed":
    "<profile>{name}</profile> asked to join your book club.",
  "bookClub.type.community_report_filed.meta": "Report in your book club",
  "bookClub.type.community_banned.permanent.meta": "Removed from a book club",
  "bookClub.type.community_banned.permanent.rule.meta":
    "Removed from a book club",
  "bookClub.type.community_banned.timed.meta": "Paused in a book club",
  "bookClub.type.community_banned.timed.rule.meta": "Paused in a book club",
  "bookClub.type.card_expiring.text":
    "Your membership card expires soon. The book club issues the new one.",
  "bookClub.type.card_expiring.text_one":
    "Your {communityName} card expires in {daysRemaining} day. The book club issues the new one.",
  "bookClub.type.card_expiring.text_other":
    "Your {communityName} card expires in {daysRemaining} days. The book club issues the new one.",
  "bookClub.type.community_invite_received.meta": "Book club invitation",
  "bookClub.type.community_badge_earned.meta": "Book club badge",
  "bookClub.type.community_badge_earned.communityFallback": "your book club",
  "bookClub.type.community_gift_received.meta": "Book club gift",
  "bookClub.type.community_gift_received.communityFallback": "your book club",
  "bookClub.type.community_new_post.text": "New post in {communityName}.",
  "bookClub.type.community_new_post.meta": "Book club post",
  "bookClub.type.community_new_post.communityNameFallback":
    "a book club you're in",
  "bookClub.type.community_announcement.text":
    "New announcement in {communityName}.",
  "bookClub.type.community_announcement.communityNameFallback":
    "a book club you're in",
  "bookClub.type.community_resource_added.text":
    "A new resource was added to {communityName}: {title}.",
  "bookClub.type.community_resource_added.communityNameFallback":
    "your book club",
  "bookClub.type.community_resource_added.untitled.text":
    "A new resource was added to {communityName}.",
  "bookClub.type.community_member_removed.meta": "Removed from a book club",
  "bookClub.type.community_member_removed.communityNameFallback": "a book club",
  "bookClub.type.community_archived.text": "{communityName} has been archived.",
  "bookClub.type.community_archived.meta": "Book club archived",
  "bookClub.type.community_archived.communityNameFallback":
    "A book club you're in",
  "bookClub.type.community_frozen.text": "{communityName} has been frozen.",
  "bookClub.type.community_frozen.meta": "Book club frozen",
  "bookClub.type.community_frozen.communityNameFallback": "Your book club",
  "bookClub.type.community_unfrozen.text":
    "{communityName} is no longer frozen.",
  "bookClub.type.community_unfrozen.meta": "Book club unfrozen",
  "bookClub.type.community_unfrozen.communityNameFallback": "Your book club",
  "bookClub.type.community_role_changed.text":
    "Your role in {communityName} has changed.",
  "bookClub.type.community_role_changed.meta": "Book club role",
  "bookClub.type.community_role_changed.owner.text":
    "You're now the owner of {communityName}.",
  "bookClub.type.community_role_changed.owner.meta": "Book club role",
  "bookClub.type.community_role_changed.co_owner.text":
    "You're now a co-owner of {communityName}.",
  "bookClub.type.community_role_changed.co_owner.meta": "Book club role",
  "bookClub.type.community_role_changed.mod.text":
    "You're now a moderator of {communityName}.",
  "bookClub.type.community_role_changed.mod.meta": "Book club role",
  "bookClub.type.community_role_changed.member.text":
    "You no longer hold a staff role in {communityName}.",
  "bookClub.type.community_role_changed.member.meta": "Book club role",
  "bookClub.type.community_role_changed.communityNameFallback": "a book club",
  "bookClub.type.community_ownership_transferred.text":
    "Ownership of {communityName} has changed hands.",
  "bookClub.type.community_ownership_transferred.meta": "Book club ownership",
  "bookClub.type.community_ownership_transferred.communityNameFallback":
    "a book club you're part of",
  "bookClub.type.community_ownership_transferred.you.text":
    "Ownership of {communityName} has passed to you.",
  "bookClub.type.community_ownership_transferred.you.meta":
    "Book club ownership",
  "bookClub.type.community_ownership_offered.communityNameFallback":
    "a book club you're part of",
  "bookClub.type.community_ownership_offer_declined.communityNameFallback":
    "your book club",
  // Cinema v1: notifications
  "type.cinema_access_granted.text": "Cinema is open for you. Come and watch.",
  "type.cinema_access_granted.meta": "Cinema access",
  "type.cinema_submission_decided.text":
    "Our team has decided on your Cinema submission.",
  "type.cinema_submission_decided.meta": "Cinema submission",
  "type.cinema_submission_decided.filmTitleFallback": "your film",
  "type.cinema_submission_decided.accepted.text":
    "Our team accepted {filmTitle} for Cinema. Their note is waiting for you.",
  "type.cinema_submission_decided.accepted.meta": "Cinema submission",
  "type.cinema_submission_decided.declined.text":
    "Our team has decided on {filmTitle}. Their note is waiting for you.",
  "type.cinema_submission_decided.declined.meta": "Cinema submission",
  "type.cinema_credited.text":
    "{personaName} is credited as {role} on {filmTitle}.",
  "type.cinema_credited.meta": "Cinema credit",
  "type.cinema_credited.personaNameFallback": "Your persona",
  "type.cinema_credited.filmTitleFallback": "a film",
  "type.volunteer_team_invite.text":
    "You've been invited onto a volunteering team.",
  "type.volunteer_team_invite.textNamed":
    "<profile>{name}</profile> invited you onto their volunteering team.",
  "type.volunteer_team_invite.meta": "Team invite",
  "type.volunteer_team_accepted.text": "Someone joined your volunteering team.",
  "type.volunteer_team_accepted.textNamed":
    "<profile>{name}</profile> joined your volunteering team.",
  "type.volunteer_team_accepted.meta": "Volunteering team",
  "type.volunteer_team_declined.text":
    "Someone declined your volunteering team invite.",
  "type.volunteer_team_declined.textNamed":
    "<profile>{name}</profile> declined your volunteering team invite.",
  "type.volunteer_team_declined.meta": "Volunteering team",
  "type.volunteer_team_left.text": "Someone left your volunteering team.",
  "type.volunteer_team_left.textNamed":
    "<profile>{name}</profile> left your volunteering team.",
  "type.volunteer_team_left.meta": "Volunteering team",
  "cinemaCreditRole.director": "Director",
  "cinemaCreditRole.coDirector": "Co-director",
  "cinemaCreditRole.writer": "Writer",
  "cinemaCreditRole.producer": "Producer",
  "cinemaCreditRole.cinematographer": "Cinematographer",
  "cinemaCreditRole.editor": "Editor",
  "cinemaCreditRole.composer": "Composer",
  "cinemaCreditRole.cast": "Cast",
  "cinemaCreditRole.other": "Contributor",
  "actions.openCinema": "Open Cinema",
  "actions.readCinemaDecision": "Read the decision",
  "actions.reviewCinemaCredit": "Review your credit",
};
