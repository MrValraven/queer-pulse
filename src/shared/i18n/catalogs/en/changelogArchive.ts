import type { Catalog } from "../../types";

/**
 * Changelog archive: the title, body and tag copy of every changelog entry
 * dated before 1 Oct 2026. Frozen history, kept in its own chunk so the chunk
 * that new entries grow stays small. New entries go in `changelog.ts`.
 * `pt/changelogArchive.ts` mirrors this key-for-key.
 */
export const changelogArchive: Catalog = {
  "changelog.entries.no-focus-frame-around-pages.title":
    "No more stray red lines around the page",
  "changelog.entries.no-focus-frame-around-pages.body":
    "Opening a page after using the keyboard no longer draws a focus frame across the whole screen.",
  "changelog.entries.cohost-picker-reaches-every-connection.title":
    "Add a cohost now reaches everyone you're connected to",
  "changelog.entries.cohost-picker-reaches-every-connection.body":
    "Typing a name searches all your connections, and what you typed stays when you pick someone else.",
  "changelog.entries.gathering-goes-live-screen.title":
    "A new celebration screen when your event goes live",
  "changelog.entries.gathering-goes-live-screen.body":
    "Your card lands beside a wider panel, the check draws itself, and sharing sits right by the headline.",
  "changelog.entries.edit-gathering-capacity.title":
    "Change an event's capacity after publishing",
  "changelog.entries.edit-gathering-capacity.body":
    "Edit details now has the capacity stepper, and raising it moves people up from the waitlist.",
  "changelog.entries.gathering-invite-reaches-every-connection.title":
    "Invite members now reaches everyone you're connected to",
  "changelog.entries.gathering-invite-reaches-every-connection.body":
    "Search looks through all your connections, and Load more brings in anyone past the first twenty.",
  "changelog.entries.share-kit-story-preview-calendar-picker.title":
    "Preview your story image and pick a calendar after publishing",
  "changelog.entries.share-kit-story-preview-calendar-picker.body":
    "Add to calendar offers Google, Outlook and Yahoo, and the story image shows first with Download and Share.",
  "changelog.entries.gathering-review-step.title":
    "A last review step before your event goes live",
  "changelog.entries.gathering-review-step.body":
    "A sixth step reads back everything you set, with Edit on each part, and Publish now sits there.",
  "changelog.entries.no-connect-to-yourself.title":
    "Your own event no longer offers to connect you to yourself",
  "changelog.entries.no-connect-to-yourself.body":
    "When you host, the RSVP panel drops the host contact button instead of pointing it at you.",
  "changelog.entries.gathering-preview-stays-whole.title":
    "The event preview keeps its full height",
  "changelog.entries.gathering-preview-stays-whole.body":
    "On shorter screens the card preview beside a new event no longer shrinks to its label.",
  "changelog.entries.update-card-version-every-deploy.title":
    "The update card always names the version",
  "changelog.entries.update-card-version-every-deploy.body":
    "Every update now shows its version in the card, including later ones shipped on the same day.",
  "changelog.entries.sign-in-welcome-home.title":
    "Sign-in welcomes you home with a living Q",
  "changelog.entries.sign-in-welcome-home.body":
    "People drift in and link up one handshake at a time to form the QueerPulse Q, beside a warmer welcome.",
  "changelog.entries.sign-in-back-to-home.title": "Sign-in has a way back home",
  "changelog.entries.sign-in-back-to-home.body":
    "Sign-in now has a Back to home link in place of the brand header.",
  "changelog.entries.export-covers-nearly-everything.title":
    "Your data export now covers nearly all of your account",
  "changelog.entries.export-covers-nearly-everything.body":
    "Settings, profile sections, community and event activity, listings and writing now come in your archive.",
  "changelog.entries.erasure-page-for-paused-accounts.title":
    "Paused accounts see what erasure will hand on",
  "changelog.entries.erasure-page-for-paused-accounts.body":
    "If your account is paused, the erasure page lists what you own and what happens to it, and lets you go ahead.",
  "changelog.entries.editor-desk-fits-on-phones.title":
    "Editor desk pieces fit on a phone",
  "changelog.entries.editor-desk-fits-on-phones.body":
    "The piece page no longer runs off a narrow screen, and brief notes stay readable in dark mode.",
  "changelog.entries.quest-personas-adventurer-look.title":
    "Quest personas get an adventurer's handbook look",
  "changelog.entries.quest-personas-adventurer-look.body":
    "Framed panels, bold serif names and a red call to action, in a light and a dark face that follow your theme.",
  "changelog.entries.export-covers-your-whole-account.title":
    "Your data export covers far more of your account",
  "changelog.entries.export-covers-your-whole-account.body":
    "Housing, blocks and reports, sign-in sessions, devices and policy acceptances now come with your archive.",
  "changelog.entries.erasure-leaves-no-trace.title":
    "Erasing your account leaves no trace behind",
  "changelog.entries.erasure-leaves-no-trace.body":
    "Invites no longer reveal an erased address, and your data requests keep none of your words after erasure.",
  "changelog.entries.identity-check-after-a-break.title":
    "Confirming it's you works after a break",
  "changelog.entries.identity-check-after-a-break.body":
    "The check before exporting or deleting your data now refreshes your session first, so a long pause is fine.",
  "changelog.entries.identity-chips-in-portuguese.title":
    "Identities and interests show in Portuguese",
  "changelog.entries.identity-chips-in-portuguese.body":
    "Your identities and what you're here for now read in Portuguese across settings and profiles.",
  "changelog.entries.consent-banner-stays-clear.title":
    "The cookie banner stays clear of other buttons",
  "changelog.entries.consent-banner-stays-clear.body":
    "Quick exit and save bars now sit above the consent banner, and policy prompts cover it until you answer.",
  "changelog.entries.accent-folded-search.title":
    "Search finds words with or without accents",
  "changelog.entries.accent-folded-search.body":
    "Joao finds João and saude finds saúde in communities, events, places, guides, personas and the magazine.",
  "changelog.entries.paged-lists-keep-loaded-items.title":
    "Lists keep what you loaded when more fails to load",
  "changelog.entries.paged-lists-keep-loaded-items.body":
    "The feed, persona directory and volunteer roles show an inline Try again and keep every loaded item.",
  "changelog.entries.camera-and-location-restored.title":
    "Door scanner, chat camera and Near me work again",
  "changelog.entries.camera-and-location-restored.body":
    "A site header was blocking the camera and location for QueerPulse itself; it now allows both here.",
  "changelog.entries.error-messages-in-portuguese.title":
    "Error messages in Portuguese",
  "changelog.entries.error-messages-in-portuguese.body":
    "When something is refused, Portuguese members read why in Portuguese, publish checks included.",
  "changelog.entries.update-card-names-version.title":
    "The update card names the new version",
  "changelog.entries.update-card-names-version.body":
    "When an update is ready, the card now says which version you are about to get.",
  "changelog.entries.magazine-desk-writer-picker.title":
    "Choose the writer when you commission or hand off a piece",
  "changelog.entries.magazine-desk-writer-picker.body":
    "The commission form now keeps its fee and angle, and hand-off can change the writer too.",
  "changelog.entries.magazine-scheduled-pieces-locked.title":
    "Scheduled magazine pieces hold their place until they go live",
  "changelog.entries.magazine-scheduled-pieces-locked.body":
    "A piece with a publish date moves to Ready and stays there until an editor unschedules it.",
  "changelog.entries.magazine-pitch-pass-bell.title":
    "Writers hear when the desk passes on a pitch",
  "changelog.entries.magazine-pitch-pass-bell.body":
    "Passing on a workspace pitch now rings the writer, and each pitch is answered only once.",
  "changelog.entries.takedown-notices-and-appeals.title":
    "Get a notice when something of yours is taken down",
  "changelog.entries.takedown-notices-and-appeals.body":
    "It names the reason and opens straight into the appeal for that decision.",
  "changelog.entries.one-appeal-per-decision.title":
    "Get one appeal per moderation decision",
  "changelog.entries.one-appeal-per-decision.body":
    "A moderator who was not part of the original decision reviews it, and that outcome is final.",
  "changelog.entries.safer-report-forms.title":
    "Report and block forms stop pre-picking a reason",
  "changelog.entries.safer-report-forms.body":
    "Reports about a community now go straight to platform moderators, who act independently of its owners.",
  "changelog.entries.takedowns-reach-everywhere.title":
    "A taken-down event stops reminding people",
  "changelog.entries.takedowns-reach-everywhere.body":
    "It also drops out of subscribed calendars, and a removed volunteering opportunity disappears from listings.",
  "changelog.entries.my-reports-show-what.title":
    "See what each of your reports was about",
  "changelog.entries.my-reports-show-what.body":
    "Every entry now names the post, message, member or other item involved.",
  // Section 11, core member journeys (PRD-01..PRD-18).
  // Menus for bars, cafés and restaurants, 23 Sep 2026.
  "changelog.entries.lighter-first-load.title":
    "Pages start faster on a first visit",
  "changelog.entries.lighter-first-load.body":
    "About 480 KB less JavaScript loads before the first screen, since demo data now loads only where it is used.",
  "changelog.entries.dark-mode-chip-washes.title":
    "Forum, event and partner chips show up in dark mode",
  "changelog.entries.dark-mode-chip-washes.body":
    "Their tinted backgrounds and the block and mute icon discs now follow the theme and stay readable.",
  "changelog.entries.mobile-app-bar-search.title":
    "Search now sits in the mobile app bar",
  "changelog.entries.mobile-app-bar-search.body":
    "One tap opens search on phones, and visitors no longer see a Search link that only leads to sign-in.",
  "changelog.entries.enquiries-share-first-contact-composer.title":
    "Directory and housing enquiries use the shared message composer",
  "changelog.entries.enquiries-share-first-contact-composer.body":
    "Both warn before you share a phone number or IBAN and keep your draft when a send fails.",
  "changelog.entries.homepage-member-feed-cta.title":
    "Members on the homepage get a way back to their feed",
  "changelog.entries.homepage-member-feed-cta.body":
    "Signed-in members see Go to your feed on the hero and closing buttons, which used to offer an invite.",
  "changelog.entries.private-message-files-out-of-media-console.title":
    "Private message files stay out of the media console",
  "changelog.entries.private-message-files-out-of-media-console.body":
    "The staff media browser skips photos and documents sent in DMs, and forced deletes record who did them.",
  "changelog.entries.housing-group-join-requests-reach-staff.title":
    "Housing group join requests reach the staff queue",
  "changelog.entries.housing-group-join-requests-reach-staff.body":
    "Moderators hear about them, and hiding a group listing asks for a reason its poster is told.",
  "changelog.entries.staff-queues-show-load-errors.title":
    "Staff queues say when they could not load",
  "changelog.entries.staff-queues-show-load-errors.body":
    "The dashboard, invite queue and member list show an error with a retry button when a load fails.",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.title":
    "Chat list keeps opened chats in place",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.body":
    "Chats opened from further down stay put as more load, and old file previews and stickers show correctly.",
  "changelog.entries.taken-down-communities-stay-closed.title":
    "Taken-down communities and gated threads stay closed",
  "changelog.entries.taken-down-communities-stay-closed.body":
    "A taken-down community refuses new posts and replies, and reply alerts stop once you lose access to a thread.",
  "changelog.entries.work-taxonomy-isco.title":
    "Job fields and work areas rebuilt on ISCO-08",
  "changelog.entries.work-taxonomy-isco.body":
    "Jobs and profiles share 43 fields with no Other option, and the job board filters by field group.",
  "changelog.entries.shared-values-search-from-first-letter.title":
    "Shared values and craft searches narrow from the first letter",
  "changelog.entries.shared-values-search-from-first-letter.body":
    "Both pickers match word starts as you type, and the persona craft list folds and glides as it narrows.",
  "changelog.entries.community-edit-saves-without-values.title":
    "Community edits say what's missing before you can save",
  "changelog.entries.community-edit-saves-without-values.body":
    "A disabled Save now lists the empty required fields, and communities with no shared values can save again.",
  "changelog.entries.like-forum-threads-from-feed.title":
    "Like forum threads straight from the feed",
  "changelog.entries.like-forum-threads-from-feed.body":
    "The heart on a forum card in your feed is the thread's own like, with the same count.",
  "changelog.entries.sheets-stay-put-on-iphone.title":
    "Pop-up sheets stay put on iPhone",
  "changelog.entries.sheets-stay-put-on-iphone.body":
    "Scrolling to the end of a sheet, like a members-only community card, no longer drags it off screen.",
  "changelog.entries.onboarding-community-join.title":
    "Joining communities during onboarding works again",
  "changelog.entries.onboarding-community-join.body":
    "Communities with house rules now show them before you join, and every join tells you how it went.",
  "changelog.entries.forward-to-any-group.title":
    "Forward a message to any of your groups",
  "changelog.entries.forward-to-any-group.body":
    "The forward picker now finds any of your groups by name, however far down your inbox they sit.",
  "changelog.entries.mentions-respect-private-spaces.title":
    "Mentions in private communities and gated threads stay inside",
  "changelog.entries.mentions-respect-private-spaces.body":
    "A mention there now notifies only people who can read the post, and names resolve only where you can see them.",
  "changelog.entries.emoji-safe-captions.title":
    "Captions and snippets keep every emoji whole",
  "changelog.entries.emoji-safe-captions.body":
    "A caption ending in an emoji at the length limit now sends, and old caption edits show what you wrote.",
  "changelog.entries.stickers-in-portuguese.title":
    "Stickers carry their Portuguese names",
  "changelog.entries.stickers-in-portuguese.body":
    "Sticker names follow your language in chats and previews, and emoji search matches the sticker search field.",
  "changelog.entries.open-chats-stay-current.title": "Open chats stay current",
  "changelog.entries.open-chats-stay-current.body":
    "Renames, pins, mutes and member changes show at once, and retry or forward returns you to the latest message.",
  "changelog.entries.going-visibility-honoured.title":
    "Who can see you're going now works",
  "changelog.entries.going-visibility-honoured.body":
    "My connections and Only the hosts hide you from guest lists and profile activity; hosts see your notes.",
  "changelog.entries.go-together-member-safety.title":
    "Block or report one person in your Go together group",
  "changelog.entries.go-together-member-safety.body":
    "Matched chats show first names only, in mentions and notifications too.",
  "changelog.entries.go-together-host-changes.title":
    "Hosts can switch Go together off or edit a question fairly",
  "changelog.entries.go-together-host-changes.body":
    "Waiting members hear why, and anyone whose question changed is asked again on their card.",
  "changelog.entries.go-together-sturdier.title":
    "Go together groups hold together better",
  "changelog.entries.go-together-sturdier.body":
    "Groups never pass five, leaving after the start keeps your reveal, and deleted events close their chats.",
  "changelog.entries.notifications-sync-across-screens.title":
    "Notifications stay in sync across your screens",
  "changelog.entries.notifications-sync-across-screens.body":
    "Reading or clearing a notification on one device now updates the bell on your other open tabs and devices.",
  "changelog.entries.directory-cards-fit-long-names.title":
    "Directory cards fit long names and narrow columns",
  "changelog.entries.directory-cards-fit-long-names.body":
    "Compact ratings, two-line names and one-row tags keep cards tidy; on phones, nearby places swipe sideways.",
  "changelog.entries.persona-craft-search.title":
    "Search for your craft by name when you start a new persona",
  "changelog.entries.persona-craft-search.body":
    "The first step is wider, offers By craft or Copy one, and helps you pick a close match when nothing fits.",
  "changelog.entries.listings-queue-table.title":
    "The listings moderation queue is now one scannable table",
  "changelog.entries.listings-queue-table.body":
    "Each row shows a photo, category and submitter, with one main action and the rest in its menu.",
  "changelog.entries.listing-actions-menu-animates.title":
    "The listing queue's more-actions menu opens and closes smoothly",
  "changelog.entries.listing-actions-menu-animates.body":
    "It grows out of the three-dot button and folds back into it, and appears instantly with reduced motion on.",
  "changelog.entries.added-listing-next-steps.title":
    "Adding a listing ends with a link to it and a way to add the next",
  "changelog.entries.added-listing-next-steps.body":
    "Staff can start the next listing in one click, and open the directory page of one published straight away.",
  "changelog.entries.empty-search-dropdowns-stay-on-top.title":
    "Dropdowns stay on top when a search finds nothing",
  "changelog.entries.empty-search-dropdowns-stay-on-top.body":
    "The neighbourhood picker when listing a place, and the admin invite filter, now sit above the field below.",
  "changelog.entries.badge-notifications-open-the-badge.title":
    "Badge notifications open the badge you earned",
  "changelog.entries.badge-notifications-open-the-badge.body":
    "Tapping one lands on your badge case with that badge open; a level-up opens the case too.",
  "changelog.entries.listing-review-keeps-line-breaks.title":
    "The listing review step keeps your line breaks",
  "changelog.entries.listing-review-keeps-line-breaks.body":
    "Your description's paragraphs and line breaks show in the final check, as they do in the live preview.",
  "changelog.entries.persona-takedowns-take-effect.title":
    "Moderator takedowns now hide personas",
  "changelog.entries.persona-takedowns-take-effect.body":
    "A removed persona leaves the directory, search and its page, and private personas stay off owners' profiles.",
  "changelog.entries.persona-renames-stay-live.title":
    "Renaming a persona's address keeps it live",
  "changelog.entries.persona-renames-stay-live.body":
    "Old links forward for 30 days, and going pseudonymous now starts fresh with no followers or endorsements.",
  "changelog.entries.persona-editor-save-conflicts.title":
    "The persona editor warns when a co-owner saved first",
  "changelog.entries.persona-editor-save-conflicts.body":
    "A save that would overwrite someone's newer changes stops, and Reload brings in the latest version.",
  "changelog.entries.unclaimed-listings-take-no-questions.title":
    "Unclaimed listings stop taking questions",
  "changelog.entries.unclaimed-listings-take-no-questions.body":
    "With nobody to answer, a listing with no owner hides the ask box and, when empty, the whole section.",
  "changelog.entries.mailbox-staff-names-stay-private.title":
    "Unlinked personas never name who replied",
  "changelog.entries.mailbox-staff-names-stay-private.body":
    "Replies from a persona that keeps its owner private no longer show a staff first name, even on a lock screen.",
  "changelog.entries.suggested-places-notify-suggesters.title":
    "Suggested places now update you by notification",
  "changelog.entries.suggested-places-notify-suggesters.body":
    "Going live, questions, send-backs and removals arrive in your language, with a link and a correction form.",
  "changelog.entries.ambassador-grant-history.title":
    "Ambassador admin gains grant history and paging",
  "changelog.entries.ambassador-grant-history.body":
    "Staff see each member's grant record, perks show the real invite allowance, and staff seats end with the role.",
  "changelog.entries.therapist-registration-self-declared.title":
    "Therapist registration numbers read as self-declared",
  "changelog.entries.therapist-registration-self-declared.body":
    "The green tick is gone, and “Also worth a look” now rotates by page so no therapist holds a permanent slot.",
  "changelog.entries.member-profiles-respect-hiding.title":
    "Members who step away or are taken down stay hidden",
  "changelog.entries.member-profiles-respect-hiding.body":
    "Old links, directory filters and voucher lists respect deactivation, takedowns, private bios and hidden areas.",
  "changelog.entries.membership-cards-respect-suspension.title":
    "Membership cards stop verifying for suspended members",
  "changelog.entries.membership-cards-respect-suspension.body":
    "Door and event check-in refuse suspended members, by card or by name, and card photos follow Show your photo.",
  "changelog.entries.community-rosters-respect-blocks.title":
    "Community member lists respect blocks",
  "changelog.entries.community-rosters-respect-blocks.body":
    "People you blocked, or who blocked you, drop off community member lists; moderators still see everyone.",
  "changelog.entries.forum-review-queue.title":
    "Forum threads held for review have a staff queue",
  "changelog.entries.forum-review-queue.body":
    "Moderators approve or decline them in Forum review, with an optional note the author gets.",
  "changelog.entries.forum-privacy-everywhere.title":
    "Anonymous, scheduled and warned threads stay that way everywhere",
  "changelog.entries.forum-privacy-everywhere.body":
    "The feed, topic pages, profiles, search and bells now hide masked authors, unpublished threads and warnings.",
  "changelog.entries.homepage-faces-respect-privacy.title":
    "The homepage shows only members who chose to be seen",
  "changelog.entries.homepage-faces-respect-privacy.body":
    "Community faces on the landing page skip private, hidden and suspended members and switched-off photos.",
  "changelog.entries.town-square-cross-posting.title":
    '"Also show in the town square" now works',
  "changelog.entries.town-square-cross-posting.body":
    "A community thread you cross-post is readable across the forum, and replies stay with the community.",
  "changelog.entries.forum-co-author-consent.title":
    "Co-authors can take their name off a thread",
  "changelog.entries.forum-co-author-consent.body":
    "Nobody can credit a member who blocked them, and a credited member removes their name from the post menu.",
  "changelog.entries.forum-drafts-and-polls-hold.title":
    "Forum drafts save reliably and polls count one vote each",
  "changelog.entries.forum-drafts-and-polls-hold.body":
    "Autosave recovers from conflicts and saves when you leave, and scheduled deadlines count from publish time.",
  "changelog.entries.erasure-keeps-forum-replies.title":
    "Leaving QueerPulse keeps other members' replies",
  "changelog.entries.erasure-keeps-forum-replies.body":
    "Threads you started stay up without your name where others replied, and unpublished ones are deleted.",
  "changelog.entries.sticker-search.title":
    "Search stickers by name or keyword",
  "changelog.entries.sticker-search.body":
    "Type in the picker to find a sticker across all packs. Names and alt text now come in Portuguese too.",
  "changelog.entries.notifications-say-what-happened.title":
    "Every notification now says what happened",
  "changelog.entries.notifications-say-what-happened.body":
    "Thirty-one generic notifications now name what they're about, and declines show the moderators' reason.",
  "changelog.entries.notification-boundaries-hold.title":
    "Notifications respect your boundaries",
  "changelog.entries.notification-boundaries-hold.body":
    "Hidden photos, blocked people and removed words stay out of your bell, mentions and data export.",
  "changelog.entries.gathering-reminders-follow-settings.title":
    "Event reminders follow your settings",
  "changelog.entries.gathering-reminders-follow-settings.body":
    "Reminders respect your switch and hidden previews, name the event and open it, in your language.",
  "changelog.entries.notification-bell-reads-unread-count.title":
    "Screen readers hear your unread count",
  "changelog.entries.notification-bell-reads-unread-count.body":
    "The bell announces how many notifications are new, and each unread row says so.",
  "changelog.entries.group-history-from-join.title":
    "New group members see messages from when they join",
  "changelog.entries.group-history-from-join.body":
    "Group invite links now expire after 7 days, and the link panel shows when yours runs out.",
  "changelog.entries.private-chat-mentions-stay-private.title":
    "Mentions and previews in private chats stay private",
  "changelog.entries.private-chat-mentions-stay-private.body":
    "Only chat members get its mentions, and previews skip messages sent after you left or by people you block.",
  "changelog.entries.sign-out-clears-message-drafts.title":
    "Signing out clears your unsent messages and drafts",
  "changelog.entries.sign-out-clears-message-drafts.body":
    "Whoever uses the device next finds no half-written message, even if you never opened Messages.",
  "changelog.entries.jump-to-any-message.title":
    "Jump to any message, however old",
  "changelog.entries.jump-to-any-message.body":
    "Search hits and links open the right chat past your first 30, and photo captions can be edited and searched.",
  "changelog.entries.gated-community-joining.title":
    "Joining closed communities works again",
  "changelog.entries.gated-community-joining.body":
    "You can read the house rules, ask to join or accept an invitation, and see or withdraw your pending request.",
  "changelog.entries.community-invites-expire.title":
    "Community invitations now expire and respect blocks",
  "changelog.entries.community-invites-expire.body":
    "Invitations last 30 days and stop working if the sender leaves the mod team or either of you blocks the other.",
  "changelog.entries.community-reads-follow-moderation.title":
    "Hidden and archived communities stay closed",
  "changelog.entries.community-reads-follow-moderation.body":
    "Hidden communities close their posts and roster to outsiders; archived ones stay readable to their members.",
  "changelog.entries.feed-tab-switch-no-stale-cards.title":
    "Feed tabs stop flashing the previous tab's cards",
  "changelog.entries.feed-tab-switch-no-stale-cards.body":
    "A tab that is still loading now shows placeholders until its own posts arrive.",
  "changelog.entries.admin-edit-ownerless-listing.title":
    "Admins can edit an ownerless listing from its page",
  "changelog.entries.admin-edit-ownerless-listing.body":
    "The moderator band on a listing nobody runs yet now carries an Edit listing button for admins.",
  "changelog.entries.profile-recognition-in-rail.title":
    "Level and badges sit under the profile photo",
  "changelog.entries.profile-recognition-in-rail.body":
    "On desktop the level, badges and perks chips join the left column, above the trust signals.",
  "changelog.entries.update-ready-card.title":
    "A calmer card when an update is ready",
  "changelog.entries.update-ready-card.body":
    "It waits in the bottom-right corner, and What changed reloads you straight onto this page.",
  "changelog.entries.one-loader-on-first-load.title":
    "One loader while QueerPulse opens",
  "changelog.entries.one-loader-on-first-load.body":
    "The gathering mark and the QueerPulse wordmark now carry you from sign-in check to page in one unbroken wait.",
  "changelog.entries.work-picker-smooth-motion.title":
    "Pick your work with smooth motion",
  "changelog.entries.work-picker-smooth-motion.body":
    "Chips pop in and out, role lists fold open and buttons glide, in onboarding, Settings and your profile.",
  "changelog.entries.guidelines-checkbox-opens-guidelines.title":
    "Tapping the guidelines checkbox opens the guidelines",
  "changelog.entries.guidelines-checkbox-opens-guidelines.body":
    "In onboarding and invite requests, the locked consent box now opens the guidelines instead of shaking.",
  "changelog.entries.editor-desk-redesign.title":
    "The editor desk gets rebuilt around four bands",
  "changelog.entries.editor-desk-redesign.body":
    "A grouped table with a sticky rail, a peek panel for quick checks, and a drag-and-drop board view.",
  "changelog.entries.editor-desk-planning-tools.title":
    "New planning tools land on the editor desk",
  "changelog.entries.editor-desk-planning-tools.body":
    "A close-week calendar, an issue forecast, time-in-stage tracking, saved views, and presence on pieces.",
  "changelog.entries.editor-desk-workflow.title":
    "Chase drafts, close dates and pitch triage",
  "changelog.entries.editor-desk-workflow.body":
    "Bulk actions chase several writers in sequence, and a published piece leaves Published only by unpublishing.",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.title":
    "Set due dates straight from the desk table",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.body":
    "Undated pieces get a date picker in their row, single-key shortcuts can be switched off, and linked decks publish through their piece's care check.",
  "changelog.entries.onboarding-steps-arrive-sharp.title":
    "Onboarding steps arrive sharp",
  "changelog.entries.onboarding-steps-arrive-sharp.body":
    "Each step now fades in with its text crisp from the first frame, where it used to start out blurry.",
  "changelog.entries.invite-flat-on-phones.title":
    "The invite page lies flat on phones",
  "changelog.entries.invite-flat-on-phones.body":
    'It fills the screen and scrolls like a page, and "Not 18 yet?" now opens right inside the invitation.',
  "changelog.entries.onboarding-age-asked-once.title":
    "Onboarding asks your age once",
  "changelog.entries.onboarding-age-asked-once.body":
    "You confirm you're 18 or older before signing in with Google, so the guidelines step no longer asks again.",
  "changelog.entries.directory-card-shows-tags.title":
    "Directory cards show a place's tags and price",
  "changelog.entries.directory-card-shows-tags.body":
    "Cards on the Local page list the price band and first tags, matching the preview you see while listing.",
  "changelog.entries.meet-ping-404.title": "Meet Ping, on a new 404 page",
  "changelog.entries.meet-ping-404.body":
    "Ping looks around for the missing page, follows your cursor, and offers search and popular places.",
  "changelog.entries.calm-crash-page.title":
    "Our crash screen is now a calm, full page",
  "changelog.entries.calm-crash-page.body":
    "A breathing pulse, plain reassurance that your saved things are safe, and a reload offer if a retry fails.",
  "changelog.entries.branded-page-loader.title":
    "Loading screens pulse with the QueerPulse mark",
  "changelog.entries.branded-page-loader.body":
    "The plain spinner is gone: the mark gathers its dots while coral waves ripple out from its core.",
  "changelog.entries.forum-new-post-tags-from-list.title":
    "New posts pick tags from the forum's tag list",
  "changelog.entries.forum-new-post-tags-from-list.body":
    "Search the list, tap a suggestion or browse every tag by group, so each post lands under a filterable tag.",
  "changelog.entries.directory-drops-member-age-filter.title":
    "Member age filter removed from the directory",
  "changelog.entries.directory-drops-member-age-filter.body":
    "The members sidebar no longer offers a years-on-QueerPulse range, leaving the filters people actually use.",
  "changelog.entries.volunteer-card-community-avatar.title":
    "Volunteer roles show the community's own avatar",
  "changelog.entries.volunteer-card-community-avatar.body":
    "Roles posted for a community carry its picture, and a partner's roles show the partner's own mark.",
  "changelog.entries.blip-and-tea-sticker-packs.title":
    "Two new sticker packs: Blip the mascot and Tea, shade and sparkle",
  "changelog.entries.blip-and-tea-sticker-packs.body":
    "Blip has 22 moods in any colour or flag, and queer slang gets 12 wordless stickers in any accent colour.",
  "changelog.entries.page-change-no-flash.title":
    "Changing pages no longer flashes the old page over the new one",
  "changelog.entries.page-change-no-flash.body":
    "The old page leaves at once, the nav stays put while a page loads, and the new page fades in when ready.",
  "changelog.entries.profile-staff-shield-icon.title":
    "The staff badge on profiles is now a shield beside the name",
  "changelog.entries.profile-staff-shield-icon.body":
    "Hover, tap or focus the shield to read the role; the line under the name keeps only role and pronouns.",
  "changelog.entries.feed-tab-footer-steady.title":
    "Switching feed tabs no longer makes the footer jump",
  "changelog.entries.feed-tab-footer-steady.body":
    "The feed eases straight to the new tab's real height, so the footer settles in one smooth move.",
  "changelog.entries.directory-map-single-load.title":
    "The Local directory map loads in one smooth reveal",
  "changelog.entries.directory-map-single-load.body":
    "Its loading animation runs once, from the first frame straight through to the settled map.",
  "changelog.entries.local-multi-place-types.title":
    "Pick several place types at once in the Local directory",
  "changelog.entries.local-multi-place-types.body":
    "Each type gets its own removable chip, and Clear all and the Refine drawer now animate smoothly.",
  "changelog.entries.map-photo-pins.title":
    "Lisbon map pins show each place's photo and name",
  "changelog.entries.map-photo-pins.body":
    "Category rings frame each photo, clusters show their mix, and a tapped pin opens a card about the place.",
  "changelog.entries.map-holds-zoom-leaving-place.title":
    "The map stays put when you go back to all places",
  "changelog.entries.map-holds-zoom-leaving-place.body":
    "Closing a place card keeps your zoom and neighbourhood, and the other pins reappear around it.",
  "changelog.entries.map-fullscreen-search.title":
    "Search and filter without leaving the full screen map",
  "changelog.entries.map-fullscreen-search.body":
    'On desktop, the search field, "Use my location" and Refine now sit on top of the map in full screen.',
  "changelog.entries.map-streets-read-clearly.title":
    "Streets on the map are easier to follow",
  "changelog.entries.map-streets-read-clearly.body":
    "Every street is now white between soft city blocks, and parish lines fade out as you zoom in.",
  "changelog.entries.map-parish-follows-the-pin.title":
    "Map parishes count places by where their pin sits",
  "changelog.entries.map-parish-follows-the-pin.body":
    "A listing whose neighbourhood names another area still shows under the parish its pin is in.",
  "changelog.entries.admin-member-search-whole-directory.title":
    "Member search in admin finds everyone",
  "changelog.entries.admin-member-search-whole-directory.body":
    "It searches the whole directory on the server, so people past Load more turn up too.",
  "changelog.entries.focus-and-glossary-language-fixes.title":
    "Keyboard focus stays in the page, and glossary chips follow the term language",
  "changelog.entries.focus-and-glossary-language-fixes.body":
    "Pages that show a loading skeleton keep focus inside, and admin headers no longer squash on phones.",
  "changelog.entries.admin-guide-and-glossary-preview.title":
    "Preview guides and glossary terms from the admin console",
  "changelog.entries.admin-guide-and-glossary-preview.body":
    "Editors can read an unreviewed guide exactly as readers will, and check a term in English and Portuguese.",
  "changelog.entries.queerpulse-ambassadors.title":
    "Staff can name QueerPulse Ambassadors",
  "changelog.entries.queerpulse-ambassadors.body":
    "Ambassadors get a tag by their name, 10 extra invites a month and a private circle with its own card.",
  "changelog.entries.volunteer-org-typed-or-linked.title":
    "Type the organisation or link one you run when posting a role",
  "changelog.entries.volunteer-org-typed-or-linked.body":
    "Linking offers only partners you maintain and communities you run, and the post shows the linked name.",
  "changelog.entries.volunteer-why-it-matters-upfront.title":
    "Posting a volunteer role puts why it matters up front",
  "changelog.entries.volunteer-why-it-matters-upfront.body":
    "Why this role matters and who it suits now sit right under the basics; both stay optional.",
  "changelog.entries.volunteer-cause-and-commitment-pickers.title":
    "Cleaner cause and commitment pickers when posting a role",
  "changelog.entries.volunteer-cause-and-commitment-pickers.body":
    "Causes span the full form with a live count and name your lead cause; commitment levels show what they mean.",
  "changelog.entries.volunteer-role-edits-save-only-changes.title":
    "Volunteer role editing gets Save & close",
  "changelog.entries.volunteer-role-edits-save-only-changes.body":
    "Save stays greyed out until you edit something, and a new Save & close button saves and takes you back to the role.",
  "changelog.entries.profile-photos-keep-your-framing.title":
    "Profile photos keep the framing you choose",
  "changelog.entries.profile-photos-keep-your-framing.body":
    "A reframed avatar now saves as framed everywhere, and the reframe screen previews it round and square.",
  "changelog.entries.community-guidelines-in-mod-tools.title":
    "Mod tools show each community's own shared values",
  "changelog.entries.community-guidelines-in-mod-tools.body":
    "Join requests and reports list the shared values mods judge against, with a space's inherited ones first.",
  "changelog.entries.messages-badge-matches-inbox.title":
    "The messages badge always matches your inbox",
  "changelog.entries.messages-badge-matches-inbox.body":
    "After a dropped connection, a chat you open counts as read once you reach its newest message.",
  "changelog.entries.directory-search-finds-professions.title":
    "Find members by what they do",
  "changelog.entries.directory-search-finds-professions.body":
    "Type a profession or field into the member directory search, like nurse or design, to see who does it.",
  "changelog.entries.search-roles-when-picking-work.title":
    "Search for your role when you say what you do",
  "changelog.entries.search-roles-when-picking-work.body":
    "Type a role or field when you join, on your profile or in Settings, to see every match by field.",
  "changelog.entries.screen-info-chips-retired.title":
    "Page titles lose their info buttons",
  "changelog.entries.screen-info-chips-retired.body":
    'The "How to use this" pop-ups are gone from 40 screens; Communities keeps How communities work as a link.',
  "changelog.entries.decided-invite-requests-fold-and-revoke.title":
    "Decided invite requests fold away, filter and revoke",
  "changelog.entries.decided-invite-requests-fold-and-revoke.body":
    "Settled requests open collapsed, filter by claimed link, and a live invite link can be revoked.",
  "changelog.entries.tag-fields-match-everywhere.title":
    "Tag fields look and move the same everywhere",
  "changelog.entries.tag-fields-match-everywhere.body":
    "Chips pop in and slide aside on your profile tags, pronouns, Open to, skills, forum posts and listings.",
  "changelog.entries.suggested-places-held-by-queerpulse.title":
    "Suggested places are held by QueerPulse until the business claims them",
  "changelog.entries.suggested-places-held-by-queerpulse.body":
    "Your name stays off a place you suggest, and admins can edit it, publish it and hand it to its owner.",
  "changelog.entries.list-business-more-neighbourhoods.title":
    "More neighbourhoods when listing a business",
  "changelog.entries.list-business-more-neighbourhoods.body":
    "The list grows from 15 areas to 50, adding Belém, Chiado, Parque das Nações, Almada, Cascais and Sintra.",
  "changelog.entries.profile-actions-toolbar.title":
    "Profile actions moved into a quiet toolbar",
  "changelog.entries.profile-actions-toolbar.body":
    "Edit, preview and the settings menu sit top right on desktop, and in one row under your name on phones.",
  "changelog.entries.go-together.title":
    "Go together: get matched into a small group when you're going solo",
  "changelog.entries.go-together.body":
    "Answer a short questionnaire, opt in on an event, and meet up with 4 or 5 compatible people.",
  "changelog.entries.friendly-businesses-keep-their-listing.title":
    "LGBTQ+ friendly businesses keep their listing",
  "changelog.entries.friendly-businesses-keep-their-listing.body":
    "Members can message them, and nobody else can claim a listing its owner already runs.",
  "changelog.entries.standalone-personas-need-own-address.title":
    "Standalone personas need an address of their own",
  "changelog.entries.standalone-personas-need-own-address.body":
    "You pick a /p/ name before saving, opening it live or publishing, and the persona type alone won't do.",
  "changelog.entries.map-pin-follows-card-hover.title":
    "Map pins light up as you browse the list",
  "changelog.entries.map-pin-follows-card-hover.body":
    "Hover or tab onto a place card and its pin grows with a coral halo, or its cluster does.",
  "changelog.entries.practice-pages-one-place-per-fact.title":
    "Practice pages ask for each detail once",
  "changelog.entries.practice-pages-one-place-per-fact.body":
    "Fees, availability and training each have one home; older answers stay until you move or clear them.",
  "changelog.entries.slimmer-phone-save-bar.title":
    "A slimmer save bar on phones",
  "changelog.entries.slimmer-phone-save-bar.body":
    "Unsaved changes fit on one row with Discard and Save, and Preview moved to the top bar.",
  "changelog.entries.persona-page-in-one-place.title":
    "Edit your whole persona page in one place",
  "changelog.entries.persona-page-in-one-place.body":
    "Every section and photo now sits in Page blocks chapters that follow your page, for every kind of persona.",
  "changelog.entries.every-job-in-the-work-picker.title":
    "Every job in the work picker",
  "changelog.entries.every-job-in-the-work-picker.body":
    "180 more roles across eleven new fields, a Right now option for students and retirees, and a sex work field only your connections see.",
  "changelog.entries.business-work-fields.title":
    "Marketing, operations and HR roles in the member directory",
  "changelog.entries.business-work-fields.body":
    "Five new fields, from people and HR to finance and sales, so office roles have a place to live.",
  "changelog.entries.feed-masonry-layout.title": "Feed cards pack without gaps",
  "changelog.entries.feed-masonry-layout.body":
    "Each card sits right under the one above it, so a tall member card no longer leaves a hole beside it.",
  "changelog.entries.submissions-join-writer-workspace.title":
    "Story submissions move into the writer workspace",
  "changelog.entries.submissions-join-writer-workspace.body":
    "Writers now track their story submissions in a tab at /magazine/writer, and the old tracker link redirects there.",
  "changelog.entries.date-picker-calendar-fits-again.title":
    "Date picker calendars open at their proper size",
  "changelog.entries.date-picker-calendar-fits-again.body":
    "The month grid opens as a compact panel under its field instead of stretching across the screen.",
  "changelog.entries.personas-live-at-one-address.title":
    "Every persona lives at one /p/ address",
  "changelog.entries.personas-live-at-one-address.body":
    "Linked personas get a handle like alex-therapist, and old profile links forward to it.",
  "changelog.entries.quest-personas.title":
    "Personas for game masters, streamers and cosplayers",
  "changelog.entries.quest-personas.body":
    'Twenty new crafts and a Quest page skin, and searching "DM" now finds queer game masters.',
  "changelog.entries.staff-notification-rows-read-cleanly.title":
    "Notifications from staff read cleanly",
  "changelog.entries.staff-notification-rows-read-cleanly.body":
    "The staff badge now sits above the sentence, and co-manager invites name the person as a profile link.",
  "changelog.entries.onboarding-flat-on-phones.title":
    "Onboarding scrolls like a normal page on phones",
  "changelog.entries.onboarding-flat-on-phones.body":
    "Steps sit flat on the page with no floating card, so a swipe always scrolls and every button stays in reach.",
  "changelog.entries.onboarding-fields-clear-the-keyboard.title":
    "Onboarding fields stay in view on iPhone",
  "changelog.entries.onboarding-fields-clear-the-keyboard.body":
    "While the keyboard is up, the Continue bar rests at the end of the step and stops covering your field.",
  "changelog.entries.changelog-releases-open-smoothly.title":
    "Changelog days open smoothly",
  "changelog.entries.changelog-releases-open-smoothly.body":
    "Opening a day on the Changelog now slides its full list into place instead of jumping.",
  "changelog.entries.people-you-might-know-one-row.title":
    "People you might know fits on one row",
  "changelog.entries.people-you-might-know-one-row.body":
    "Four suggestions side by side above the feed, swiping sideways on narrow screens, so the feed stays in view.",
  "changelog.entries.housing-map-like-directory.title":
    "The housing map now works like the directory map",
  "changelog.entries.housing-map-like-directory.body":
    "One pin per neighbourhood, a floating list of homes, full screen, and a map view that stays in the link.",
  "changelog.entries.email-template-editor-save-and-back.title":
    "Email template Save waits for a change, with a way back",
  "changelog.entries.email-template-editor-save-and-back.body":
    "The template editor gains a Back button beside Save and a link above to return to all templates.",
  "changelog.entries.listing-editor-save-needs-changes.title":
    "Listing Save stays off until you change something",
  "changelog.entries.listing-editor-save-needs-changes.body":
    "In the listing editor and its full preview, Save switches on once an edit is actually waiting.",
  "changelog.entries.email-template-mail-client-preview.title":
    "Email templates preview inside a mock mail app",
  "changelog.entries.email-template-mail-client-preview.body":
    "The editor goes full width and the email sits in a desktop inbox or a phone that stays in view.",
  "changelog.entries.listing-preview-full-width.title":
    "Listing preview opens full width, with a save button",
  "changelog.entries.listing-preview-full-width.body":
    "The editor preview shows your page in its real desktop layout, and you can save straight from it.",
  "changelog.entries.location-maps-scroll-zoom.title":
    "Place and housing maps zoom with the scroll wheel",
  "changelog.entries.location-maps-scroll-zoom.body":
    "With the pointer over the map, a wheel or trackpad scroll zooms in and out.",
  "changelog.entries.listing-description-rich-text.title":
    "Listings get one formatted description field",
  "changelog.entries.listing-description-rich-text.body":
    "It replaces the short lines, and bold, lists, quotes and links show as written on the public page.",
  "changelog.entries.mailbox-settings-open-in-switcher.title":
    "Mailbox settings open inside the switcher",
  "changelog.entries.mailbox-settings-open-in-switcher.body":
    "The gear swaps the mailbox list for its settings in the same sheet, with a back arrow to the list.",
  "changelog.entries.unpublished-personas-no-mailbox.title":
    "Personas you never published leave your mailboxes",
  "changelog.entries.unpublished-personas-no-mailbox.body":
    "A draft persona only gets an inbox once published; one unpublished later keeps its conversations.",
  "changelog.entries.directory-map-reaches-hours.title":
    "Bigger map on directory listings",
  "changelog.entries.directory-map-reaches-hours.body":
    'On wide screens the "Where it is" map grows until the card lines up with the bottom of the hours.',
  "changelog.entries.community-suggestions-show-mark.title":
    "Community suggestions show each community's icon and blurb",
  "changelog.entries.community-suggestions-show-mark.body":
    'The "Communities you might like" card now shows each one\'s mark and a two-line description.',
  "changelog.entries.therapist-insurer-picker.title":
    "Therapists pick their insurers from a list",
  "changelog.entries.therapist-insurer-picker.body":
    "Type a few letters to find ADSE, Médis, Multicare and 16 more, or write in any insurer the list lacks.",
  "changelog.entries.inbox-row-menu-under-date.title":
    "Chat list menu sits under the time",
  "changelog.entries.inbox-row-menu-under-date.body":
    "The menu button appears under each chat's time, so the date and icons stay put as you hover a row.",
  "changelog.entries.page-editor-rows-glide.title":
    "Reorder links, topics and every list smoothly",
  "changelog.entries.page-editor-rows-glide.body":
    "Social links, Part of, item links and topics reorder by drag or Alt+arrow, and rows glide into place.",
  "changelog.entries.therapist-expectations-as-rows.title":
    "Page editor lists are now reorderable rows",
  "changelog.entries.therapist-expectations-as-rows.body":
    "Pills and older lists became rows. Enter adds a line, pasting several lines splits them, drag to reorder.",
  "changelog.entries.therapist-approach-rich-text.title":
    "Therapists write their approach in one formatted field",
  "changelog.entries.therapist-approach-rich-text.body":
    "Bold, italics, lists and links now work, and a blank line starts a new paragraph on the page.",
  "changelog.entries.persona-preview-device-morph.title":
    "The persona preview morphs between phone and computer",
  "changelog.entries.persona-preview-device-morph.body":
    "The preview card stays on screen and stretches or shrinks with the dock while the page fades between layouts.",
  "changelog.entries.therapist-cost-rolling-total.title":
    "The therapist cost total rolls to its new price",
  "changelog.entries.therapist-cost-rolling-total.body":
    "Its digits roll up when the monthly price rises and down when it falls, and stay still with reduced motion.",
  "changelog.entries.email-template-editor-compact.title":
    "The email template editor is more compact",
  "changelog.entries.email-template-editor-compact.body":
    "Settings share one row, language and actions share one toolbar, and the live preview starts near the top.",
  "changelog.entries.welcome-email-preview.title":
    "Preview the welcome email before you copy it",
  "changelog.entries.welcome-email-preview.body":
    "Approved join requests open the filled email with the applicant's name, invite link and expiry date.",
  "changelog.entries.numbers-roll-everywhere.title":
    "Numbers roll to their new value across the app",
  "changelog.entries.numbers-roll-everywhere.body":
    "Calculators, votes, reactions, unread badges, filter counts and result totals roll up or down as they change.",
  "changelog.entries.therapist-topics-one-blank-line.title":
    "Therapist topics keep one empty line at a time",
  "changelog.entries.therapist-topics-one-blank-line.body":
    '"Add a line" and Enter now take you to the empty line a topic already has.',
  "changelog.entries.persona-picker-chips-animate.title":
    "Persona pickers animate as you choose",
  "changelog.entries.persona-picker-chips-animate.body":
    "Picked options slide into the chip row above, and the checklist opens and closes smoothly.",
  "changelog.entries.members-results-shuffle.title":
    "Member results shuffle into place when you filter",
  "changelog.entries.members-results-shuffle.body":
    "Cards that still match glide to their new spot, new ones grow in, and the grid never blanks out.",
  "changelog.entries.listing-restore-review.title":
    "Review unsaved listing changes before you bring them back",
  "changelog.entries.listing-restore-review.body":
    "A diff groups every change by area, and you tick which areas come back.",
  "changelog.entries.listing-hours-roomier.title":
    "Roomier opening hours in the listing editor",
  "changelog.entries.listing-hours-roomier.body":
    "Each day gets a switch and its own row, and a + adds a lunch break without crowding the week.",
  "changelog.entries.listing-form-no-contact-email.title":
    "Listing a business no longer asks for your email",
  "changelog.entries.listing-form-no-contact-email.body":
    "The team reaches you through QueerPulse notifications and messages, so we stopped storing a separate address.",
  "changelog.entries.listing-danger-zone-on-demand.title":
    "Listing delete stays tucked away until you ask for it",
  "changelog.entries.listing-danger-zone-on-demand.body":
    "The Danger zone opens from its sidebar link and folds away again when you jump to another section.",
  "changelog.entries.shared-places-show-place-card.title":
    "Places shared in chat show their place card",
  "changelog.entries.shared-places-show-place-card.body":
    "A directory link in a message shows the photo, rating and area, in the bubble and the share preview.",
  "changelog.entries.homepage-community-card-opens-community.title":
    "Community buttons take members straight in",
  "changelog.entries.homepage-community-card-opens-community.body":
    "Signed in, the featured card and the communities explainer both link you to the communities.",
  "changelog.entries.account-menu-clear-labels.title": "Clearer account menu",
  "changelog.entries.account-menu-clear-labels.body":
    "Your personas and Invite someone now say what they are, and no menu label gets cut off.",
  "changelog.entries.chat-list-row-seams.title":
    "Chat list rows sit flush again",
  "changelog.entries.chat-list-row-seams.body":
    "The coloured lines peeking out between conversations, from the hidden swipe actions, are gone.",
  "changelog.entries.therapist-preview-animates-edits.title":
    "Your therapist page preview animates as you edit",
  "changelog.entries.therapist-preview-animates-edits.body":
    "Chips pop in, lines grow into place, and new blocks slide open, matching the editor beside it.",
  "changelog.entries.listing-editor-live-preview.title":
    "See your listing take shape as you edit it",
  "changelog.entries.listing-editor-live-preview.body":
    "Your directory card sits beside the form, and each field outlines where it shows or says who sees it.",
  "changelog.entries.listing-change-history.title":
    "A change history for every listing",
  "changelog.entries.listing-change-history.body":
    "Owners and co-managers see who edited what and when, and which fixes moderation applied.",
  "changelog.entries.persona-editor-wider.title":
    "The persona editor uses the whole screen",
  "changelog.entries.persona-editor-wider.body":
    "On wide screens the editor now stretches to 1680px, giving the form and the live preview more room.",
  "changelog.entries.inbox-row-menu-never-clipped.title":
    "Chat menus on the last rows open in full",
  "changelog.entries.inbox-row-menu-never-clipped.body":
    "Near the bottom of your inbox, the chat options menu now opens upward with every option in view.",
  "changelog.entries.forum-composer-smooth-motion.title":
    "The new-post page moves smoothly",
  "changelog.entries.forum-composer-smooth-motion.body":
    "Panels, chips, tags, menus and dialogs in the forum composer now open, close and swap with gentle motion.",
  "changelog.entries.listing-tags-pick-existing.title":
    "Listing tags come from one shared list",
  "changelog.entries.listing-tags-pick-existing.body":
    "Choose up to six from grouped tags like Live music or Sliding scale, so every listing speaks the same words.",
  "changelog.entries.forum-four-new-categories.title":
    "Four new forum categories",
  "changelog.entries.forum-four-new-categories.body":
    "Meetups & Introductions, Legal & Migration, Love & Relationships and Platform & Feedback join the forum.",
  "changelog.entries.persona-editor-back-button.title":
    "Head back to your personas from a round button",
  "changelog.entries.persona-editor-back-button.body":
    "On wide screens it sits in the margin, so the persona's name lines up with the sidebar below.",
  "changelog.entries.inbox-header-fits-small-phones.title":
    "The Messages header fits on small phones",
  "changelog.entries.inbox-header-fits-small-phones.body":
    "On narrow screens the logo mark steps aside so the wordmark and mailbox switcher stay whole.",
  "changelog.entries.chat-app-links-stay-in-app.title":
    "QueerPulse links open inside the app",
  "changelog.entries.chat-app-links-stay-in-app.body":
    "Tapping one in a chat, forum post, article or guide keeps you in the installed app.",
  "changelog.entries.persona-linking-creator-only.title":
    "Only a persona's creator can link it to their profile",
  "changelog.entries.persona-linking-creator-only.body":
    "Co-owners can still edit everything else, since linking puts the creator's name on the persona.",
  "changelog.entries.persona-creator-handoff.title":
    "Co-owners take over a persona when its creator leaves",
  "changelog.entries.persona-creator-handoff.body":
    "The longest-standing co-owner becomes the creator, and old links to the persona forward to its new address.",
  "changelog.entries.gathering-page-header-toolbar.title":
    "Tidier actions on an event page",
  "changelog.entries.gathering-page-header-toolbar.body":
    "Save, calendar and share are icons beside the title, and hosts find edit, cancel and delete in one menu.",
  "changelog.entries.document-upload-thumbnails.title":
    "Your uploaded PDFs show a proper tile",
  "changelog.entries.document-upload-thumbnails.body":
    "In My uploads, menus and chat documents now show a file tile labelled with their type.",
  "changelog.entries.listing-menus.title":
    "Menus for bars, cafés and restaurants",
  "changelog.entries.listing-menus.body":
    "Food and nightlife listings can now show a sectioned menu with dietary labels, plus a PDF or a link to the full thing.",
  // Shared saved lists become members-only, 23 Sep 2026.
  "changelog.entries.owner-name-from-account.title":
    "Your name on a listing comes from your account",
  "changelog.entries.owner-name-from-account.body":
    "It follows your account name, and “Use a different name” lets you show another one.",
  "changelog.entries.search-shows-loading-state.title":
    "Search shows when it is still looking",
  "changelog.entries.search-shows-loading-state.body":
    "Placeholder rows appear while a search runs, and “No matches” shows only after the answer comes back.",
  "changelog.entries.listing-role-dropdown.title":
    "Pick your role on a listing from a list",
  "changelog.entries.listing-role-dropdown.body":
    "Owner, co-founder, manager, head chef and more; a role saved earlier as free text stays selectable.",
  "changelog.entries.shared-lists-members-only.title":
    "Shared lists open for members only",
  "changelog.entries.shared-lists-members-only.body":
    "A share link now asks the reader to sign in, and every item on the list links through to its page.",
  // Space requests, 23 Sep 2026.
  "changelog.entries.portuguese-loads-on-first-visit.title":
    "Portuguese pages show their text on the first visit",
  "changelog.entries.portuguese-loads-on-first-visit.body":
    "Opening a page in Portuguese no longer leaves headings and labels blank until you switch language.",
  // Email template library, 24 Sep 2026.
  "changelog.entries.email-template-library.title":
    "Email templates in the admin dashboard",
  "changelog.entries.email-template-library.body":
    "Write welcome emails once, in English and Portuguese, and copy them filled in from an approved invite.",
  "changelog.entries.persona-part-of-real-links.title":
    'Persona "Part of" links only name places you belong',
  "changelog.entries.persona-part-of-real-links.body":
    "Pick from communities you're in and events you're going to, and a link drops off once you leave.",
  "changelog.entries.persona-dashboard-list-view.title":
    "See your personas as cards or a list",
  "changelog.entries.persona-dashboard-list-view.body":
    "A switch on your personas page shows compact rows you can still drag to reorder; your choice is remembered.",
  "changelog.entries.persona-preview-owner-name.title":
    "Persona previews use your name when the page is named after its kind",
  "changelog.entries.persona-preview-owner-name.body":
    "A linked page still named after its kind now shows your first name in the editor preview, as it does live.",
  "changelog.entries.persona-address-preview.title":
    "Persona address field shows the full link",
  "changelog.entries.persona-address-preview.body":
    "The site and your profile path sit before the slug, and what you type is tidied into the URL it becomes.",
  "changelog.entries.therapist-page-edit-links.title":
    "Therapists can edit any part of their page from the page itself",
  "changelog.entries.therapist-page-edit-links.body":
    "A pencil beside each section opens the editor right at the field that changes it.",
  "changelog.entries.listing-page-essentials-first.title":
    "Listing pages put the essentials first",
  "changelog.entries.listing-page-essentials-first.body":
    "The description sits under the name, the map moves to the side column, and the forms open on a tap.",
  "changelog.entries.editor-savebar-above-tab-bar.title":
    "The editor's save bar stays visible on phones",
  "changelog.entries.editor-savebar-above-tab-bar.body":
    "It now sits above the bottom tab bar, so Save all changes is always in reach.",
  "changelog.entries.therapist-editor-refined-fields.title":
    "Calmer, clearer fields in the therapist page editor",
  "changelog.entries.therapist-editor-refined-fields.body":
    "Examples read as examples, your quote shows its coral emphasis as you type, and short lists take one tap.",
  "changelog.entries.listing-page-alignment.title":
    "Listing pages line up edge to edge",
  "changelog.entries.listing-page-alignment.body":
    "The breadcrumb, header, hours, map and nearby places now share one left and right edge on every listing.",
  "changelog.entries.directory-map-full-width.title":
    "Directions and a wider map on listings",
  "changelog.entries.directory-map-full-width.body":
    "Take me there and Copy address sit under the full address, and the map spans the whole card.",
  "changelog.entries.save-and-leave-editor.title":
    "Save your edits on the way out",
  "changelog.entries.save-and-leave-editor.body":
    "Personas, settings, your profile, magazine pieces and listings offer Save and leave before you go.",
  "changelog.entries.trade-and-service-professions.title":
    "Pick trades and service jobs as your work",
  "changelog.entries.trade-and-service-professions.body":
    "Six new fields, from Hair & Beauty to Transport, list jobs like Barber, Electrician and Home Care Worker.",
  "changelog.entries.therapist-topics-inline-editor.title":
    "Easier to say what you help with as a therapist",
  "changelog.entries.therapist-topics-inline-editor.body":
    "Topics and their lines are written inline in How you work, laid out the way your page shows them.",
  "changelog.entries.page-change-scroll-flash.title":
    "Changing pages no longer flashes the top of the one you left",
  "changelog.entries.page-change-scroll-flash.body":
    "The page you leave now fades out right where you were reading while the next one loads.",
  "changelog.entries.listing-delete-danger-zone.title":
    "Delete directory listings safely, with a step-by-step check",
  "changelog.entries.listing-delete-danger-zone.body":
    "Owners and moderators see what goes, tick three boxes and type the name before a listing is gone.",
  "changelog.entries.email-template-masthead-design.title":
    "Email templates get a branded plum masthead",
  "changelog.entries.email-template-masthead-design.body":
    "Coral-italic headline words, a bigger button and a plum footer, set to read well on phones too.",
  "changelog.entries.persona-editor-rail-collapse.title":
    "Fold the persona editor's sidebar to icons",
  "changelog.entries.persona-editor-rail-collapse.body":
    "A toggle glides the section list down to an icon strip with labels on hover, and the editor keeps your choice.",
  "changelog.entries.email-template-list-preview.title":
    "Preview email templates from the library list",
  "changelog.entries.email-template-list-preview.body":
    "A window shows the filled-in subject and email with sample values, in English or Portuguese.",
  "changelog.entries.editor-leave-dialog.title":
    "Persona editor sections switch without a warning",
  "changelog.entries.editor-leave-dialog.body":
    "Unsaved changes stay with you across sections, and leaving the editor now asks in our own dialog.",
  "changelog.entries.persona-preview-desktop.title":
    "See your persona on desktop while you edit",
  "changelog.entries.persona-preview-desktop.body":
    "The live preview opens at the width of the device you are on and switches between phone and laptop.",
  "changelog.entries.studio-teaser-page.title":
    "Studio gets a teaser while it's being built",
  "changelog.entries.studio-teaser-page.body":
    "A first listen to artist pages, local live sets and why backing queer musicians near you matters.",
  "changelog.entries.persona-order-glide.title":
    "Reordering your personas glides",
  "changelog.entries.persona-order-glide.body":
    "Drag a persona or press an arrow and every card slides smoothly into its new place.",
  "changelog.entries.cinema-teaser-page.title":
    "Cinema gets a teaser while it's being built",
  "changelog.entries.cinema-teaser-page.body":
    "A first look at the seasons, the local films and why backing queer filmmakers near you matters.",
  "changelog.entries.therapist-fee-quick-picks.title":
    "Therapist fees use quick picks",
  "changelog.entries.therapist-fee-quick-picks.body":
    "How often, payment, receipts and cancellation notice are now chips, shown in each reader's language.",
  "changelog.entries.therapist-page-training-photos.title":
    "Therapist pages show training and practice photos",
  "changelog.entries.therapist-page-training-photos.body":
    "Credentials list the issuer and year, and practice photos open full screen from a tidy grid.",
  "changelog.entries.therapist-page-editor-chapters.title":
    "A clearer editor for therapist pages",
  "changelog.entries.therapist-page-editor-chapters.body":
    "Six chapters in page order, with chips, euro fields, compact rows and a live preview as you type.",
  "changelog.entries.therapist-lived-languages-select.title":
    "Therapists pick languages, methods and who they work with from lists",
  "changelog.entries.therapist-lived-languages-select.body":
    "Tick several in one dropdown, add your own words, and the page shows them in the reader's language.",
  "changelog.entries.therapist-persona-profile.title":
    "Therapist personas get their own profile page",
  "changelog.entries.therapist-persona-profile.body":
    "Fees, sliding scale, a cost calculator, availability, first session, vouches and FAQ, all on one page.",
  "changelog.entries.compact-mailbox-switcher.title":
    "Tidier messages header on phones",
  "changelog.entries.compact-mailbox-switcher.body":
    "The mailbox switcher shows initials on mobile, so the QueerPulse wordmark stays on one line.",
  "changelog.entries.smooth-directory-map-expand.title":
    "Directory map grows into full screen",
  "changelog.entries.smooth-directory-map-expand.body":
    "The map expands out of its place on the page to fill the window, and shrinks back when you close it.",
  "changelog.entries.quieter-community-hero-actions.title":
    "Quieter actions on community pages",
  "changelog.entries.quieter-community-hero-actions.body":
    "Save, Share, notifications and Report sit together as icons; Send in a message moved into the Share menu.",
  "changelog.entries.space-requests.title": "Ask for spaces from mod tools",
  "changelog.entries.space-requests.body":
    "Owners can ask the QueerPulse team to switch spaces on, and approval opens them straight away.",
  // Create a space redesigned, 23 Sep 2026.
  "changelog.entries.create-a-space-redesigned.title":
    "A clearer way to create a space",
  "changelog.entries.create-a-space-redesigned.body":
    "Moderators open it from a button, pick who can join from described cards, and the address fills itself.",
  // Reading groups get their own names, 23 Sep 2026.
  "changelog.entries.reading-groups-get-their-own-names.title":
    "Reading groups get their own names",
  "changelog.entries.reading-groups-get-their-own-names.body":
    "Name your group when you propose it, and its owners can change the book it is reading now.",
  // Housing co-ops become members-only, 23 Sep 2026.
  "changelog.entries.housing-coops-members-only.title":
    "Housing co-ops are now for members",
  "changelog.entries.housing-coops-members-only.body":
    "The co-op directory and the ask-to-join form now sit behind the same sign-in as the rest of housing.",
  // Progress Pride and Intersex sticker art, 23 Sep 2026.
  "changelog.entries.progress-and-intersex-stickers.title":
    "Progress Pride and Intersex stickers",
  "changelog.entries.progress-and-intersex-stickers.body":
    "Uno reverse stickers now include the Progress Pride chevron and the Intersex ring.",
  // Sticker pack builder redesign, 23 Sep 2026.
  "changelog.entries.sticker-pack-builder-redesign.title":
    "The sticker pack builder is clearer and safer",
  "changelog.entries.sticker-pack-builder-redesign.body":
    "Admins pick flags as tiles, preview them in a chat, review before adding, and replace or reorder stickers.",
  // Section 4 (Communities), 6 Sep 2026.
  "changelog.entries.listings-reachable-through-co-managers.title":
    "Co-managers keep a listing reachable without its owner",
  "changelog.entries.listings-reachable-through-co-managers.body":
    "When a listing owner is suspended or their account is gone, active co-managers still receive new enquiries.",
  "changelog.entries.business-chat-clear-is-personal.title":
    "Clearing a business chat only affects you",
  "changelog.entries.business-chat-clear-is-personal.body":
    "Colleagues keep the full history, and your own quotes, pins and downloads keep working.",
  "changelog.entries.listing-answers-earn-no-points.title":
    "Answering listing questions no longer earns points",
  "changelog.entries.listing-answers-earn-no-points.body":
    "Only a listing's own team or moderators can answer, and points you already earned stay yours.",
  "changelog.entries.share-to-chat-shows-a-preview.title":
    "Sharing into a message shows a live preview",
  "changelog.entries.share-to-chat-shows-a-preview.body":
    "The wider share window puts your picks beside the bubble they'll get, link card and note included.",
  "changelog.entries.moderator-band-reaches-the-top.title":
    "The moderator band runs to the top of the page",
  "changelog.entries.moderator-band-reaches-the-top.body":
    "On a listing, the plum moderator band now fills the strip behind the nav as well.",
  "changelog.entries.suggested-communities-no-duplicates.title":
    "Suggested communities no longer repeat in the list",
  "changelog.entries.suggested-communities-no-duplicates.body":
    "Each community shows once on Discover, and the rest of the list now has its own heading.",
  "changelog.entries.directory-map-full-screen.title":
    "The directory map goes full screen",
  "changelog.entries.directory-map-full-screen.body":
    "The list of places now floats over the map, and full screen brings both along.",
  "changelog.entries.pages-stay-in-one-language.title":
    "Pages stay in one language",
  "changelog.entries.pages-stay-in-one-language.body":
    "The homepage no longer shows English text under a Portuguese header while it loads.",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.title":
    "Invite requests ask where you heard about us",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.body":
    "A required question on the request form, and reviewers see your answer beside your request.",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.title":
    "Photos match your screen instead of a guess",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.body":
    "Images now request the resolution your screen can show, so they load lighter and look sharper. Picking and cropping a photo was rebuilt too.",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.title":
    "You can step back from a connection without blocking",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.body":
    "Remove connection in the menu asks you to confirm, tells the other person nothing and keeps your messages.",
  // ── Section 10 (Resources, about and civic), 6 Sep 2026 ─────────────────
  "changelog.entries.help-centre-search.title": "Search the help centre",
  "changelog.entries.help-centre-search.body":
    "One search box looks through every answer under every tab, and matches Portuguese with or without accents.",
  "changelog.entries.how-communities-work-fits-on-one-screen.title":
    "How communities work now fits on one screen",
  "changelog.entries.how-communities-work-fits-on-one-screen.body":
    "The three steps to joining sit side by side on one wider screen, with the invite button at the end.",
  "changelog.entries.pick-your-neighbourhood-from-a-list.title":
    "Pick your neighbourhood from a list",
  "changelog.entries.pick-your-neighbourhood-from-a-list.body":
    "Your neighbourhood is a select of 24 Lisbon freguesias plus bairros, and the directory filter uses it too.",
  "changelog.entries.one-place-to-switch-between-light-and-dark.title":
    "One place to switch between light and dark",
  "changelog.entries.one-place-to-switch-between-light-and-dark.body":
    "The footer's second theme switch is gone; light and dark stay in the account menu and the top bar.",
  "changelog.entries.a-library-of-shared-values-to-choose-from.title":
    "A library of shared values to choose from",
  "changelog.entries.a-library-of-shared-values-to-choose-from.body":
    "Browse eighty shared values under ten themes and tick the ones that fit, when founding or editing a community.",
  "changelog.entries.find-any-admin-page-by-name.title":
    "Find any admin page by name",
  "changelog.entries.find-any-admin-page-by-name.body":
    "A search field at the top of the admin menu narrows it to matching pages, and Enter opens the first result.",
  "changelog.entries.delete-a-piece-from-the-desk.title":
    "Delete a piece from the magazine desk",
  "changelog.entries.delete-a-piece-from-the-desk.body":
    "Each row's menu has Delete, with a confirmation listing what goes; a pitch behind it returns to the inbox.",
  "changelog.entries.the-homepage-card-walks-itself.title":
    "The homepage card walks through what we built",
  "changelog.entries.the-homepage-card-walks-itself.body":
    "The card moves on by itself every twenty seconds and stops for good the moment you pick a row.",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.title":
    "Tap what is missing to go straight to it",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.body":
    "Each checklist line is a button that scrolls to the field, puts your cursor in it and rings it briefly.",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.title":
    "The event wizard says what it needs",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.body":
    "Each step says whether it is required or optional, and a checklist above Continue lists what is missing.",
  "changelog.entries.bio-mentions-read-as-names.title":
    "Bio mentions read as names",
  "changelog.entries.bio-mentions-read-as-names.body":
    "Someone you tag in your bio now shows up by name, wherever they sit in the directory.",
  "changelog.entries.vouching-happens-on-each-profile.title":
    "Vouching happens on a member's profile",
  "changelog.entries.vouching-happens-on-each-profile.body":
    "The separate vouch page and its account menu link are gone. Open someone's profile to vouch for them.",
  "changelog.entries.turn-a-blocked-location-back-on.title":
    "Turn a blocked location back on from the directory",
  "changelog.entries.turn-a-blocked-location-back-on.body":
    "Steps for your own browser and device, and in Chrome a button that asks for location again.",
  "changelog.entries.a-clearer-inbox-filter-row.title":
    "A clearer inbox filter row",
  "changelog.entries.a-clearer-inbox-filter-row.body":
    "Archived and Requests sit at the right edge, Requests has its own icon, and an empty count shows nothing.",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.title":
    "You can tell which links leave QueerPulse",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.body":
    "Links in a message now read as links, and the ones that take you off QueerPulse carry a small arrow so you know before you tap.",
  "changelog.entries.links-you-share-preview-in-the-bubble.title":
    "Links you share preview inside the bubble",
  "changelog.entries.links-you-share-preview-in-the-bubble.body":
    "A long tracking address shortens to its site and page, and a message that is only a link becomes the card.",
  "changelog.entries.the-messages-panel-is-just-messages.title":
    "The messages panel is just messages",
  "changelog.entries.the-messages-panel-is-just-messages.body":
    "The notifications bell has left the inbox column; the bell you already know sits on the rest of the platform, one click through the way back.",
  "changelog.entries.sent-messages-settle-instantly.title":
    "Sent messages settle straight away",
  "changelog.entries.sent-messages-settle-instantly.body":
    "The send time shows immediately, the delivery tick keeps its size, and no false seen line flashes.",
  "changelog.entries.other-chats-now-show-their-unread-dot.title":
    "Other chats now show their unread dot",
  "changelog.entries.other-chats-now-show-their-unread-dot.body":
    "A new message in a chat you don't have open lights up its unread dot right away, instead of waiting for a reload.",
  "changelog.entries.inbox-search-stops-flashing-empty.title":
    "Message search stops flashing empty",
  "changelog.entries.inbox-search-stops-flashing-empty.body":
    "The empty state only shows once a real search settles; short queries just ask you to keep typing.",
  "changelog.entries.send-button-waits-for-your-words.title":
    "The send button waits for your words",
  "changelog.entries.send-button-waits-for-your-words.body":
    "Send now sits inside the message box and appears only once you have written something.",
  "changelog.entries.message-box-sits-on-the-keyboard.title":
    "The message box sits on the keyboard",
  "changelog.entries.message-box-sits-on-the-keyboard.body":
    "Tapping to type on an iPhone no longer leaves a tall empty band between the chat and the keyboard.",
  "changelog.entries.photos-you-attach-actually-send.title":
    "Photos you attach now send",
  "changelog.entries.photos-you-attach-actually-send.body":
    "Picking a photo or a file from the attach menu no longer drops it when the menu closes.",
  "changelog.entries.older-messages-keep-their-time.title":
    "Older messages keep their time",
  "changelog.entries.older-messages-keep-their-time.body":
    "Every bubble now shows the hour it was sent, however old, with the date on the separator above it.",
  "changelog.entries.forum-tags-come-from-a-list.title":
    "Pick forum tags from a list",
  "changelog.entries.forum-tags-come-from-a-list.body":
    "Search the vocabulary, quick-add a popular one, or browse every tag by category.",
  "changelog.entries.a-tighter-community-history-log.title":
    "A tighter community history log",
  "changelog.entries.a-tighter-community-history-log.body":
    "Each entry puts the action and who took it on one line, so a third more of the trail fits on screen.",
  "changelog.entries.tidier-chat-message-bar.title": "A tidier message bar",
  "changelog.entries.tidier-chat-message-bar.body":
    "Attach and shortcut buttons moved inside the message box, and one paperclip now opens photos, files and GIFs.",
  "changelog.entries.chat-photo-viewer.title":
    "Open photos full screen in chat",
  "changelog.entries.chat-photo-viewer.body":
    "Pinch or double-tap to zoom, swipe through the rest, and save, reply, forward or star what you're viewing.",
  "changelog.entries.media-caption-screen.title":
    "Caption photos and GIFs before sending",
  "changelog.entries.media-caption-screen.body":
    "Picking a photo or GIF opens a full-screen preview with a caption field, and both go out as one message.",
  "changelog.entries.choose-what-your-chats-reveal.title":
    "Choose what your chats reveal about you",
  "changelog.entries.choose-what-your-chats-reveal.body":
    "Turn off read receipts, typing and online status, each of them reciprocal, and pick who can write to you.",
  "changelog.entries.spot-a-risky-link-or-request.title":
    "Spot a risky link or request in a chat",
  "changelog.entries.spot-a-risky-link-or-request.body":
    "A warning appears when a message moves you to another app, asks for payment or dresses up a link.",
  "changelog.entries.moderators-read-a-report-in-context.title":
    "Moderators read a report in context",
  "changelog.entries.moderators-read-a-report-in-context.body":
    "They can open the 20 messages either side of a report, and every opening lands in the audit log.",
  "changelog.entries.a-message-straight-from-queerpulse.title":
    "A message straight from QueerPulse",
  "changelog.entries.a-message-straight-from-queerpulse.body":
    "Admins can write as QueerPulse to one member or to everyone, so a notice arrives in your chats.",
  "changelog.entries.report-and-block-in-one-move.title":
    "Report a message and block in one move",
  "changelog.entries.report-and-block-in-one-move.body":
    "A reason on its own is enough, you can report anonymously, and blocking offers the recent messages.",
  "changelog.entries.a-deleted-message-can-still-be-reported.title":
    "A deleted message can still be reported",
  "changelog.entries.a-deleted-message-can-still-be-reported.body":
    "Deleting for everyone keeps it 30 days for whoever received it, and moderators see its attachment.",
  "changelog.entries.slow-down-unwanted-first-contact.title":
    "Slow down unwanted first contact",
  "changelog.entries.slow-down-unwanted-first-contact.body":
    "New requests are capped each day and while they wait, and pause when several people report someone.",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.title":
    "Erasing an account keeps an open report readable",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.body":
    "Those messages stay in a thread under report, and elsewhere read as deleted instead of vanishing.",
  "changelog.entries.your-download-carries-what-you-reported.title":
    "Your download carries what you reported",
  "changelog.entries.your-download-carries-what-you-reported.body":
    "The export now adds the messages around yours and the full threads of conversations you reported.",
  "changelog.entries.media-links-and-docs-in-every-chat.title":
    "Find photos, links and documents from any chat",
  "changelog.entries.media-links-and-docs-in-every-chat.body":
    "Open Media, links and docs from the chat menu or group info to browse everything shared there.",
  "changelog.entries.read-recent-chats-offline.title":
    "Read your recent chats offline",
  "changelog.entries.read-recent-chats-offline.body":
    "Recent chats stay on this device so you can reread them without signal, and signing out clears them.",
  "changelog.entries.search-and-filter-starred-messages.title":
    "Search and filter your starred messages",
  "changelog.entries.search-and-filter-starred-messages.body":
    "Find a starred message by its text, sender or chat, or narrow the list to photos, documents or links.",
  "changelog.entries.chat-actions-match-what-you-can-do.title":
    "Search shows group names, and chat actions match what you can do",
  "changelog.entries.chat-actions-match-what-you-can-do.body":
    "Groups you left stop offering Pin or Edit, and a message you deleted for yourself stays hidden in replies.",
  "changelog.entries.chat-photo-albums-message-info.title":
    "Photo albums, message info and who reacted in chats",
  "changelog.entries.chat-photo-albums-message-info.body":
    "Photo bursts fold into a grid, Info shows delivery state, and holding a reaction lists who reacted.",
  "changelog.entries.chat-group-attribution-accessibility.title":
    "Group chats credit the right member and read better aloud",
  "changelog.entries.chat-group-attribution-accessibility.body":
    "Messages from different members no longer merge under one name, and screen readers name each sender once.",
  "changelog.entries.send-several-photos-and-files-at-once.title":
    "Send several photos or files at once, each with a caption",
  "changelog.entries.send-several-photos-and-files-at-once.body":
    "Uploads start as soon as you pick, with progress and cancel, and phones get a camera shortcut.",
  "changelog.entries.forward-to-several-chats.title":
    "Forward a message to up to five chats at once",
  "changelog.entries.forward-to-several-chats.body":
    "You see a preview of what you're forwarding and stay in the conversation you were reading.",
  "changelog.entries.paste-or-drop-files-into-a-chat.title":
    "Paste or drop photos and files straight into a chat",
  "changelog.entries.paste-or-drop-files-into-a-chat.body":
    "The message box also shows how close you are to the 5,000-character limit.",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.title":
    "Reactions and message actions work with keyboards and screen readers",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.body":
    "Reactions have translated names, arrow keys move through pickers, and pin or star confirms with a notice.",
  "changelog.entries.safety-notice-ignores-dates-and-prices.title":
    "The contact safety notice stops flagging dates and prices",
  "changelog.entries.safety-notice-ignores-dates-and-prices.body":
    "You can also close it, and it stays closed for that conversation.",
  "changelog.entries.reply-to-an-enquiry-straight-away.title":
    "Reply to an enquiry straight away",
  "changelog.entries.reply-to-an-enquiry-straight-away.body":
    "Whoever gets a housing or directory enquiry can answer at once, and your sent requests now sit in Requests.",
  "changelog.entries.send-things-in-a-message.title":
    "Send articles, places and listings in a message",
  "changelog.entries.send-things-in-a-message.body":
    "Pick up to five chats, add a note, and the link arrives with its preview.",
  "changelog.entries.mute-a-chat-for-a-while.title":
    "Mute a chat for 8 hours, a week or for good",
  "changelog.entries.mute-a-chat-for-a-while.body":
    "Mute now sits in the open chat's menu as well, beside a link to everyone you have blocked.",
  "changelog.entries.message-buttons-open-the-right-person.title":
    "Message buttons open a chat with the right person",
  "changelog.entries.message-buttons-open-the-right-person.body":
    "Companies, swaps and event hosts open their own thread, and Say hello now really sends.",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.title":
    "Inbox rows show drafts, mentions and who spoke last",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.body":
    "Rows read Draft:, You: and an @ when you were mentioned, and screen readers hear each state.",
  "changelog.entries.unread-badge-matches-your-inbox.title":
    "The unread badge matches your inbox",
  "changelog.entries.unread-badge-matches-your-inbox.body":
    "Chats you mark unread now count, archived chats leave the badge, and archive or delete offers Undo.",
  "changelog.entries.inbox-says-when-loading-failed.title":
    "The inbox says when something failed to load",
  "changelog.entries.inbox-says-when-loading-failed.body":
    "Inbox, search and member lookup offer a retry, and swiping a chat row works on phones again.",
  "changelog.entries.chat-realtime-reliability.title":
    "Messages keep flowing through reconnects",
  "changelog.entries.chat-realtime-reliability.body":
    "Queued messages send in order from any page, and chat reconnects on its own after a drop.",
  "changelog.entries.scroll-back-through-a-whole-conversation.title":
    "Scroll back through a whole conversation",
  "changelog.entries.scroll-back-through-a-whole-conversation.body":
    "Chats open on New messages, and tapping a quote, pin or search result now finds even older messages.",
  "changelog.entries.group-notifications-say-which-group.title":
    "Group notifications say which group",
  "changelog.entries.group-notifications-say-which-group.body":
    "Lock-screen alerts name the group and the sender, and you hear when someone adds you to a group.",
  "changelog.entries.new-messages-reach-you-inside-the-app.title":
    "New messages reach you while the app is open",
  "changelog.entries.new-messages-reach-you-inside-the-app.body":
    "A banner shows messages from other chats, and tapping a notification opens the chat without reloading.",
  "changelog.entries.signing-out-stops-this-devices-notifications.title":
    "Signing out stops this device's notifications",
  "changelog.entries.signing-out-stops-this-devices-notifications.body":
    "The next person on a shared phone no longer receives your messages, and reading a chat clears its alert.",
  "changelog.entries.photos-in-chat-lost-their-square-corners.title":
    "Photos in chat lost their square corners",
  "changelog.entries.photos-in-chat-lost-their-square-corners.body":
    "Pictures, GIFs and file cards are rounded now, so they sit like the messages around them.",
  "changelog.entries.the-emoji-panel-sits-square.title":
    "The emoji panel sits square",
  "changelog.entries.the-emoji-panel-sits-square.body":
    "Category tabs moved above the search field, the one you are in is underlined, and the columns now end flush on both sides.",
  "changelog.entries.emoji-sections-you-can-jump-between.title":
    "Jump between emoji sections",
  "changelog.entries.emoji-sections-you-can-jump-between.body":
    "The picker labels every group now and highlights the one you are in, so tapping a category glides you straight to it.",
  "changelog.entries.pick-an-emoji-from-the-message-box.title":
    "Pick an emoji from the message box",
  "changelog.entries.pick-an-emoji-from-the-message-box.body":
    "On a computer, search the whole set in English or Portuguese, and the ones you used last wait at the top.",
  "changelog.entries.staff-roles-fold-into-one-panel.title":
    "Staff roles fold into one panel",
  "changelog.entries.staff-roles-fold-into-one-panel.body":
    "A member's drawer says how many of the eight are granted, and opens the toggles only when you ask.",
  "changelog.entries.staff-roles-fold-into-one-panel.tag":
    "Open the member directory",
  "changelog.entries.photos-grow-out-of-the-bubble.title":
    "Tap a photo and it grows from its bubble",
  "changelog.entries.photos-grow-out-of-the-bubble.body":
    "Closing shrinks it back into that same bubble, and a photo scrolled out of view opens with a quiet fade.",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.title":
    "A tidier photo viewer for chat",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.body":
    "The sender's name and time sit up top, quick icons handle save, reply, forward and star, and on desktop a filmstrip lets you jump to any photo in the conversation.",
  "changelog.entries.mutual-connections-show-real-faces.title":
    "Mutual connections show real faces",
  "changelog.entries.mutual-connections-show-real-faces.body":
    "The card on a member's profile carries each shared connection's own photo instead of their initials.",
  "changelog.entries.arrange-the-personas-on-your-profile.title":
    "Arrange the personas on your profile",
  "changelog.entries.arrange-the-personas-on-your-profile.body":
    "Drag them into the order you want, from your personas dashboard. Everyone arranges their own profile.",
  "changelog.entries.edit-a-persona-on-a-phone.title":
    "Edit a persona on a phone",
  "changelog.entries.edit-a-persona-on-a-phone.body":
    "A sticky bar names the section you are in and steps through the rest, a sheet jumps straight to any of them, and the back gesture walks back a section instead of leaving the editor.",
  "changelog.entries.publish-a-persona-knowing-what-is-left.title":
    "Publish a persona knowing what is left",
  "changelog.entries.publish-a-persona-knowing-what-is-left.body":
    "The publish checklist is live as you type, each unfinished thing takes you straight to its field, and a persona can go live before it has any work on it.",
  "changelog.entries.closed-communities-stay-closed.title":
    "Closed communities stay closed",
  "changelog.entries.closed-communities-stay-closed.body":
    "Anyone outside a community that reviews or invites its members now sees a short card with the essentials.",
  "changelog.entries.board-posts-that-breathe.title":
    "Renew a board post, or respond to someone else's",
  "changelog.entries.board-posts-that-breathe.body":
    "Board posts now show how long they have left, who offered to help, and when someone else's post answers yours.",
  "changelog.entries.people-close-by-cards-say-why.title":
    "People close by say why they are close",
  "changelog.entries.people-close-by-cards-say-why.body":
    "Bigger, photo-led cards, each carrying one fact: a vouch, a shared community, an availability or a craft.",
  "changelog.entries.your-now-card-shows-what-your-openness-does.title":
    "Your Now card shows what your openness does",
  "changelog.entries.your-now-card-shows-what-your-openness-does.body":
    "Your boundary note lives here too, plus hello counts per chip and a nudge to swap the quiet ones.",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.title":
    "The installed app opens on your feed, not a blank screen",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.body":
    "Opening the app on a phone no longer leaves a screenful of empty space above your feed until you scroll.",
  "changelog.entries.admins-see-which-address-you-sign-in-with.title":
    "Admins can see which address a member signs in with",
  "changelog.entries.admins-see-which-address-you-sign-in-with.body":
    "The member drawer shows it part-hidden, and revealing it in full is recorded in the audit log under the admin's name.",
  "changelog.entries.sign-in-with-a-different-google-account.title":
    "Sign in with a different Google account",
  "changelog.entries.sign-in-with-a-different-google-account.body":
    "After a refused sign-in, the button opens Google's account picker instead of reusing the same account.",
  "changelog.entries.listing-photos-come-from-your-uploads.title":
    "Listing photos come from your uploads",
  "changelog.entries.listing-photos-come-from-your-uploads.body":
    "Add photos to your business listing by uploading them, so every picture keeps working and gets the same crop and size care.",
  "changelog.entries.accepting-a-connection-request-works-again.title":
    "Accepting a connection request works again",
  "changelog.entries.accepting-a-connection-request-works-again.body":
    "Accepting had failed since 31 Aug and left the request waiting; those requests can be accepted now.",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.title":
    "Read more on a Workshop persona keeps your place",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.body":
    "A long bio now opens below the line you were reading, also on personas with few sections or none.",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.title":
    "Business listing photos flag problems before you submit",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.body":
    "Unsupported file types and files that are too large get flagged on the slot.",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.title":
    "Add a photo of your certificate to a persona",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.body":
    "Credentials and trainings take a diploma photo that opens full size, with a reminder to cover ID numbers.",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.title":
    "The directory stops asking members to request an invite",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.body":
    "Only signed-in members can open the directory, so the join pitch at the bottom is gone.",
  "changelog.entries.list-your-business-from-the-directory-hero.title":
    "List your business from the top of the directory",
  "changelog.entries.list-your-business-from-the-directory-hero.body":
    "The button sits beside the community-verified note, so you no longer scroll past every result to find it.",
  "changelog.entries.reposition-a-photo-you-already-uploaded.title":
    "Reposition a photo you already uploaded",
  "changelog.entries.reposition-a-photo-you-already-uploaded.body":
    "Every photo in Your photos gets a crop button to zoom and move it without uploading it again.",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.title":
    "Edit an event's care and RSVP settings after publishing",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.body":
    "RSVPs can now close when an event starts, and repeating events keep their time when the clocks change.",
  "changelog.entries.calendars-open-in-front-of-dialogs.title":
    "Calendars open in front of dialogs",
  "changelog.entries.calendars-open-in-front-of-dialogs.body":
    "The calendar now opens on top when you pick a date inside an editor, like a persona's training item.",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.title":
    "The personas section shows who sees each side",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.body":
    "Pick a persona to see its page next to who can find it and whether it links back to your name.",
  "changelog.entries.guide-editor-workspace.title":
    "Edit resource guides in a full workspace",
  "changelog.entries.guide-editor-workspace.body":
    "Formatting, live preview, card previews, links to where each guide appears, and drafts kept in your browser.",
  "changelog.entries.create-a-gathering-in-five-short-chapters.title":
    "Create an event in five short chapters with a live preview",
  "changelog.entries.create-a-gathering-in-five-short-chapters.body":
    "Hosts can now add house rules, content notes, themes, RSVP questions and a time when RSVPs close.",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.title":
    "The landing page on a phone drops the bottom bar for visitors",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.body":
    "Signed-out visitors read the pitch full screen, with the footer's links back at the end of the page.",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.title":
    "The top bar on a phone slides away as you scroll",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.body":
    "Scroll down to read with the whole screen, and the bar glides back the moment you scroll up.",
  "changelog.entries.communities-takes-the-members-tab.title":
    "Communities takes the Members tab on a phone",
  "changelog.entries.communities-takes-the-members-tab.body":
    "The bottom bar now opens Communities & Collectives, and the members directory sits under More.",
  "changelog.entries.the-bell-opens-your-recent-notifications.title":
    "The bell opens your recent notifications in place",
  "changelog.entries.the-bell-opens-your-recent-notifications.body":
    "Scroll the newest ones from any page, then open the full list from the button at the bottom.",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.title":
    "Messages on a phone gets its own header",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.body":
    "The top bar steps aside there, and a back arrow beside the QueerPulse wordmark takes you where you were.",
  "changelog.entries.writer-and-poet-personas-show-their-photo.title":
    "Writer and poet personas show their photo",
  "changelog.entries.writer-and-poet-personas-show-their-photo.body":
    "Journalists, editors, translators and academics too: an uploaded photo now sits as a portrait above the name.",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.title":
    "Writing a post has a page of its own",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.body":
    "Room to write, a live preview of the card people will see, and threads that already answer your question shown while you type.",
  "changelog.entries.chat-wallpapers-are-patterns.title":
    "Chat wallpapers are patterns now",
  "changelog.entries.chat-wallpapers-are-patterns.body":
    "Six line-drawn patterns to choose from: doodles, botanical, night sky, confetti, waves and terrazzo, or plain.",
  "changelog.entries.pick-a-wallpaper-for-each-chat.title":
    "Pick a wallpaper for each chat",
  "changelog.entries.pick-a-wallpaper-for-each-chat.body":
    "Six background colours and a soft doodle pattern, set per chat or for all of them at once.",
  "changelog.entries.messages-fills-the-screen.title":
    "Messages fills the screen",
  "changelog.entries.messages-fills-the-screen.body":
    "On a computer the site bar steps aside, and your profile, alerts and the way back sit under the inbox.",
  "changelog.entries.the-landing-page-has-its-own-nav.title":
    "The landing page has its own nav",
  "changelog.entries.the-landing-page-has-its-own-nav.body":
    "Signed out, the top bar drops the menus for links to the sections below, sign in and an invite.",
  "changelog.entries.a-long-bio-folds-until-you-open-it.title":
    "A long bio folds until you open it",
  "changelog.entries.a-long-bio-folds-until-you-open-it.body":
    "Member and persona profiles now show the first few lines, with Read more for the rest.",
  "changelog.entries.housing-explains-itself-before-the-door.title":
    "Housing explains itself before asking you to sign in",
  "changelog.entries.housing-explains-itself-before-the-door.body":
    "Signed out, the homepage housing button now opens what housing here is instead of a sign-in screen.",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.title":
    "Pick the event you actually want to host",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.body":
    "Nine kinds and fifty-six formats replace the old eight, and the format now sets a sensible size and asks its own questions.",
  "changelog.entries.a-gathering-can-run-past-midnight.title":
    "An event can run past midnight",
  "changelog.entries.a-gathering-can-run-past-midnight.body":
    "Say when yours ends, even when that is four in the morning or three days later.",
  "changelog.entries.the-changelog-reads-as-releases.title":
    "The changelog reads as releases",
  "changelog.entries.the-changelog-reads-as-releases.body":
    "Each day is a collapsible release with a version, a headline, highlights and entries grouped by type.",
  "changelog.entries.run-your-gathering-from-its-own-page.title":
    "Run your event from its own page",
  "changelog.entries.run-your-gathering-from-its-own-page.body":
    "A host strip under the RSVP row lets you edit, cancel or delete the event you are standing on.",
  "changelog.entries.a-persona-page-is-one-colour-again.title":
    "Persona pages open on their own colour",
  "changelog.entries.a-persona-page-is-one-colour-again.body":
    "The strip behind the floating navigation now takes the persona's own ground, in light and dark alike.",
  "changelog.entries.link-people-and-places-from-your-bio.title":
    "Link people and places from your bio",
  "changelog.entries.link-people-and-places-from-your-bio.body":
    "Type @, c/, e/ or t/ in your bio to link a member, community, event or forum thread; nobody is notified.",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.title":
    "See what a save will change before you save it",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.body":
    "The settings form lists what Save will write, and a values change says every member must agree again.",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.title":
    "The tag list folds away once you have picked",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.body":
    "Editing shows only the tags you chose, with a button to open all 53 when you want to change them.",
  "changelog.entries.switch-language-from-your-account-menu.title":
    "Switch language from your account menu",
  "changelog.entries.switch-language-from-your-account-menu.body":
    "English and Português sit beside the light and dark switch in your account menu and phone account sheet.",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.title":
    "The theme switch moves into your account menu",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.body":
    "Light and dark sit beside Saved and Settings in your account menu; signed out, it stays in the top bar.",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.title":
    "The account menu drops the maintenance controls",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.body":
    "Populate platform, Flow simulations and the Navigation switch show only for platform admins.",
  "changelog.entries.the-homepage-personas-take-turns.title":
    "The homepage personas take turns",
  "changelog.entries.the-homepage-personas-take-turns.body":
    "The showcase advances every twenty seconds, pauses under your pointer and stops for good once you pick one.",
  "changelog.entries.persona-cards-now-show-the-banner.title":
    "Persona cards now show the banner",
  "changelog.entries.persona-cards-now-show-the-banner.body":
    "Directory cards carry your banner up top, framed as you positioned it; without one the colour wash stays.",
  "changelog.entries.save-profile-stays-off-until-you-change-something.title":
    "Save profile stays off until you change something",
  "changelog.entries.save-profile-stays-off-until-you-change-something.body":
    "The button is dimmed until the draft differs, and while it is untouched the other button reads Go back.",
  "changelog.entries.hear-your-name-before-you-save-it.title":
    "Hear your name before you save it",
  "changelog.entries.hear-your-name-before-you-save-it.body":
    "A hear it button under the pronunciation field plays the voice visitors get, so you can adjust the spelling.",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.title":
    "Every cookie we set now has its real name",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.body":
    "The page lists the four cookies we set, what each does and how long it lasts, and so do your privacy choices.",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.title":
    "A safe space badge has to be earned",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.body":
    "The three-visit bar is checked before a badge is granted; the team can override with a recorded reason.",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.title":
    "Rooms in a vetted group are for its members",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.body":
    "Rooms in a screened housing group are visible only to its members; the group, city and house rules stay open.",
  "changelog.entries.a-viewing-that-tells-you-what-happened.title":
    "A viewing that tells you what happened",
  "changelog.entries.a-viewing-that-tells-you-what-happened.body":
    "Requests, acceptances, alternative times, refusals and cancellations now reach you as in-app notifications.",
  "changelog.entries.the-exact-address-once-you-connect.title":
    "The exact address, once you connect",
  "changelog.entries.the-exact-address-once-you-connect.body":
    "Listers can add a street address seen only by connections and accepted viewers; others see the neighbourhood.",
  "changelog.entries.an-answer-on-your-housing-application.title":
    "An answer on your housing application",
  "changelog.entries.an-answer-on-your-housing-application.body":
    "A notification tells you when a co-op or vetted group decides, and both pages show where your request stands.",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.title":
    "Filter for pets, furnishing and deposit",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.body":
    "Furnished and Pets welcome are filters, and listers can state a deposit that you can cap in your search.",
  "changelog.entries.a-warning-before-your-listing-expires.title":
    "A warning before your listing expires",
  "changelog.entries.a-warning-before-your-listing-expires.body":
    "Your listing warns you a week before its sixty days run out, and the card shows how many days are left.",
  "changelog.entries.landlord-recommendations-say-what-they-are.title":
    "Landlord recommendations say what they are",
  "changelog.entries.landlord-recommendations-say-what-they-are.body":
    "You say you rented from them and when, it is labelled self-attested and unverified, and they can reply.",
  "changelog.entries.counts-and-dates-you-can-trust.title":
    "Counts and dates you can trust",
  "changelog.entries.counts-and-dates-you-can-trust.body":
    "Directory and safe space counts are live, dates are real, and the visa and arriving guides have a review date.",
  "changelog.entries.reporting-without-an-account.title":
    "Report something without an account",
  "changelog.entries.reporting-without-an-account.body":
    "Reporting while signed out used to fail; it now works from the safety pages, a listing, event or profile.",
  "changelog.entries.report-from-where-you-are.title":
    "Report from where you meet it",
  "changelog.entries.report-from-where-you-are.body":
    "Report an event from its page without joining the guest list; opportunities and profiles have Report too.",
  "changelog.entries.a-receipt-when-you-report.title":
    "A receipt the moment you report",
  "changelog.entries.a-receipt-when-you-report.body":
    "A confirmation with the case reference lands in your notifications, so it survives closing the message.",
  "changelog.entries.every-decision-carries-a-reason.title":
    "Every decision comes with its reason",
  "changelog.entries.every-decision-carries-a-reason.body":
    "A moderator writes the reason you get before recording a warning, restriction, suspension, ban or takedown.",
  "changelog.entries.appeal-dates-you-can-hold-us-to.title":
    "Appeal dates you can hold us to",
  "changelog.entries.appeal-dates-you-can-hold-us-to.body":
    "The appeal page shows how long you have to file, and your appeal shows the date we owe you an answer by.",
  "changelog.entries.guides-and-partners-without-signing-in.title":
    "Public pages that actually load when you are signed out",
  "changelog.entries.guides-and-partners-without-signing-in.body":
    "The glossary, partners, volunteering, governance record and legal aid and testing listings load signed out.",
  "changelog.entries.a-code-to-follow-your-concern.title":
    "A code to follow up a concern you raised",
  "changelog.entries.a-code-to-follow-your-concern.body":
    "Raising a concern without an account gives you a code to check if it is waiting, in review or closed.",
  "changelog.entries.the-decision-log-can-grow.title":
    "The decision log can record the next decision",
  "changelog.entries.the-decision-log-can-grow.body":
    "The governance team can write, edit and reorder public record entries in both languages without a release.",
  "changelog.entries.partners-keep-their-own-page.title":
    "Partners can keep their own page accurate",
  "changelog.entries.partners-keep-their-own-page.body":
    "An approved partner gets an editor for phone, address and description; tier and join date stay with the team.",
  "changelog.entries.one-way-to-apply-as-a-partner.title":
    "One way to apply as a partner",
  "changelog.entries.one-way-to-apply-as-a-partner.body":
    "Both the For Organisations page and the form lead to the real application, and the answer arrives in the app.",
  "changelog.entries.the-glossary-reads-in-portuguese.title":
    "The glossary opens in your language",
  "changelog.entries.the-glossary-reads-in-portuguese.body":
    "Category chips open in your language too, until you flip it, and search reads the Portuguese definitions.",
  "changelog.entries.suggest-a-glossary-term.title": "Suggest a missing term",
  "changelog.entries.suggest-a-glossary-term.body":
    "Suggested words reach the editors, who have a console to add the term and finish its Portuguese definition.",
  "changelog.entries.reach-the-team-behind-an-opportunity.title":
    "Reach the team behind a volunteering opportunity",
  "changelog.entries.reach-the-team-behind-an-opportunity.body":
    "Message the team reaches the poster, and organisers who review applicants see the list on their own posting.",
  "changelog.entries.approved-resources-appear-straight-away.title":
    "An approved resource appears in the directory",
  "changelog.entries.approved-resources-appear-straight-away.body":
    "Approving a member's suggestion publishes the listing in the same step, with the details checked first.",
  "changelog.entries.guides-get-reviewed-on-time.title":
    "Guides get reviewed on time",
  "changelog.entries.guides-get-reviewed-on-time.body":
    "A guide stays hidden until an editor confirms it; overdue guides flag the admin queue and ring the curators.",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.title":
    "The trans healthcare guide, in Portuguese",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.body":
    "Clinical pathways and the QTIPOC directory are fully translated, with wait times, costs and legal references.",
  "changelog.entries.forms-instead-of-email-links.title":
    "Forms instead of email links",
  "changelog.entries.forms-instead-of-email-links.body":
    "Suggestions and press questions now go through in-app forms that get a queue and an answer.",
  "changelog.entries.send-a-document-in-a-message.title":
    "You can send a document in a message",
  "changelog.entries.send-a-document-in-a-message.body":
    "Attach a PDF, text file, CSV or spreadsheet up to 20 MB; it arrives as a card with the name, format and size.",
  "changelog.entries.delete-a-message-just-for-you.title":
    "You can delete a message just for you",
  "changelog.entries.delete-a-message-just-for-you.body":
    "Delete for me sits beside delete for everyone; it leaves your view on every device and theirs stays as is.",
  "changelog.entries.mark-a-conversation-unread.title":
    "You can mark a conversation unread",
  "changelog.entries.mark-a-conversation-unread.body":
    "Mark as unread is in the conversation menu, holds on every device and clears when you open the thread again.",
  "changelog.entries.new-messages-reach-you-wherever-you-are.title":
    "New messages reach you wherever you are",
  "changelog.entries.new-messages-reach-you-wherever-you-are.body":
    "Your inbox and unread badge update the moment a message lands in any conversation, closed ones included.",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.title":
    "An enquiry reply no longer fails in silence",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.body":
    "Replying to a housing enquiry needs a connection; the thread says so and offers the request right there.",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.title":
    "Notifications you can clear, that open the thing they name",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.body":
    "Rows clear for good on every device, open the post or message they name, and the top count matches the bell.",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.title":
    "Turning off your photo now holds everywhere",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.body":
    "Show your photo runs one check in messages, events, connections, membership cards and your public page.",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.title":
    "Someone you blocked can no longer vouch for you",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.body":
    "Blocking refuses their vouch and hides an existing one from your profile and count; unblocking restores it.",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.title":
    "A hidden vouch list no longer reads as no vouches at all",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.body":
    "With a private voucher list, your profile header states the real number and says the names are private.",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.title":
    "A private profile now says so instead of looking abandoned",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.body":
    "A private or connections-only profile carries a note saying it was the member's choice and what would change.",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.title":
    "Hiding yourself now holds on the People like you row",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.body":
    "It applies blocks, hiding from one person, Hide me for 24 hours and moderator removals like every other list.",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.title":
    "Renaming your username no longer breaks every link to you",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.body":
    "Old links to your username forward to your new address and say so, on your profile and your public page.",
  "changelog.entries.you-can-search-the-member-directory-by-name.title":
    "You can search the member directory by name",
  "changelog.entries.you-can-search-the-member-directory-by-name.body":
    "A search box matches part of a name and works alongside the filters you already had.",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.title":
    "The persona directory now searches all of it at once",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.body":
    "Search runs on the server across every persona, so it sees past the two thousandth one in a single request.",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.title":
    "A co-owned persona opens the right persona",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.body":
    "Each persona has one address on phone and computer, so a link from a co-owner's profile opens the right one.",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.title":
    "No more persona share links and QR codes that lead nowhere",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.body":
    "Share, QR code, contact card and View use the real persona address, or show unavailable and say what to do.",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.title":
    "Co-owners are offered Leave instead of a Delete that fails",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.body":
    "Only the creator can Delete, so co-owners get Leave there; the creator's warning counts people correctly.",
  "changelog.entries.the-personas-you-follow-now-have-a-home.title":
    "The personas you follow now have a home",
  "changelog.entries.the-personas-you-follow-now-have-a-home.body":
    "A You follow tab lists everyone you follow, with unfollow on each row, and says when they publish new work.",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.title":
    "Badges and levels now read in your language",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.body":
    "Badge names, what each takes, the category filters and the seven level names follow your chosen language.",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.title":
    "A membership card check shows a real role name",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.body":
    "Scanning a co-owner's card at a door shows the role name; an unfamiliar role falls back to something readable.",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.title":
    "Invite-only communities can finally let people in",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.body":
    "Someone you invite to a private or invite-only community can see it and walk in; you can withdraw the invite.",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.title":
    "Your invitations wait for you in one place",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.body":
    "A page lists each community that asked you in, who invited you, and open or decline; declining tells nobody.",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.title":
    "An archived community stays readable to the people who built it",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.body":
    "Everyone who was a member keeps reading every post and resource, and nobody can post, reply, react or join.",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.title":
    "Leaving a community you run now points you somewhere",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.body":
    "A community cannot be left without a successor, so you now get that said plainly and a route to the handover.",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.title":
    "The communities home tab shows your real week",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.body":
    "The overview reads from your actual communities: what was posted, what is coming up and what awaits you.",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.title":
    "You can see a community's events before you join",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.body":
    "Open events show from outside; what the community keeps for members stays private, and the page says so.",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.title":
    "Communities can set a mark and a welcome note",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.body":
    "A small square mark beside the community's name and a welcome note for each arrival; both are optional.",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.title":
    "A post taken down now comes with a reason",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.body":
    "Moderators can give a reason and cite the house rule; it reaches you and goes into the community's record.",
  "changelog.entries.you-can-take-back-a-request-to-join.title":
    "You can take back a request to join",
  "changelog.entries.you-can-take-back-a-request-to-join.body":
    "The Requested button withdraws your request at no cost, and you can ask again straight away.",
  "changelog.entries.finding-the-busiest-communities-is-instant.title":
    "Finding the busiest communities is instant",
  "changelog.entries.finding-the-busiest-communities-is-instant.body":
    "Sorting Discover by most active happens on our side, so the first results arrive in one go.",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.title":
    "An outage no longer looks like an empty page",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.body":
    "Failed loads now say so and offer Try again; the empty message appears only when there is truly nothing.",
  "changelog.entries.onboarding-never-guesses-your-visibility.title":
    "Onboarding never guesses your visibility",
  "changelog.entries.onboarding-never-guesses-your-visibility.body":
    "The intentions step says when your saved choices did not load and offers a retry; it never writes a guess.",
  "changelog.entries.reporting-a-person-says-what-actually-happens.title":
    "Reporting a person says what actually happens",
  "changelog.entries.reporting-a-person-says-what-actually-happens.body":
    "Its confirmation describes what a moderator will do; the old text was written for flagging a safe-space badge.",
  "changelog.entries.mod-tools-bans-read-in-words-again.title":
    "Mod tools bans read in words again",
  "changelog.entries.mod-tools-bans-read-in-words-again.body":
    "Ban length, the rule citation and the edit-ban editor show in English and Portuguese under Mod tools.",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.title":
    "Losing signal no longer clears what you were typing",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.body":
    "The page stays put with a small bar saying the connection dropped; the offline screen only shows on opening.",
  "changelog.entries.back-button-leaves-an-editor-cleanly.title":
    "Back leaves an editor in one press",
  "changelog.entries.back-button-leaves-an-editor-cleanly.body":
    "Pages that warn about unsaved edits left a hidden step in your history; it is cleaned up however you leave.",
  "changelog.entries.signed-out-tab-bar-is-whole-again.title":
    "The signed-out tab bar is whole again",
  "changelog.entries.signed-out-tab-bar-is-whole-again.body":
    "Without an account, the phone tab bar offers the resource library, the safe-spaces guide and About.",
  "changelog.entries.installing-the-app-takes-one-tap-again.title":
    "Installing the app takes one tap again",
  "changelog.entries.installing-the-app-takes-one-tap-again.body":
    "Install page, dialog and app share the browser's one install offer, so one tap replaces the instructions.",
  "changelog.entries.notification-taps-land-on-the-right-screen.title":
    "Tapping a notification lands on the right screen",
  "changelog.entries.notification-taps-land-on-the-right-screen.body":
    "In the installed app, a message notification finishes opening the conversation before anything interrupts.",
  "changelog.entries.the-installed-app-keeps-itself-current.title":
    "The installed app keeps itself current",
  "changelog.entries.the-installed-app-keeps-itself-current.body":
    "An app left open checks for a new version about once an hour and offers the usual update pill.",
  "changelog.entries.pausing-your-account-now-pauses-it.title":
    "Pausing your account now actually pauses it",
  "changelog.entries.pausing-your-account-now-pauses-it.body":
    "Your profile comes down, you stop being messageable and your session ends; then the confirmation shows.",
  "changelog.entries.pause-and-delete-live-in-one-place.title":
    "Pausing and deleting live in one place",
  "changelog.entries.pause-and-delete-live-in-one-place.body":
    "One page explains what pausing and deleting each do, and every other screen takes you there.",
  "changelog.entries.content-settings-actually-filter-your-feed.title":
    "The content settings on Interests work now",
  "changelog.entries.content-settings-actually-filter-your-feed.body":
    "Turning off dating, mental health, or sexuality and identity hides those communities from your feed only.",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.title":
    "You can stop being suggested to people you have not met",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.body":
    "Under Visibility, leave other people's suggestion strip; you still see suggestions and stay in the directory.",
  "changelog.entries.the-activity-switch-is-one-switch.title":
    "The activity switch is the same switch in both places",
  "changelog.entries.the-activity-switch-is-one-switch.body":
    "Change it in Settings or on your profile and it holds in both, and each says how you currently read.",
  "changelog.entries.answer-a-connection-request-where-you-read-it.title":
    "You can answer a connection request where you read it",
  "changelog.entries.answer-a-connection-request-where-you-read-it.body":
    "The profile offers accept, the notification adds decline, and what you typed follows into the conversation.",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.title":
    "An event can tell you when it is down to the last few spots",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.body":
    "Opt in for events you saved or said maybe to: one notification when spots run low, none if seats free up.",
  "changelog.entries.blocked-and-muted-in-one-place.title":
    "Blocked and muted people are in one list",
  "changelog.entries.blocked-and-muted-in-one-place.body":
    "The pane lists everyone you blocked and everyone you muted, with the date and a one-tap undo.",
  "changelog.entries.your-join-request-shows-its-deadline.title":
    "Your join request shows its deadline, and a lapsed invite is not the end",
  "changelog.entries.your-join-request-shows-its-deadline.body":
    "Seven days start when you are told; the status page shows the deadline and can revive a lapsed invite.",
  "changelog.entries.losing-your-google-account-is-no-longer-final.title":
    "Losing your Google account no longer means losing your membership",
  "changelog.entries.losing-your-google-account-is-no-longer-final.body":
    "An admin can reconnect your membership to a new Google account that has proved it controls your address.",
  "changelog.entries.vouching-has-a-front-door.title":
    "Vouching for someone has a way in",
  "changelog.entries.vouching-has-a-front-door.body":
    "The vouching page sits in your account menu and beside your connections; getting started links to it too.",
  "changelog.entries.recognition-counts-people-not-volume.title":
    "Recognition counts people rather than volume",
  "changelog.entries.recognition-counts-people-not-volume.body":
    "Points come only from things another person was part of; badges you earn alone are still yours and shown.",

  "changelog.entries.declining-a-connection-request-now-holds.title":
    "Declining a connection request now holds",
  "changelog.entries.declining-a-connection-request-now-holds.body":
    "A repeat request has to wait, the wait grows each time you decline that person, and enough refusals end it.",

  "changelog.entries.you-can-report-a-whole-community.title":
    "You can report a whole community",
  "changelog.entries.you-can-report-a-whole-community.body":
    "From its own page, with reasons like outing, doxxing, harassment, hate speech and discrimination.",

  "changelog.entries.housing-reports-can-reach-the-urgent-queue.title":
    "Housing reports can reach the urgent queue",
  "changelog.entries.housing-reports-can-reach-the-urgent-queue.body":
    "Housing reports offer outing and doxxing as reasons, and an urgent report is never blocked by the weekly cap.",

  "changelog.entries.hiding-a-housing-profile-now-hides-it.title":
    "Hiding a housing profile now hides it",
  "changelog.entries.hiding-a-housing-profile-now-hides-it.body":
    "A flatmate profile or landlord a moderator hides or removes disappears from browse, search and direct links.",

  "changelog.entries.you-choose-whether-a-report-is-anonymous.title":
    "You choose whether a report is anonymous",
  "changelog.entries.you-choose-whether-a-report-is-anonymous.body":
    "Anonymity is your choice, with what each option costs you spelled out; the email field is only an email field.",

  "changelog.entries.barring-someone-forever-needs-two-people.title":
    "Barring someone forever needs two people",
  "changelog.entries.barring-someone-forever-needs-two-people.body":
    "Removal still happens at once and bars them for thirty days; a permanent bar waits for a second owner or mod.",

  "changelog.entries.a-community-can-read-its-own-history.title":
    "A community can read its own history",
  "changelog.entries.a-community-can-read-its-own-history.body":
    "Owners and moderators read the record in Mod tools: removals, role changes, freezes and privacy switches.",

  "changelog.entries.we-now-publish-government-data-requests.title":
    "We now publish government and legal data requests",
  "changelog.entries.we-now-publish-government-data-requests.body":
    "The transparency report has a section for legal demands: how many we received, what they asked, what we did.",

  "changelog.entries.dark-mode-gives-feedback-again.title":
    "Dark mode gives feedback again",
  "changelog.entries.dark-mode-gives-feedback-again.body":
    "Hover and keyboard highlights were nearly invisible on 69 surfaces; fixed, with menu selection and shimmer.",

  "changelog.entries.persona-pages-had-text-you-could-barely-read.title":
    "Persona pages had text you could barely read",
  "changelog.entries.persona-pages-had-text-you-could-barely-read.body":
    "Thirteen skins had quiet text, dates and helper lines too faint; each now clears the 4.5 to 1 contrast floor.",

  "changelog.entries.things-that-were-meant-to-move-now-move.title":
    "Things that were meant to move now move",
  "changelog.entries.things-that-were-meant-to-move-now-move.body":
    "Eleven animations did nothing: dropdowns and date pickers snapped open and persona switches cut; fixed.",

  "changelog.entries.your-identity-details-now-reach-only-real-matches.title":
    "Your identity details now reach only real matches",
  "changelog.entries.your-identity-details-now-reach-only-real-matches.body":
    "Gender identity and safe-space needs on a flatmate profile reach someone only after you both liked each other.",

  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.title":
    "Review queues no longer hide people who are waiting",
  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.body":
    "The queues silently stopped at the first 200 requests; they now page through all and show the total waiting.",

  "changelog.entries.press-kit-photos-can-be-uploaded-again.title":
    "Press kit photos can be uploaded",
  "changelog.entries.press-kit-photos-can-be-uploaded-again.body":
    "A press contact photo could only be a link; you can upload one now, and links are limited to hosts we serve.",

  "changelog.entries.a-mistyped-address-says-not-found.title":
    "A mistyped address says not found",
  "changelog.entries.a-mistyped-address-says-not-found.body":
    "A damaged identifier in a link answered with a server error; around twenty addresses now say not found.",

  "changelog.entries.menu-resizes-smoothly.title":
    "The main menu changes size smoothly between sections",
  "changelog.entries.menu-resizes-smoothly.body":
    "The open panel eases between heights as you move across top-menu sections; reduced motion keeps it instant.",
  "changelog.entries.nearby-places-full-cards.title":
    "Places within a short walk now show their full card",
  "changelog.entries.nearby-places-full-cards.body":
    "The suggestions use the full local directory card, with photo, safer-space badge, rating and walking distance.",
  "changelog.entries.map-pin-opens-place.title":
    "Tapping a place on the map now opens it",
  "changelog.entries.map-pin-opens-place.body":
    "Tapping a pin drops the area filter and gives the whole side panel to that place, with the map easing in.",
  "changelog.entries.review-line-breaks.title":
    "Reviews keep your paragraphs, and fold up when they run long",
  "changelog.entries.review-line-breaks.body":
    "Paragraph breaks stay exactly as you typed them, and long reviews fold to their first lines behind Read more.",
  "changelog.entries.directory-filters-in-one-row.title":
    "The directory filter bar is now one tidy row",
  "changelog.entries.directory-filters-in-one-row.body":
    "The bar parks below the nav and stays readable; place types moved into Refine, which counts your filters.",
  "changelog.entries.volunteer-applicants-community-organisers.title":
    "Communities can review their own volunteer applicants",
  "changelog.entries.volunteer-applicants-community-organisers.body":
    "Owners, co-owners and moderators of the opportunity's community can read applications and accept or decline.",
  "changelog.entries.invites-go-out-by-hand.title":
    "Approving a join request now says plainly what happens next",
  "changelog.entries.invites-go-out-by-hand.body":
    "It promised an email QueerPulse never sends; now it says invites go out by hand and shows the link to copy.",
  "changelog.entries.sessions-page-links-reach-a-person.title":
    "Your active sessions can now reach a person",
  "changelog.entries.sessions-page-links-reach-a-person.body":
    "The two links open the Account section of Help and the contact form with its topic set to account access.",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.title":
    "Mod tools sections arrive instead of snapping into place",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.body":
    "Switching between Overview, Requests, Reports and the rest fades and rises in; reduced motion stays instant.",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.title":
    "Managing a community's members reads as a list of people again",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.body":
    "Make a mod, hand over co-ownership or remove a person from one menu button at the end of the row.",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.title":
    "Studio and Cinema speak Portuguese in more places",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.body":
    "Buttons, headings, tabs and empty states follow your language; the work itself stays as its author wrote it.",
  "changelog.entries.post-a-room-in-a-housing-group.title":
    "Share a room inside a housing group",
  "changelog.entries.post-a-room-in-a-housing-group.body":
    "Post a room into a vetted housing group with the rent and access details it asks for; a moderator reads first.",
  "changelog.entries.the-housing-board-is-open.title":
    "The housing board is open",
  "changelog.entries.the-housing-board-is-open.body":
    "Member rooms and homes reach the board after a moderator's review; your listing shows the decision and reason.",
  "changelog.entries.gatherings-say-where-and-what-they-cost.title":
    "Events say where they are and what they cost",
  "changelog.entries.gatherings-say-where-and-what-they-cost.body":
    "Address, directions, neighbourhood and access details are kept and shown; the exact address goes to guests.",
  "changelog.entries.hosts-run-their-own-door.title":
    "Hosts run their own door",
  "changelog.entries.hosts-run-their-own-door.body":
    "Message those coming, check people in at the door, see guests' access needs, and bar someone from one event.",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.title":
    "The safe-space badge means what the page says",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.body":
    "Three members with no stake in a place must visit before the badge, and every decision has a written reason.",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.title":
    "Is it open, and can I get in?",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.body":
    "It shows whether a place is open now, filters by the access you need, and sorts by nearest with walking time.",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.title":
    "A venue is asked before it hosts you",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.body":
    "Naming a business as venue asks its owner to confirm or remove it; until then the event is off its page.",
  "changelog.entries.arriving-points-at-real-things.title":
    "Arriving in Lisbon points at real things",
  "changelog.entries.arriving-points-at-real-things.body":
    "The newcomer page shows real upcoming events, real places and communities, and a two-week checklist.",
  "changelog.entries.what-you-send-in-now-gets-an-answer.title":
    "What you send in now gets an answer",
  "changelog.entries.what-you-send-in-now-gets-an-answer.body":
    "A proposed reading group becomes your community; rooms, landlord tips and introductions get a reasoned answer.",
  "changelog.entries.the-magazine-has-pictures.title":
    "The magazine has pictures",
  "changelog.entries.the-magazine-has-pictures.body":
    "Editors upload lead art and place photos in a story; it runs on the article, the front page and every card.",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.title":
    "An older piece tells you where it stands",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.body":
    "Marked under review, archived or replaced, a piece stays readable with a dated note; it can run in Portuguese.",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.title":
    "Corrections and content notes now reach you",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.body":
    "Corrections appear on the article, dated and in order; content notes sit above the body and can be dismissed.",
  "changelog.entries.the-magazine-front-page-is-editors-work.title":
    "The magazine front page is the editors' work again",
  "changelog.entries.the-magazine-front-page-is-editors-work.body":
    "It opens on the lead story and follows the issue's running order in sections; the masthead names the issue.",
  "changelog.entries.search-the-whole-magazine-archive.title":
    "Search everything the magazine has published",
  "changelog.entries.search-the-whole-magazine-archive.body":
    "Search by headline, standfirst, body and tag, ranked by relevance; article tags are links you can follow.",
  "changelog.entries.a-byline-is-a-person-now.title":
    "A magazine byline is a real person",
  "changelog.entries.a-byline-is-a-person-now.body":
    "Writers get an editable author profile, bylines link to member profiles, and their pieces are credited there.",
  "changelog.entries.your-story-submission-gets-an-answer.title":
    "Your story submission gets a real answer",
  "changelog.entries.your-story-submission-gets-an-answer.body":
    "Editors accept, decline or commission a submission and write you a note; the outcome reaches your tracker.",
  "changelog.entries.every-guide-says-when-it-was-last-checked.title":
    "Every guide says when it was last checked",
  "changelog.entries.every-guide-says-when-it-was-last-checked.body":
    "Every guide carries a review date the team tracks; a new index lists them all, seventeen of which had no link.",
  "changelog.entries.the-reading-group-directory-is-real.title":
    "The reading group directory is real",
  "changelog.entries.the-reading-group-directory-is-real.body":
    "An approved proposal becomes a group you can find, open and ask to join, hosted by whoever proposed it.",
  "changelog.entries.in-this-issue-replaces-the-members-digest.title":
    "“In this issue” replaces the members' digest",
  "changelog.entries.in-this-issue-replaces-the-members-digest.body":
    'The digest lives as an "In this issue" panel on every issue page, plus one notification when an issue ships.',
  "changelog.entries.the-press-kit-carries-real-brand-assets.title":
    "The press kit carries real brand assets",
  "changelog.entries.the-press-kit-carries-real-brand-assets.body":
    "The mark in vector and high resolution, a monochrome version, the app icon, and a colour and type reference.",
  "changelog.entries.cinema-and-culture-say-what-they-are.title":
    "Cinema and Culture stopped advertising what does not exist",
  "changelog.entries.cinema-and-culture-say-what-they-are.body":
    "Cinema and Culture say plainly they are not open yet, and the magazine asks logged-out visitors to sign in.",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.title":
    "An issue stays under wraps until it ships",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.body":
    "An unpublished issue's number, title, theme and cover are held back from readers; the desk sees everything.",

  "changelog.entries.the-directory-stopped-going-blank.title":
    "The local directory stopped going blank",
  "changelog.entries.the-directory-stopped-going-blank.body":
    "The directory and the list-your-business form could load empty; the category names now stand on their own.",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.title":
    "Hidden notification previews now work on iPhone",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.body":
    "Hiding previews travels with your account, notifications leave us stripped, and it is on by default.",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.title":
    "Leaving no longer deletes other people’s events",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.body":
    "Erasing an account deleted its events; a future one now passes to a co-host or is cancelled with notice.",
  "changelog.entries.a-new-device-signing-in-tells-you.title":
    "You hear about it when a new device signs in",
  "changelog.entries.a-new-device-signing-in-tells-you.body":
    "An unseen device signing in sends a notification with the device and time; your sessions list names each one.",
  "changelog.entries.nothing-promises-you-an-email-any-more.title":
    "Nothing promises you an email any more",
  "changelog.entries.nothing-promises-you-an-email-any-more.body":
    "Waitlist, listings, Culture pieces and grant applications now say the answer arrives in your notifications.",
  "changelog.entries.the-status-page-works-without-an-account.title":
    "The status page works without an account",
  "changelog.entries.the-status-page-works-without-an-account.body":
    "The page shows real service health and any incidents we have written up.",
  "changelog.entries.data-requests-get-a-real-answer.title":
    "Data requests get a real answer",
  "changelog.entries.data-requests-get-a-real-answer.body":
    "Requests queue by legal deadline; the decision reaches you as a notification with your reference number.",
  "changelog.entries.we-ask-again-when-the-rules-change.title":
    "We ask again when the Terms or Guidelines change",
  "changelog.entries.we-ask-again-when-the-rules-change.body":
    "After a material change you are asked to read what changed and agree again, and we keep a dated record of it.",
  "changelog.entries.iphone-notifications-explain-the-install-step.title":
    "iPhone notifications explain the install step",
  "changelog.entries.iphone-notifications-explain-the-install-step.body":
    "The setting tells you to add QueerPulse to your Home Screen first and links straight to that step.",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.title":
    "A heads-up before your account is deleted",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.body":
    "One notification arrives three days before deletion becomes permanent, and cancelling is still a single step.",
  "changelog.entries.moderators-see-the-positions-at-the-queue.title":
    "Moderators see the positions at the queue",
  "changelog.entries.moderators-see-the-positions-at-the-queue.body":
    "Both report queues open with the three rules that matter most, like never asking anyone to prove gender.",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.title":
    "Where we stand: trans lives, Palestine, and the rest of it",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.body":
    "The About page names intersectionality, trans self-identification, the genocide in Gaza and three commitments.",
  "changelog.entries.directory-cards-show-who-runs-the-place.title":
    "The person who runs a place now shows their face on its card",
  "changelog.entries.directory-cards-show-who-runs-the-place.body":
    "The circle by the owner's name holds their profile photo or initial; an anonymous listing shows neither.",
  "changelog.entries.members-can-put-something-to-a-vote.title":
    "You can put something to a vote",
  "changelog.entries.members-can-put-something-to-a-vote.body":
    "File a motion, gather ten signatures including your own, and the team sets the voting window.",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.title":
    "A governance vote now needs enough people to count",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.body":
    "A result counts only past a quorum of a tenth of active members or ten people, and proposals show turnout.",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.title":
    "Anyone in a community can flag an owner who has gone quiet",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.body":
    "Report an absent owner once a day; if an owner erases their account, a co-owner or moderator takes over.",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.title":
    "The Constitution links through to the Code of Conduct",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.body":
    "Read the Code of Conduct now opens it; Download PDF and See the Assembly went nowhere, so they are gone.",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.title":
    "Your devices list stops collecting old sign-ins",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.body":
    "Signing in replaces this browser's old session, expired sessions drop off, and one button signs out the rest.",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.title":
    "Each device says when you signed in and roughly when you were last there",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.body":
    "Signed in shows the real sign-in time on that device, plus a rough last activity line when it has been back.",
  "changelog.entries.profile-sections-share-one-left-edge.title":
    "Every section of your profile lines up down one edge",
  "changelog.entries.profile-sections-share-one-left-edge.body":
    'The sections share one left edge with "Places you run", so the column reads straight, on a phone too.',
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.title":
    "My communities waits for your list instead of saying you have none",
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.body":
    "A skeleton holds until your memberships load, and the line under the heading waits for the real number.",
  "changelog.entries.say-what-you-do-on-your-profile.title":
    "You can say what you do on your profile, and be found for it",
  "changelog.entries.say-what-you-do-on-your-profile.body":
    'Pick your field and roles in the profile editor; they show under "Works in" and feed the directory filters.',
  "changelog.entries.admin-account-menu-is-real.title":
    "The admin sidebar's account button actually does something now",
  "changelog.entries.admin-account-menu-is-real.body":
    "The button names the account you are signed in as and opens profile, settings, sessions, access and sign out.",
  "changelog.entries.admin-sidebar-grouped-sections.title":
    "The admin sidebar is grouped into sections you can collapse",
  "changelog.entries.admin-sidebar-grouped-sections.body":
    "32 links sit in eight labelled sections; the rail keeps what you left open and closed headings show counts.",
  "changelog.entries.since-friday-panel-removed.title":
    "The magazine desk's Since Friday panel is gone",
  "changelog.entries.since-friday-panel-removed.body":
    "The activity feed reads the same record and every piece keeps its History tab, so the left rail is shorter.",
  "changelog.entries.writer-desk-header-says-whats-due.title":
    "The writer's desk header now says what's due",
  "changelog.entries.writer-desk-header-says-whats-due.body":
    "The header names the page, counts open assignments and the nearest due date, or says your desk is clear.",
  "changelog.entries.editors-can-write-their-own-pieces.title":
    "Magazine editors can write a piece themselves, not only commission one",
  "changelog.entries.editors-can-write-their-own-pieces.body":
    "Write sits beside Commission, skips the brief form, creates the piece with you as writer and opens the editor.",
  "changelog.entries.editor-pages-start-at-the-top.title":
    "The magazine editor's pages no longer start with a band of empty cream",
  "changelog.entries.editor-pages-start-at-the-top.body":
    "Every editor screen reserved space for a navigation bar it never shows; that space is released.",
  "changelog.entries.issue-publish-date-optional.title":
    "A magazine issue no longer needs a date to exist",
  "changelog.entries.issue-publish-date-optional.body":
    "Number, title and theme are enough; the date lives in a Publish date card you can set or clear later.",
  "changelog.entries.cohost-invite-form-reads-properly.title":
    "Inviting a co-host reads properly now",
  "changelog.entries.cohost-invite-form-reads-properly.body":
    "The terms step reads in full in both languages, with the invitee's photo and pronouns and a line on each role.",
  "changelog.entries.desk-activity-reads-in-plain-language.title":
    "Magazine desk activity now reads in plain language",
  "changelog.entries.desk-activity-reads-in-plain-language.body":
    "Activity and a piece's History read as sentences: who did it, what, and when; automatic steps read as System.",
  "changelog.entries.mod-tools-became-a-console.title":
    "Mod tools is now a console with a section rail",
  "changelog.entries.mod-tools-became-a-console.body":
    "It opens on what awaits you, with a rail for Requests, Reports, Members, Invites, Member card and Danger zone.",
  "changelog.entries.share-card-shows-your-own-gathering.title":
    "An event's share card now shows that event",
  "changelog.entries.share-card-shows-your-own-gathering.body":
    "The card shows the event you manage, with title, date, venue and cover photo; Copy gives its public link.",
  "changelog.entries.place-page-reads-in-one-piece.title":
    "A place's page now reads as one thing",
  "changelog.entries.place-page-reads-in-one-piece.body":
    'Hours sit in one card, the week in two columns, live status by the heading; "Where it is" is one card too.',
  "changelog.entries.place-pages-open-all-at-once.title":
    "A place's page now opens with its photos already there",
  "changelog.entries.place-pages-open-all-at-once.body":
    "A short loading screen names the step it is on, and the page arrives with the photos already in place.",
  "changelog.entries.browse-every-tag-by-category.title":
    "Browse every tag by category instead of guessing the word",
  "changelog.entries.browse-every-tag-by-category.body":
    'A "Browse all" button opens the full list by category; tap a tag to add or remove it, or search across all.',
  "changelog.entries.backspace-keeps-your-tags.title":
    "Backspace no longer eats the tags you already picked",
  "changelog.entries.backspace-keeps-your-tags.body":
    "Holding backspace in a tag field clears only the text you are typing; tags come off with the x on the tag.",
  "changelog.entries.map-loader-stays-in-its-panel.title":
    "The directory map now loads inside its own panel",
  "changelog.entries.map-loader-stays-in-its-panel.body":
    "Switching to Map covered the window with a loader; now it fills the map's panel and the page stays put.",
  "changelog.entries.plum-headers-reach-the-top.title":
    "Plum page headers now run all the way to the top",
  "changelog.entries.plum-headers-reach-the-top.body":
    "On Safe spaces, Culture, Jobs and Housing a cream strip stayed behind the floating nav; the plum now fills it.",
  "changelog.entries.footer-closes-the-page.title":
    "Short pages now end at the bottom of the window",
  "changelog.entries.footer-closes-the-page.body":
    "Every page reaches the bottom of the window, so the footer sits low even on your membership cards page.",
  "changelog.entries.tab-title-follows-the-page.title":
    "The browser tab names the page you are on",
  "changelog.entries.tab-title-follows-the-page.body":
    "Pages with their own name set the tab title; every other page shows the plain QueerPulse name as you arrive.",
  "changelog.entries.magazine-issues-run-the-desk.title":
    "Magazine issues now run the desk",
  "changelog.entries.magazine-issues-run-the-desk.body":
    '"New issue" and a switcher arrive; pieces wait in Unassigned until filed, and shipping an issue files them.',
  "changelog.entries.local-map-reads-clearly.title":
    "The local map reads clearly again",
  "changelog.entries.local-map-reads-clearly.body":
    "Streets get a warm scale and an edge, names cut cleanly from the background, and each parish is named once.",
  "changelog.entries.reviews-sort-on-quiet-listings.title":
    "Sorting and filtering reviews now works on quieter listings",
  "changelog.entries.reviews-sort-on-quiet-listings.body":
    "From the second review, sort by newest, oldest, helpful or rating, or keep only those with a photo or answer.",
  "changelog.entries.map-narrows-to-the-area-you-pick.title":
    "Picking an area on the map clears the rest",
  "changelog.entries.map-narrows-to-the-area-you-pick.body":
    "Choosing a parish leaves only that area's pins; click the highlighted area again to bring everything back.",
  "changelog.entries.pages-open-at-the-top.title":
    "Changing pages lands you at the top straight away",
  "changelog.entries.pages-open-at-the-top.body":
    "Browser back still returns you to where you left off, and tapping your current tab still glides up.",
  "changelog.entries.queer-owned-says-queer-owned.title":
    "Queer-owned places say so on their card",
  "changelog.entries.queer-owned-says-queer-owned.body":
    "The badge has three honest steps: verified queer-owned, queer-owned or LGBTQ+ friendly, plus the jade shield.",
  "changelog.entries.review-appears-immediately.title":
    "Your review shows up the moment you post it",
  "changelog.entries.review-appears-immediately.body":
    "The rating counts it at once, and persona pages, housing groups and the roadmap update straight away too.",
  "changelog.entries.star-pickers-follow-your-cursor.title":
    "Star pickers now follow your cursor properly",
  "changelog.entries.star-pickers-follow-your-cursor.body":
    "Stars sit shoulder to shoulder, so anywhere in the row lights the rating you point at and the coral pours in.",
  "changelog.entries.review-stars-hint.title":
    "Reviews now tell you why the post button is greyed out",
  "changelog.entries.review-stars-hint.body":
    "You could write a whole review and find the button dead; now a line beside it asks for stars as you write.",
  "changelog.entries.filters-keep-your-place.title":
    "Filtering a page no longer throws you back to the top",
  "changelog.entries.filters-keep-your-place.body":
    "Ticking a filter, typing a search or switching the directory between map and list keeps you where you were.",
  "changelog.entries.directory-card-cover-photo.title":
    "Your listing's photo now shows up in the directory",
  "changelog.entries.directory-card-cover-photo.body":
    "Cards show the wide photo framed the way you cropped it, and the photos step says which one is your cover.",
  "changelog.entries.persona-banner-reposition.title":
    "Put your persona banner exactly where you want it",
  "changelog.entries.persona-banner-reposition.body":
    'Hover your banner, take "Reposition" and drag the image until the right part is in frame; arrows work too.',

  "changelog.entries.listing-owner-photo.title":
    "The face behind a listing actually shows up",
  "changelog.entries.listing-owner-photo.body":
    'The "Who runs it" card and photos by reviews and questions now load; a hidden photo still shows initials.',
  "changelog.entries.persona-savebar-compact.title":
    "More room to type when editing a persona on a phone",
  "changelog.entries.persona-savebar-compact.body":
    "The unsaved-changes bar shows one line with how many changes are waiting; tap it open for the full list.",
  "changelog.entries.sharper-photos.title":
    "Photos that stay sharp on every screen",
  "changelog.entries.sharper-photos.body":
    "Large uploads shrink in careful stages and save in a newer format, so a banner or profile photo stays sharp.",
  "changelog.entries.listing-pages-rebuild.title":
    "Business pages, rebuilt around what you came to find out",
  "changelog.entries.listing-pages-rebuild.body":
    "It opens with hours, location and ease of access; ask a question in public or mark a review helpful.",
  "changelog.entries.listing-owner-control.title":
    "More control if you run a place",
  "changelog.entries.listing-owner-control.body":
    "Corrections go live as you save; the editor has a preview, holiday hours, closed or moved notices and a pause.",
  "changelog.entries.persona-banner-framing.title":
    "Persona banners, framed the way you framed them",
  "changelog.entries.persona-banner-framing.body":
    "Banners reframe at 3:1, the shape they paint at, so the page keeps what you centred, and upload sharper.",
  "changelog.entries.card-check-page-rebuild.title":
    "The card check page now shows the member\u2019s photo",
  "changelog.entries.card-check-page-rebuild.body":
    "A check returns the card itself: name, pronouns, community, role, number and photo; a failed card says why.",
  "changelog.entries.persona-rights-footer-once.title":
    "One copyright notice per persona page",
  "changelog.entries.persona-rights-footer-once.body":
    "The notice appears once at the end, for all the persona's work; a single poem or artwork still shows its own.",
  "changelog.entries.community-card-live-preview.title":
    "See your community's card while you edit it",
  "changelog.entries.community-card-live-preview.body":
    "The edit dialog draws your card beside the form as you type, so you see a cover crop or short tagline first.",

  "changelog.entries.card-co-owner-role.title":
    "Membership cards name co-owners correctly",
  "changelog.entries.card-co-owner-role.body":
    "Co-owner prints on the card, the holders panel and the scan page, and promoting someone updates it at once.",

  "changelog.entries.profile-community-cards.title":
    "Your communities look the same on your profile as on the communities page",
  "changelog.entries.profile-community-cards.body":
    "They use the communities page card: cover, faces, description, tags, this week's activity and your role badge.",

  "changelog.entries.profile-places-directory-cards.title":
    "Your places look the same on your profile as in the directory",
  "changelog.entries.profile-places-directory-cards.body":
    "They use the local directory card: cover photo, badges, category, tags and today's hours.",

  "changelog.entries.community-co-owners.title":
    "Owners can share a community with a co-owner",
  "changelog.entries.community-co-owners.body":
    "In Mod tools, make any member a co-owner to share requests, moderation and settings; take it back any time.",

  "changelog.entries.card-art-counted-as-in-use.title":
    "Members card artwork now counts as an image in use",
  "changelog.entries.card-art-counted-as-in-use.body":
    "The crest and background picked for a members card count as images in use and link back to the community.",

  "changelog.entries.community-house-rules.title":
    "House rules now come with the invitation",
  "changelog.entries.community-house-rules.body":
    "Join by reading and agreeing to the rules first; if they change, everyone inside is asked once to reread.",
  "changelog.entries.community-removal-bars-return.title":
    "Being removed from a community now means it",
  "changelog.entries.community-removal-bars-return.body":
    "A removed member is barred from coming right back; mods can leave the door open and lift any bar in Mod tools.",
  "changelog.entries.community-announcements.title":
    "Owners can say something that carries",
  "changelog.entries.community-announcements.body":
    "Owners, co-owners and moderators can post an announcement that pins to the top and reaches every member.",
  "changelog.entries.community-notification-levels.title":
    "Choose how much each community reaches you",
  "changelog.entries.community-notification-levels.body":
    "Set each community to everything, announcements only, mentions only or muted from the tab row.",
  "changelog.entries.community-invites-any-time.title":
    "Invite people to your community any time",
  "changelog.entries.community-invites-any-time.body":
    "Invite from Mod tools any time; an invitation is a message, and joining stays the other person's decision.",
  "changelog.entries.community-join-review-context.title":
    "Reviewing a join request shows you the person",
  "changelog.entries.community-join-review-context.body":
    "Requests carry pronouns, time on QueerPulse, shared connections and communities, and a profile link.",
  "changelog.entries.community-resources-shelf.title":
    "A real shelf for a community's links",
  "changelog.entries.community-resources-shelf.body":
    "Owners, co-owners and moderators build a reorderable shelf of links that shows on the About tab.",
  "changelog.entries.community-co-ownership.title":
    "Co-owners, and a way to flag an absent owner",
  "changelog.entries.community-co-ownership.body":
    "A co-owner shares the daily powers, and moderators can ask platform staff to look when an owner goes quiet.",
  "changelog.entries.community-governance-history.title":
    "Every community can see its own history",
  "changelog.entries.community-governance-history.body":
    "Owners, co-owners and moderators can read role changes, removals, lifted bans, pauses and transfers.",
  "changelog.entries.community-public-teaser.title":
    "Share a community with someone outside",
  "changelog.entries.community-public-teaser.body":
    "Owners can turn on a short public page for signed-out visitors that never shows members or posts.",
  "changelog.entries.community-place-and-language.title":
    "Find communities near you, in your language",
  "changelog.entries.community-place-and-language.body":
    "Communities can say where they meet and which languages they use, and Discover filters on both.",
  "changelog.entries.community-welcome-and-search.title":
    "A welcome on arrival, and search inside a community",
  "changelog.entries.community-welcome-and-search.body":
    "Owners can write a greeting new members see once, and a community's posts are searchable across its history.",
  "changelog.entries.community-insight-trends.title":
    "Community stats now show direction",
  "changelog.entries.community-insight-trends.body":
    "The owner's stats panel adds twelve weeks of members and posts, as whole-community totals only.",
  "changelog.entries.community-pause-reason.title":
    "A paused community explains itself honestly",
  "changelog.entries.community-pause-reason.body":
    "The pause banner names which of the three reasons applies, when the pause started, and any moderator's note.",
  "changelog.entries.community-card-covers.title":
    "Communities show their photo",
  "changelog.entries.community-card-covers.body":
    "The cover photo is now the card header, category and access on a dark wash, and every card is the same height.",
  "changelog.entries.community-founded-month.title":
    "Founded, down to the month",
  "changelog.entries.community-founded-month.body":
    "The community page names the founding month as well as the year, written the way your language writes it.",
  "changelog.entries.card-text-legibility.title":
    "Cards you can read across a room",
  "changelog.entries.card-text-legibility.body":
    "Owners pick how a card darkens its background: a panel behind the names, a shade top and bottom, or a veil.",
  "changelog.entries.my-communities-cards.title":
    "Your communities, as communities",
  "changelog.entries.my-communities-cards.body":
    "Your own communities open the page as full cards, each showing how many people were around this week.",
  "changelog.entries.cards-load-whole.title": "Your card arrives in one piece",
  "changelog.entries.cards-load-whole.body":
    "A membership card waits for flag, crest and photo before it shows, with a placeholder holding its shape.",
  "changelog.entries.pronouns-on-membership-cards.title":
    "Pronouns on a membership card",
  "changelog.entries.pronouns-on-membership-cards.body":
    "A community can print profile pronouns beside each name on the card, and any member can switch their own off.",
  "changelog.entries.printed-membership-cards.title":
    "Membership cards you can print",
  "changelog.entries.printed-membership-cards.body":
    "Print a sheet you cut and fold with the same code as the phone card; a replaced card voids every printed copy.",
  "changelog.entries.profile-back-to-origin.title":
    "The way out of a profile goes back where you were",
  "changelog.entries.profile-back-to-origin.body":
    "The link above a profile names the page you came from and lands you at the spot in the list you tapped.",

  "changelog.entries.card-holder-open-card.title":
    "Open a member's card from the holder list",
  "changelog.entries.card-holder-open-card.body":
    "Any row opens that member's real card at full size, with pause, revoke and reinstate on the open card.",

  "changelog.entries.card-photo-legibility.title":
    "Photos that stay readable on any card",
  "changelog.entries.card-photo-legibility.body":
    "Photo and crest get a two-tone edge and a soft shadow, so they hold up on a flag, a photo or a flat colour.",

  "changelog.entries.card-member-photos.title":
    "Photo membership cards, with the last word left to the member",
  "changelog.entries.card-member-photos.body":
    "Profile photos can go on cards so a door can match card to person, and any member can switch their own off.",

  "changelog.entries.card-two-sides.title":
    "Your membership card now has a back, and a front worth looking at",
  "changelog.entries.card-two-sides.body":
    "The front holds flag or colour, crest and your name; the back holds a large code, card number, dates and role.",

  "changelog.entries.cohost-invite-copy.title":
    "Co-host invites read like words again, and Portuguese weeks start on Monday",
  "changelog.entries.cohost-invite-copy.body":
    "Roles, commitments, expired links and the notification read properly, and Portuguese pickers start on Monday.",

  "changelog.entries.card-backgrounds.title":
    "Put a flag, or your own photo, on your community's card",
  "changelog.entries.card-backgrounds.body":
    "Choose one of thirteen pride flags or upload a photo; a fixed scrim keeps the code scannable over it.",

  "changelog.entries.card-designer.title":
    "A real design tool for your community's membership card",
  "changelog.entries.card-designer.body":
    "A full-width canvas with a big live preview, miniature style cards, a light and dark check and expiry date.",

  "changelog.entries.membership-cards.title":
    "Communities can now give you a membership card",
  "changelog.entries.membership-cards.body":
    "A community you belong to can issue a card, covered until you show it, verified by scanning the code.",

  "changelog.entries.push-preview-privacy.title":
    "Hide what your notifications say on a locked screen",
  "changelog.entries.push-preview-privacy.body":
    "A switch under phone notifications keeps sender and text off the lock screen; only the arrival shows.",

  "changelog.entries.honest-success-states.title":
    "Buttons stopped saying things worked when they had not",
  "changelog.entries.honest-success-states.body":
    "Actions now wait for the server's real answer before confirming, and put your content back if the save fails.",

  "changelog.entries.reports-really-filed.title":
    "Reports that fail now say so",
  "changelog.entries.reports-really-filed.body":
    "Every report path confirms only once the report is filed, and keeps what you wrote on screen to try again.",

  "changelog.entries.message-previews-and-drafts.title":
    "Messages you send before a chat exists no longer disappear",
  "changelog.entries.message-previews-and-drafts.body":
    "The first message in a new conversation now arrives, and drafts are kept per account on a shared device.",

  "changelog.entries.moderation-holds.title":
    "Moderator decisions can no longer be undone by the author",
  "changelog.entries.moderation-holds.body":
    "Deletions record who made them, so only a moderator undoes a takedown, and a won appeal puts the content back.",

  "changelog.entries.housing-listings-stay-reviewed.title":
    "Edits to a live listing go back through review",
  "changelog.entries.housing-listings-stay-reviewed.body":
    "Editing the moderated parts of a live listing returns it to review, and asking for a viewing needs the pledge.",

  "changelog.entries.article-titles-render-plain.title":
    "Magazine headlines with an ampersand read properly again",
  "changelog.entries.article-titles-render-plain.body":
    "Headlines are stored as plain text, so & reads properly on the article, its cards and the share preview.",

  "changelog.entries.communities-hub-hero-restore.title":
    "Communities got its welcome back",
  "changelog.entries.communities-hub-hero-restore.body":
    "It sits right under the nav with a title, a line about the space, and the My communities and Discover switch.",

  "changelog.entries.community-tags-discovery.title":
    "Find communities through tags and connections",
  "changelog.entries.community-tags-discovery.body":
    "A community page shows similar communities by shared tags, and Discover surfaces where your connections are.",

  "changelog.entries.community-tags.title": "Communities can now add tags",
  "changelog.entries.community-tags.body":
    "The people who run a community pick up to 8 tags from a curated list; they show on cards and filter Discover.",

  "changelog.entries.account-menu-install-app.title":
    "Install the app from your account menu",
  "changelog.entries.account-menu-install-app.body":
    'On a phone, the account menu has an "Install the app" row with steps for your device, hidden once installed.',

  "changelog.entries.member-directory-filter-crossfade.title":
    "Smoother filtering in the member directory",
  "changelog.entries.member-directory-filter-crossfade.body":
    "Changing a filter cross-fades the grid between results; with reduced motion, results swap instantly.",

  "changelog.entries.excerpt-line-editor-reorder.title":
    "A cleaner way to write and reorder page lines",
  "changelog.entries.excerpt-line-editor-reorder.body":
    "Each excerpt line gets a full-width row: drag the handle or use the arrows to reorder, tap to remove one.",

  "changelog.entries.collaborator-member-picker.title":
    "Credit collaborators by searching for members",
  "changelog.entries.collaborator-member-picker.body":
    "Type a name or handle, pick the member from the list, and they appear as a tag you can remove.",

  "changelog.entries.unified-searchable-select.title":
    "Dropdown menus you can type to search",
  "changelog.entries.unified-searchable-select.body":
    "Type to filter a long list of categories, languages or neighbourhoods; multi-choice picks show as tags.",

  "changelog.entries.persona-date-month-picker.title":
    "Pick a month and year for your work, no more typing it out",
  "changelog.entries.persona-date-month-picker.body":
    "Persona item dates use a month-and-year picker in your language; dates you typed by hand stay as they were.",

  "changelog.entries.unified-date-picker.title":
    "A new date picker across the app, friendlier and fully keyboard-accessible",
  "changelog.entries.unified-date-picker.body":
    "Every date and time field shares one calendar you can type into or jump through by month and year.",

  "changelog.entries.protect-your-work.title": "Protect your work",
  "changelog.entries.protect-your-work.body":
    "Published pieces carry a copyright line, a downloadable authorship record and restorable version history.",

  "changelog.entries.verification-signals-bulk-keyboard.title":
    "Reviewers can spot duplicates, act in bulk, and fly through the queue",
  "changelog.entries.verification-signals-bulk-keyboard.body":
    "Requests show account age, past rejections and a flag when a phone or reference appears on two accounts.",

  "changelog.entries.verification-request-review.title":
    "Request verification, and see where it stands",
  "changelog.entries.verification-request-review.body":
    "Send an email, phone or ID request with a short note, follow it from submitted to a decision, and appeal.",

  "changelog.entries.verification-audit-trail.title":
    "You'll know when your verification status changes",
  "changelog.entries.verification-audit-trail.body":
    "A change to your level sends a notification with the reason, and the console records who decided what.",

  "changelog.entries.community-safety-enforcement.title":
    "Community safety settings that actually do something",
  "changelog.entries.community-safety-enforcement.body":
    "A second vouch is required before someone joins, and auto-freeze pauses posts and joins on a serious report.",

  "changelog.entries.community-settings-persist.title":
    "Community settings that actually save",
  "changelog.entries.community-settings-persist.body":
    "Settings opens name, description, membership mode and rules, and the two safety toggles survive a reload.",

  "changelog.entries.community-health-explainer.title":
    "See exactly how a community's health score is worked out",
  "changelog.entries.community-health-explainer.body":
    "A \"How it's calculated\" view shows the four weighted signals, the community's own numbers and the score bands.",

  "changelog.entries.modals-cover-full-screen.title":
    "Pop-up dialogs now dim the whole screen",
  "changelog.entries.modals-cover-full-screen.body":
    "The dimmed backdrop covers the whole window and the dialog sits centred, on every layout.",

  "changelog.entries.inbox-menu-dropdown-visibility.title":
    "The chat actions menu now shows up properly",
  "changelog.entries.inbox-menu-dropdown-visibility.body":
    "The menu opens above the next chat, so Pin, Favourite and Delete are visible.",

  "changelog.entries.member-directory-filters-fix.title":
    "Member directory filters now actually filter",
  "changelog.entries.member-directory-filters-fix.body":
    "Open to, Where they're based, What they do, Profession, Member age and Languages now work for real.",

  "changelog.entries.directory-ownership-claims.title":
    "Real ownership for the local directory",
  "changelog.entries.directory-ownership-claims.body":
    "The “verified queer-owned” badge means a moderator confirmed it; claim a listing for a business you run.",

  "changelog.entries.session-expired-toast-fix.title":
    "Fixed a false “session expired” message",
  "changelog.entries.session-expired-toast-fix.body":
    "It appears only when you actually had a session that ran out.",

  "changelog.entries.join-request-form-fix.title":
    "Cleaned up the community join request form",
  "changelog.entries.join-request-form-fix.body":
    "The email field is gone, and “how involved would you like to be” shares a step with your note to the mods.",

  "changelog.entries.community-pulse-and-insights.title":
    "Communities now show their real events, discussions, and volunteer opportunities",
  "changelog.entries.community-pulse-and-insights.body":
    "The Events tab lists real upcoming events, the sidebar shows recent discussions, and mods get insights.",
  "changelog.entries.onboarding-identity-and-notifications.title":
    "Onboarding now asks for pronouns and notification preferences",
  "changelog.entries.onboarding-identity-and-notifications.body":
    "Setup has optional steps for pronouns, a short bio and notifications, then points you to Getting Started.",

  "changelog.entries.getting-started-vouch-fix.title":
    "Fixed the “vouch for someone” checklist step",
  "changelog.entries.getting-started-vouch-fix.body":
    "It completes only once you have vouched for someone; being vouched for through an invite was ticking it off.",

  "changelog.entries.admin-invite-quota-controls.title":
    "Admins can set invite quotas per member",
  "changelog.entries.admin-invite-quota-controls.body":
    "The invite oversight page raises or lowers how many invites a specific member can send each month.",

  "changelog.entries.invite-approval-email.title":
    "Invite approvals now send themselves",
  "changelog.entries.invite-approval-email.body":
    "Approving a request emails the applicant their invite link at once; reviewers can still copy it by hand.",

  "changelog.entries.join-request-mutual-member-field.title":
    "Naming a member who can vouch for you is now a real match",
  "changelog.entries.join-request-mutual-member-field.body":
    "The “member who can vouch for you” field is sent on its own, so a reviewer can match it directly.",

  "changelog.entries.post-opportunity-team-picker.title":
    "Posting an opportunity now fills in your own details",
  "changelog.entries.post-opportunity-team-picker.body":
    "Team and contact fills in your handle and partner slug; team members come from a picker of your connections.",

  "changelog.entries.side-quests-getting-started.title":
    "Side quests once you're all set",
  "changelog.entries.side-quests-getting-started.body":
    "Each badge you still lack gets a button to where you earn it, plus any unclaimed perk; four new badges too.",

  // Corrected on 26 Aug 2026. This entry described a send that no code path
  // ever performed. It was wrong on the day it was published.
  "changelog.entries.join-request-invite-email.title":
    "Correction: approved applicants were never emailed an invite",
  "changelog.entries.join-request-invite-email.body":
    "QueerPulse sends no email: approval mints the invite link in the review queue, and a reviewer passes it on.",
  "changelog.entries.article-editor-header-and-send-on.title":
    "Article editor header fixed, and Send on now works",
  "changelog.entries.article-editor-header-and-send-on.body":
    "The toolbar sits flush against the top of the screen, and “Send on” moves the piece to its next stage.",
  "changelog.entries.gathering-rsvp-fix.title":
    "RSVP buttons now confirm your spot",
  "changelog.entries.gathering-rsvp-fix.body":
    "“I'm going” confirms right away, with a toast and a Cancel RSVP option in the same spot.",
  "changelog.entries.add-to-calendar-modal.title":
    "Add events to your calendar",
  "changelog.entries.add-to-calendar-modal.body":
    "A picker offers Google Calendar or a .ics file that works with Apple Calendar, Outlook and most other apps.",
  "changelog.entries.recognition-xp.title": "Earn XP, levels, and badges",
  "changelog.entries.recognition-xp.body":
    "Your checklist, communities, events and connections all earn experience; track it on the Badges page.",

  "changelog.entries.governance-editable-finances.title":
    "Editable finance figures, with a note on where each number comes from",
  "changelog.entries.governance-editable-finances.body":
    "Admins can correct the Finances tab figures, each tagged as placeholder, admin entry or calculated value.",

  "changelog.entries.push-devices-list.title":
    "See and remove every device getting your push notifications",
  "changelog.entries.push-devices-list.body":
    "Settings lists every device registered for push under Notifications; remove any you do not recognise.",

  "changelog.entries.admin-sitewide-announcement.title":
    "Admins can post a sitewide announcement banner",
  "changelog.entries.admin-sitewide-announcement.body":
    "Every visitor sees it, with optional auto-expiry; a member can dismiss it, and an edit brings it back.",

  "changelog.entries.admin-reports-page.title":
    "New consolidated admin Reports page",
  "changelog.entries.admin-reports-page.body":
    "Growth, report volume, community health and governance finances, with a 4 to 26 week range and CSV export.",

  "changelog.entries.magazine-sections-browse.title":
    "Browse the magazine by section",
  "changelog.entries.magazine-sections-browse.body":
    "A Sections page groups every article and issue by editorial section: Features, Interview, Essays and the rest.",

  // Corrected on 26 Aug 2026. This entry announced a real send that never
  // reached anybody; the correction stays in place of a deletion so the record
  // shows what readers were told.
  "changelog.entries.magazine-digest-real-send.title":
    "Correction: issue digests never really sent",
  "changelog.entries.magazine-digest-real-send.body":
    "QueerPulse sends no email, so no digest ever reached an inbox; the desk still assembles an issue's digest.",

  "changelog.entries.magazine-deck-convert-to-article.title":
    "Decks can convert into articles",
  "changelog.entries.magazine-deck-convert-to-article.body":
    "The deck editor carries text, images and stat slides into an article, and flags interactive slides for you.",

  "changelog.entries.magazine-writer-read-brief.title":
    "Writers can read their actual assignment brief",
  "changelog.entries.magazine-writer-read-brief.body":
    "“Read the brief” opens the real brief: the angle, what to include and avoid, the rate, and who commissioned.",

  "changelog.entries.admin-trust-network-cite-evidence.title":
    "Admins can cite evidence from the trust network graph",
  "changelog.entries.admin-trust-network-cite-evidence.body":
    "“Cite” writes a real note describing the vouch relationship to the member's audit trail, ready for review.",

  "changelog.entries.admin-trust-network-ring-detection.title":
    "Trust network ring detection is now a real graph analysis",
  "changelog.entries.admin-trust-network-ring-detection.body":
    "The flag comes from clusters of new accounts vouching only for each other, with no vouch from outside.",

  "changelog.entries.admin-reporter-credibility.title":
    "Moderation queue now shows reporter history alongside reported-party history",
  "changelog.entries.admin-reporter-credibility.body":
    "Each report shows how many the reporter has filed and how many were dismissed, next to the reported member's.",

  "changelog.entries.admin-housing-moderator-role.title":
    "New Housing-only moderator staff role",
  "changelog.entries.admin-housing-moderator-role.body":
    "The role covers Housing listings and groups without the full platform Moderator tier.",

  "changelog.entries.gatherings-manage-attendees-remove-promote.title":
    "Hosts can now remove a guest or promote from the waitlist",
  "changelog.entries.gatherings-manage-attendees-remove-promote.body":
    "On Attendees, removing a guest frees their spot, and Promote pulls a chosen waitlisted guest up, out of turn.",

  "changelog.entries.myevents-calendar-feed-subscribe.title":
    "Subscribe to your events in Google or Apple Calendar",
  "changelog.entries.myevents-calendar-feed-subscribe.body":
    "“Subscribe to your feed” in My Events copies a private link that keeps Google or Apple Calendar up to date.",

  "changelog.entries.gatherings-recap-more-from-host.title":
    "Recaps now point you to more from the same host",
  "changelog.entries.gatherings-recap-more-from-host.body":
    "A recap page lists a few upcoming events from the same host, so you can book the next one from there.",

  "changelog.entries.myevents-rsvp-actions-real.title":
    "My Events actions now actually update your RSVP",
  "changelog.entries.myevents-rsvp-actions-real.body":
    "Maybe, going, accepting or declining an invite, and leaving a waitlist all write to your real RSVP.",

  "changelog.entries.myevents-block-host-real.title":
    '"Block the host" from My Events now really blocks them',
  "changelog.entries.myevents-block-host-real.body":
    "The block option in an event card's menu uses the same block as everywhere else on QueerPulse.",

  "changelog.entries.myevents-reminder-indicator-honest.title":
    "The reminder bell on event cards is now a status, not a toggle",
  "changelog.entries.myevents-reminder-indicator-honest.body":
    "Reminders go to everyone going or maybe going, timed by the reminder lead you set in Preferences.",

  "changelog.entries.gatherings-edit-date-time-fix.title":
    "Editing an event's date and time now actually reschedules it",
  "changelog.entries.gatherings-edit-date-time-fix.body":
    "The date field in Edit details saves a real date, and everyone with an RSVP is told about the change.",

  "changelog.entries.gatherings-cancelled-page-real-content.title":
    "A cancelled event's page now shows the real event",
  "changelog.entries.gatherings-cancelled-page-real-content.body":
    "The cancellation notice carries the real title, date, host and venue of the event that was called off.",

  "changelog.entries.gatherings-cohost-roster-visible.title":
    "Hosts can now see who's already co-hosting",
  "changelog.entries.gatherings-cohost-roster-visible.body":
    "The cohost panel in the manage dashboard lists the people already cohosting your event.",

  "changelog.entries.gatherings-remove-pricing-step.title":
    "Removed the pricing step from creating an event",
  "changelog.entries.gatherings-remove-pricing-step.body":
    "QueerPulse handles no payments, so the ticket-pricing step is gone from the create wizard.",

  "changelog.entries.messages-message-requests.title":
    "Message someone new, right from your inbox",
  "changelog.entries.messages-message-requests.body":
    "A first message from New Message arrives as a request the person accepts or declines, in a new Requests tab.",

  "changelog.entries.messages-mute-conversation.title":
    "Mute a chat's notifications",
  "changelog.entries.messages-mute-conversation.body":
    "Mute sits beside Pin and Favorite; a muted chat keeps its place in the inbox and stops push notifications.",

  "changelog.entries.messages-search-in-chat.title":
    "Search inside a single conversation",
  "changelog.entries.messages-search-in-chat.body":
    "Open a chat and tap the search icon to search that conversation on its own.",

  "changelog.entries.governance-proposals-voting.title":
    "Governance decisions now go to a real community vote",
  "changelog.entries.governance-proposals-voting.body":
    "Removing a council seat needs two thirds, outside funding a majority, with a live tally on Governance.",

  "changelog.entries.governance-figures-honesty.title":
    "Governance's active-member count is now live",
  "changelog.entries.governance-figures-honesty.body":
    "The figure is counted from real accounts, and the page says the team reports finance figures each quarter.",

  "changelog.entries.communities-sister-demo-only.title":
    "Sister-community suggestions stay in demo mode",
  "changelog.entries.communities-sister-demo-only.body":
    'Sister-community and "also in" suggestions run on sample data, so they appear only in the demo.',

  "changelog.entries.communities-category-filter.title":
    "Community category filters work past the first page",
  "changelog.entries.communities-category-filter.body":
    "Category filtering asks the server for matches, so it keeps working once you scroll past the first page.",

  "changelog.entries.communities-archive-reversible.title":
    "Archived communities can be brought back",
  "changelog.entries.communities-archive-reversible.body":
    "Admins can unarchive a community, so archiving one by mistake is reversible.",

  "changelog.entries.changemakers-nomination-reason.title":
    "Changemaker nominations now ask for the sentence they promise",
  "changelog.entries.changemakers-nomination-reason.body":
    "The form has a real field for your sentence about the person, and reviewers can read what you wrote.",

  "changelog.entries.changemakers-nomination-review.title":
    "Changemaker nominations get a real answer",
  "changelog.entries.changemakers-nomination-review.body":
    "Admins can approve or dismiss a nomination, and you are notified of the decision.",

  "changelog.entries.changemakers-connect-honest.title":
    'A Changemaker profile\'s "Connect" button is honest about what it does',
  "changelog.entries.changemakers-connect-honest.body":
    "No member account sits behind a Changemaker profile, so Connect sends you to the general contact channel.",

  "changelog.entries.moderation-assign-to-me.title":
    "Moderators can claim reports in the queue",
  "changelog.entries.moderation-assign-to-me.body":
    'Claim or release a report from the report drawer, and the "Assigned to me" filter reflects real claims.',

  "changelog.entries.moderation-report-history-link.title":
    "See a member's full report history from the queue",
  "changelog.entries.moderation-report-history-link.body":
    'The "prior reports" count on a report links to every other report about that person.',

  "changelog.entries.moderation-resolution-detail.title":
    "Resolved reports show what actually happened",
  "changelog.entries.moderation-resolution-detail.body":
    'Each shows who resolved it, what they decided and when, and "Closed X ago" counts from the resolution time.',

  "changelog.entries.moderation-sla-overdue.title":
    "Overdue reports are flagged in the queue",
  "changelog.entries.moderation-sla-overdue.body":
    "Each report's response deadline shows in the queue, with an overdue badge once it passes.",

  "changelog.entries.moderation-bulk-actions-expanded.title":
    "Bulk moderation now covers warn, suspend, and ban",
  "changelog.entries.moderation-bulk-actions-expanded.body":
    "Suspend comes with a duration picker, and a wave of coordinated reports can be cleared in one pass.",

  "changelog.entries.moderation-appeal-integrity.title":
    "Appeal reviews show the real evidence, and can't be self-reviewed",
  "changelog.entries.moderation-appeal-integrity.body":
    "Reported content sits beside the moderator's summary, and whoever decided the case cannot review the appeal.",

  "changelog.entries.forum-write-rate-limit.title":
    "Forum posting gets its own rate limit",
  "changelog.entries.forum-write-rate-limit.body":
    "Threads, replies and votes now carry their own abuse guard, matching what communities already had.",

  "changelog.entries.forum-first-post-accuracy.title":
    'The "first post" prompt checks your real history',
  "changelog.entries.forum-first-post-accuracy.body":
    "The invitation checks whether you have ever posted, so regulars stop being greeted as newcomers.",

  "changelog.entries.forum-lock-reason.title": "Locked threads can say why",
  "changelog.entries.forum-lock-reason.body":
    "A moderator can add a short reason when locking, and it shows in the locked banner.",

  "changelog.entries.forum-shareable-filters.title":
    "Forum category and sort survive a refresh",
  "changelog.entries.forum-shareable-filters.body":
    "Picking a category or sort tab updates the page link, so a refresh or a shared link keeps your view.",

  "changelog.entries.forum-search-hint.title":
    "Forum search now says what it searches",
  "changelog.entries.forum-search-hint.body":
    "A short hint under the search box explains that it matches thread titles.",

  "changelog.entries.forum-most-helpful-real.title":
    '"Most helpful" sort reflects real votes',
  "changelog.entries.forum-most-helpful-real.body":
    "Sorting replies by most helpful uses real upvotes everywhere, and the top-voted reply carries the star badge.",

  "changelog.entries.recognition-locked-badges-honest.title":
    "The badge case only shows badges you can actually earn",
  "changelog.entries.recognition-locked-badges-honest.body":
    "A few locked badges led nowhere; they stay hidden until there is a real way to earn them.",

  "changelog.entries.recognition-vouch-perk-copy.title":
    '"Vouch access" perk description matches reality',
  "changelog.entries.recognition-vouch-perk-copy.body":
    "Vouching never had a level requirement, so the perk case now says every active member can vouch from day one.",

  "changelog.entries.recognition-visible-on-profiles.title":
    "See other members' level and badges",
  "changelog.entries.recognition-visible-on-profiles.body":
    "Level and badges now show on other members' profiles, so recognition is a visible signal between members.",

  "changelog.entries.vouch-daily-cap.title":
    "A daily cap on vouches, to keep the signal meaningful",
  "changelog.entries.vouch-daily-cap.body":
    "Alongside the cooldown between vouches, a generous daily cap keeps the signal's weight over time.",

  "changelog.entries.magazine-article-publish-schedule.title":
    "Publish and schedule articles for real",
  "changelog.entries.magazine-article-publish-schedule.body":
    "Publish and Schedule in the article editor now work: your piece goes live at once or at a time you pick.",

  "changelog.entries.magazine-writer-draft-paste-fix.title":
    'Pasting a draft into "File a draft" no longer loses it',
  "changelog.entries.magazine-writer-draft-paste-fix.body":
    "Pasted draft text flows into the article editor as real paragraphs, ready to keep shaping.",

  "changelog.entries.magazine-live-discovery.title":
    "The magazine now has somewhere to browse",
  "changelog.entries.magazine-live-discovery.body":
    "The front, issue archive and author pages run on real data, and a new authors directory lists every writer.",

  "changelog.entries.culture-submissions-real.title":
    "Club, Showcase, and Radio submissions are now real",
  "changelog.entries.culture-submissions-real.body":
    "Suggesting a pick, posting a commission project, submitting showcase work and sending a playlist now save.",

  "changelog.entries.culture-radio-honest.title":
    "Radio's controls tell the truth",
  "changelog.entries.culture-radio-honest.body":
    "Play and skip reflect what is actually live, and Become a curator opens the real playlist-submission form.",

  "changelog.entries.newsletter-unsubscribe.title":
    "The newsletter signup is gone",
  "changelog.entries.newsletter-unsubscribe.body":
    "QueerPulse sends no email, so the newsletter signup and its unsubscribe page are removed.",

  "changelog.entries.resources-crisis-hotline-coverage.title":
    "Crisis hotlines now show on every crisis-adjacent resource page",
  "changelog.entries.resources-crisis-hotline-coverage.body":
    "Legal, Trans Healthcare, Harm Reduction, Sexual Health, Safety and Mental Health carry the Wellbeing strip.",

  "changelog.entries.resources-library-consolidated.title":
    "Resources home is now backed by real guide data",
  "changelog.entries.resources-library-consolidated.body":
    "The Resources home shows the same real guides as the rest of the app, with freshness tracked per guide.",

  "changelog.entries.resources-guide-freshness.title":
    "Guides now show when they were last checked",
  "changelog.entries.resources-guide-freshness.body":
    'Every guide card shows the date an editor last verified it, or an honest "not yet verified".',

  "changelog.entries.resources-suggest-edit-expanded.title":
    "Suggest an edit, beyond the Glossary",
  "changelog.entries.resources-suggest-edit-expanded.body":
    "It now opens from Legal, Trans Healthcare, Harm Reduction, Mental Health and the guide library too.",

  "changelog.entries.directory-review-reporting.title":
    "Report a single review in the local directory",
  "changelog.entries.directory-review-reporting.body":
    "Every review on a business page has a Report action; a moderator handles it like any other report.",

  "changelog.entries.directory-search-pagination.title":
    "Faster, more complete search in the local directory",
  "changelog.entries.directory-search-pagination.body":
    "Search filters on our servers and loads more places as you scroll, so a broad search reaches the real count.",

  "changelog.entries.directory-edit-suggestions-applied.title":
    "Accepted listing corrections now actually update the listing",
  "changelog.entries.directory-edit-suggestions-applied.body":
    "An accepted fix to hours, address, phone, website or description updates the listing and notifies its owner.",

  "changelog.entries.housing-my-listings.title":
    "Manage the room or place you posted, from your own My Listings page",
  "changelog.entries.housing-my-listings.body":
    "Edit, mark filled, extend or take down; a listing expires on its own after a couple of months untouched.",

  "changelog.entries.appeal-outcome-tracking.title":
    "Appeal outcomes now show your real status",
  "changelog.entries.appeal-outcome-tracking.body":
    "The outcome page reads straight from the moderator's decision: upheld, overturned, or awaiting review.",

  "changelog.entries.quickexit-more-pages.title":
    "Quick exit is available on more safety pages",
  "changelog.entries.quickexit-more-pages.body":
    "The quick-exit button also appears on Block & Mute, both appeal pages and Safe Space listings.",

  "changelog.entries.legal-links-reconciled.title":
    "Every legal document is now listed in both the footer and the menu",
  "changelog.entries.legal-links-reconciled.body":
    "Footer and About menu now share the same set: privacy, terms, cookies, imprint, guidelines and data requests.",

  "changelog.entries.hate-crime-resources-linked.title":
    "Hate Crime Resources is now linked from the footer",
  "changelog.entries.hate-crime-resources-linked.body":
    "It sits in the footer's Support column, next to Legal Aid and Report & Safety.",

  "changelog.entries.listing-quick-edit.title":
    "Quick edit for your directory listing",
  "changelog.entries.listing-quick-edit.body":
    "Places in your account edits blurb, hours note, phone and website in place; the full editor is a click away.",

  "changelog.entries.topics-follow-notifications-and-directory.title":
    "Following a topic now actually notifies you, plus a new Topics directory",
  "changelog.entries.topics-follow-notifications-and-directory.body":
    "You hear when a thread is posted with a followed tag, and a Topics page in the Community menu lists them all.",

  "changelog.entries.search-topics-real-results.title":
    "Topics now show up in global search",
  "changelog.entries.search-topics-real-results.body":
    'Hashtag topics appear alongside members and communities, and any overflowing category offers a "See all" link.',

  "changelog.entries.feed-connections-tab.title":
    'A new "Connections" tab in your feed',
  "changelog.entries.feed-connections-tab.body":
    "Posts, forum threads and events from your connections, gathered in one place in the feed's tab bar.",

  "changelog.entries.connections-report-now-files.title":
    "Fixed: Reporting a connection now files a real report",
  "changelog.entries.connections-report-now-files.body":
    "Report in a connection's options menu opens the usual reason and detail form and reaches the moderation team.",

  "changelog.entries.getting-started-xp-not-awarded-fix.title":
    "Fixed: Getting Started XP not showing up",
  "changelog.entries.getting-started-xp-not-awarded-fix.body":
    "Your level updates promptly as you complete steps, and each finished step shows the XP it earned.",

  "changelog.entries.badges-levels-v2-redesign.title":
    "Badges & levels redesigned",
  "changelog.entries.badges-levels-v2-redesign.body":
    "A level dial, the badges you are closest to, a filterable badge case, seasonal badges and your XP sources.",

  "changelog.entries.listing-preview-matches-card.title":
    "The listing preview now matches your real directory card",
  "changelog.entries.listing-preview-matches-card.body":
    'The preview is the exact directory card, cover included, with an "Add cover photo" shortcut if you have none.',

  "changelog.entries.profile-shapings-editor.title":
    'Edit your "What shaped me" section',
  "changelog.entries.profile-shapings-editor.body":
    "Add and edit the film, book, song and moment that shaped you from your profile, beside your other lists.",

  "changelog.entries.xp-breakdown.title": "See what earned your XP",
  "changelog.entries.xp-breakdown.body":
    "Getting Started shows your top XP sources; the Badges page breaks down each source and what is still open.",

  "changelog.entries.profile-hero-rail-redesign.title":
    "Profile hero and rail redesigned",
  "changelog.entries.profile-hero-rail-redesign.body":
    "Trust signals like verified, staff and vouch count come with a plain-language explainer, plus a section nav.",
  "changelog.entries.profile-rail-stats-redesign.title":
    "Your profile stats, at a glance",
  "changelog.entries.profile-rail-stats-redesign.body":
    "Connections and vouches show as labeled numbers, and privacy controls moved to a settings menu next to Edit.",
  "changelog.entries.profile-who-sees-what-controls.title":
    "Choose exactly who sees what on your profile",
  "changelog.entries.profile-who-sees-what-controls.body":
    '"Who sees what" holds presets, photo, neighbourhood and voucher switches, and hiding from specific people.',
  "changelog.entries.profile-your-data-panel.title":
    'A "Your data" panel for your account',
  "changelog.entries.profile-your-data-panel.body":
    "Download all QueerPulse holds on you, step away, request erasure with 30 days' grace, or file a data request.",
  "changelog.entries.profile-board-work-name-qr-updates.title":
    "Board posts can be marked found, work entries get a second link, and more",
  "changelog.entries.profile-board-work-name-qr-updates.body":
    "Mark a board post as found, record your name's pronunciation, write a Portuguese bio, and open your QR code.",

  "changelog.entries.gathering-venue-directory-link.title":
    "Link an event's venue to its local directory listing",
  "changelog.entries.gathering-venue-directory-link.body":
    "Search the local directory when setting the venue and pick a real business, so the name links to its listing.",
  "changelog.entries.add-to-calendar-picker-redesign.title":
    "Add to calendar now offers Google, Apple, Outlook, and Yahoo",
  "changelog.entries.add-to-calendar-picker-redesign.body":
    "The picker has a row for each service and uses the event's listed timezone, so times land right.",
  "changelog.entries.local-directory-card-redesign.title":
    "Directory and venue cards now show a photo, rating, and open status",
  "changelog.entries.local-directory-card-redesign.body":
    "Cards now carry a star rating, price and tag pills, a save button and an open-till status around the photo.",

  "changelog.entries.forum-thread-pinning.title":
    "Moderators can pin forum threads to the top",
  "changelog.entries.forum-thread-pinning.body":
    "Pin a thread from its options menu, holding up to 3 above the list on any sort tab; unpin the same way.",

  "changelog.entries.magazine-desk-notifications-cleanup.title":
    "Fewer duplicate desk notifications, and a working Mark all as read",
  "changelog.entries.magazine-desk-notifications-cleanup.body":
    "Repeated edits to one piece by one person collapse into one notification, and the bell badge really clears.",

  "changelog.entries.volunteer-opportunity-edit-parity.title":
    "Editing an opportunity now uses the same form as posting one",
  "changelog.entries.volunteer-opportunity-edit-parity.body":
    "The edit screen now includes the why, tasks and commitment fields.",

  "changelog.entries.local-directory-sort-fix.title":
    "Fixed the Local Business directory's sort menu",
  "changelog.entries.local-directory-sort-fix.body":
    'The Sort menu always has room to show "Featured", "A to Z" and "By neighbourhood" on one line.',

  "changelog.entries.governance-chart-upgrade.title":
    "A clearer income-vs-spending chart in the governance area",
  "changelog.entries.governance-chart-upgrade.body":
    "The quarterly chart fits its space; hover or focus a bar for that quarter's income, spending and surplus.",

  "changelog.entries.landing-live-preview.title":
    "A live homepage preview while curating the landing page",
  "changelog.entries.landing-live-preview.body":
    "Add, reorder, hide or reword a featured card and the preview beside the editor updates instantly.",

  "changelog.entries.personas-in-directory.title":
    "Profile personas show up in the directory",
  "changelog.entries.personas-in-directory.body":
    "Personas linked to your member profile now list alongside standalone ones, which stay pseudonymous.",

  "changelog.entries.therapist-personas-directory.title":
    "Therapist directories, powered by real profiles",
  "changelog.entries.therapist-personas-directory.body":
    "Each community-verified profile shows how they work, fees, availability, where they practise and vouches.",
  "changelog.entries.concern-intake-live.title":
    "Raise a concern, and we'll actually see it",
  "changelog.entries.concern-intake-live.body":
    "Submissions from the governance page land in a staff dashboard where they are triaged and tracked.",

  "changelog.entries.housing-neighbourhoods-map.title":
    "Pick several neighbourhoods, and browse homes on a map",
  "changelog.entries.housing-neighbourhoods-map.body":
    "Filter by several Lisbon neighbourhoods at once, and tap one on the new map view to add it to your filters.",

  "changelog.entries.housing-outro-band.title":
    "A closing invitation on the housing board",
  "changelog.entries.housing-outro-band.body":
    "The board ends with the site's warm closing band, with quick ways to list your space or ask the forum.",

  "changelog.entries.gathering-audience-scope.title":
    "Choose who can see your event",
  "changelog.entries.gathering-audience-scope.body":
    "Choose everyone on QueerPulse, friends of your connections, your connections, one community or invite-only.",

  "changelog.entries.unified-pronoun-picker.title":
    "One consistent pronoun picker across your profiles",
  "changelog.entries.unified-pronoun-picker.body":
    "Profile, work profile and housing draw from one shared list; pick more than one set or add your own.",
  "changelog.entries.work-profile-skills-focus.title":
    "Pick your skills and focus areas on your work profile",
  "changelog.entries.work-profile-skills-focus.body":
    "Choose what you can offer and where you want support; the skills exchange uses them to match you.",
  "changelog.entries.profile-personal-fields.title":
    "Your name, pronouns and location now sit together",
  "changelog.entries.profile-personal-fields.body":
    "Both profile editors open with the three essentials as one block.",
  "changelog.entries.feed-avatar-to-profile.title":
    "Tap anyone's photo in the feed to open their profile",
  "changelog.entries.feed-avatar-to-profile.body":
    "Works on posts, new-member notes, forum threads and event cards alike.",
  "changelog.entries.affirming-housing-baseline.title":
    "Every home and housemate here is LGBTQ+ affirming. Now it's the standard",
  "changelog.entries.affirming-housing-baseline.body":
    "You take a short pledge before posting or reaching out, and every listing carries the badge.",
  // ── Wave B2: verified listings, viewing scheduling, two-sided blind reviews ─
  "changelog.entries.housing-listing-discovery.title":
    "Find the right home, real photos, a filter that fits, and a heads-up when one comes up",
  "changelog.entries.housing-listing-discovery.body":
    "Full-screen captioned photos, filters for price, neighbourhood, bedrooms, access and move-in, saved searches.",

  "changelog.entries.housing-viewings-reviews.title":
    "See a place before you pay, and reviews that can't be gamed",
  "changelog.entries.housing-viewings-reviews.body":
    "Request a video or in-person viewing, see the exact address once accepted, then both sides review blind.",

  // ── Wave B1: housing listing integrity — risk scoring, evidence, transparency ─
  "changelog.entries.housing-listing-integrity.title":
    "Housing listings you can trust a little more",
  "changelog.entries.housing-listing-integrity.body":
    "New listings state access honestly, say whether a member or an agent offers them, and are screened first.",

  // ── Wave A: housing safety, map privacy, messaging safety, flatmates, groups ─
  "changelog.entries.housing-scam-safety-tenant-rights.title":
    "Rent without getting scammed, and know your rights",
  "changelog.entries.housing-scam-safety-tenant-rights.body":
    "A safety note appears when you reach out about a place, and a new Housing safety page covers tenant rights.",

  "changelog.entries.housing-map-area-privacy.title":
    "See the area first, the exact address once you're connected",
  "changelog.entries.housing-map-area-privacy.body":
    "Listings show a neighbourhood-level map that sharpens to the precise spot and full address once you connect.",

  "changelog.entries.messaging-safety-block-report-pii.title":
    "Block, report, and a gentle nudge before you overshare",
  "changelog.entries.messaging-safety-block-report-pii.body":
    "Blocking takes effect at once, and a quiet note appears if a draft holds a phone, email or bank details.",

  "changelog.entries.flatmate-pronoun-pre-share.title":
    "Share your pronouns with a hello, only when you choose",
  "changelog.entries.flatmate-pronoun-pre-share.body":
    "The option sits in your hello to a potential flatmate, off by default and seen only by that person.",

  "changelog.entries.flatmate-discovery-mode.title":
    "A calmer way to browse flatmates",
  "changelog.entries.flatmate-discovery-mode.body":
    "The Discovery view shows one profile at a time with the reason it matched; when you both say yes, say hello.",

  "changelog.entries.vetted-housing-groups.title":
    "Vetted housing groups queer renters actually trust",
  "changelog.entries.vetted-housing-groups.body":
    "Group listings state rent up front and describe accessibility; ask to join and a group member reads it.",

  "changelog.entries.vouch-multiple-relationships.title":
    "Say all the ways you know someone",
  "changelog.entries.vouch-multiple-relationships.body":
    "A vouch can list every relationship at once: friends, collaborators, neighbours, or people you met here.",

  "changelog.entries.getting-started-checklist.title":
    "A gentle checklist for your first steps",
  "changelog.entries.getting-started-checklist.body":
    "Getting started in your account menu lists profile, community, vouch and post, and steps tick themselves off.",

  "changelog.entries.onboarding-set-up-personas-after.title":
    "A calmer welcome, set up personas once you're in",
  "changelog.entries.onboarding-set-up-personas-after.body":
    "Onboarding skips personas; create one for your craft whenever you like from your personas page.",

  "changelog.entries.pin-favorite-chats-inbox-tabs.title":
    "Pin, favorite, and filter your inbox",
  "changelog.entries.pin-favorite-chats-inbox-tabs.body":
    "Pin up to 3 chats to the top, mark favorites, and filter by All, Unread, Favorites or Groups.",

  "changelog.entries.identity-verification-honest-badges.title":
    "Real identity verification with honest badges",
  "changelog.entries.identity-verification-honest-badges.body":
    "Confirm a phone to list or reach out; a partner runs the optional ID check, so we never see your document.",

  "changelog.entries.flatmate-explainable-matching.title":
    "Smarter, explainable flatmate matching",
  "changelog.entries.flatmate-explainable-matching.body":
    "Each match says why: budget, neighbourhood, timing, lifestyle, household basics; a questionnaire sharpens it.",

  "changelog.entries.flatmate-safe-space-identity.title":
    "Say who you are on the flatmate board, on your terms",
  "changelog.entries.flatmate-safe-space-identity.body":
    "Pronouns, gender and what makes a home feel safe are opt-in; you pick who sees them and can clear them.",

  "changelog.entries.privacy-policy-refresh.title":
    "The Privacy Policy now matches what the platform actually does",
  "changelog.entries.privacy-policy-refresh.body":
    "It covers Sign in with Google, push notifications, location and messaging data, and the services we rely on.",

  "changelog.entries.gatherings-manage-rsvp-recap-live.title":
    "Hosting an event now works for real",
  "changelog.entries.gatherings-manage-rsvp-recap-live.body":
    "RSVP and a waitlist sit on the event; hosts edit, cancel, see guests, add co-hosts and post photos.",

  "changelog.entries.coop-template-portuguese.title":
    "The co-op formation templates now speak Portuguese",
  "changelog.entries.coop-template-portuguese.body":
    "The values charter, statutes and share agreement now read in European Portuguese; have a lawyer check them.",

  "changelog.entries.members-explainer-modal.title":
    "The landing “Explore members” button now explains itself",
  "changelog.entries.members-explainer-modal.body":
    "Signed-out visitors get a short note on how membership works, with a way to request an invite or sign in.",

  "changelog.entries.invite-request-mutual-email.title":
    "Asking to join now asks for a member's email",
  "changelog.entries.invite-request-mutual-email.body":
    "Name the email of someone you know here so we can vouch you in faster; the field stays optional.",

  "changelog.entries.report-form-guide-split.title":
    "The report form and the reporting guide are now separate pages",
  "changelog.entries.report-form-guide-split.body":
    "The reporting guide, its principles and the public moderation log now have a dedicated page, linked both ways.",

  "changelog.entries.safety-page-report-form.title":
    "Reporting a concern goes straight to the form",
  "changelog.entries.safety-page-report-form.body":
    "The safety page links to the in-app report form, and its vouching explanation matches how joining works.",

  "changelog.entries.public-profile-eligibility-live.title":
    "Public profiles you can actually earn.",
  "changelog.entries.public-profile-eligibility-live.body":
    "Progress tracks writing you published, events you hosted, vouches, endorsements and time showing up.",

  "changelog.entries.public-profile-eligibility-tracker.title":
    "A clearer path to a public profile.",
  "changelog.entries.public-profile-eligibility-tracker.body":
    "You see the essentials, how contributions, trust and participation add up, and the next step forward.",

  "changelog.entries.how-communities-work-page.title":
    "A clearer welcome to communities",
  "changelog.entries.how-communities-work-page.body":
    "Homepage community cards open a page on how communities work and why they matter before you ask to join.",

  "changelog.entries.guidelines-read-gate.title":
    "Read the guidelines through before you agree",
  "changelog.entries.guidelines-read-gate.body":
    "They open with the hard lines, how to report harm, and what follows a breach, from a warning to removal.",

  "changelog.entries.guidelines-in-sheet.title":
    "Read the community guidelines without losing your place",
  "changelog.entries.guidelines-in-sheet.body":
    "On the invite request and onboarding they slide up in a sheet you read and close in place; your text stays.",

  "changelog.entries.meganav-highlight-illustrations.title":
    "Illustrated menus in the top navigation",
  "changelog.entries.meganav-highlight-illustrations.body":
    "Each menu opens with a hand-drawn scene of its highlight: people event, the city, support, culture, work.",

  "changelog.entries.coming-out-guide-public.title":
    "The coming-out guide is open to everyone again",
  "changelog.entries.coming-out-guide-public.body":
    "It was locked behind sign-in by accident; it is a support page and reads without an account once more.",

  "changelog.entries.poem-editor-v2.title":
    "Writing a poem now feels like writing a poem",
  "changelog.entries.poem-editor-v2.body":
    "A live preview sits beside your text, stanzas drag into place, and each poem gets a shareable link.",

  "changelog.entries.under18-open-invite.title":
    "The under-18 message now opens a door instead of closing one",
  "changelog.entries.under18-open-invite.body":
    "The note leads with what is open to everyone: the library, the magazine and our resources, no account needed.",

  "changelog.entries.communities-explained.title":
    "A clearer look at how communities work",
  "changelog.entries.communities-explained.body":
    "It covers what a community is, how you join and why it matters, with a way into the ones already here.",

  "changelog.entries.smoother-drag-reorder.title": "Smoother drag-to-reorder",
  "changelog.entries.smoother-drag-reorder.body":
    "Grab a persona row by its handle and the others glide out of the way; the arrows stay for keyboard users.",

  "changelog.entries.poem-translations.title": "Add translations of a poem",
  "changelog.entries.poem-translations.body":
    "A poem can hold the original beside its translations, each named, and readers switch with a tap.",

  "changelog.entries.reframe-your-photos.title": "Reframe your photos",
  "changelog.entries.reframe-your-photos.body":
    "Pan and zoom to choose exactly how an uploaded photo is framed before saving, for profiles, personas and more.",

  "changelog.entries.guidelines-agree-self-tick.title":
    "The guidelines box now ticks itself once you've read to the end",
  "changelog.entries.guidelines-agree-self-tick.body":
    "The guidelines open in a sheet, confirm unlocks at the end and ticks the box; a stray click leaves it alone.",

  "changelog.entries.adults-only-explainer-modal.title":
    "“Here's why we're 18+” opens right where you are",
  "changelog.entries.adults-only-explainer-modal.body":
    "A quiet sheet opens over the age check; read it, close it, and everything you typed is still there.",

  "changelog.entries.adults-only-explainer.title":
    "“Here's why we're 18+” now actually says why",
  "changelog.entries.adults-only-explainer.body":
    "Eligibility now explains why QueerPulse is adults-only and why under-18s still belong in queer community.",

  "changelog.entries.persona-excerpt-crash-fix.title":
    "Adding a page excerpt no longer breaks the profile",
  "changelog.entries.persona-excerpt-crash-fix.body":
    "One filled field of an excerpt or menu detail left the page blank; it now shows what you added so far.",

  "changelog.entries.poem-line-break-fix.title": "Poem line breaks now stick",
  "changelog.entries.poem-line-break-fix.body":
    "Pasting a poem ran the lines together; each verse now keeps its own line, exactly as you typed or pasted it.",

  "changelog.entries.poet-rich-poems.title": "Write and read poems in full",
  "changelog.entries.poet-rich-poems.body":
    "Poet profiles get an editor with stanzas, section breaks, notes, italics and bold, and a roomy reading view.",

  "changelog.entries.persona-editor-drag-reorder.title":
    "Drag to reorder items on a persona",
  "changelog.entries.persona-editor-drag-reorder.body":
    "The grip handle drags with a finger or a mouse and the list reshuffles live; the arrows stay for keyboard use.",

  "changelog.entries.persona-item-link-picker-size.title":
    "Fixed oversized inline fields in a few editors",
  "changelog.entries.persona-item-link-picker-size.body":
    "The persona link-type picker, film submission content notes and business photo-link boxes are compact again.",

  "changelog.entries.persona-editor-wide-sheet.title":
    "Editing a persona section now opens a roomy sheet from the bottom",
  "changelog.entries.persona-editor-wide-sheet.body":
    "Projects, roles and photos edit in a wide sheet with fields side by side; phones keep the full-width sheet.",

  "changelog.entries.community-featured-cards.title":
    "Featured communities get the full spotlight card, plus cover photos",
  "changelog.entries.community-featured-cards.body":
    "The homepage card shows cover image, category, who runs it and real member faces; owners can add a cover.",

  "changelog.entries.media-in-use-references.title":
    "See where each uploaded image is used, and what's safe to delete",
  "changelog.entries.media-in-use-references.body":
    "Your uploads and the admin images console link to every place a picture is used and flag unreferenced ones.",

  "changelog.entries.homepage-featured-photo-fix.title":
    "Featured members' photos show on the homepage again",
  "changelog.entries.homepage-featured-photo-fix.body":
    "The spotlight served each portrait as a broken image; it now resolves photos like every other avatar.",

  "changelog.entries.admin-media-filter-by-uploader.title":
    "Admins can filter uploaded images by who sent them",
  "changelog.entries.admin-media-filter-by-uploader.body":
    "Narrow the grid to one member by searching a name or handle, or by tapping an uploader's name on any file.",

  "changelog.entries.persona-preview-banner-bleed.title":
    "Persona banners now run edge-to-edge on your profile",
  "changelog.entries.persona-preview-banner-bleed.body":
    "The cover on the “Also working as” card fills it fully, matching the look on each persona's own page.",

  "changelog.entries.magazine-archive-truthful-hero.title":
    "The magazine archive shows only real editions now",
  "changelog.entries.magazine-archive-truthful-hero.body":
    "Figures like “nine issues since 2024” stay in the preview; the live page opens on the real back issues.",

  "changelog.entries.persona-families-expansion.title":
    "Personas now fit many more crafts",
  "changelog.entries.persona-families-expansion.body":
    "Six new page styles, a salon chair, a runway and a movement poster among them, plus dozens of new professions.",

  "changelog.entries.pole-dancer-persona.title": "Pole dancer personas",
  "changelog.entries.pole-dancer-persona.body":
    "One persona holds both the shows you perform and the classes you teach.",

  "changelog.entries.astrologer-persona.title":
    "New astrologer personas, with their own celestial page",
  "changelog.entries.astrologer-persona.body":
    "The chart page lists your readings numbered like houses, the sky today, and what to bring to a reading.",

  "changelog.entries.crisp-profile-photos.title":
    "Profile photos are sharper on member pages",
  "changelog.entries.crisp-profile-photos.body":
    "The large portrait requests a resolution that matches the space it fills, so it comes through sharp.",

  "changelog.entries.developer-persona-banner.title":
    "Developer personas can show a banner again",
  "changelog.entries.developer-persona-banner.body":
    "Developer, maker and other builder personas were hiding the cover you uploaded; it now shows across the top.",

  "changelog.entries.persona-preview-edit-hidden.title":
    "Previewing your profile as a visitor now hides your Edit controls",
  "changelog.entries.persona-preview-edit-hidden.body":
    "The Edit button disappears in visitor preview, so what you see matches what other people see.",

  "changelog.entries.persona-solo-card-wide.title":
    "A single persona with a cover now fills the space",
  "changelog.entries.persona-solo-card-wide.body":
    "The card lays out wide with the cover beside the details; sparser personas keep the compact card.",

  "changelog.entries.persona-performance-row-mobile.title":
    "Persona performance lists now read cleanly on phones",
  "changelog.entries.persona-performance-row-mobile.body":
    "Year, title and venue each take their own line on a narrow screen, so titles stop breaking letter by letter.",

  "changelog.entries.endorse-persona-by-owner-name.title":
    "Endorsing an unnamed persona now uses your name",
  "changelog.entries.endorse-persona-by-owner-name.body":
    "When a persona is named only after its craft, the endorse dialog speaks of the person by their first name.",

  "changelog.entries.landing-featured-member-card.title":
    "A richer featured-member card on the homepage",
  "changelog.entries.landing-featured-member-card.body":
    "A large portrait, their own words and a profile link, rotating through everyone we have highlighted.",

  "changelog.entries.session-expiry-csrf-fix.title":
    "Fewer surprise “session expired” sign-outs",
  "changelog.entries.session-expiry-csrf-fix.body":
    "A valid session could be signed out, mostly with several tabs open; it now recovers quietly on its own.",

  "changelog.entries.persona-image-remove-confirm.title":
    "A quick check before you remove a persona photo",
  "changelog.entries.persona-image-remove-confirm.body":
    "Removing an avatar, cover or item image asks you to confirm first, so a stray tap on the trash icon is safe.",

  "changelog.entries.persona-craft-pass.title":
    "Personas look and feel better everywhere",
  "changelog.entries.persona-craft-pass.body":
    "Dark mode stays crisp, the directory goes past 40 people and opens faster, and you can preview while editing.",

  "changelog.entries.persona-audit-hardening.title":
    "Personas: a polish and safety pass",
  "changelog.entries.persona-audit-hardening.body":
    "Back warns before losing unsaved edits, and only the creator can rename, unpublish or delete a shared persona.",

  "changelog.entries.persona-followers-owner-view.title":
    "See who follows your persona",
  "changelog.entries.persona-followers-owner-view.body":
    "Open the followers of a persona you own to see who keeps up with your work; for others it stays private.",

  "changelog.entries.persona-image-reuse-uploads.title":
    "Reuse a photo you've already uploaded",
  "changelog.entries.persona-image-reuse-uploads.body":
    "Each image slot offers your past uploads beside a new file, so one shot serves several personas.",

  "changelog.entries.persona-banner-quality.title": "Crisper persona banners",
  "changelog.entries.persona-banner-quality.body":
    "Banners keep more detail, so a full-width cover stays sharp on big screens; re-upload an old one to get it.",

  "changelog.entries.modal-close-scroll-jump.title":
    "No more page jump when closing a dialog",
  "changelog.entries.modal-close-scroll-jump.body":
    "Closing a dialog leaves you exactly where you were, with your scroll position restored instantly.",

  "changelog.entries.persona-gallery-multi-add.title":
    "Add several photos to your gallery at once",
  "changelog.entries.persona-gallery-multi-add.body":
    "Pick a batch from your device or past uploads and they all land in the gallery together, up to six photos.",

  "changelog.entries.persona-gallery-lightbox.title":
    "Tap a persona photo to see it full-screen",
  "changelog.entries.persona-gallery-lightbox.body":
    "The photo opens uncropped, with on-screen arrows and arrow keys to move between shots.",

  "changelog.entries.persona-gig-images.title": "Add a photo to your gigs",
  "changelog.entries.persona-gig-images.body":
    "Gig and show items in the persona editor take an image, so your featured set list has a real photo.",

  "changelog.entries.persona-save-all-changes.title":
    "Save your persona in one go",
  "changelog.entries.persona-save-all-changes.body":
    "A running list shows what you changed, and one Save writes it all.",

  "changelog.entries.persona-page-motion.title":
    "Persona pages that move with you",
  "changelog.entries.persona-page-motion.body":
    "Sections ease into view as you scroll, with a rhythm suited to each look; reduced motion is respected.",

  "changelog.entries.endorse-with-note.title": "Endorse a persona with a note",
  "changelog.entries.endorse-with-note.body":
    "A window takes a short note on why the work is worth backing; tap Endorsed later to edit or withdraw it.",

  "changelog.entries.persona-banner-bleed.title":
    "Let your persona banner bleed into the page",
  "changelog.entries.persona-banner-bleed.body":
    "The Banner edge option under Presence keeps your cover contained or fades it into the page, on every look.",

  "changelog.entries.persona-hero-actions-tidy.title":
    "A tidier action row on persona pages",
  "changelog.entries.persona-hero-actions-tidy.body":
    "Message and Follow lead the row, Share and Report sit in an overflow menu, and your counts rest on one line.",

  "changelog.entries.fix-member-filter-collapse.title":
    "Tidier filters on the member directory",
  "changelog.entries.fix-member-filter-collapse.body":
    "A collapsed filter group shows only its heading, so the panel reads as a clean menu.",

  "changelog.entries.fix-persona-hero-theme-colors.title":
    "Persona status and social links now match your theme",
  "changelog.entries.fix-persona-hero-theme-colors.body":
    "On dark looks like the stage style, availability and social icons follow your persona's colours.",

  "changelog.entries.persona-photo-gallery.title":
    "Add a photo gallery to your persona",
  "changelog.entries.persona-photo-gallery.body":
    "The gallery holds up to six photos.",

  "changelog.entries.persona-project-links.title":
    "Add links to individual projects",
  "changelog.entries.persona-project-links.body":
    "Each project on your persona can carry its own link, such as a GitHub repo.",

  "changelog.entries.fix-persona-avatar-overlap.title":
    "Persona photos no longer overlap the title",
  "changelog.entries.fix-persona-avatar-overlap.body":
    "On some looks the photo spilled out over the name and buttons; it now sits inside its frame at the right size.",

  "changelog.entries.network-modal-search.title": "Search your network lists",
  "changelog.entries.network-modal-search.body":
    "The Connected and Vouched for lists have a search box, so a long list filters down to a name instantly.",

  "changelog.entries.profile-your-network.title":
    "See your network on your own profile",
  "changelog.entries.profile-your-network.body":
    "A private Your network row lists your connections and vouches both ways; tap a chip for the full list.",

  "changelog.entries.fix-page-top-nav-overlap.title":
    "Page content no longer hides under the top menu",
  "changelog.entries.fix-page-top-nav-overlap.body":
    "Every page reserves space for the floating top menu in one shared place, so headings stay clear of it.",

  "changelog.entries.nav-rail-redesign.title": "A clearer main menu",
  "changelog.entries.nav-rail-redesign.body":
    "Pick a section from the rail and its links appear beside it with a small preview, so there is less hunting.",

  "changelog.entries.persona-photo-enlarge.title":
    "Tap a persona's photo to see it full-size",
  "changelog.entries.persona-photo-enlarge.body":
    "The avatar opens full-screen like on a regular profile; tap outside, use close or press Esc to dismiss.",

  "changelog.entries.persona-mobile-hero.title":
    "Personas look at home on your phone",
  "changelog.entries.persona-mobile-hero.body":
    "The header uses the same centred column as your profile, with full-width action buttons within thumb reach.",

  "changelog.entries.fix-persona-save-conflict.title":
    "Saving a second persona no longer throws an error",
  "changelog.entries.fix-persona-save-conflict.body":
    "An address already in use error hit anyone with more than one persona; a blank handle now counts as none.",

  "changelog.entries.magazine-desk-two-tracks.title":
    "Two tracks on the magazine desk: Highlights and Issue",
  "changelog.entries.magazine-desk-two-tracks.body":
    "Highlights stay apart from pieces bound for an issue; switch with a tap and move any piece between them.",

  "changelog.entries.photo-metadata-strip-hardening.title":
    "Stronger removal of hidden location data from your photos",
  "changelog.entries.photo-metadata-strip-hardening.body":
    "Hidden metadata is stripped in your browser before the photo leaves your device, or the upload is blocked.",

  "changelog.entries.fix-persona-cover-overlay-leak.title":
    "Persona banners show cleanly once you upload one",
  "changelog.entries.fix-persona-cover-overlay-leak.body":
    "On musician and DJ personas the empty-state texture kept dimming your banner; it clears once a banner is set.",

  "changelog.entries.members-filter-panel-polish.title":
    "A calmer member-directory filter panel",
  "changelog.entries.members-filter-panel-polish.body":
    "Filters sit in one panel with clean dividers, and every header responds to hover and keyboard focus.",

  "changelog.entries.fix-persona-stage-dark-legibility.title":
    "Persona pages stay readable in dark mode",
  "changelog.entries.fix-persona-stage-dark-legibility.body":
    "The stage and writer styles turned dark on dark; both now stay legible in either theme.",

  "changelog.entries.fix-persona-preview-avatar.title":
    "Persona photos now appear in the live preview, and the avatar is round again",
  "changelog.entries.fix-persona-preview-avatar.body":
    "A fresh avatar or cover shows in the editor preview right away, with no stray square around the avatar.",

  "changelog.entries.fix-vouch-success-self-face.title":
    "Your vouch confirmation now shows your real face",
  "changelog.entries.fix-vouch-success-self-face.body":
    "The confirmation could show a demo profile in your place; it always shows your own avatar and initials now.",

  "changelog.entries.persona-readiness-estimate.title":
    "The persona readiness estimate now reflects what's really left",
  "changelog.entries.persona-readiness-estimate.body":
    "Quick estimate counts all that is still worth adding, like a cover or social link, and fills only when done.",

  "changelog.entries.fix-persona-item-drawer-scroll.title":
    "Scroll to every field when editing a showcase item",
  "changelog.entries.fix-persona-item-drawer-scroll.body":
    "The edit panel for a gig or project stays within the screen on phones, so every field and Save are reachable.",

  "changelog.entries.my-uploads.title":
    "See and manage everything you've uploaded",
  "changelog.entries.my-uploads.body":
    "My uploads in Settings lists every picture you uploaded, flags those in use, and lets you delete duplicates.",

  "changelog.entries.profile-photo-picker.title":
    "Reuse a photo you've already uploaded",
  "changelog.entries.profile-photo-picker.body":
    "The picker sets your profile photo from past uploads, your device or Google, and tidies old uploads.",

  "changelog.entries.fix-persona-image-persistence.title":
    "Uploaded photos stay put after editing",
  "changelog.entries.fix-persona-image-persistence.body":
    "Saving leaves an image you did not touch alone, so persona, profile, work and listing photos stay put.",

  "changelog.entries.dark-ghost-button-contrast.title":
    "Outlined buttons are legible in dark mode",
  "changelog.entries.dark-ghost-button-contrast.body":
    "Outlined buttons like Share were nearly invisible on dark grounds; they now meet contrast guidelines.",

  "changelog.entries.admin-media-delete-and-preview-fix.title":
    "Admins can delete stored files, and large previews no longer hide the controls",
  "changelog.entries.admin-media-delete-and-preview-fix.body":
    "Tall previews are capped so file actions stay reachable, and a file can be deleted from its details panel.",

  "changelog.entries.persona-editor-live-preview.title":
    "The persona editor preview updates as you type",
  "changelog.entries.persona-editor-live-preview.body":
    "Name, tagline, bio, avatar, cover, accent and call to action all update in the preview before you save.",

  "changelog.entries.fix-uploaded-avatar-not-showing.title":
    "Uploaded profile photos now show after saving",
  "changelog.entries.fix-uploaded-avatar-not-showing.body":
    "A saved profile photo could come back broken after a reload; your portrait now shows reliably everywhere.",

  "changelog.entries.fix-image-preview-csp.title":
    "Image previews show again when uploading",
  "changelog.entries.fix-image-preview-csp.body":
    "A security policy blocked the local preview of a freshly picked photo; it now shows while it uploads.",

  "changelog.entries.use-google-profile-photo.title":
    "Use your Google photo on your profile",
  "changelog.entries.use-google-profile-photo.body":
    "If you signed in with Google and have no photo yet, the profile editor offers a Use Google photo button.",

  "changelog.entries.skip-link-keyboard-only.title":
    "“Skip to main content” now stays out of the way",
  "changelog.entries.skip-link-keyboard-only.body":
    "The shortcut sometimes flashed into view during ordinary browsing; it appears only when you tab to it now.",

  "changelog.entries.enlarge-profile-photo.title":
    "Tap a profile photo to see it up close",
  "changelog.entries.enlarge-profile-photo.body":
    "The full version opens large so you see who they are before reaching out; tap anywhere or press Esc to close.",

  "changelog.entries.tap-notification-to-profile.title":
    "Tap a notification to open the profile",
  "changelog.entries.tap-notification-to-profile.body":
    "When someone accepts your invite or connection, the whole notification opens their profile.",

  "changelog.entries.more-push-notifications.title":
    "More of what matters now reaches you as a push",
  "changelog.entries.more-push-notifications.body":
    "Push covers connection requests, mentions, replies on your threads, vouches and changes to events you attend.",

  "changelog.entries.localized-push-notifications.title":
    "Push notifications in your language",
  "changelog.entries.localized-push-notifications.body":
    "With the app set to Portuguese, system pushes like an event reminder arrive in Portuguese.",

  "changelog.entries.magazine-desk-workspace-nav.title":
    "A dedicated workspace for the magazine desk",
  "changelog.entries.magazine-desk-workspace-nav.body":
    "Editor screens get a left-hand navigation with Desk, Pitches and Issue, plus Cmd+K jump-to and Since Friday.",
  "changelog.entries.richer-push-notifications.title":
    "Push notifications that show who and what",
  "changelog.entries.richer-push-notifications.body":
    "A message shows its sender and photo, a reminder shows the event cover, and messages group by conversation.",

  "changelog.entries.admin-uploaded-images.tag":
    "Staff tool: the admin console",
  "changelog.entries.admin-uploaded-images.title":
    "Admins can browse every uploaded image",
  "changelog.entries.admin-uploaded-images.body":
    "Each file shows its owner, storage metadata and a real content-type check, for security review.",

  "changelog.entries.events-and-my-events-merged.title":
    "Events and Your events are now one page",
  "changelog.entries.events-and-my-events-merged.body":
    "Both live at /events with a My events / Discover switch; it opens on your dashboard when you have events on.",

  "changelog.entries.trust-network-legend-withdrawn.title":
    "The trust-network legend now explains dashed lines",
  "changelog.entries.trust-network-legend-withdrawn.body":
    "The legend names the dashed red line as Withdrawn vouch, so a retracted vouch is easy to spot on the map.",

  "changelog.entries.trust-network-replay-timeline.title":
    "Trust Network replay now tells the story person by person",
  "changelog.entries.trust-network-replay-timeline.body":
    "Replay walks one connection at a time in join order, names who joined and when, and lights the side-list row.",

  "changelog.entries.pronouns-on-member-cards.title":
    "Richer new-member cards in the feed",
  "changelog.entries.pronouns-on-member-cards.body":
    "Pronouns beside the name, where someone is based and what they are into; location hides on private profiles.",

  "changelog.entries.onboarding-join-and-leave.title":
    "Join (and leave) communities during sign-up",
  "changelog.entries.onboarding-join-and-leave.body":
    "Tap a joined suggestion again to leave it; suggestions cover only fully open communities you join in one tap.",

  "changelog.entries.saved-and-searched-lists-load.title":
    "Saved events and searched lists load again instead of erroring",
  "changelog.entries.saved-and-searched-lists-load.body":
    "The Saved tab, message search, one-author magazine filter and moderation-queue search return results again.",

  "changelog.entries.admin-overview-stat-grid-responsive.title":
    "The admin dashboard stat cards fit the screen on mobile",
  "changelog.entries.admin-overview-stat-grid-responsive.body":
    "The four headline cards wrap down to two, then one, as the screen narrows, so each stays readable on a phone.",

  "changelog.entries.trust-network-mobile-graph-first.title":
    "The Trust Network opens on the graph on mobile",
  "changelog.entries.trust-network-mobile-graph-first.body":
    "Tap anyone on the connection graph to slide up their vouch details, then swipe it away for the full picture.",

  "changelog.entries.magazine-article-versions.title":
    "Article drafts now keep a full version history",
  "changelog.entries.magazine-article-versions.body":
    "Every filed draft and manual save keeps a version; editors compare it with the current draft and restore any.",

  "changelog.entries.magazine-article-comments.title":
    "Threaded notes on article drafts",
  "changelog.entries.magazine-article-comments.body":
    "Editors can leave notes on an article, reply to each other, and resolve a note once it is handled.",

  "changelog.entries.magazine-desk-live-notifications.title":
    "The magazine desk's activity panel now shows real editorial events",
  "changelog.entries.magazine-desk-live-notifications.body":
    "Each entry says who did what and when, and links straight to the piece.",

  "changelog.entries.magazine-desk-wave-b-fixes.title":
    "Archive search, contents blurbs, and kill-fee terms, now real",
  "changelog.entries.magazine-desk-wave-b-fixes.body":
    "Archive search finds published pieces, contents blurbs save, and contributors see real kill-fee terms.",

  "changelog.entries.magazine-commission-editor-fix.title":
    "Commissioning a piece works on a brand-new magazine",
  "changelog.entries.magazine-commission-editor-fix.body":
    "Commissions on a fresh magazine failed with an editorId error; they now carry your signed-in editor identity.",

  "changelog.entries.magazine-issue-production.title": "Issue production",
  "changelog.entries.magazine-issue-production.body":
    "Set the running order, cover and coverlines, curate the digest and social cards, then ship with a checklist.",

  "changelog.entries.events-page-utility-redesign.title":
    "A cleaner, faster events page",
  "changelog.entries.events-page-utility-redesign.body":
    "The header holds the My events / Discover switch and one place to host, plus a Next up highlight and search.",

  "changelog.entries.magazine-writer-workspace.title": "The writer workspace",
  "changelog.entries.magazine-writer-workspace.body":
    "Writers get one place for their assignments, pitches and payments, where they choose a byline and file drafts.",

  "changelog.entries.persona-discovery-nudges.title":
    "Personas, easier to discover",
  "changelog.entries.persona-discovery-nudges.body":
    "Dismissible nudges to make a persona now sit on your profile, at the foot of the directory and in sign-up.",

  "changelog.entries.magazine-deck-editor-redesign.title":
    "The slide-deck editor, redesigned",
  "changelog.entries.magazine-deck-editor-redesign.body":
    "Now matches the magazine desk, with a live preview, per-slide character budgets and a publish checklist.",

  "changelog.entries.magazine-desk-redesign.title":
    "The magazine editor desk, redesigned",
  "changelog.entries.magazine-desk-redesign.body":
    "A live dashboard with pipeline, board and issue-plan views, a pitch inbox, saved views, Cmd+K and shortcuts.",

  "changelog.entries.persona-directory-redesign.title":
    "The persona directory, redesigned",
  "changelog.entries.persona-directory-redesign.body":
    "Personas now sit in six craft families, from Stage to Table, and cards show tags and a follower count.",

  "changelog.entries.persona-editor-redesign.title":
    "A redesigned editor for your personas",
  "changelog.entries.persona-editor-redesign.body":
    "A section rail on the left, a live preview beside your edits, and richer fields for gigs and projects.",

  "changelog.entries.magazine-article-editor.title":
    "The block-based article editor, live",
  "changelog.entries.magazine-article-editor.body":
    "Write in paragraphs, headings, pull quotes, images, Q&As and stat rows, with a slash menu and word counts.",

  "changelog.entries.magazine-piece-record.title":
    "The full piece record, opened",
  "changelog.entries.magazine-piece-record.body":
    "Brief, care and consent, money, history, reader letters; publishing waits for consent and sensitivity read.",

  "changelog.entries.persona-dashboard-redesign.title":
    "Your personas, in one redesigned dashboard",
  "changelog.entries.persona-dashboard-redesign.body":
    "Each card shows a readiness ring or status pill, availability and co-owners; a new one takes two guided steps.",

  "changelog.entries.persona-pages-redesigned.title":
    "Persona pages, redesigned for every craft",
  "changelog.entries.persona-pages-redesigned.body":
    "A stage marquee with booking details, a studio wall with a lightbox, a workshop sheet or a menu card.",

  "changelog.entries.persona-page-unavailable-reasons.title":
    "Persona pages now tell you why they're unavailable",
  "changelog.entries.persona-page-unavailable-reasons.body":
    "It says private, members-only or removed; your own unpublished page shows a preview with a readiness banner.",

  "changelog.entries.meet-the-table.title": "See who's at the table",
  "changelog.entries.meet-the-table.body":
    "Supper club pages show the table from above, with host, guests and open seats; tap someone to read about them.",

  "changelog.entries.settings-mobile-nav-strips.title":
    "Easier settings and profile editing on your phone",
  "changelog.entries.settings-mobile-nav-strips.body":
    "A compact tab strip stays pinned atop Settings and Edit profile as you scroll, so you can jump to any section.",

  "changelog.entries.places-card-mobile-foot.title":
    "Tidier “Places you run” cards on mobile",
  "changelog.entries.places-card-mobile-foot.body":
    "On a phone the reference number sits on its own row above a clean row of Edit, Delete and View listing.",

  "changelog.entries.vouch-for-a-safe-space.title": "Vouch for a safe space",
  "changelog.entries.vouch-for-a-safe-space.body":
    "Add your vouch to a venue's safe-space page, with an optional note and how you know the place, or anonymously.",

  "changelog.entries.my-events-change-list-live.title":
    "See what's changed in My Events",
  "changelog.entries.my-events-change-list-live.body":
    "The bell opens a running list of updates to events you RSVP'd to or were invited to, each marked unread.",

  "changelog.entries.applications-inside-work-hub.title":
    "Applications moved into your Work hub",
  "changelog.entries.applications-inside-work-hub.body":
    "They sit at the top of Work, alongside mentorship and skills; open Work from the profile menu to find them.",

  "changelog.entries.invite-only-community-tier.title":
    "Invite-only communities are gated again",
  "changelog.entries.invite-only-community-tier.body":
    "Directory cards, the community page and the join sheet now show the real join policy and ask for an invite.",

  "changelog.entries.navbar-wordmark-no-wrap.title":
    "The QueerPulse logo no longer stacks up",
  "changelog.entries.navbar-wordmark-no-wrap.body":
    "The wordmark in the top bar stays on a single line at every screen width.",

  "changelog.entries.mobile-edit-profile-refresh.title":
    "Editing your profile matches the new look",
  "changelog.entries.mobile-edit-profile-refresh.body":
    "On a phone it shares the centered layout, with a round photo up top and Status and Visibility on one line.",

  "changelog.entries.mobile-profile-header-refresh.title":
    "A cleaner profile on your phone",
  "changelog.entries.mobile-profile-header-refresh.body":
    "A centered photo and name, a roomier stats row and tidier buttons make saying hello and vouching clearer.",

  "changelog.entries.profile-edit-save-bar-mobile.title":
    "Saving your profile on a phone just works",
  "changelog.entries.profile-edit-save-bar-mobile.body":
    "Save and Discard sit cleanly above the bottom navigation and share the full width on narrow screens.",

  "changelog.entries.follow-topics-you-care-about.title":
    "Follow the topics you care about",
  "changelog.entries.follow-topics-you-care-about.body":
    "Tap Follow on any topic; your follows are saved to your account and travel with you across devices.",

  "changelog.entries.event-change-alerts.title": "Know when an event changes",
  "changelog.entries.event-change-alerts.body":
    "A notification arrives when an event you RSVP'd to or were invited to moves its time or place.",

  "changelog.entries.forms-that-really-submit.title":
    "Forms across the app now really submit",
  // Body corrected on 26 Aug 2026: "send" read as email. They store; the team
  // picks the submissions up in the app.
  "changelog.entries.forms-that-really-submit.body":
    "Contact, grant, panel and safe-space nomination forms keep what you write for the team to pick up.",

  "changelog.entries.save-events-for-later.title": "Save events for later",
  "changelog.entries.save-events-for-later.body":
    "Tap Save on any event to bookmark it; everything you save shows under the Saved tab in My Events.",

  "changelog.entries.collections-are-here.title":
    "Group your saves into collections",
  "changelog.entries.collections-are-here.body":
    "Gather saved people, places and posts into named collections, such as a reading list or a shortlist of spaces.",

  "changelog.entries.your-mentions-in-one-place.title":
    "Every mention, in one place",
  "changelog.entries.your-mentions-in-one-place.body":
    "An @-mention in a forum thread or a community post lands in your Mentions inbox so you can catch up.",

  "changelog.entries.new-moderation-tools.title":
    "More tools for the moderation team",
  "changelog.entries.new-moderation-tools.body":
    "Verify or restrict a member, manage community moderators, decide reading-group proposals, publish records.",

  "changelog.entries.reports-reach-the-team.title":
    "Reports now reach the moderation team",
  "changelog.entries.reports-reach-the-team.body":
    "A forum-post report reaches moderators reliably, a failed send offers retry, and you can report any reply.",

  "changelog.entries.chat-recovers-after-reconnect.title":
    "Chat catches up when you're back online",
  "changelog.entries.chat-recovers-after-reconnect.body":
    "A failed offline message sends itself on reconnect, and a banner shows when you are offline or reconnecting.",

  "changelog.entries.honest-live-states.title": "What you see is real",
  "changelog.entries.honest-live-states.body":
    "Sample press clippings, voices and inventory are gone, and controls still being wired up are clearly marked.",

  "changelog.entries.community-activity-in-your-feed.title":
    "Your feed now shows what's happening in your communities",
  "changelog.entries.community-activity-in-your-feed.body":
    "Posts, announcements, events, threads and new members flow in; you can share an event or thread there.",

  "changelog.entries.assignable-staff-roles.title":
    "Admins can now assign magazine staff roles",
  "changelog.entries.assignable-staff-roles.body":
    "The member directory grants Magazine Editor or Writer, and the editorial desk follows the Editor role.",
  "changelog.entries.assignable-staff-roles.tag": "Open the member directory",

  "changelog.entries.feed-scroll-no-longer-sticks.title":
    "Your feed scrolls smoothly again",
  "changelog.entries.feed-scroll-no-longer-sticks.body":
    "Mouse or trackpad scrolling over the feed, notifications, members and events could stick; now it scrolls.",

  "changelog.entries.fresh-feed-card-layout.title":
    "A fresh look for your feed",
  "changelog.entries.fresh-feed-card-layout.body":
    "Every card shares one cleaner layout and sits two to a row on wider screens, so you browse more at a glance.",

  "changelog.entries.feature-communities-cta-jump.title":
    "“Choose communities” now takes you straight to the picker",
  "changelog.entries.feature-communities-cta-jump.body":
    "The button on the Communities block opens Edit profile already scrolled to the communities picker.",
  "changelog.entries.feature-communities-cta-jump.tag": "Choose communities",

  "changelog.entries.live-homepage-curated-sections.title":
    "The homepage now shows real, admin-curated people and communities",
  "changelog.entries.live-homepage-curated-sections.body":
    "Member, community and changemaker sections show the team's picks; each stays hidden until something is chosen.",

  "changelog.entries.featured-homepage-consent-toggle.title":
    "Opt in to being featured on the homepage",
  "changelog.entries.featured-homepage-consent-toggle.body":
    'A new Privacy toggle lets admins feature you; it starts off and needs your profile set to "Open to connect".',
  "changelog.entries.featured-homepage-consent-toggle.tag":
    "Open your privacy settings",

  "changelog.entries.mobile-profile-top-breathing-room.title":
    "A calmer top on mobile profiles",
  "changelog.entries.mobile-profile-top-breathing-room.body":
    "Avatar and details sit clear of the header, and the “Queer Pulse” wordmark left the top strip on inner pages.",

  "changelog.entries.accessible-names-screen-readers.title":
    "Screen readers now name every control",
  "changelog.entries.accessible-names-screen-readers.body":
    "Icon-only buttons and switches announce a clear name, and an automatic check keeps it that way.",

  "changelog.entries.icons-not-text-symbols.title":
    "Crisper icons in place of text symbols",
  "changelog.entries.icons-not-text-symbols.body":
    "Arrows, carets, drag handles and clock marks are real icons now, sharp everywhere and read by screen readers.",

  "changelog.entries.message-alerts-out-of-notifications.title":
    "New-message alerts moved out of the notifications centre",
  "changelog.entries.message-alerts-out-of-notifications.body":
    'New direct messages count on the message icon, and "You have a new message" rows leave your Notifications tab.',

  "changelog.entries.shared-ui-consistency.title":
    "Smoother, more consistent dialogs and forms",
  "changelog.entries.shared-ui-consistency.body":
    "Every dialog now traps keyboard focus, closes on Escape in the right order and returns you to where you were.",

  "changelog.entries.balanced-feed-grid.title": "A more balanced home feed",
  "changelog.entries.balanced-feed-grid.body":
    "Light cards like new members sit two or more to a row in a grid, while posts keep the full width.",

  "changelog.entries.moderation-outcome-notifications.title":
    "You'll now hear the outcome of a moderation decision",
  "changelog.entries.moderation-outcome-notifications.body":
    "A warning, suspension or account closure sends the member a notification with the reason and a link to appeal.",

  "changelog.entries.community-page-polish.title":
    "A friendlier community page",
  "changelog.entries.community-page-polish.body":
    "Share it, confirm before leaving, see every upcoming event under Events, and tabs update the link.",

  "changelog.entries.job-application-status.title":
    "See where your job applications stand",
  "changelog.entries.job-application-status.body":
    "The tracker lists what you applied to, when and where each stands; open a card to revisit your answers.",

  "changelog.entries.data-request-history.title":
    "Your data-request history, in one place",
  "changelog.entries.data-request-history.body":
    "The privacy page lists your past requests with their reference and current status, so you can follow one up.",

  "changelog.entries.community-settings-controls.title":
    "Save, archive, or hand over your community",
  "changelog.entries.community-settings-controls.body":
    "Name, description and house rules save for real in the moderation panel; archive or transfer ownership too.",

  "changelog.entries.feed-keeps-loading.title":
    "The feed keeps loading as you scroll",
  "changelog.entries.feed-keeps-loading.body":
    "It stopped after page one; now it loads more at the end, with a keyboard-friendly “Load more” button.",

  "changelog.entries.faster-first-load.title": "A faster first load",
  "changelog.entries.faster-first-load.body":
    "Interface wording loads per screen as needed, so the app opens quicker on a phone or a slow connection.",

  "changelog.entries.readable-text-contrast.title":
    "Easier-to-read text across the app",
  "changelog.entries.readable-text-contrast.body":
    "Captions, hints and labels in collections, the GIF picker and profile cards now meet accessible contrast.",

  "changelog.entries.ios-splash-screens.title":
    "A polished launch screen on iPhone",
  "changelog.entries.ios-splash-screens.body":
    "The home-screen app shows a branded screen while it starts, and Android notifications get a cleaner badge.",

  "changelog.entries.removed-content-stays-hidden.title":
    "Removed content stays hidden everywhere",
  "changelog.entries.removed-content-stays-hidden.body":
    "Takedowns now vanish from DMs, business and housing listings and personas, and no longer count as unread.",
  "changelog.entries.help-demo-example-live-hidden.title":
    "Help panels no longer show demo examples in live mode",
  "changelog.entries.help-demo-example-live-hidden.body":
    "The “In the demo” example at the end of “About this screen” help appears only while you explore the demo.",

  "changelog.entries.smaller-help-icon.title":
    "A smaller “About this screen” help icon",
  "changelog.entries.smaller-help-icon.body":
    "The icon beside a page title used to grow with the heading; it now keeps one discreet size on every screen.",

  "changelog.entries.community-rules-and-tags-polish.title":
    "Clearer house rules and tags in community details",
  "changelog.entries.community-rules-and-tags-polish.body":
    "House rules show their wording in place of an internal code, and About page tags stay legible in dark mode.",

  "changelog.entries.co-owned-subprofiles.title":
    "Co-own a persona with someone else",
  "changelog.entries.co-owned-subprofiles.body":
    "Invite a member to co-own a subprofile; once they accept, you both manage it and it shows on both profiles.",

  "changelog.entries.smoother-mobile-navigation.title":
    "A smoother way to move around on your phone",
  "changelog.entries.smoother-mobile-navigation.body":
    "The tab bar stays in the browser, each tab remembers your place, and tapping the current tab scrolls to top.",

  "changelog.entries.no-sideways-scroll-on-mobile.title":
    "Pages scroll top-to-bottom on your phone again",
  "changelog.entries.no-sideways-scroll-on-mobile.body":
    "Long links, handles and words wrap onto the next line, and the page is held to your screen's width.",

  "changelog.entries.no-placeholder-people-in-live.title":
    "Live mode now shows only real people",
  "changelog.entries.no-placeholder-people-in-live.body":
    'Wellbeing directory, job applications and magazine bylines show real content or a "still being built" note.',

  "changelog.entries.honest-roadmap-promises.title":
    "The roadmap now keeps its promises, and says no, honestly",
  "changelog.entries.honest-roadmap-promises.body":
    'If a Committed date moves you see why, and a "Not building this, and why" list covers turned-down requests.',

  "changelog.entries.invite-resend-and-qr.title":
    "Resend an invite that ran out, and share it with a QR code",
  "changelog.entries.invite-resend-and-qr.body":
    '"Send again" on an expired invite revives the same link for another week, and every invite carries a QR code.',
  "changelog.entries.invite-resend-and-qr.tag": "Invite someone",

  "changelog.entries.smoother-onboarding-first-minutes.title":
    "A gentler welcome for your first few minutes",
  "changelog.entries.smoother-onboarding-first-minutes.body":
    'Leave setup partway and you pick up where you left off; your "here for" tags show on your profile right away.',

  "changelog.entries.events-open-at-top.title": "Events opens at the top",
  "changelog.entries.events-open-at-top.body":
    "Any tab starts at the top of the page, and the browser's Back button still returns you exactly where you were.",
  "changelog.entries.events-open-at-top.tag": "Browse events",

  "changelog.entries.chat-header-tap-to-profile.title": "A calmer chat header",
  "changelog.entries.chat-header-tap-to-profile.body":
    "Tap the name or photo at the top to open their profile; info and starred messages sit together in the corner.",
  "changelog.entries.chat-header-tap-to-profile.tag": "Open messages",

  "changelog.entries.sheet-close-scroll-jump-fix.title":
    "No more jumping back to the top",
  "changelog.entries.sheet-close-scroll-jump-fix.body":
    "Closing the account sheet partway down a page snapped you to the top; the page now stays where you left it.",

  "changelog.entries.mobile-account-you-tab.title":
    "Your account, one tap away on mobile",
  "changelog.entries.mobile-account-you-tab.body":
    "Your photo in the bottom bar opens profile, connections, saved places, applications and settings in one sheet.",

  "changelog.entries.instagram-style-mobile-profile.title":
    "Your profile, redesigned for your phone",
  "changelog.entries.instagram-style-mobile-profile.body":
    "A compact avatar, a stat row of vouches, communities and personas, a highlights strip and swipeable tabs.",

  "changelog.entries.forum-upvotes-tags-search.title":
    "The forum grew up, upvotes, tags, search and lockable threads",
  "changelog.entries.forum-upvotes-tags-search.body":
    "Upvote threads and replies, sort Active or Unanswered, tap tags like #housing; moderators can close a thread.",
  "changelog.entries.forum-upvotes-tags-search.tag": "Open the forum",
  "changelog.entries.list-business-wizard-overhaul.title":
    "Adding your space to the directory just got a lot easier",
  "changelog.entries.list-business-wizard-overhaul.body":
    "It asks only for a name, where it is and a line about why; type the address or drop a pin on the map.",
  "changelog.entries.list-business-wizard-overhaul.tag": "List your space",
  "changelog.entries.mobile-experience-pass.title":
    "The whole app, tuned for your thumb",
  "changelog.entries.mobile-experience-pass.body":
    "Bigger buttons, chips and switches; menus, filters and dialogs rise from the bottom as sheets you flick away.",

  "changelog.entries.magazine-deck-authoring.title":
    "Editors can now build their own interactive decks",
  "changelog.entries.magazine-deck-authoring.body":
    "Five slide layouts, byline and metadata, reader preview, drafts, and publishing with the “Interactive” tag.",
  "changelog.entries.listings-moderation-console.title":
    "The listings queue is now a real moderation console",
  "changelog.entries.listings-moderation-console.body":
    "Pagination, search by name, submitter or reference, sorting, a live count per status and bulk actions.",

  "changelog.entries.magazine-slide-decks.title":
    "Interactive slide-deck stories, now in the magazine",
  "changelog.entries.magazine-slide-decks.body":
    "Stories tagged Interactive read as full-screen slides: text, photos, animated numbers and comparison sliders.",

  "changelog.entries.real-notification-settings.title":
    "Notification settings that actually do something",
  "changelog.entries.real-notification-settings.body":
    "Each alert type switches on or off, phone push included; safety and account messages always come through.",
  "changelog.entries.platform-wide-search.title":
    "Search now covers the whole platform",
  "changelog.entries.platform-wide-search.body":
    "Results add magazine articles, jobs, housing, resources, workshops and subprofiles, in English and Portuguese.",
  "changelog.entries.save-events-communities.title":
    "Save events and communities, and saves that really stick",
  "changelog.entries.save-events-communities.body":
    "The same bookmark saves an event or a community to your collection, and saving jobs and short films sticks.",
  "changelog.entries.invite-revoke-oversight.title":
    "Take back an invite you've sent",
  "changelog.entries.invite-revoke-oversight.body":
    "Revoke a pending invite from your sent list and the link stops working; admins get an Invites view by status.",
  "changelog.entries.moderation-completeness.title":
    "A more complete moderation toolkit",
  "changelog.entries.moderation-completeness.body":
    "Moderators can take down a profile or a review, which stops counting toward the rating, and lift a suspension.",
  "changelog.entries.account-media-safety.title":
    "Safer handles, cleaner storage",
  "changelog.entries.account-media-safety.body":
    "An old username is held 30 days, replaced photos leave storage, and a suspended member's images stop showing.",
  "changelog.entries.legal-notice-imprint.title":
    "A legal notice (imprint) page",
  "changelog.entries.legal-notice-imprint.body":
    "It sits under Policies, linked from the footer, and says who operates QueerPulse and how to reach us.",
  "changelog.entries.messages-list-virtualization.title":
    "Long chats now scroll smoothly, however big they get",
  "changelog.entries.messages-list-virtualization.body":
    "Only the messages near your screen render, so a thread with thousands of them scrolls as lightly as a new one.",
  "changelog.entries.live-mode-honesty-sweep.title":
    "No more placeholder people, fake confirmations or dead-end buttons",
  "changelog.entries.live-mode-honesty-sweep.body":
    "Prototype pages say coming soon in place of invented people, forms with no home say so, cookie choices stick.",
  "changelog.entries.frontend-reliability-hardening.title":
    "Fewer lost drafts, honest error states and safer shared devices",
  "changelog.entries.frontend-reliability-hardening.body":
    "Leaving a half-done edit warns you, errors offer a retry, and saved items and drafts clear when you sign out.",
  "changelog.entries.screen-help-signs.title":
    "“About this screen” help on every feature",
  "changelog.entries.screen-help-signs.body":
    "A small info button beside each screen title opens a short card on what the screen is for and how to use it.",
  "changelog.entries.performance-cost-hardening.title":
    "Faster search, lighter uploads and steadier busy pages",
  "changelog.entries.performance-cost-hardening.body":
    "Search uses text indexes, photos shrink before upload, and busy lists load in pages with a load more button.",
  "changelog.entries.accessibility-i18n-pwa-hardening.title":
    "Accessibility, translation and offline polish",
  "changelog.entries.accessibility-i18n-pwa-hardening.body":
    "Screen readers hear every field label, shared links get a preview image, and going offline shows a real page.",
  "changelog.entries.launch-hardening-p1.title":
    "Safety, honesty and reliability hardening",
  "changelog.entries.launch-hardening-p1.body":
    "Blocking stops messages, presence, typing and push, and hides your profile; event changes refresh at once.",
  "changelog.entries.remove-listings-from-moderation.title":
    "Moderators can remove directory listings",
  "changelog.entries.remove-listings-from-moderation.body":
    "Remove in the review queue deletes a spam or duplicate submission and pulls a live listing off the directory.",

  "changelog.entries.sent-invites-status-filter.title":
    "Filter the invites you've sent by status",
  "changelog.entries.sent-invites-status-filter.body":
    "All, Pending, Accepted and Expired tabs carry a count, and each invite shows its exact send and expiry times.",

  "changelog.entries.onboarding-one-time-guard.title":
    "Finishing onboarding now sticks",
  "changelog.entries.onboarding-one-time-guard.body":
    "Finishing the welcome flow is recorded; landing on it again sends you to your feed, so your choices stay put.",

  "changelog.entries.trust-network-replay-by-joins.title":
    "Trust-network replay now follows the people, connection by connection",
  "changelog.entries.trust-network-replay-by-joins.body":
    "Replay steps through moments people were vouched for, each with equal time, tracking how the community grew.",
  "changelog.entries.trust-network-invite-vs-vouch.title":
    "See who was invited vs vouched for",
  "changelog.entries.trust-network-invite-vs-vouch.body":
    "Invite connections in the admin trust network get their own colour, plus a legend and hover labels.",
  "changelog.entries.chef-mixologist-therapist-personas.title":
    "Three new persona types: chef, mixologist and therapist",
  "changelog.entries.chef-mixologist-therapist-personas.body":
    "Build a subprofile as a chef, mixologist or therapist, each with a starter template and directory filter.",
  "changelog.entries.connections-card-polish.title": "Tidier connection cards",
  "changelog.entries.connections-card-polish.body":
    "The mutuals line renders properly, and the Connected date shows the day and time down to the minute.",
  "changelog.entries.lightbox-focus-a11y.title":
    "Cleaner focus handling in the photo viewer",
  "changelog.entries.lightbox-focus-a11y.body":
    "Focus stays off the hidden close layer behind a full-screen photo, so screen readers and keys keep working.",
  "changelog.entries.directory-detail-polish.title":
    "A redesigned, more accurate place page",
  "changelog.entries.directory-detail-polish.body":
    "Key details in one row, a compact gallery, main actions beside the name, and Open now uses the venue's clock.",
  "changelog.entries.review-author-avatars.title": "See who left a review",
  "changelog.entries.review-author-avatars.body":
    "Reviews show the writer's photo and link the name to the profile; non-member reviews look the same, unlinked.",
  "changelog.entries.verification-in-context.title":
    "How verification works now lives where you're browsing",
  "changelog.entries.verification-in-context.body":
    "The directory has a short explainer, and each verified listing carries a quiet line pointing to the criteria.",
  "changelog.entries.directory-collapsible-filters.title":
    "Tidier filters on the spaces directory",
  "changelog.entries.directory-collapsible-filters.body":
    "Safe-space and vibe filters tuck behind a Refine toggle with an active count; the drawer stays as you left it.",
  "changelog.entries.safe-spaces-in-directory.title":
    "Verified safe spaces now live in the directory",
  "changelog.entries.safe-spaces-in-directory.body":
    "The badge shows on cards, a Verified safe spaces filter narrows the list, and verified places rank first.",

  "changelog.entries.magazine-desk-polish-sweep.title":
    "Polish across the magazine desk",
  "changelog.entries.magazine-desk-polish-sweep.body":
    "Headings hold in dark mode, a linked deck is editable from the desk, and writers control their byline.",

  "changelog.entries.magazine-piece-messaging.title":
    "Editors and writers can now message each other on the piece",
  "changelog.entries.magazine-piece-messaging.body":
    "Questions and chases sit beside the work on the piece itself, and both sides see the whole thread.",

  "changelog.entries.live-press-kit-real-data.title":
    "The press kit now shows real coverage, contacts and figures",
  "changelog.entries.live-press-kit-real-data.body":
    "Coverage and contacts come from what the team publishes, figures from the platform; empty sections hide.",
  "changelog.entries.communities-and-home-merged.title":
    "Communities, all in one place",
  "changelog.entries.communities-and-home-merged.body":
    "Your hub and Discover share one /communities page with a switch, opening on your hub if you belong somewhere.",

  "changelog.entries.silent-session-recovery.title":
    "No more “session expired” flash when you come back",
  "changelog.entries.silent-session-recovery.body":
    "A restorable session comes back silently and you carry on; you are told only when you must sign in.",

  "changelog.entries.session-refresh-csrf-race.title":
    "Smoother session refresh after a token expires",
  "changelog.entries.session-refresh-csrf-race.body":
    "A race in session renewal is fixed: it renews on the first try, with no expired flicker and no wasted request.",

  "changelog.entries.directory-category-unify.title":
    "Directory categories that match everywhere",
  "changelog.entries.directory-category-unify.body":
    "A new place gets the right coloured pin and a matching category on card and filter; Nightlife is now a choice.",

  "changelog.entries.messages-badge-count.title":
    "A faster, accurate unread-messages badge",
  "changelog.entries.messages-badge-count.body":
    "The unread count stays right on every page without loading your inbox in the background, and updates live.",

  "changelog.entries.notifications-coverage.title":
    "Notifications for the things that were quietly slipping by",
  "changelog.entries.notifications-coverage.body":
    "Your bell covers RSVPs, replies, join requests, applications, reviews, accepted invites and resolved reports.",

  "changelog.entries.members-collapsible-filters.title":
    "Collapsible filters on the members directory",
  "changelog.entries.members-collapsible-filters.body":
    "Filter sections show or hide with a toggle, selections stay applied while hidden, and your view is remembered.",
  "changelog.entries.activism-volunteer-merge.title":
    "Activism and Volunteering are now one place",
  "changelog.entries.activism-volunteer-merge.body":
    "Volunteering is the front door: Lisbon opportunities filtered by cause or commitment; /activism still works.",
  "changelog.entries.spaces-map-pins.title":
    "Map pins now show what kind of space each place is",
  "changelog.entries.spaces-map-pins.body":
    "Each pin is a coloured teardrop with a category icon; filter chips share colour and icon as a legend.",
  "changelog.entries.creatives-subprofile.title":
    "The Creatives showcase is now a creative subprofile",
  "changelog.entries.creatives-subprofile.body":
    "Art, music or other creative work lives with subprofiles; the old /magazine/creatives link takes you there.",
  "changelog.entries.moderation-takedowns.title":
    "Moderator hide and remove now actually take content down",
  "changelog.entries.moderation-takedowns.body":
    "Members can't see hidden content, staff still can; removed content shows a removed by a moderator note.",
  "changelog.entries.gathering-create-fix.title":
    "Creating an event works again, and lands on your event",
  "changelog.entries.gathering-create-fix.body":
    "Success appears only once published, See your event opens the real event, and a future start is required.",
  "changelog.entries.directory-photos-crisp.title":
    "Listing cover photos load crisp again",
  "changelog.entries.directory-photos-crisp.body":
    "Cover photos and their upload preview load at full resolution; the header sits clear of the floating nav.",
  "changelog.entries.admin-role-management.title":
    "Admins can promote moderators and admins from the dashboard",
  "changelog.entries.admin-role-management.body":
    "Grant or revoke from a member's detail; the last admin can't be removed, and every change is audited.",
  "changelog.entries.appeal-submission.title":
    "You can now appeal a moderation decision",
  "changelog.entries.appeal-submission.body":
    "Appeal a warning, suspension or ban from your account screen; it goes to a moderator who didn't make the call.",
  "changelog.entries.honest-report-failures.title":
    "Safety reports tell you the truth when they don't send",
  "changelog.entries.honest-report-failures.body":
    "If a report or flag can't reach us, you see an honest error and your words stay in the form to try again.",
  "changelog.entries.directory-filters-and-accurate-recognition.title":
    "Member filters that actually filter, and honest badges & perks",
  "changelog.entries.directory-filters-and-accurate-recognition.body":
    "Directory filters return matching people, and Badges and Perks show real loading, empty and try-again states.",
  "changelog.entries.navigation-resilience.title":
    "Back keeps your place, and the app rides out updates",
  "changelog.entries.navigation-resilience.body":
    "Back returns you to the same scroll spot in a list, and a version shipped mid-visit refreshes the app quietly.",
  "changelog.entries.search-page-launcher.title": "Jump anywhere from search",
  "changelog.entries.search-page-launcher.body":
    "Start typing to jump to Members, Communities, Events, Settings and more; a Pages tab lists every destination.",
  "changelog.entries.donate-honest-live.title":
    "Donations are honest about being pre-launch",
  "changelog.entries.donate-honest-live.body":
    "It asks for no card details while secure payments are wired up, says so, and shows where the money goes.",
  "changelog.entries.gathering-manage-coming-soon.title":
    "Host dashboard is an honest preview",
  "changelog.entries.gathering-manage-coming-soon.body":
    "Live mode shows a clear coming soon; browsing and RSVPs are fully live, and host tools are open in demo mode.",
  "changelog.entries.search-member-avatars.title":
    "See who you're searching for",
  "changelog.entries.search-member-avatars.body":
    "Member results show each person's profile photo in place of a generic icon, so you spot a face at a glance.",
  "changelog.entries.search-real-topics.title": "Search now shows real results",
  "changelog.entries.search-real-topics.body":
    "Trending topics and post counts come from the platform itself, alongside real people, communities and events.",
  "changelog.entries.global-search.title": "Search across QueerPulse",
  "changelog.entries.global-search.body":
    "Find people, communities, events, forum threads and businesses from anywhere with Cmd+K or the search page.",
  "changelog.entries.studio-coming-soon.title":
    "Studio is now an honest preview",
  "changelog.entries.studio-coming-soon.body":
    "The co-op music Studio is still being built, so live shows a clear coming soon; explore it all in demo mode.",
  "changelog.entries.cinema-honest-live.title":
    "Cinema is honest about what's live",
  "changelog.entries.cinema-honest-live.body":
    "Catalogue and playback are real; collections, filmmaker profiles and open calls say coming soon, open in demo.",
  "changelog.entries.cinema-live-streaming.title":
    "Cinema now streams real films",
  "changelog.entries.cinema-live-streaming.body":
    "Browse the real programme, press play to stream a film, and it resumes where you left off next time.",
  "changelog.entries.employer-reviews-live.title": "Employer reviews, for real",
  "changelog.entries.employer-reviews-live.body":
    "Open a real queer-inclusive employer for its full profile and reviews, or write your own anonymous review.",
  "changelog.entries.block-mute-from-profile.title":
    "Block or mute straight from a profile",
  "changelog.entries.block-mute-from-profile.body":
    "A safety menu in the header mutes someone instantly or blocks them after a confirm, with a report option.",
  "changelog.entries.event-push-reminders.title":
    "Set when your event reminders arrive",
  "changelog.entries.event-push-reminders.body":
    "Choose a reminder an hour, a day or a week ahead, and turn on phone push so it reaches you anywhere.",
  "changelog.entries.report-more-surfaces.title":
    "Report anything that doesn't feel right",
  "changelog.entries.report-more-surfaces.body":
    "A discreet Report link on events, businesses, companies, jobs and personas opens the same confidential flow.",
  "changelog.entries.profile-photo-pronouns.title": "Your face, your words",
  "changelog.entries.profile-photo-pronouns.body":
    "Upload a photo in Edit Profile with an instant preview, and write your own pronouns alongside the presets.",
  "changelog.entries.mobile-form-keyboard.title":
    "Forms stay above the keyboard on phones",
  "changelog.entries.mobile-form-keyboard.body":
    "iOS sheets lift above the keyboard so submit stays in view, and the app icon gets long-press shortcuts.",

  "changelog.entries.magazine-real-content.title":
    "The magazine shows real issues, always",
  "changelog.entries.magazine-real-content.body":
    "The archive and writer pages load real editions, with their own loading and error states while they arrive.",

  "changelog.entries.community-roadmap.title":
    "The roadmap is now yours to shape",
  "changelog.entries.community-roadmap.body":
    "See what is shipped, building and planned, vote for what matters, or submit an idea; we read every suggestion.",

  "changelog.entries.listing-photos.title": "Photos on your business listing",
  "changelog.entries.listing-photos.body":
    "Upload your photos and preview your listing before you publish.",

  "changelog.entries.business-page-live.title": "Business pages come to life",
  "changelog.entries.business-page-live.body":
    "Real venue photos fill a full-screen gallery, and opening hours carry a live Open now or Closed status.",

  "changelog.entries.business-actions.title": "Save, share, and get directions",
  "changelog.entries.business-actions.body":
    "An action bar offers directions, call, share or save in one tap; saved spots show how many members saved them.",

  "changelog.entries.business-reviews-trust.title": "Reviews that go both ways",
  "changelog.entries.business-reviews-trust.body":
    "Owners reply to reviews, pages show the star breakdown, and you can report a listing or suggest an edit.",

  "changelog.entries.business-discovery.title":
    "Find your way around the directory",
  "changelog.entries.business-discovery.body":
    "Related places nearby, languages spoken on-site and a way back to the directory; events link to their page.",

  "changelog.entries.directory-filters-upgrade.title":
    "The business directory got a lot easier to filter",
  "changelog.entries.directory-filters-upgrade.body":
    "Search reads descriptions and tags, sort A to Z or by neighbourhood, and filters sit in a shareable link.",
  "changelog.entries.public-profile-badge.title":
    '"Go public" now lives on your profile',
  "changelog.entries.public-profile-badge.body":
    "A quiet badge beside your name shows how public profiles unlock and switches yours on; only you can see it.",

  "changelog.entries.here-for-hero.title": '"Here for" now leads your profile',
  "changelog.entries.here-for-hero.body":
    "What you are looking for now sits at the top, beside your name and bio, and stays easy to keep private.",

  "changelog.entries.directory-view-switcher.title":
    "A clearer List / Map switch",
  "changelog.entries.directory-view-switcher.body":
    "List and map are one labelled toggle with icons beside the directory's results count, easy to tap on a phone.",

  "changelog.entries.profile-links-fix.title": "Profile links that behave",
  "changelog.entries.profile-links-fix.body":
    "A bare Instagram handle now works as a profile link, and the field stays put when a hint appears below it.",

  "changelog.entries.subprofiles-showcase.title": 'A richer "Also working as"',
  "changelog.entries.subprofiles-showcase.body":
    "Persona cards show featured work, links, availability, follower and endorsement counts; edit yours there.",

  "changelog.entries.real-directory-map.title":
    "A real map on every directory listing",
  "changelog.entries.real-directory-map.body":
    "Open a business or space and its location shows on the interactive Lisbon map, pinned where the owner put it.",

  "changelog.entries.reply-threads.title": "Reply to any comment in the forum",
  "changelog.entries.reply-threads.body":
    "Your reply nests under the comment it answers, and deep threads collapse into one line you tap to expand.",

  "changelog.entries.copy-subprofile.title": "Copy an existing persona",
  "changelog.entries.copy-subprofile.body":
    "Starting a new subprofile? Copy one you already have, everything or only the content, and tweak from there.",

  "changelog.entries.smoother-chat.title": "Smoother, more responsive chat",
  "changelog.entries.smoother-chat.body":
    "Typing keeps the thread steady, swipe to reply follows your finger, and new messages settle in on their own.",

  "changelog.entries.invite-state-page.title": "A clearer invite link page",
  "changelog.entries.invite-state-page.body":
    "An unusable invite link shows the invite, who vouched for you, why it stopped working and the right next step.",

  "changelog.entries.chat-shortcuts.title": "Mention shortcuts in chat",
  "changelog.entries.chat-shortcuts.body":
    "A help button in the composer lists every mention shortcut, @ to t/; tap one to drop it into your message.",

  "changelog.entries.events-hub.title": "One home for events",
  "changelog.entries.events-hub.body":
    "Events and Calendar are one Events Hub: Highlights, Browse, a full calendar and real photos.",

  "changelog.entries.gifs-in-chat.title": "Send GIFs in chat",
  "changelog.entries.gifs-in-chat.body":
    "A GIF button in the composer lets you search or browse what is trending and send one, with safe filtering on.",

  "changelog.entries.privacy-and-speed.title":
    "Stronger privacy and a snappier app",
  "changelog.entries.privacy-and-speed.body":
    "Private personas stay private, blocked people leave the flatmate directory, and message edits apply at once.",

  "changelog.entries.leaner-prerendering.title": "Leaner, faster site builds",
  "changelog.entries.leaner-prerendering.body":
    "Only the essential public page is pre-built for search engines; the sitemap still leads to every public page.",

  "changelog.entries.admin-governance-real-data.title":
    "Governance dashboards now run on real data",
  "changelog.entries.admin-governance-real-data.body":
    "Finance figures, the quarterly chart, the decision log and the moderation audit trail read live data.",

  "changelog.entries.sign-in-fix.title": "Signing in works again",
  "changelog.entries.sign-in-fix.body":
    "An app and server mismatch was blocking sign-in; logging in, signing out and staying signed in all work again.",
  "changelog.entries.accessibility-mobile-polish.title":
    "Easier to tap, easier to navigate",
  "changelog.entries.accessibility-mobile-polish.body":
    "Small buttons have bigger touch areas, hover-only actions work by keyboard, and forms autofill name and email.",
  "changelog.entries.platform-hardening.title": "Under-the-hood hardening",
  "changelog.entries.platform-hardening.body":
    "The API is versioned with public docs, long lists are bounded so pages stay fast, and reporting resists spam.",
  "changelog.entries.composer-reaction-polish.title":
    "A roomier message box and tidier reactions",
  "changelog.entries.composer-reaction-polish.body":
    "The message box fills the composer and grows as you type; tap an emoji you already used to undo the reaction.",
  "changelog.entries.chat-mentions.title": "Mention people and places in chat",
  "changelog.entries.chat-mentions.body":
    "Type @ for a member, or c/ b/ e/ t/ # for a community, business, event, thread or topic, then pick one.",
  "changelog.entries.group-chats.title": "Group chats",
  "changelog.entries.group-chats.body":
    "Start and name a group; admins manage members, receipts show who has read, and a bubble shows who is typing.",
  "changelog.entries.message-search.title": "Search your messages",
  "changelog.entries.message-search.body":
    "Search every conversation for that address, that date or that thing someone said, and jump straight to it.",
  "changelog.entries.link-previews.title": "Links open up",
  "changelog.entries.link-previews.body":
    "A shared link unfurls into a preview card with title and image, so people see where it goes before they tap.",
  "changelog.entries.forward-pin-star.title": "Forward, pin and star",
  "changelog.entries.forward-pin-star.body":
    "Pass a message to another chat, pin the ones a group returns to, and star the ones you want to find again.",
  "changelog.entries.safe-space-view-page.title":
    "Preview safe spaces before verifying",
  "changelog.entries.safe-space-view-page.body":
    "Each listing in the Safe spaces review tool has a View page button that opens its public page in a new tab.",
  "changelog.entries.swipe-members-highlight.title":
    "Swipe through featured members",
  "changelog.entries.swipe-members-highlight.body":
    "The homepage featured member card follows your finger; swipe left or right and it snaps to the next member.",
  "changelog.entries.mention-names.title": "Mentions show real names",
  "changelog.entries.mention-names.body":
    "A mention reads as the full name in chat, the forum and communities, and hovering shows the handle.",
  "changelog.entries.forward-to-groups.title":
    "Forward messages to your groups",
  "changelog.entries.forward-to-groups.body":
    "Long-press any message, pick Forward, and choose any group chat you are part of.",
  "changelog.entries.read-receipts.title": "Delivered and read receipts",
  "changelog.entries.read-receipts.body":
    "Ticks show sent, delivered to their phone and read, so you know where your message got to.",
  "changelog.entries.message-gestures.title": "Swipe to reply, tap to react",
  "changelog.entries.message-gestures.body":
    "Swipe a message sideways to reply to it, and double-tap it to react.",
  "changelog.entries.message-drafts.title": "Your drafts wait for you",
  "changelog.entries.message-drafts.body":
    "An unsent message stays saved in that conversation until you come back to it.",
  "changelog.entries.offline-outbox.title": "Sends that don't get lost",
  "changelog.entries.offline-outbox.body":
    "Send with no signal and the message waits in line, going out the moment you are back online.",
  "changelog.entries.typing-indicator.title":
    "Typing bubble and screen-reader polish",
  "changelog.entries.typing-indicator.body":
    "A gentle bubble shows when the other person is writing, and the chat is easier to follow with a screen reader.",
  "changelog.entries.moderation-actions.title":
    "Every report gets a real decision",
  "changelog.entries.moderation-actions.body":
    "Hide, warn, restrict, remove and more, each with a reason the member reads, and an accurate queue count.",
  "changelog.entries.listing-preview-and-ask.title":
    "Preview a listing, ask a question",
  "changelog.entries.listing-preview-and-ask.body":
    "Moderators see a submitted business exactly as it will appear live and can DM the submitter a question.",
  "changelog.entries.business-map-pin.title": "Put your business on the map",
  "changelog.entries.business-map-pin.body":
    "Paste a Google Maps link to drop a pin on your listing; live listings reach the local map after moderation.",
  "changelog.entries.profile-editing.title": "Edit your profile in place",
  "changelog.entries.profile-editing.body":
    "Edit your board, skills and groups straight on your profile, with a warning before you leave unsaved changes.",
  "changelog.entries.profile-communities-save.title":
    "Featured communities that stay put",
  "changelog.entries.profile-communities-save.body":
    "Pinned communities stay saved across sessions and devices, and visitors see them with your role on each.",
  "changelog.entries.mention-types.title": "More ways to mention",
  "changelog.entries.mention-types.body":
    "Mentions reach topics, businesses, events and threads too, and whoever runs them is notified when tagged.",
  "changelog.entries.clear-errors.title": "Clearer error messages",
  "changelog.entries.clear-errors.body":
    "When something cannot be saved, the message says exactly what went wrong and what to fix.",
  "changelog.entries.messaging-reactions.title": "Smoother message reactions",
  "changelog.entries.messaging-reactions.body":
    "Reactions appear instantly for everyone in the chat, and your own messages hold their place when you react.",
  "changelog.entries.event-photos.title": "Event photo galleries",
  "changelog.entries.event-photos.body":
    "Organisers and attendees can share photos on an event, visible only to those who were there.",
  "changelog.entries.mentions.title": "Mention people and communities",
  "changelog.entries.mentions.body":
    "Type @ to tag a member or c/ to link a community in forum and community replies; anyone mentioned is notified.",
  "changelog.entries.push-notifications.title":
    "Push notifications for messages",
  "changelog.entries.push-notifications.body":
    "Opt in to a phone notification when a direct message arrives while you are away; off by default.",
  "changelog.entries.delete-conversation.title": "Delete a conversation",
  "changelog.entries.delete-conversation.body":
    "Clear a chat from your own inbox while the other person keeps their copy.",
  "changelog.entries.profile-communities.title": "Showcase your communities",
  "changelog.entries.profile-communities.body":
    "Pin the communities you run or belong to on your profile, each with a role badge.",
  "changelog.entries.subprofiles-upgrade.title": "Richer subprofiles",
  "changelog.entries.subprofiles-upgrade.body":
    "Subprofiles gain presence and media, link previews when shared, and QR code and vCard export.",
  "changelog.entries.messaging-upgrades.title": "Messaging improvements",
  "changelog.entries.messaging-upgrades.body":
    "Long-press a message for actions, edit or reply to it, and read a cleaner conversation thread.",
  "changelog.entries.housing.title": "Housing & flatmate directories",
  "changelog.entries.housing.body":
    "Member-only listings for housing, flatmates and friendly landlords, each with a compatibility score.",
  "changelog.entries.routing-cleanup.title": "Routing & path cleanup",
  "changelog.entries.routing-cleanup.body":
    "Conflicting public paths and route edge cases across the app are sorted out.",
  "changelog.entries.maps.title": "Interactive maps",
  "changelog.entries.maps.body":
    "Explore the local directory and venues on an interactive map.",
  "changelog.entries.genesis.title": "Founder bootstrap flow",
  "changelog.entries.genesis.body":
    "A one-time Genesis flow sets up the very first administrator when the platform is stood up.",
  "changelog.entries.pwa-mobile.title": "Install as an app",
  "changelog.entries.pwa-mobile.body":
    "Install it as a progressive web app, with a native-feeling mobile interface, better icons and search metadata.",
  "changelog.entries.deploy-stability.title": "Deploy & build stabilization",
  "changelog.entries.deploy-stability.body":
    "A run of deployment, build and prerendering fixes so the app ships reliably in production.",
  "changelog.entries.performance-staff.title": "Performance & staff badges",
  "changelog.entries.performance-staff.body":
    "Pages load faster, there are more admin routes, and official accounts carry a QueerPulse staff badge.",
  "changelog.entries.accessibility.title": "Accessibility & UI polish",
  "changelog.entries.accessibility.body":
    "Accessibility fixes and a round of interface refinements across the app.",
  "changelog.entries.i18n-complete.title": "Full Portuguese translation",
  "changelog.entries.i18n-complete.body":
    "The whole interface is available in English and Portuguese, switchable from the nav.",
  "changelog.entries.subprofiles.title": "Subprofiles",
  "changelog.entries.subprofiles.body":
    "Create several public presences under one account, for your art, your business or a project.",
  "changelog.entries.live-backend.title": "Live backend",
  "changelog.entries.live-backend.body":
    "The app runs on its real backend with editable profiles, and the standalone demo mode stays available.",
  "changelog.entries.landing.title": "New landing page",
  "changelog.entries.landing.body":
    "A redesigned landing page, along with a round of marketing-site refactors.",
  "changelog.entries.studio-cinema.title": "Cinema & Studio",
  "changelog.entries.studio-cinema.body":
    "Cinema rights pages and Studio production pages joined the platform.",
  "changelog.entries.tickets.title": "Ticketed events",
  "changelog.entries.tickets.body":
    "Pay for event tickets directly on the platform, backed by real event data.",
  "changelog.entries.business-directory.title": "Local business directory",
  "changelog.entries.business-directory.body":
    "A directory of local queer-friendly businesses, with a flow for owners to add their own.",
  "changelog.entries.invite-flow.title": "Invite flow",
  "changelog.entries.invite-flow.body":
    "Sign-up runs on invitations, with a reworked onboarding to go with it.",
  "changelog.entries.moderation-trust.title": "Moderation & trust network",
  "changelog.entries.moderation-trust.body":
    "Moderation tools, event management, admin tooling, and a trust-network graph connecting members.",
  "changelog.entries.communities-forum.title": "Communities & forum",
  "changelog.entries.communities-forum.body":
    "Member-run communities and a long-form discussion forum launched together.",
  "changelog.entries.onboarding.title": "Member onboarding",
  "changelog.entries.onboarding.body":
    "A guided onboarding flow for new members, with a smoother sign-in.",
  "changelog.entries.launch.title": "QueerPulse launches",
  "changelog.entries.launch.body":
    "The first release: the community mega-navigation and the core set of pages went live.",

  "changelog.entries.resource-listings-and-suggestions.title":
    "Real resource listings for Legal Aid & Sexual Health Testing",
  "changelog.entries.resource-listings-and-suggestions.body":
    "An admin-vetted directory shows where one exists; where empty, Suggest a resource feeds an admin review queue.",
  "changelog.entries.resources-guide-rating.title":
    "Rate whether a resource guide helped",
  "changelog.entries.resources-guide-rating.body":
    "Each guide ends with a thumbs up or down, and editors see the results on the new Guide Feedback page.",

  "changelog.entries.homepage-housing-personas-showcase.title":
    "A closer look at housing and personas on the homepage",
  "changelog.entries.homepage-housing-personas-showcase.body":
    "Housing shows two listing cards with room and landlord tabs, and Personas shows a switchable persona deck.",

  // ── 28 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.the-nomination-form-becomes-a-form.title":
    "The nomination form becomes a form",
  "changelog.entries.the-nomination-form-becomes-a-form.body":
    "Both fields are labelled, the why box counts to 500 characters, and the nominee is never told.",

  "changelog.entries.signing-a-device-out-now-signs-it-out.title":
    "Signing a device out now signs it out",
  "changelog.entries.signing-a-device-out-now-signs-it-out.body":
    "The list labels the device in your hand, signing out the others keeps you in, and sign-out is immediate.",

  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.title":
    "Names that speak for QueerPulse are reserved",
  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.body":
    "Around thirty names like support, moderator and security are held back; if yours matches, it gets a number.",

  "changelog.entries.badges-for-the-people-who-run-each-part.title":
    "Badges for the people who run each part",
  "changelog.entries.badges-for-the-people-who-run-each-part.body":
    "People trusted with housing, the directory, the library, the magazine and communities carry a badge naming it.",

  "changelog.entries.staying-signed-in-on-shared-wifi.title":
    "Staying signed in on shared wifi",
  "changelog.entries.staying-signed-in-on-shared-wifi.body":
    "Session renewals are counted per session, so everyone on one venue, cafe or home connection stays signed in.",

  "changelog.entries.clearer-keyboard-focus-across-the-platform.title":
    "Clearer keyboard focus across the platform",
  "changelog.entries.clearer-keyboard-focus-across-the-platform.body":
    "The focus ring is two-toned, a dark line with a pale halo, so it reads on any ground; 170 controls share it.",

  "changelog.entries.screen-readers-follow-along-in-more-places.title":
    "Screen readers follow along in more places",
  "changelog.entries.screen-readers-follow-along-in-more-places.body":
    "Five panels take focus in, close on Escape and hand you back; reordering magazine pieces is announced.",

  "changelog.entries.see-your-persona-the-way-a-visitor-does.title":
    "See your persona the way a visitor does",
  "changelog.entries.see-your-persona-the-way-a-visitor-does.body":
    "View as visitor, beside Edit persona, shows your page as a stranger sees it; a foot bar brings you back.",

  "changelog.entries.filters-you-add-ease-in-and-out.title":
    "Filters you add ease in and out",
  "changelog.entries.filters-you-add-ease-in-and-out.body":
    "In Find members, each filter pill grows in as it appears and shrinks as it leaves; Reduce motion stills them.",

  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.title":
    "Every neighbourhood says how many people are there",
  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.body":
    "Where they're based is a tick box per neighbourhood with a count of your results; empty ones grey out.",

  "changelog.entries.a-persona-leads-with-its-name.title":
    "A persona leads with its name",
  "changelog.entries.a-persona-leads-with-its-name.body":
    "The photo sits beside the name, the description opens with the craft, and the uppercase badge is gone.",

  "changelog.entries.pages-open-the-moment-you-click-them.title":
    "Pages open the moment you click them",
  "changelog.entries.pages-open-the-moment-you-click-them.body":
    "A page is fetched as soon as you hover or touch its link, and the frame appears at once with placeholders.",

  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.title":
    "People you might know swipes sideways on a phone",
  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.body":
    "The suggestions above your feed scroll sideways in one strip, so the feed starts higher; cards are unchanged.",

  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.title":
    "Member filters show how many people are behind each one",
  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.body":
    "Each sidebar option carries the number of members behind it, counted against your picks; empty ones grey out.",

  "changelog.entries.an-empty-browse-stops-blaming-your-filters.title":
    "An empty Browse stops blaming your filters",
  "changelog.entries.an-empty-browse-stops-blaming-your-filters.body":
    "With filters on, an empty Browse names the dates, the neighbourhood and the kind of event you could widen.",

  "changelog.entries.one-row-of-tabs-on-events.title":
    "One row of tabs on Events",
  "changelog.entries.one-row-of-tabs-on-events.body":
    "Highlights, Browse and Calendar move up into the header row, so the second sticky bar is gone; links work.",

  "changelog.entries.the-recap-card-leaves-ways-to-gather.title":
    "The recaps card leaves ways to gather",
  "changelog.entries.the-recap-card-leaves-ways-to-gather.body":
    "Relive the last one pointed at a recap page that does not exist yet, so it left the strip; three doors remain.",

  "changelog.entries.a-nomination-can-say-where-to-find-them.title":
    "A nomination can say where to find them",
  "changelog.entries.a-nomination-can-say-where-to-find-them.body":
    "A nomination takes two optional extras: the person's profile here, or a public link like an Instagram.",

  "changelog.entries.the-communities-toolbar-becomes-one-line.title":
    "The communities toolbar becomes one line",
  "changelog.entries.the-communities-toolbar-becomes-one-line.body":
    "Four bands become one row: the My communities and Discover switch, search with Refine, and Start a community.",

  "changelog.entries.three-icons-leave-the-events-header.title":
    "Three icons leave the events header",
  "changelog.entries.three-icons-leave-the-events-header.body":
    "Gear, bell and magnifier leave the page name, the My events and Discover switch, and Host an event.",

  "changelog.entries.browse-events-gets-the-same-refine.title":
    "Browse events gets the same Refine",
  "changelog.entries.browse-events-gets-the-same-refine.body":
    "Discover's browse board gets a search field and a Refine with when, neighbourhood, kind of event and cost.",

  "changelog.entries.your-events-filters-fold-away.title":
    "Your events filters fold away",
  "changelog.entries.your-events-filters-fold-away.body":
    "The bucket pills, filter chips and sort live behind one Refine control, which shows a count while any is on.",

  "changelog.entries.the-communities-filters-fold-away.title":
    "The communities filters fold away",
  "changelog.entries.the-communities-filters-fold-away.body":
    "Category chips, tags, both toggles and sort now live behind one Refine; your search shows as a removable chip.",

  "changelog.entries.your-sort-and-your-location-both-count.title":
    "Your sort and your location both count",
  "changelog.entries.your-sort-and-your-location-both-count.body":
    "By neighbourhood orders by closeness and A to Z stays alphabetical, with a walking time on each card.",

  "changelog.entries.one-line-of-controls-on-the-directory.title":
    "One line of controls on the directory",
  "changelog.entries.one-line-of-controls-on-the-directory.body":
    "Sort moved inside Refine, and everything narrowing the list shows as removable chips under the search row.",

  "changelog.entries.an-empty-partner-roster-says-so.title":
    "An empty partner roster says so",
  "changelog.entries.an-empty-partner-roster-says-so.body":
    "With no approved partners yet, the Partners page says so and offers a button straight to the application.",

  "changelog.entries.the-tag-filter-opens-in-line.title":
    "The tag filter opens in line",
  "changelog.entries.the-tag-filter-opens-in-line.body":
    "Tags on the communities page open under the button, all 53 at once; on phones the tray keeps its own scroll.",

  "changelog.entries.pages-that-get-to-the-point.title":
    "Pages that get to the point",
  "changelog.entries.pages-that-get-to-the-point.body":
    "Eleven pages lost the oversized second title and empty band above it; the first item is on screen at once.",

  "changelog.entries.your-communities-start-at-the-cards.title":
    "Your communities start at the cards",
  "changelog.entries.your-communities-start-at-the-cards.body":
    "One header holds the greeting and the My communities and Discover switch; cards follow straight after.",

  // ── 27 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.unused-uploads-filter.title":
    "Finding uploads nothing points at",
  "changelog.entries.unused-uploads-filter.body":
    "The uploads console can now filter to files nothing on the platform points at, or to files still in use. Reload before deleting: an empty reference set is unverified.",

  // ── 26 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.title":
    "Guides appear once an editor has checked them",
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.body":
    "A guide reaches the index and search only once an editor has read it; unreviewed pages show the crisis lines.",
  "changelog.entries.the-rules-open-without-leaving-the-queue.title":
    "The moderation rules open without leaving the queue",
  "changelog.entries.the-rules-open-without-leaving-the-queue.body":
    "The hard lines and platform stances open in a dialog over the queue, with a button through to the full page.",
  "changelog.entries.reporting-that-someone-outed-you.title":
    "Reporting that someone outed you",
  "changelog.entries.reporting-that-someone-outed-you.body":
    "Outing and doxxing are report reasons on the main form and listing questions, and go to the emergency queue.",
  "changelog.entries.a-quieter-option-before-you-go.title":
    "A quieter option before you delete your account",
  "changelog.entries.a-quieter-option-before-you-go.body":
    "The strip beside deactivate and delete opens notification settings: pick what reaches you and quiet hours.",
  "changelog.entries.a-refused-moderation-action-says-why.title":
    "Moderators are told why an action was refused",
  "changelog.entries.a-refused-moderation-action-says-why.body":
    "With no person to sanction, unclaimed listing or erased account, you see which case it is and what to do next.",
  "changelog.entries.the-decision-sample-says-who-decided.title":
    "The decision sample says who made each call",
  "changelog.entries.the-decision-sample-says-who-decided.body":
    "Each recent invite decision names its reviewer, your own read as You, and you can narrow it to one person.",
  "changelog.entries.communities-your-connections-already-joined.title":
    "Communities your people are already in",
  "changelog.entries.communities-your-connections-already-joined.body":
    "The communities page lists groups your connections joined without you, ordered by how many are in each.",
  "changelog.entries.follow-your-listing-claim.title":
    "Follow your listing claim from start to finish",
  "changelog.entries.follow-your-listing-claim.body":
    "A page lists your listing claims: where each stands, how long it has waited and when we said we would decide.",
  "changelog.entries.the-accessibility-statement-is-published.title":
    "The accessibility statement is published",
  "changelog.entries.the-accessibility-statement-is-published.body":
    "It covers screen readers, keyboards and reduced motion, says what is unaudited, and is linked from the footer.",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.title":
    "The privacy policy says what it keeps, and for how long",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.body":
    "Retention is a schedule per kind of data, ten providers are named, and each right links to where you use it.",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.title":
    "What we said we'd delete now gets deleted",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.body":
    "Access needs, dietary notes and check-ins clear 30 days after an event; RSVPs stay, exports expire in 7.",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.title":
    "Reporting says why it's slowing you down",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.body":
    "Filing several reports quickly now tells you it is pausing you for a moment and why; a raw error is fixed too.",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.title":
    "Bulk decisions on invite requests ask before they fire",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.body":
    "A batch asks first; if part fails, you see which applicant and why, and those stay selected for a retry.",
  "changelog.entries.decision-sampling-sits-with-the-queue.title":
    "Decision sampling sits with the queue it samples",
  "changelog.entries.decision-sampling-sits-with-the-queue.body":
    "The sample of recent invite decisions moved from an admin-only page onto the invite request queue itself.",
  "changelog.entries.every-moderation-queue-reports-its-health.title":
    "Every moderation queue reports its own health",
  "changelog.entries.every-moderation-queue-reports-its-health.body":
    "A panel shows each queue's depth, longest wait and what is past its window; staff are notified at a threshold.",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.title":
    "Housekeeping: the mailer, and two dead ends",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.body":
    "The backend's transactional mailer is gone, as QueerPulse sends no email; the event prototype page went too.",

  "changelog.entries.the-about-page-shows-its-work-in-place.title":
    "The About page shows its work in place",
  "changelog.entries.the-about-page-shows-its-work-in-place.body":
    "Reference links open a dialog with a digest of the clause, guide or record, plus a button to the full page.",
  "changelog.entries.perks-that-grant-something-real.title":
    "Perks that grant something real",
  "changelog.entries.perks-that-grant-something-real.body":
    "Reachable perks are claimable, an invite perk really raises your monthly allowance, and empty perks are gone.",
  "changelog.entries.renew-your-card-before-it-runs-out.title":
    "Renew your card before it runs out",
  "changelog.entries.renew-your-card-before-it-runs-out.body":
    "When your community allows it, renew a card from your account; a notice comes thirty days before it ends.",
  "changelog.entries.volunteering-that-counts.title":
    "Volunteering that counts",
  "changelog.entries.volunteering-that-counts.body":
    "The poster confirms you turned up and records the hours; confirmed sessions earn recognition points.",
  "changelog.entries.support-offers-a-community-receives.title":
    "Support offers a community receives",
  "changelog.entries.support-offers-a-community-receives.body":
    "An offer of help from the team reaches the community; its team is notified and answers in Mod tools.",
  "changelog.entries.see-how-often-your-cards-are-checked.title":
    "See how often your cards are checked",
  "changelog.entries.see-how-often-your-cards-are-checked.body":
    "Mod tools shows how many times each membership card was checked; who checked and where is never recorded.",
  "changelog.entries.check-what-happened-to-your-invite-request.title":
    "You can check what happened to your invite request",
  "changelog.entries.check-what-happened-to-your-invite-request.body":
    "Your request gives you a reference code; enter it any time to see where it stands, with the link on a yes.",
  "changelog.entries.an-invite-you-can-address-to-a-person.title":
    "An invite you can address to one person",
  "changelog.entries.an-invite-you-can-address-to-a-person.body":
    "An invite can carry the email of its recipient, so only someone signing in with that address can use it.",
  "changelog.entries.your-invites-are-where-you-can-find-them.title":
    "Your invites are where you would look for them",
  "changelog.entries.your-invites-are-where-you-can-find-them.body":
    "An Invite someone row in the account menu shows what is left this month; your profile says when it resets.",
  "changelog.entries.account-security-has-a-real-home.title":
    "Account security has a real home",
  "changelog.entries.account-security-has-a-real-home.body":
    "Security opens a page on how you sign in, active sessions and devices, and where to download or delete data.",
  "changelog.entries.your-photos-come-with-your-export.title":
    "Your photos come with your data export",
  "changelog.entries.your-photos-come-with-your-export.body":
    "Every file you uploaded travels in the archive with an index; pick the CSV or Both format to get the files.",
  "changelog.entries.every-page-announces-itself.title":
    "Every page announces itself to a screen reader",
  "changelog.entries.every-page-announces-itself.body":
    "Each page says its name on arrival and drops you at the content; admin and sign-in layouts gained a skip link.",
  "changelog.entries.the-contact-form-reaches-a-person.title":
    "The contact form reaches a person",
  "changelog.entries.the-contact-form-reaches-a-person.body":
    "Contact, partnership, grant, suggestion and Culture submissions land in one console recording who took each.",
  "changelog.entries.an-approved-invite-can-be-found-again.title":
    "An approved invite can be found again",
  "changelog.entries.an-approved-invite-can-be-found-again.body":
    "Decided requests get their own tab, with the invite link, its expiry, and a way to reissue one that ran out.",
  "changelog.entries.no-stock-photo-on-a-real-application.title":
    "No stock photo on a real application",
  "changelog.entries.no-stock-photo-on-a-real-application.body":
    "Admin screens matched people by name to demo sample photos; real people now get their own picture or initials.",

  "changelog.entries.the-transparency-report-is-published.title":
    "The transparency report is published",
  "changelog.entries.the-transparency-report-is-published.body":
    "Each quarter: what was reported and why, how long decisions took, what followed; small counts are withheld.",
  "changelog.entries.a-permanent-ban-needs-two-moderators.title":
    "A permanent ban now needs a second moderator",
  "changelog.entries.a-permanent-ban-needs-two-moderators.body":
    "Content comes down at once; the account decision waits for a second moderator and lapses after 72 hours.",
  "changelog.entries.appeals-have-a-deadline.title":
    "Appeals have a deadline that is measured",
  "changelog.entries.appeals-have-a-deadline.body":
    "You have 14 days to appeal and a decision is due within 7; the queue is sorted by what is due first.",
  "changelog.entries.a-community-ban-can-end.title":
    "A community ban can have an end date",
  "changelog.entries.a-community-ban-can-end.body":
    "Moderators can set an end date, and you are told the reason, the house rule it rests on and the day it lifts.",
  "changelog.entries.a-warning-now-reaches-you.title":
    "A warning now actually reaches you",
  "changelog.entries.a-warning-now-reaches-you.body":
    "Warnings used to close silently; one on your post, reply, message or comment now reaches you with the reason.",
  "changelog.entries.community-mods-can-read-what-was-reported.title":
    "Community moderators can read what was reported",
  "changelog.entries.community-mods-can-read-what-was-reported.body":
    "Reports carry the post, author, urgency and due date; urgent ones on outing or personal details go to staff.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.take-down-your-flatmate-profile.title":
    "You can take down your flatmate profile",
  "changelog.entries.take-down-your-flatmate-profile.body":
    "A take-down button in the editor removes profile, likes and any match; your conversations stay in Messages.",
  "changelog.entries.message-a-business-without-leaving.title":
    "You can write to a business from its page",
  "changelog.entries.message-a-business-without-leaving.body":
    "Before you type, the business page says whether the owner is reachable and whether you already wrote today.",
  "changelog.entries.remove-a-photo-from-a-gathering-album.title":
    "You can remove a photo from an event album",
  "changelog.entries.remove-a-photo-from-a-gathering-album.body":
    "The poster or the organiser can remove it by keyboard or touch, and the file is deleted from storage too.",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.title":
    "The jobs you posted, and a way to correct them",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.body":
    "A page lists the jobs you posted, each with its applications, a close button and an edit form.",
  "changelog.entries.your-own-swap-board.title":
    "Your own swap board, and word back on what you proposed",
  "changelog.entries.your-own-swap-board.body":
    "One page holds the swaps you posted, with edit and close, and the proposals you sent with what was decided.",
  "changelog.entries.one-place-for-everything-you-have-sent.title":
    "One place for everything you have sent us",
  "changelog.entries.one-place-for-everything-you-have-sent.body":
    "Your account lists each partnership application, swap proposal and resource suggestion with its outcome.",
  "changelog.entries.employers-and-listers-can-answer-a-review.title":
    "Employers and housing listers can answer a review",
  "changelog.entries.employers-and-listers-can-answer-a-review.body":
    "One public reply, labelled as the review's subject; the page says if the review was edited after the reply.",
  "changelog.entries.register-interest-in-a-commission.title":
    "You can register interest in a commission",
  "changelog.entries.register-interest-in-a-commission.body":
    "Say what you would like commissioned and who you would like to work with; it lands in a queue a person reads.",
  "changelog.entries.the-nav-says-what-is-still-being-built.title":
    "The menu says what is still being built",
  "changelog.entries.the-nav-says-what-is-still-being-built.body":
    "Cinema and Studio stay in the Culture menu with a quiet marker, and the highlight moved to what works today.",
  "changelog.entries.search-stops-offering-what-it-cannot-find.title":
    "Search stops offering what it cannot find",
  "changelog.entries.search-stops-offering-what-it-cannot-find.body":
    "Search shows only the tabs for areas that are open, so the Jobs tab waits until the work area does.",
  "changelog.entries.a-hidden-review-stays-hidden.title":
    "A hidden review stays hidden from the person it is about",
  "changelog.entries.a-hidden-review-stays-hidden.body":
    "A hidden review is withheld from the person it is about, even in their visit history, and takes no reply.",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.title":
    "Erasing your account keeps what other people rely on",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.body":
    "Erasing takes your name off your contributions and keeps their images, so other people's pages stay whole.",
  "changelog.entries.an-anonymous-owner-stays-anonymous.title":
    "An anonymous business owner stays anonymous",
  "changelog.entries.an-anonymous-owner-stays-anonymous.body":
    "The notification for an owner's public answer names them only if the page does; old ones were scrubbed.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG-2 — COORD - the six decisions taken after the section 13 build, the member-facing half.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // COORD-FORORGS — COORD - the /about/for-organisations inquiry form. The promise of a personal reply in 5 working days is TRUE: a person answers from hello@queerpulse.com, out of band. What the copy did not say was by WHAT CHANNEL, on a platform that sends no automated email, so somebody could sit waiting on a notification that will never come. It now names the channel, the sending address and the address it goes to. The error state named no address to fall back to, which was a dead end; it names one now.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.title":
    "The app icon is now the pulse dot",
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.body":
    "Icon, favicon, launch screens and press kit carry the coral dot; if the old bolt lingers, reinstall the app.",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.title":
    "The install tip now opens the steps in place",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.body":
    "Tapping the install card on a phone opens your device's steps in a panel; Android can also show Install.",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.title":
    "A community page now fits a phone screen",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.body":
    "The Share field goes full width, attach and Share get their own line, and the six tabs swipe on one strip.",
  "changelog.entries.the-installed-app-opens-in-one-motion.title":
    "The installed app opens in one motion",
  "changelog.entries.the-installed-app-opens-in-one-motion.body":
    "It opens on the picture your phone just showed; the icon shrinks into the pulse as the greeting arrives.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.title":
    "Opening the installed app no longer flashes the homepage",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.body":
    "The ground stays plum from the icon opening until you land in the app, so the landing page never flashes.",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.title":
    "The installed app now opens on your feed",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.body":
    "Signed in, it opens on your feed; the homepage stays reachable inside, and signed-out visitors land there.",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.title":
    "Text that vanished in dark mode is back",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.body":
    "Persona card tags, edited and removed markers and expiry notices follow the theme and read on a dark page.",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.title":
    "The installed app now opens on a heartbeat",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.body":
    "The coral mark beats on deep plum, a hairline tracks the wait, and returning members are greeted by name.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.title":
    "Opening the installed app no longer flashes a bare icon",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.body":
    "The pre-launch screen your phone draws opens on deep plum, and the newest iPhones and iPads get launch images.",
  "changelog.entries.what-you-submit-now-reaches-a-person.title":
    "What you submit now reaches a person",
  "changelog.entries.what-you-submit-now-reaches-a-person.body":
    "Join requests, verifications, listing suggestions and pitches reach a real person in the app as they arrive.",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.title":
    "Every filter now tells you how many it would leave",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.body":
    "Directory pills carry a count against your other filters and go quiet at zero; a picked pill stays clickable.",
  "changelog.entries.browse-the-professional-directory-by-profession.title":
    "Browse the professional directory by profession",
  "changelog.entries.browse-the-professional-directory-by-profession.body":
    "Filter by several professions at once, each with a persona count, in a Refine drawer beside search.",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.title":
    "Personas named after a craft now show whose they are",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.body":
    "A craft-named persona reads owner first to others, as Tiago Costa | Poet; unlinked ones stay anonymous.",
  "changelog.entries.empty-profile-tabs-say-so.title":
    "Empty profile tabs say so instead of showing a blank page",
  "changelog.entries.empty-profile-tabs-say-so.body":
    "On a phone, About and Community say when nothing is there yet, and your own profile offers Edit profile.",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.title":
    "The professional directory is in the main menu",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.body":
    "Its row sits in the Community menu under People, next to the members directory, for showing the work you do.",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.title":
    "Tag filters show how many communities are behind them",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.body":
    "Each of the 53 tags carries a count against your other filters; an empty tag dims and ignores the click.",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.title":
    "Housing filters fold away until you need them",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.body":
    "A Refine button hides them, as on events; applied filters read as chips, and each chip removes its own.",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.title":
    "Category filters with nothing behind them are now inactive",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.body":
    "A chip reading 0 dims and ignores the click, its count still readable, and All communities stays available.",
  "changelog.entries.the-app-follows-your-browsers-text-size.title":
    "The app follows your browser's text size",
  "changelog.entries.the-app-follows-your-browsers-text-size.body":
    "Raise your browser's text setting and the whole interface grows, avatars, badges and card titles included.",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.title":
    "Faint outlines are visible again in dark mode",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.body":
    "Sixty borders stayed dark in both themes and hid card edges on a dark page; they turn cream in dark mode now.",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.title":
    "Opening a link no longer flashes the homepage first",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.body":
    "Every page loads in an empty frame and sets its own title and description, so link previews describe it.",
  "changelog.entries.report-one-photo-not-the-whole-gathering.title":
    "You can report one photo, not the whole event",
  "changelog.entries.report-one-photo-not-the-whole-gathering.body":
    "Each album photo has its own report control; outing and doxxing sit first, as they reach the one-hour queue.",
  "changelog.entries.report-one-landlord-warning.title":
    "You can report one landlord warning, and a takedown can be undone",
  "changelog.entries.report-one-landlord-warning.body":
    "Each recommendation on a landlord entry has its own report control, so acting on one leaves the others up.",
  "changelog.entries.your-landlord-warning-outlives-your-account.title":
    "A warning you wrote about a landlord outlives your account",
  "changelog.entries.your-landlord-warning-outlives-your-account.body":
    "Deleting your account keeps your landlord recommendations, with your name off them and the rating unchanged.",
  "changelog.entries.correct-a-review-until-it-goes-public.title":
    "You can correct a viewing review until it goes public",
  "changelog.entries.correct-a-review-until-it-goes-public.body":
    "You can edit your blind-written review until it goes public, and the form shows the deadline as you write.",

  // ── Deep-scan section 2 (Magazine: the reader), built 2026-09-06 ─────────
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.title":
    "A piece can no longer go live with consent unresolved",
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.body":
    "Publishing stops while a subject's consent or the sensitivity read is open and lists what is missing.",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.title":
    "The desk can see what is published, and take it down",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.body":
    "A Published stage holds each live piece, its record links to the live page, and taking it down is one click.",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.title":
    "Writers hear when they are commissioned, and when they are published",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.body":
    "You get notified when a piece is commissioned to you, at each desk move, and when it goes live, with a link.",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.title":
    "An issue dated for later now ships on that morning",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.body":
    "Its pieces get scheduled for 09:00 on that date, and the button says whether it will ship now or schedule.",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.title":
    "Shipping an issue holds back what is not ready, and says why",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.body":
    "Only ready pieces that pass the Publish checks ship; the rest are listed with what each is waiting on.",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.title":
    "An accepted story now arrives on the desk as a real piece",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.body":
    "Your text becomes the draft, you get the writing credit, and the admin row links to the desk record.",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.title":
    "Your submitted stories page is open to everyone who submitted one",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.body":
    "Anyone who sent a story in can open the page, and the counts at the top come from your own submissions.",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.title":
    "You can withdraw a story you submitted",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.body":
    "Pull a story back yourself while the desk is still deciding, and it leaves their queue at once.",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.title":
    "Two editors can no longer overwrite each other silently",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.body":
    "If the draft moved underneath you, the editor stops, keeps your text on screen and offers to reload.",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.title":
    "Writers can read the edited draft, and refiling no longer doubles it",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.body":
    "Read the desk's draft, start from it and file again, adding or replacing; the same text twice does nothing.",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.title":
    "A published deck can no longer vanish from under readers",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.body":
    "A live deck must be taken down before it can be deleted, and one a piece still uses cannot be deleted.",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.title":
    "Issue cover art can be uploaded from the desk",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.body":
    "Upload the cover with the same cropping and preview as other desk images; no need to host it elsewhere.",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.title":
    "The writer workspace reads in plain language",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.body":
    "Dates, payment states and issue numbers read in words; a filed draft shows its word count beside the target.",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.title":
    "Every story on the magazine front now opens",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.body":
    "Story cards go straight to the piece, and old addresses still carry the story, so last year's links work.",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.title":
    "Articles show what the desk actually wrote above the headline",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.body":
    "Kicker, section, dek and standfirst reach you as the editor wrote them, on the article and every card to it.",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.title":
    "Issue pages show the cover the desk chose",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.body":
    "Each issue shows its cover, only the newsstand issue is badged current, and All issues opens the archive.",
  "changelog.entries.interactive-decks-have-their-own-index.title":
    "Interactive decks have their own index",
  "changelog.entries.interactive-decks-have-their-own-index.body":
    "Every deck is listed newest first, from the front page and masthead; a shared link previews its title.",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.title":
    "Magazine lists no longer stop at twenty",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.body":
    "Search, tag and section browse page through the whole archive; All 25 articles opens the writer's full list.",
  "changelog.entries.the-magazine-now-browses-in-your-language.title":
    "The magazine now browses in your language",
  "changelog.entries.the-magazine-now-browses-in-your-language.body":
    "Front page, search, browse and your feed ask for your language, so a Portuguese piece arrives in Portuguese.",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.title":
    "Long reads have contents, progress and a place to pick up",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.body":
    "Contents from the headings, a progress bar, a way to pick up where you left off, and your phone's share sheet.",
  "changelog.entries.published-pieces-now-reach-your-feed.title":
    "Published pieces now reach your feed",
  "changelog.entries.published-pieces-now-reach-your-feed.body":
    "Articles join posts, threads and events in your feed, in your language; a blocked author's stay out.",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.title":
    "Blocks and mutes now apply under magazine articles",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.body":
    "Article comments and replies are filtered like the forum and the feed, moderator takedowns included.",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.title":
    "Article comments page, and keep your paragraphs",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.body":
    "Article comments load more on demand, the heading counts what it counts, and your paragraphs stay paragraphs.",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.title":
    "The submit-story form names the issue that is actually open",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.body":
    "It names the issue taking pitches, shows a deadline only if an editor set one, and says when nothing is open.",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.title":
    "Unshipped headlines no longer appear on issue pages",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.body":
    "An issue's contents show only published pieces, so a headline the desk has yet to run stays out of sight.",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.title":
    "The authors directory only lists writers who have published",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.body":
    "The directory lists people whose work you can read; it used to count every byline created for a draft.",

  // ── Deep-scan section 6 (Gatherings), built 2026-09-06 ────────────────────
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.title":
    "Reminder and cancellation links now open the event",
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.body":
    "Reminders, cancellations and calendar entries open the event, from your phone or Google or Apple Calendar.",

  "changelog.entries.online-gatherings-now-have-a-join-link.title":
    "Online events now have a join link",
  "changelog.entries.online-gatherings-now-have-a-join-link.body":
    "The wizard asks for the video link and shares it with the people going, like a street address, never publicly.",

  "changelog.entries.a-cancelled-gathering-now-says-so.title":
    "A cancelled event now says so",
  "changelog.entries.a-cancelled-gathering-now-says-so.body":
    "It reads as cancelled wherever you meet it, its RSVP button is gone, and invitation holders are told.",

  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.title":
    "Maybe, add to calendar, and your details, on the event itself",
  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.body":
    "Mark yourself a maybe, add the date to your calendar, and tell the host about a plus-one or an access need.",

  "changelog.entries.choose-when-your-gathering-reminder-arrives.title":
    "Choose when your event reminder arrives",
  "changelog.entries.choose-when-your-gathering-reminder-arrives.body":
    "Pick an hour before, a day before or a week before; notification settings used to have only an on-off switch.",

  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.title":
    "Hosts can run an event again, and take the door list offline",
  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.body":
    "Duplicate event prefills the wizard from a past event, and Export on the attendee list downloads a file.",
  "changelog.entries.you-can-take-down-a-whole-forum-post.title":
    "You can take down a whole forum post",
  "changelog.entries.you-can-take-down-a-whole-forum-post.body":
    "Deleting removes title, opening message and link and updates counts; replies stay written off the forum.",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.title":
    "A thread always shows its real opening post",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.body":
    "A muted or hidden author leaves the first reply in place, and the card says when the opening is unavailable.",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.title":
    "Sorting replies reorders the whole conversation",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.body":
    "Newest and Most helpful sort every reply in the thread, each still nested under the one it answers.",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.title":
    "The forum opens on Active, and Top means this month",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.body":
    "Top ranks by last month's upvotes before falling back to recent activity, so a new question stays visible.",
  "changelog.entries.forum-search-looks-inside-replies.title":
    "Forum search looks inside replies",
  "changelog.entries.forum-search-looks-inside-replies.body":
    "A question answered three replies down now comes back in search results, and the hint under the box says so.",
  "changelog.entries.you-can-move-a-post-to-the-right-category.title":
    "You can move a post to the right category",
  "changelog.entries.you-can-move-a-post-to-the-right-category.body":
    "Move your post in its first 24 hours from the category chip or post menu; moderators can refile any time.",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.title":
    "See how many replies arrived since you last looked",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.body":
    "Rows count replies since you last opened the post; opening it marks it read, and notifications stay separate.",
  "changelog.entries.the-composer-keeps-your-whole-draft.title":
    "The composer keeps your whole draft",
  "changelog.entries.the-composer-keeps-your-whole-draft.body":
    "An unfinished post keeps title, category, community, tags and photo, and the forum shows a way back into it.",
  "changelog.entries.links-in-threads-and-the-feed-open-up.title":
    "Links in threads and the feed open up",
  "changelog.entries.links-in-threads-and-the-feed-open-up.body":
    "A link pasted into a post opens into a card with the page's title, description and image, as in messages.",
  "changelog.entries.votes-on-the-forum-are-honest.title":
    "Votes on the forum are honest",
  "changelog.entries.votes-on-the-forum-are-honest.body":
    "Voting on your own post, on someone who blocked you, or in a private community you are not in is refused.",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.title":
    "Posts show a preview of what was asked",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.body":
    "Forum rows and feed cards show the post's opening lines, and the reply count leaves out deleted replies.",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.title":
    "Hidden members stay hidden in the feed",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.body":
    "Hide your profile, for 24 hours or from one person, and the feed stops announcing you as a new member.",
  "changelog.entries.new-this-week-now-means-this-week.title":
    "New this week now means this week",
  "changelog.entries.new-this-week-now-means-this-week.body":
    "The sidebar list shows only people who joined in the last seven days, and says plainly when nobody did.",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.title":
    "Saved items tell you when something is gone",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.body":
    "Saved lists, shared lists and collections mark an item whose page came down as unavailable and keep its title.",

  // Section 5 follow-up: cross-device drafts, link previews, saved lists.
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.title":
    "A post you start on one device reopens on another",
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.body":
    "The whole draft travels with you, community, tags and photo included, even one saved without a body.",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.title":
    "Link previews no longer run out on shared wifi",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.body":
    "Your preview card allowance is yours alone and covers a full page of links; a whole cafe used to share one.",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.title":
    "Saved lists flag a dead item before you file it",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.body":
    "The recent-saves row on your lists marks items whose page has come down, like the rest of your saved items.",

  // Business mailboxes, 22 Sep 2026.
  "changelog.entries.reply-as-your-business.title":
    "Reply as your business, persona or company",
  "changelog.entries.reply-as-your-business.body":
    "Switch mailboxes in Messages and answer enquiries as the business, with your first name shown only if the owner turns that on.",

  // Community spaces, 22 Sep 2026.
  "changelog.entries.community-spaces.title": "Communities can open spaces",
  "changelog.entries.community-spaces.body":
    "Smaller groups inside a community that share its members, moderators and rules.",

  // Uno reverse sticker art, 22 Sep 2026.
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.title":
    "Hosts can delete an event from Manage",
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.body":
    "Settings now has a Delete button beside Cancel, with the same confirm and cancel-first rule.",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.title":
    "Uno reverse stickers look like the real card",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.body":
    "Two chunky raised arrows sit inside a tall tilted oval, in every pride flag.",

  // Admin-authored listings and messaging stickers, 20 Sep 2026.
  "changelog.entries.admin-authored-listings.title":
    "Put a place in the directory in someone's name",
  "changelog.entries.admin-authored-listings.body":
    "The team writes the page, seats co-managers, and offers it to you; accepting takes the pledge.",
  "changelog.entries.stickers-in-messages.title": "Stickers in messages",
  "changelog.entries.stickers-in-messages.body":
    "Admins build packs in a new Sticker pack builder, starting with an Uno reverse card in every pride flag.",

  // Section 9 (Local directory), 20 Sep 2026.
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.title":
    "A listing with no photos skips the photo strip",
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.body":
    "A business page without uploaded photos now goes straight from its name to its hours, instead of a tinted panel announcing there are none.",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.title":
    "A listing header says who each button is for",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.body":
    "Owner controls and moderator tools now sit in bands of their own, and the public actions are a compact row of icons with tooltips.",
  "changelog.entries.who-runs-a-place-is-one-line.title":
    "Who runs a place is one line now",
  "changelog.entries.who-runs-a-place-is-one-line.body":
    "The owner's card used to follow you down the sidebar; their name and role now sit under the listing's own name, where you read it once and carry on.",

  "changelog.entries.the-map-on-a-listing-draws-every-time.title":
    "The map on a business page draws every time",
  "changelog.entries.the-map-on-a-listing-draws-every-time.body":
    "Opening a listing from the directory used to leave an empty panel where the map belongs until you reloaded the page.",

  // Section 8 (Groups), 16 Sep 2026.
  "changelog.entries.reply-quotes-look-like-whatsapp.title":
    "Replies quote the message like WhatsApp",
  "changelog.entries.reply-quotes-look-like-whatsapp.body":
    "The quoted message sits in a darker panel with the name in colour and a photo thumbnail at its edge.",
  "changelog.entries.chat-camera-in-one-screen.title":
    "Take a chat photo in one screen",
  "changelog.entries.chat-camera-in-one-screen.body":
    "The camera opens inside the chat, and your shot fills the screen with the caption and send button.",
  "changelog.entries.photo-captions-sit-in-a-bubble.title":
    "Photo captions sit in a message bubble",
  "changelog.entries.photo-captions-sit-in-a-bubble.body":
    "A caption under a chat photo now uses the same bubble as a text message, in your colour or theirs.",
  "changelog.entries.saving-a-chat-photo-downloads-it.title":
    "Saving a chat photo downloads it",
  "changelog.entries.saving-a-chat-photo-downloads-it.body":
    "The Save button in the photo viewer now downloads the file straight to your device.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.title":
    "Your phone's back gesture now returns from a chat to your chats list.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.body":
    "On a phone, back from an open chat lands on your chats list, and a second back leaves Messages.",
  "changelog.entries.choose-who-can-add-you-to-a-group.title":
    "Choose who can add you to a group",
  "changelog.entries.choose-who-can-add-you-to-a-group.body":
    "Invitations land in Requests with Accept and Decline, a notification and a push, and no silent re-adds.",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.title":
    "End a group, or hand it to someone else",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.body":
    "Leaving now asks for confirmation and names who inherits ownership, whether or not you were the owner.",
  "changelog.entries.give-a-group-a-description-and-a-join-link.title":
    "Give a group a description and a join link",
  "changelog.entries.give-a-group-a-description-and-a-join-link.body":
    "Owners and admins share a join link that previews the group, and can reset or turn it off any time.",
  "changelog.entries.block-and-report-now-reach-into-groups.title":
    "Block and report now reach into groups",
  "changelog.entries.block-and-report-now-reach-into-groups.body":
    "Blocked members can't see each other in a group, every row offers Block and Report, groups can be reported.",
  "changelog.entries.group-timelines-explain-what-changed.title":
    "Group timelines explain what changed",
  "changelog.entries.group-timelines-explain-what-changed.body":
    "New messages mark admin, ownership, photo and description changes, and speak to you when it's about you.",
  "changelog.entries.sanctioned-members-lose-their-group-powers.title":
    "Sanctioned members lose their group powers",
  "changelog.entries.sanctioned-members-lose-their-group-powers.body":
    "They can no longer add, remove or promote people, rename a group or change its photo, and pinning is capped.",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.title":
    "Leaving a group actually leaves it behind",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.body":
    "Leavers lose the roster and read receipts, pickers stop at the size limit, and old mentions stop arriving.",
};
