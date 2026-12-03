/**
 * Static EN/PT push-copy catalog, bundled straight into the service worker
 * (imported statically by `sw.ts`, same as `pushPayload.ts`). It stays out of
 * the app's lazy i18n chunks, because those aren't reachable from a worker
 * context. Keep this small: only strings a push notification renders.
 *
 * The backend stays language-neutral (see the push-notifications-expansion
 * design doc): a sender attaches an opaque `l10n.titleKey`/`bodyKey` + params,
 * and `formatPushCopy` resolves them here in the recipient's language, falling
 * back to the payload's plain `title`/`body` (the English string every sender
 * still sets) when the key/lang can't be resolved. iOS renders the plain
 * fallback directly and never sees this catalog.
 */

export type PushLang = "en" | "pt";

/** Mirrors `src/shared/i18n/translate.ts`'s `{token}` interpolation exactly. */
const INTERPOLATION = /\{(\w+)\}/g;

/** Matches a still-unresolved `{token}` left over after interpolation. */
const UNRESOLVED_TOKEN = /\{\w+\}/;

/**
 * Task 22: a business reply's push names the staff member who wrote it,
 * beside the business, when both attribution switches allow it
 * (`push.listener.ts:477-533`).
 */
export const STAFF_TITLE_KEY = "push:messages.staffTitle";

/**
 * ENG-414: the event reminder's "view" action button label. LOCKSTEP with
 * the backend sender (`queerpulse-backend/src/events/event-reminders.service.ts`),
 * which sets it as the action's `titleKey`.
 */
export const EVENT_REMINDER_ACTION_DETAILS_KEY =
  "push:event.reminder.actionDetails";

const en: Record<string, string> = {
  "push:event.reminder.body": "Starting soon. Tap to see the details.",
  // ENG-414: the reminder's "view" action button. The sender sets the English
  // `title` plus this `titleKey`; sw.ts localises the button from it.
  [EVENT_REMINDER_ACTION_DETAILS_KEY]: "Details",
  "push:messages.coalesced": "{count} new messages from {name}",
  [STAFF_TITLE_KEY]: "{name} from {business}",
  // PRD-333: a group burst names the group, since its senders differ.
  "push:messages.coalescedGroup": "{count} new messages in {group}",
  // ENG-227: attachment-only messages. The server picks the key from the
  // message kind, so the recipient reads the kind in their own language.
  "push:messages.attachment.photo": "Photo",
  "push:messages.attachment.gif": "GIF",
  "push:messages.attachment.document": "Document",
  "push:messages.attachment.sticker": "Sticker",
  "push:messages.group.attachment.photo": "{name}: Photo",
  "push:messages.group.attachment.gif": "{name}: GIF",
  "push:messages.group.attachment.document": "{name}: Document",
  "push:messages.group.attachment.sticker": "{name}: Sticker",
  // PRD-336: a group message that also `@`-mentions the recipient gets
  // exactly one push. This is that push's body, folding "you were mentioned"
  // and the message itself into one line. `{preview}` carries the message
  // text verbatim (already in whichever language the sender typed it), so
  // only the surrounding phrase is translated.
  "push:messages.group.mention.body": "{name} mentioned you: {preview}",
  "push:messages.group.mention.photo": "{name} mentioned you: Photo",
  "push:messages.group.mention.gif": "{name} mentioned you: GIF",
  "push:messages.group.mention.document": "{name} mentioned you: Document",
  "push:messages.group.mention.sticker": "{name} mentioned you: Sticker",
  // Studio rich cards: a message whose body carries a Studio link. LOCKSTEP
  // with Plan 1 (push.listener.ts, rich-push-copy.ts). The copy names only
  // the kind and the sender's note. `{note}` is the
  // text without the link, at most 120 characters.
  "push:messages.studio.track": "Shared a track from Studio",
  "push:messages.studio.trackWithNote": "Shared a track from Studio: {note}",
  "push:messages.studio.release": "Shared a release from Studio",
  "push:messages.studio.releaseWithNote":
    "Shared a release from Studio: {note}",
  "push:messages.studio.playlist": "Shared a playlist from Studio",
  "push:messages.studio.playlistWithNote":
    "Shared a playlist from Studio: {note}",
  "push:messages.studio.milestone": "Shared a milestone from Studio",
  "push:messages.studio.milestoneWithNote":
    "Shared a milestone from Studio: {note}",
  "push:messages.group.studio.track": "{name} shared a track from Studio",
  "push:messages.group.studio.trackWithNote":
    "{name} shared a track from Studio: {note}",
  "push:messages.group.studio.release": "{name} shared a release from Studio",
  "push:messages.group.studio.releaseWithNote":
    "{name} shared a release from Studio: {note}",
  "push:messages.group.studio.playlist": "{name} shared a playlist from Studio",
  "push:messages.group.studio.playlistWithNote":
    "{name} shared a playlist from Studio: {note}",
  "push:messages.group.studio.milestone":
    "{name} shared a milestone from Studio",
  "push:messages.group.studio.milestoneWithNote":
    "{name} shared a milestone from Studio: {note}",
  "push:messages.group.mention.studio.track":
    "{name} mentioned you and shared a track from Studio",
  "push:messages.group.mention.studio.trackWithNote":
    "{name} mentioned you and shared a track from Studio: {note}",
  "push:messages.group.mention.studio.release":
    "{name} mentioned you and shared a release from Studio",
  "push:messages.group.mention.studio.releaseWithNote":
    "{name} mentioned you and shared a release from Studio: {note}",
  "push:messages.group.mention.studio.playlist":
    "{name} mentioned you and shared a playlist from Studio",
  "push:messages.group.mention.studio.playlistWithNote":
    "{name} mentioned you and shared a playlist from Studio: {note}",
  "push:messages.group.mention.studio.milestone":
    "{name} mentioned you and shared a milestone from Studio",
  "push:messages.group.mention.studio.milestoneWithNote":
    "{name} mentioned you and shared a milestone from Studio: {note}",
  // Cinema film shares: LOCKSTEP with the backend (push.listener.ts,
  // rich-push-copy.ts). The film's title never appears; `{note}` is the text
  // without the link, at most 120 characters.
  "push:messages.cinema.film": "Shared a film from Cinema",
  "push:messages.cinema.filmWithNote": "Shared a film from Cinema: {note}",
  "push:messages.group.cinema.film": "{name} shared a film from Cinema",
  "push:messages.group.cinema.filmWithNote":
    "{name} shared a film from Cinema: {note}",
  "push:messages.group.mention.cinema.film":
    "{name} mentioned you and shared a film from Cinema",
  "push:messages.group.mention.cinema.filmWithNote":
    "{name} mentioned you and shared a film from Cinema: {note}",
  // SEC-121: a Studio preview link carries a bearer token, so the push names
  // the share and the sender's note only. LOCKSTEP with push.listener.ts.
  "push:messages.studio.preview": "Shared a preview from Studio",
  "push:messages.studio.previewWithNote":
    "Shared a preview from Studio: {note}",
  "push:messages.group.studio.preview": "{name} shared a preview from Studio",
  "push:messages.group.studio.previewWithNote":
    "{name} shared a preview from Studio: {note}",
  "push:messages.group.mention.studio.preview":
    "{name} mentioned you and shared a preview from Studio",
  "push:messages.group.mention.studio.previewWithNote":
    "{name} mentioned you and shared a preview from Studio: {note}",
  "push:test.title": "Test notification",
  "push:test.body": "This is a test. Your notifications are working.",
  "push:connection.request.title": "New connection request",
  "push:connection.request.body": "{name} wants to connect with you.",
  "push:connection.accepted.title": "Connection accepted",
  "push:connection.accepted.body": "{name} accepted your connection request.",
  "push:mention.title": "You were mentioned",
  "push:mention.body": "{name} mentioned you.",
  "push:forumReply.title": "New reply",
  "push:forumReply.body": "{name} replied to you.",
  // ENG-413: the moderation verdict on a thread the member wrote. `{title}`
  // is the thread's own title. Word-for-word identical to the English
  // fallbacks in `PushNotificationListener.pushForumThreadReviewed`, since
  // iOS renders that fallback directly and never reads this catalog.
  "push:forumThreadReviewed.approved.title": "Your thread is live",
  "push:forumThreadReviewed.approved.body": "{title} is on the forum now.",
  "push:forumThreadReviewed.rejected.title": "About your thread",
  "push:forumThreadReviewed.rejected.body":
    "{title} was not published. Tap to read why.",
  "push:vouch.received.title": "You received a vouch",
  "push:vouch.received.body": "{name} vouched for you.",
  "push:event.updated.title": "Event updated",
  "push:event.updated.body":
    "{event} has new details. Tap to see what changed.",
  "push:event.cancelled.title": "Event cancelled",
  "push:event.cancelled.body": "{event} has been cancelled.",
  // ENG-141: a series cancellation is ONE message covering every date it took
  // off the calendar. Cancelling a weekly group thirty weeks out used to send
  // thirty separate pushes in a burst, one per occurrence.
  //
  // TWO KEYS, because this catalog is the service worker's and has no CLDR
  // plural support: `formatPushCopy` does plain `{token}` interpolation, so a
  // single "{count} later dates" string renders "1 later dates" for a
  // two-date series. The SENDER picks the key; it is the side that knows the
  // count. The singular drops the number entirely, since "1" says nothing the
  // word "next" does not.
  "push:event.cancelled.seriesBodyOne":
    "{event} has been cancelled, and so has the next date.",
  "push:event.cancelled.seriesBody":
    "{event} has been cancelled, and so have the next {count} dates.",
  "push:safeSpace.vouch.title": "New vouch for your safe space",
  "push:safeSpace.vouch.body": "{name} vouched for {space}.",
  "push:housing.match.title": "A home matches your search",
  "push:housing.match.body": "{title} in {area} matches a search you saved.",
  "push:housing.match.bodyNoArea": "{title} matches a search you saved.",
  "push:topic.newPost.title": "New post in a topic you follow",
  "push:topic.newPost.body": "{name} posted in #{topic}.",
  // PRD-208: a persona you follow published something.
  //
  // NAMES THE PERSONA, NEVER ITS OWNER. A persona is pseudonymous, and the
  // whole point of an unlinked one is that the human behind it is not
  // discoverable from it. `{persona}` is the persona's own public display
  // name; there is no actor, no avatar and no member name anywhere in this
  // path, and the sender deliberately carries no user id for this type.
  //
  // These three MUST stay word-for-word identical to the English fallbacks in
  // `PushNotificationListener.pushPersonaUpdate`, because iOS renders the
  // fallback directly and never reads this catalog. A divergence here means
  // the same notification reads differently depending on the phone.
  "push:personaUpdate.title": "New work from a persona you follow",
  "push:personaUpdate.body": "{persona} published something new.",
  "push:personaUpdate.bodyWithTitle": "{persona} published {itemTitle}.",
  // Studio v2: a persona the member follows released something in Studio.
  // Names the persona only. These two MUST stay word for word the English
  // fallbacks the backend sender sets (P1 plan), because iOS renders the
  // fallback directly.
  "push:studioReleasePublished.title": "New from an artist you follow",
  "push:studioReleasePublished.body": "{persona} released {title}",
  // Studio artist kinds: a persona the member follows published an episode.
  // Names the persona, the show and the episode. These two MUST stay word for
  // word the English fallbacks the backend sender sets, because iOS renders
  // the fallback directly.
  "push:studioEpisodePublished.title": "New episode of {show}",
  "push:studioEpisodePublished.body": "{persona}: {episode}",
  // Studio v3: a persona the member follows posted an update. The title is
  // the persona's name and the body the post's first 80 characters. These
  // MUST stay word for word the English fallbacks the backend sender sets.
  "push:personaPost.title": "{persona}",
  "push:personaPost.body": "{excerpt}",
  // Studio discovery: persona credits. Persona names only. These four MUST
  // stay word for word the English fallbacks the backend sender sets
  // (rich-push-copy.ts), because iOS renders the fallback directly. The role
  // stays out: push params carry no translated label.
  "push:studioCreditRequested.title": "New credit request",
  "push:studioCreditRequested.body":
    "{requester} credited {persona} on {track}",
  "push:studioCreditAccepted.title": "Credit accepted",
  "push:studioCreditAccepted.body": "{persona} accepted your credit on {track}",
  // Studio purchases: a payment claim waiting for the persona's members, and
  // the buyer's answer. Artist and item names only; the buyer and the amount
  // stay out. These six MUST stay word for word the English fallbacks the
  // backend sender sets, because iOS renders the fallback directly.
  "push:studioPurchaseClaimed.title": "New payment to confirm",
  "push:studioPurchaseClaimed.body":
    "{item}: a buyer says they paid {artist}. Confirm it in Studio.",
  "push:studioPurchaseConfirmed.title": "Payment confirmed",
  "push:studioPurchaseConfirmed.body":
    "{artist} confirmed your payment for {item}. Your download is ready.",
  "push:studioPurchaseDeclined.title": "Payment not confirmed",
  "push:studioPurchaseDeclined.body":
    "{artist} could not confirm your payment for {item}. Open Studio to see why.",
  // Studio collaborative playlists: an invite to a member-credited playlist,
  // and a co-owner picked as an editor of a persona-credited one. These four
  // MUST stay word for word the English fallbacks the backend sender sets,
  // because iOS renders the fallback directly.
  "push:studioPlaylistEditorInvite.title": "Playlist invite",
  "push:studioPlaylistEditorInvite.body":
    "{name} invited you to edit {playlist}",
  "push:studioPlaylistEditorAdded.title": "You can edit a playlist",
  "push:studioPlaylistEditorAdded.body":
    "{name} added you as an editor of {playlist} ({persona})",
  // Cinema. MUST stay word for word the English fallbacks the backend sender
  // sets (push-notification.listener.ts), because iOS renders the fallback
  // directly. The credit body has one line per role.
  "push:cinemaAccessGranted.title": "You have Cinema access",
  "push:cinemaAccessGranted.body":
    "Cinema is open for you. Tap to start watching.",
  "push:cinemaSubmissionDecided.accepted.title": "Your submission was accepted",
  "push:cinemaSubmissionDecided.declined.title":
    "A decision on your submission",
  "push:cinemaSubmissionDecided.body":
    "{film}: tap to read the note from our team",
  "push:cinemaCredited.title": "You have a new film credit",
  "push:cinemaCredited.body.director":
    "{persona} is credited as director on {film}",
  "push:cinemaCredited.body.co_director":
    "{persona} is credited as co-director on {film}",
  "push:cinemaCredited.body.writer":
    "{persona} is credited as writer on {film}",
  "push:cinemaCredited.body.producer":
    "{persona} is credited as producer on {film}",
  "push:cinemaCredited.body.cinematographer":
    "{persona} is credited as cinematographer on {film}",
  "push:cinemaCredited.body.editor":
    "{persona} is credited as editor on {film}",
  "push:cinemaCredited.body.composer":
    "{persona} is credited as composer on {film}",
  "push:cinemaCredited.body.cast": "{persona} is in the cast of {film}",
  "push:cinemaCredited.body.other": "{persona} is credited on {film}",
  // Pulse Live: one push when an organiser opens the lobby. MUST stay word for word the backend's rich-push-copy.ts, in both languages.
  "push:quizshow.starting.title": "Pulse Live is starting",
  "push:quizshow.starting.body":
    "{event} live game is starting, join with code {code}",
  // Meet the team. These MUST stay word for word the English fallbacks the
  // backend sender sets, because iOS renders the fallback directly.
  "push:listingTeamInvite.title": "Team invite",
  "push:listingTeamInvite.body": "{listing} invited {persona} to join the team",
  "push:listingTeamRequest.title": "Team request",
  "push:listingTeamRequest.body":
    "{persona} asked to join the team at {listing}",
  "push:listingTeamAccepted.title": "Team link confirmed",
  "push:listingTeamAccepted.body": "{persona} is now on the team at {listing}",
  // Members on the business team. Same rule: word for word the backend's.
  "push:listingTeamMemberInvite.title": "Team invite",
  "push:listingTeamMemberInvite.body": "{listing} invited you to join the team",
  "push:listingTeamMemberAccepted.title": "Team invite accepted",
  "push:listingTeamMemberAccepted.body":
    "{member} accepted the team invite for {listing}",
  // Shown INSTEAD of the real title/body when the member has turned on
  // "hide previews" (see pushPrivacy.ts). Says something arrived without
  // naming who it is from or what it said.
  "push:preview.hidden.title": "QueerPulse",
  "push:preview.hidden.body": "You have a new notification.",
  // The DM variant. "A message" is the most this can narrow without leaking:
  // it tells the member whether to unlock now, and tells a bystander only that
  // this platform has messages in it.
  "push:preview.hidden.message": "You have a new message.",
  // ENG-229: the same generic copy for a burst, so hiding previews keeps the
  // count and still names nobody.
  "push:preview.hidden.messages": "{count} new messages.",

  // ── Decisions on something the member submitted ───────────────────────────
  // The housing review queue (LOC-01) and the four approval queues (LOC-19).
  // Each of these is the platform's answer to a member's own submission, so
  // the copy names the thing they submitted and never leaves them guessing.
  "push:housing.decision.approved.title": "Your home is live",
  "push:housing.decision.approved.body": "{title} is now on the housing board.",
  "push:housing.decision.changesRequested.title": "Your listing needs a change",
  "push:housing.decision.changesRequested.body":
    "A moderator asked for a change to {title}. Open it to see what.",
  "push:housing.decision.rejected.title": "Your listing was not published",
  "push:housing.decision.rejected.body":
    "{title} was not published. Open it to see why.",
  "push:housing.decision.takenDown.title": "Your listing was removed",
  "push:housing.decision.takenDown.body":
    "{title} was removed from the housing board. Open it to see why.",
  "push:readingGroupProposal.approved.title": "Your book club is live",
  "push:readingGroupProposal.approved.body":
    "{book} has its own book club now, and it's yours.",
  "push:readingGroupProposal.declined.title": "About your book club proposal",
  "push:readingGroupProposal.declined.body":
    "We could not take {book} forward. Tap to read why.",
  "push:groupListing.live.title": "Your listing is live",
  "push:groupListing.live.body": "{title} is now on the group's board.",
  "push:groupListing.question.title": "A question about your listing",
  "push:groupListing.question.body":
    "Moderators need one thing cleared up about {title}.",
  "push:groupListing.hidden.title": "About your listing",
  "push:groupListing.hidden.body":
    "{title} was taken off the group's board. Tap to read why.",
  "push:groupListing.declined.title": "About your listing",
  "push:groupListing.declined.body":
    "{title} was not published. Tap to read why.",
  "push:landlordSuggestion.live.title": "Your landlord suggestion is live",
  "push:landlordSuggestion.live.body":
    "{name} is in the directory now. Thank you.",
  "push:landlordSuggestion.notLive.title": "About your landlord suggestion",
  "push:landlordSuggestion.notLive.body":
    "{name} did not make it into the directory. Tap to read why.",
  "push:landlordIntro.accepted.title": "Your introduction is being made",
  "push:landlordIntro.accepted.body":
    "Someone is putting you in touch with {name}.",
  "push:landlordIntro.declined.title": "About your introduction request",
  "push:landlordIntro.declined.body":
    "We could not make the introduction to {name}. Tap to read why.",
  // A gathering has named this member's venue (LOC-16). The one prompt to
  // confirm or detach before it reaches the venue's public page.
  "push:venue.attachment.title": "An event at your venue",
  "push:venue.attachment.body":
    '{listingName} has been named as the venue for "{eventTitle}".',
  // Platform staff offering a struggling community a hand (OPS-05). Reaches
  // only that community's owner, co-owners and moderators.
  "push:community.supportOffered.title": "An offer of support",
  "push:community.supportOffered.body":
    "Someone from QueerPulse has offered {communityName} a hand. Tap to read it.",
  // The same push about a book club (`l10n.communityKind` is `book_club`).
  "push:community.supportOffered.bookClub.title":
    "An offer of support for your book club",
  "push:community.supportOffered.bookClub.body":
    "Someone from QueerPulse has offered your book club {communityName} a hand. Tap to read it.",
  // ENG-228: the security sign-in push. The English fallback in
  // `PushNotificationListener.pushSecurityNewSignIn` must stay word-for-word.
  "push:security.newSignIn.body": "A new device signed in to your account.",
  // PRD-334: someone added the member to a group conversation.
  "push:groupAdded.title": "Added to a group",
  "push:groupAdded.body": "{name} added you to {group}.",
  // A group with no title yet, so there is no {group} to name.
  "push:groupAdded.bodyUntitled": "{name} added you to a group.",
  // PRD-353: someone invited the member into a group. They were not seated
  // directly: their "who can add me" preference is `invite_only`, or they
  // left/were removed and are being asked back. Answered on the Requests tab, so this
  // deliberately does NOT say "added".
  "push:groupInvite.title": "New group invite",
  "push:groupInvite.body": "{name} invited you to {group}.",
  // A group with no title yet, so there is no {group} to name.
  "push:groupInvite.bodyUntitled": "{name} invited you to a group.",
  // An admin wrote up a place in the directory and put it in this member's
  // name. The answer, and the affirming pledge that rides with accepting,
  // live on the member's own places panel, so the push only says an offer is
  // waiting.
  "push:listingOwnerOffer.title": "Ownership offer",
  "push:listingOwnerOffer.body":
    "{name} has offered you ownership of {listingName}.",
  // PRD-514: a community owner offered this member the ownership, and the
  // owner hears back when the recipient declines. `PushNotificationListener`'s
  // English fallbacks stay word-for-word identical to these.
  "push:communityOwnershipOffered.title": "Ownership offer",
  "push:communityOwnershipOffered.body":
    "{name} has offered you ownership of {communityName}.",
  "push:communityOwnershipOfferDeclined.title": "Offer declined",
  "push:communityOwnershipOfferDeclined.body":
    "{name} declined your offer of {communityName}.",
  // The same two pushes about a book club.
  "push:communityOwnershipOffered.bookClub.title": "Book club ownership offer",
  "push:communityOwnershipOffered.bookClub.body":
    "{name} has offered you ownership of the book club {communityName}.",
  "push:communityOwnershipOfferDeclined.bookClub.title": "Offer declined",
  "push:communityOwnershipOfferDeclined.bookClub.body":
    "{name} declined your offer of the book club {communityName}.",
  // QueerPulse Go together (design spec 2026-09-28). None of the three names
  // the gathering: `PushNotificationListener`'s English fallback titles and
  // bodies for all three must stay word-for-word identical to these, since
  // iOS renders that fallback directly and never reads this catalog.
  "push:goTogether.pairInvite.title": "Go together",
  "push:goTogether.pairInvite.body": "{name} wants to go to an event together",
  "push:goTogether.pairInvite.bodyEarlier":
    "{name} asked you to go to an event together",
  "push:goTogether.groupReady.title": "Go together",
  "push:goTogether.groupReady.body": "Your group for an event is ready",
  "push:goTogether.mutual.title": "Go together",
  "push:goTogether.mutual.body": "You and {name} both want to meet again",
  "push:goTogether.memberLeft.title": "Go together",
  "push:goTogether.memberLeft.body": "Someone left your group for an event",
  "push:goTogether.memberLeft.bodyMergeOffer":
    "Someone left your group. Another group has room for you",
  "push:goTogether.unmatched.title": "Go together",
  "push:goTogether.unmatched.body":
    "We couldn't find a group for you yet. We'll keep looking",
  "push:goTogether.unmatched.bodyFinal":
    "We weren't able to place you in a group this time",
  "push:goTogether.unmatched.bodyHostSwitchedOff":
    "The host switched Go together off for this event",
  "push:goTogether.meetAgain.title": "Go together",
  "push:goTogether.meetAgain.body": "Want to meet your group again?",
};

const pt: Record<string, string> = {
  "push:event.reminder.body": "A começar em breve. Toca para ver os detalhes.",
  [EVENT_REMINDER_ACTION_DETAILS_KEY]: "Detalhes",
  "push:messages.coalesced": "{count} novas mensagens de {name}",
  [STAFF_TITLE_KEY]: "{name}, de {business}",
  "push:messages.coalescedGroup": "{count} novas mensagens em {group}",
  "push:messages.attachment.photo": "Foto",
  "push:messages.attachment.gif": "GIF",
  "push:messages.attachment.document": "Documento",
  "push:messages.attachment.sticker": "Sticker",
  "push:messages.group.attachment.photo": "{name}: Foto",
  "push:messages.group.attachment.gif": "{name}: GIF",
  "push:messages.group.attachment.document": "{name}: Documento",
  "push:messages.group.attachment.sticker": "{name}: Sticker",
  // PRD-336: ver a nota no bloco EN. Uma mensagem de grupo que também te
  // menciona gera UMA notificação só.
  "push:messages.group.mention.body": "{name} mencionou-te: {preview}",
  "push:messages.group.mention.photo": "{name} mencionou-te: Foto",
  "push:messages.group.mention.gif": "{name} mencionou-te: GIF",
  "push:messages.group.mention.document": "{name} mencionou-te: Documento",
  "push:messages.group.mention.sticker": "{name} mencionou-te: Sticker",
  "push:messages.studio.track": "Partilhou uma faixa do Studio",
  "push:messages.studio.trackWithNote": "Partilhou uma faixa do Studio: {note}",
  "push:messages.studio.release": "Partilhou um lançamento do Studio",
  "push:messages.studio.releaseWithNote":
    "Partilhou um lançamento do Studio: {note}",
  "push:messages.studio.playlist": "Partilhou uma playlist do Studio",
  "push:messages.studio.playlistWithNote":
    "Partilhou uma playlist do Studio: {note}",
  "push:messages.studio.milestone": "Partilhou um marco do Studio",
  "push:messages.studio.milestoneWithNote":
    "Partilhou um marco do Studio: {note}",
  "push:messages.group.studio.track": "{name} partilhou uma faixa do Studio",
  "push:messages.group.studio.trackWithNote":
    "{name} partilhou uma faixa do Studio: {note}",
  "push:messages.group.studio.release":
    "{name} partilhou um lançamento do Studio",
  "push:messages.group.studio.releaseWithNote":
    "{name} partilhou um lançamento do Studio: {note}",
  "push:messages.group.studio.playlist":
    "{name} partilhou uma playlist do Studio",
  "push:messages.group.studio.playlistWithNote":
    "{name} partilhou uma playlist do Studio: {note}",
  "push:messages.group.studio.milestone": "{name} partilhou um marco do Studio",
  "push:messages.group.studio.milestoneWithNote":
    "{name} partilhou um marco do Studio: {note}",
  "push:messages.group.mention.studio.track":
    "{name} mencionou-te e partilhou uma faixa do Studio",
  "push:messages.group.mention.studio.trackWithNote":
    "{name} mencionou-te e partilhou uma faixa do Studio: {note}",
  "push:messages.group.mention.studio.release":
    "{name} mencionou-te e partilhou um lançamento do Studio",
  "push:messages.group.mention.studio.releaseWithNote":
    "{name} mencionou-te e partilhou um lançamento do Studio: {note}",
  "push:messages.group.mention.studio.playlist":
    "{name} mencionou-te e partilhou uma playlist do Studio",
  "push:messages.group.mention.studio.playlistWithNote":
    "{name} mencionou-te e partilhou uma playlist do Studio: {note}",
  "push:messages.group.mention.studio.milestone":
    "{name} mencionou-te e partilhou um marco do Studio",
  "push:messages.group.mention.studio.milestoneWithNote":
    "{name} mencionou-te e partilhou um marco do Studio: {note}",
  "push:messages.cinema.film": "Partilhou um filme do Cinema",
  "push:messages.cinema.filmWithNote": "Partilhou um filme do Cinema: {note}",
  "push:messages.group.cinema.film": "{name} partilhou um filme do Cinema",
  "push:messages.group.cinema.filmWithNote":
    "{name} partilhou um filme do Cinema: {note}",
  "push:messages.group.mention.cinema.film":
    "{name} mencionou-te e partilhou um filme do Cinema",
  "push:messages.group.mention.cinema.filmWithNote":
    "{name} mencionou-te e partilhou um filme do Cinema: {note}",
  "push:messages.studio.preview": "Partilhou uma pré-visualização do Studio",
  "push:messages.studio.previewWithNote":
    "Partilhou uma pré-visualização do Studio: {note}",
  "push:messages.group.studio.preview":
    "{name} partilhou uma pré-visualização do Studio",
  "push:messages.group.studio.previewWithNote":
    "{name} partilhou uma pré-visualização do Studio: {note}",
  "push:messages.group.mention.studio.preview":
    "{name} mencionou-te e partilhou uma pré-visualização do Studio",
  "push:messages.group.mention.studio.previewWithNote":
    "{name} mencionou-te e partilhou uma pré-visualização do Studio: {note}",
  "push:test.title": "Notificação de teste",
  "push:test.body": "Isto é um teste. As tuas notificações estão a funcionar.",
  "push:connection.request.title": "Novo pedido de conexão",
  "push:connection.request.body": "{name} quer ligar-se a ti.",
  "push:connection.accepted.title": "Conexão aceite",
  "push:connection.accepted.body": "{name} aceitou o teu pedido de conexão.",
  "push:mention.title": "Foste mencionado",
  "push:mention.body": "{name} mencionou-te.",
  "push:forumReply.title": "Nova resposta",
  "push:forumReply.body": "{name} respondeu-te.",
  "push:forumThreadReviewed.approved.title": "O teu tópico está publicado",
  "push:forumThreadReviewed.approved.body": "{title} já está no fórum.",
  "push:forumThreadReviewed.rejected.title": "Sobre o teu tópico",
  "push:forumThreadReviewed.rejected.body":
    "{title} não foi publicado. Toca para leres porquê.",
  "push:vouch.received.title": "Recebeste um aval",
  "push:vouch.received.body": "{name} avalizou-te.",
  "push:event.updated.title": "Evento atualizado",
  "push:event.updated.body":
    "{event} tem novos detalhes. Toca para ver o que mudou.",
  "push:event.cancelled.title": "Evento cancelado",
  "push:event.cancelled.body": "{event} foi cancelado.",
  // ENG-141: duas chaves, sem plural CLDR neste catálogo. Ver a nota EN.
  // A forma escolhida evita também a concordância de género: o sujeito
  // misturava um título masculino com "datas", que é feminino.
  "push:event.cancelled.seriesBodyOne":
    "{event} foi cancelado, e a data seguinte também.",
  "push:event.cancelled.seriesBody":
    "{event} foi cancelado, e mais {count} datas seguintes também.",
  "push:safeSpace.vouch.title": "Novo aval para o teu espaço seguro",
  "push:safeSpace.vouch.body": "{name} avalizou {space}.",
  "push:housing.match.title": "Uma casa corresponde à tua procura",
  "push:housing.match.body":
    "{title} em {area} corresponde a uma procura que guardaste.",
  "push:housing.match.bodyNoArea":
    "{title} corresponde a uma procura que guardaste.",
  "push:topic.newPost.title": "Nova publicação num tópico que segues",
  "push:topic.newPost.body": "{name} publicou em #{topic}.",
  // PRD-208: ver a nota no bloco EN. Nomeia a persona, nunca quem está
  // por trás dela.
  "push:personaUpdate.title": "Novidades de uma persona que segues",
  "push:personaUpdate.body": "{persona} publicou algo novo.",
  "push:personaUpdate.bodyWithTitle": "{persona} publicou {itemTitle}.",
  // Studio v2: ver a nota no bloco EN.
  "push:studioReleasePublished.title": "Novidade de quem segues",
  "push:studioReleasePublished.body": "{persona} lançou {title}",
  // Studio, tipos de artista: ver a nota no bloco EN.
  "push:studioEpisodePublished.title": "Novo episódio de {show}",
  "push:studioEpisodePublished.body": "{persona}: {episode}",
  // Studio v3: ver a nota no bloco EN.
  "push:personaPost.title": "{persona}",
  "push:personaPost.body": "{excerpt}",
  // Descoberta no Studio: ver a nota no bloco EN.
  "push:studioCreditRequested.title": "Novo pedido de crédito",
  "push:studioCreditRequested.body":
    "{requester} creditou {persona} em {track}",
  "push:studioCreditAccepted.title": "Crédito aceite",
  "push:studioCreditAccepted.body":
    "{persona} aceitou o teu crédito em {track}",
  // Compras no Studio: ver a nota no bloco EN.
  "push:studioPurchaseClaimed.title": "Novo pagamento para confirmar",
  "push:studioPurchaseClaimed.body":
    "{item}: alguém diz que pagou a {artist}. Confirma no Studio.",
  "push:studioPurchaseConfirmed.title": "Pagamento confirmado",
  "push:studioPurchaseConfirmed.body":
    "{artist} confirmou o teu pagamento de {item}. O teu download está pronto.",
  "push:studioPurchaseDeclined.title": "Pagamento não confirmado",
  "push:studioPurchaseDeclined.body":
    "{artist} não conseguiu confirmar o teu pagamento de {item}. Abre o Studio para ver porquê.",
  "push:studioPlaylistEditorInvite.title": "Convite para playlist",
  "push:studioPlaylistEditorInvite.body":
    "{name} convidou-te para editar {playlist}",
  "push:studioPlaylistEditorAdded.title": "Podes editar uma playlist",
  "push:studioPlaylistEditorAdded.body":
    "{name} deu-te acesso para editar {playlist} ({persona})",
  // Cinema: word for word the Portuguese copy in the backend's
  // rich-push-copy.ts.
  "push:cinemaAccessGranted.title": "Tens acesso ao Cinema",
  "push:cinemaAccessGranted.body":
    "O Cinema está aberto para ti. Toca para começar a ver.",
  "push:cinemaSubmissionDecided.accepted.title": "A tua submissão foi aceite",
  "push:cinemaSubmissionDecided.declined.title":
    "Uma decisão sobre a tua submissão",
  "push:cinemaSubmissionDecided.body":
    "{film}: toca para ler a nota da nossa equipa",
  "push:cinemaCredited.title": "Tens um novo crédito num filme",
  "push:cinemaCredited.body.director":
    "{persona} tem crédito de realização em {film}",
  "push:cinemaCredited.body.co_director":
    "{persona} tem crédito de correalização em {film}",
  "push:cinemaCredited.body.writer":
    "{persona} tem crédito de argumento em {film}",
  "push:cinemaCredited.body.producer":
    "{persona} tem crédito de produção em {film}",
  "push:cinemaCredited.body.cinematographer":
    "{persona} tem crédito de direção de fotografia em {film}",
  "push:cinemaCredited.body.editor":
    "{persona} tem crédito de montagem em {film}",
  "push:cinemaCredited.body.composer":
    "{persona} tem crédito de música em {film}",
  "push:cinemaCredited.body.cast": "{persona} faz parte do elenco de {film}",
  "push:cinemaCredited.body.other": "{persona} tem crédito em {film}",
  "push:quizshow.starting.title": "O Pulse Live está a começar",
  "push:quizshow.starting.body":
    "O jogo ao vivo de {event} está a começar, entra com o código {code}",
  "push:listingTeamInvite.title": "Convite para a equipa",
  "push:listingTeamInvite.body": "{listing} convidou {persona} para a equipa",
  "push:listingTeamRequest.title": "Pedido para a equipa",
  "push:listingTeamRequest.body":
    "{persona} pediu para entrar na equipa de {listing}",
  "push:listingTeamAccepted.title": "Ligação à equipa confirmada",
  "push:listingTeamAccepted.body":
    "{persona} faz agora parte da equipa de {listing}",
  "push:listingTeamMemberInvite.title": "Convite para a equipa",
  "push:listingTeamMemberInvite.body": "{listing} convidou-te para a equipa",
  "push:listingTeamMemberAccepted.title": "Convite aceite",
  "push:listingTeamMemberAccepted.body":
    "{member} aceitou o convite para a equipa de {listing}",
  "push:preview.hidden.title": "QueerPulse",
  "push:preview.hidden.body": "Tens uma notificação nova.",
  "push:preview.hidden.message": "Tens uma mensagem nova.",
  "push:preview.hidden.messages": "{count} mensagens novas.",

  // ── Decisões sobre algo que a pessoa submeteu ─────────────────────────────
  "push:housing.decision.approved.title": "A tua casa está publicada",
  "push:housing.decision.approved.body":
    "{title} já está no quadro de alojamento.",
  "push:housing.decision.changesRequested.title":
    "O teu anúncio precisa de uma alteração",
  "push:housing.decision.changesRequested.body":
    "A moderação pediu uma alteração a {title}. Abre para veres qual.",
  "push:housing.decision.rejected.title": "O teu anúncio não foi publicado",
  "push:housing.decision.rejected.body":
    "{title} não foi publicado. Abre para veres porquê.",
  "push:housing.decision.takenDown.title": "O teu anúncio foi retirado",
  "push:housing.decision.takenDown.body":
    "{title} foi retirado do quadro de alojamento. Abre para veres porquê.",
  "push:readingGroupProposal.approved.title":
    "O teu clube de leitura está criado",
  "push:readingGroupProposal.approved.body":
    "{book} já tem o seu clube de leitura, e é teu.",
  "push:readingGroupProposal.declined.title":
    "Sobre a tua proposta de clube de leitura",
  "push:readingGroupProposal.declined.body":
    "Não conseguimos avançar com {book}. Toca para leres porquê.",
  "push:groupListing.live.title": "O teu anúncio está publicado",
  "push:groupListing.live.body": "{title} já está no quadro do grupo.",
  "push:groupListing.question.title": "Uma questão sobre o teu anúncio",
  "push:groupListing.question.body":
    "A moderação precisa de esclarecer uma coisa sobre {title}.",
  "push:groupListing.hidden.title": "Sobre o teu anúncio",
  "push:groupListing.hidden.body":
    "{title} foi retirado do quadro do grupo. Toca para leres porquê.",
  "push:groupListing.declined.title": "Sobre o teu anúncio",
  "push:groupListing.declined.body":
    "{title} não foi publicado. Toca para leres porquê.",
  "push:landlordSuggestion.live.title":
    "A tua sugestão de senhorio está publicada",
  "push:landlordSuggestion.live.body": "{name} já está no diretório. Obrigada.",
  "push:landlordSuggestion.notLive.title": "Sobre a tua sugestão de senhorio",
  "push:landlordSuggestion.notLive.body":
    "{name} não entrou no diretório. Toca para leres porquê.",
  "push:landlordIntro.accepted.title": "A tua apresentação está a ser feita",
  "push:landlordIntro.accepted.body":
    "Alguém vai pôr-te em contacto com {name}.",
  "push:landlordIntro.declined.title": "Sobre o teu pedido de apresentação",
  "push:landlordIntro.declined.body":
    "Não conseguimos fazer a apresentação a {name}. Toca para leres porquê.",
  "push:venue.attachment.title": "Um evento no teu espaço",
  "push:venue.attachment.body":
    '{listingName} foi indicado como o espaço de "{eventTitle}".',
  "push:community.supportOffered.title": "Uma oferta de apoio",
  "push:community.supportOffered.body":
    "Alguém da QueerPulse ofereceu ajuda a {communityName}. Toca para leres.",
  "push:community.supportOffered.bookClub.title":
    "Uma oferta de apoio para o teu clube de leitura",
  "push:community.supportOffered.bookClub.body":
    "Alguém da QueerPulse ofereceu ajuda ao teu clube de leitura {communityName}. Toca para leres.",
  "push:security.newSignIn.body":
    "Um novo dispositivo iniciou sessão na tua conta.",
  "push:groupAdded.title": "Adicionaram-te a um grupo",
  "push:groupAdded.body": "{name} adicionou-te a {group}.",
  "push:groupAdded.bodyUntitled": "{name} adicionou-te a um grupo.",
  "push:groupInvite.title": "Novo convite de grupo",
  "push:groupInvite.body": "{name} convidou-te para {group}.",
  "push:groupInvite.bodyUntitled": "{name} convidou-te para um grupo.",
  "push:listingOwnerOffer.title": "Oferta de propriedade",
  "push:listingOwnerOffer.body":
    "{name} ofereceu-te a propriedade de {listingName}.",
  "push:communityOwnershipOffered.title": "Oferta de gestão",
  "push:communityOwnershipOffered.body":
    "{name} ofereceu-te a gestão de {communityName}.",
  "push:communityOwnershipOfferDeclined.title": "Oferta recusada",
  "push:communityOwnershipOfferDeclined.body":
    "{name} recusou a tua oferta de {communityName}.",
  "push:communityOwnershipOffered.bookClub.title":
    "Oferta de gestão de um clube de leitura",
  "push:communityOwnershipOffered.bookClub.body":
    "{name} ofereceu-te a gestão do clube de leitura {communityName}.",
  "push:communityOwnershipOfferDeclined.bookClub.title": "Oferta recusada",
  "push:communityOwnershipOfferDeclined.bookClub.body":
    "{name} recusou a tua oferta do clube de leitura {communityName}.",
  "push:goTogether.pairInvite.title": "Vamos juntes",
  "push:goTogether.pairInvite.body": "{name} quer ir contigo a um evento",
  "push:goTogether.pairInvite.bodyEarlier":
    "{name} convidou-te para ir a um evento juntes",
  "push:goTogether.groupReady.title": "Vamos juntes",
  "push:goTogether.groupReady.body": "O teu grupo para um evento está pronto",
  "push:goTogether.mutual.title": "Vamos juntes",
  "push:goTogether.mutual.body": "Tu e {name} querem voltar a encontrar-se",
  "push:goTogether.memberLeft.title": "Vamos juntes",
  "push:goTogether.memberLeft.body": "Alguém saiu do teu grupo para um evento",
  "push:goTogether.memberLeft.bodyMergeOffer":
    "Alguém saiu do teu grupo. Há outro grupo com lugar para ti",
  "push:goTogether.unmatched.title": "Vamos juntes",
  "push:goTogether.unmatched.body":
    "Ainda não encontrámos um grupo para ti. Vamos continuar a procurar",
  "push:goTogether.unmatched.bodyFinal":
    "Desta vez não foi possível juntar-te a um grupo",
  "push:goTogether.unmatched.bodyHostSwitchedOff":
    "Quem organiza desligou o Vamos juntes neste evento",
  "push:goTogether.meetAgain.title": "Vamos juntes",
  "push:goTogether.meetAgain.body": "Queres voltar a encontrar o teu grupo?",
};

/** Exported read-only for the spec's EN/PT key-parity and copy checks. */
export const CATALOG: Readonly<
  Record<PushLang, Readonly<Record<string, string>>>
> = { en, pt };

/** Replace `{token}` placeholders; an unknown token is left intact. */
function interpolate(
  template: string,
  params?: Record<string, string>,
): string {
  if (!params) return template;
  return template.replace(INTERPOLATION, (match, token: string) => {
    const value = params[token];
    return value === undefined ? match : value;
  });
}

export interface PushCopySource {
  title: string;
  body: string;
  l10n?: {
    titleKey?: string;
    bodyKey?: string;
    params?: Record<string, string>;
    communityKind?: "community" | "book_club";
  };
}

const TRAILING_COPY_FIELD = /\.(title|body)$/;

/**
 * The book club variant of a push key: the trailing `.title` / `.body`
 * becomes `.bookClub.title` / `.bookClub.body`
 * (`push:community.supportOffered.title` becomes
 * `push:community.supportOffered.bookClub.title`). A key with neither ending
 * comes back unchanged.
 */
export function bookClubPushKey(key: string): string {
  return key.replace(TRAILING_COPY_FIELD, ".bookClub.$1");
}

/**
 * The catalog template for `key`: a book club push reads its variant when
 * the catalog has one, then the base key. `undefined` when neither resolves.
 */
function templateFor(
  table: Readonly<Record<string, string>>,
  key: string | undefined,
  isBookClubPush: boolean,
): string | undefined {
  if (key === undefined) return undefined;
  const variantTemplate = isBookClubPush
    ? table[bookClubPushKey(key)]
    : undefined;
  return variantTemplate ?? table[key];
}

/**
 * Resolve the notification's rendered title/body for `lang`. Falls back to
 * the payload's plain `title`/`body` per field when its key is absent, the
 * key isn't in the catalog, or there is no `l10n` block at all. So a push
 * from before this feature (or a key the catalog hasn't caught up with) still
 * renders correctly.
 *
 * A resolved title that still holds an unresolved `{token}` also falls back
 * to the plain title. `pushCoalesce` folds a burst into a summary and
 * replaces the payload's params with `{ count, name }`, so a staff title
 * template carried through unchanged would read "Rui from {business}"; the
 * plain title is always the business name and is safe on its own.
 *
 * A push about a book club (`l10n.communityKind` is `book_club`) first tries
 * each key's book club variant (`bookClubPushKey`), then the base key, then
 * the plain text.
 */
export function formatPushCopy(
  payload: PushCopySource,
  lang: PushLang,
): { title: string; body: string } {
  const table = CATALOG[lang] ?? CATALOG.en;
  const titleKey = payload.l10n?.titleKey;
  const bodyKey = payload.l10n?.bodyKey;
  const params = payload.l10n?.params;
  const isBookClubPush = payload.l10n?.communityKind === "book_club";

  const titleTemplate = templateFor(table, titleKey, isBookClubPush);
  const bodyTemplate = templateFor(table, bodyKey, isBookClubPush);
  const interpolatedTitle =
    titleTemplate !== undefined
      ? interpolate(titleTemplate, params)
      : undefined;

  return {
    title:
      interpolatedTitle !== undefined &&
      !UNRESOLVED_TOKEN.test(interpolatedTitle)
        ? interpolatedTitle
        : payload.title,
    body:
      bodyTemplate !== undefined
        ? interpolate(bodyTemplate, params)
        : payload.body,
  };
}

/** A notification action as the validated payload carries it (ENG-414). */
export interface PushActionSource {
  action: string;
  title: string;
  titleKey?: string;
}

/**
 * ENG-414: resolve each action button's label for `lang`, with the same
 * lookup and fallback `formatPushCopy` uses for the body. A `titleKey` found
 * in the catalog wins; a missing key, an unknown key or an unknown language
 * keeps the action's plain English `title`. The result drops `titleKey`, so
 * only the fields `showNotification` reads reach it.
 */
export function formatPushActions(
  actions: readonly PushActionSource[] | undefined,
  lang: PushLang,
): { action: string; title: string }[] | undefined {
  if (!actions) return undefined;
  const table = CATALOG[lang] ?? CATALOG.en;
  return actions.map(({ action, title, titleKey }) => {
    const localizedTitle = titleKey !== undefined ? table[titleKey] : undefined;
    return { action, title: localizedTitle ?? title };
  });
}
