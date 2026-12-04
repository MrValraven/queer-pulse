import type { Catalog } from "../../types";

/**
 * Changelog: the page chrome, the release headlines, the "See X" tag labels and
 * every entry dated 1 Oct 2026 or later. `changelog.data.ts` picks each entry's
 * namespace from its own date, so new entries land here. Entries dated before
 * 1 Oct 2026 live in `changelogArchive.ts`. `pt/changelog.ts` mirrors this
 * key-for-key.
 */
export const changelog: Catalog = {
  // ── Changelog — page chrome. The 19 dated release entries (title/body/tag)
  //    are historical release notes — left English due to volume; flagged in
  //    the sweep report rather than rushed.
  "changelog.hero.backLabel": "Roadmap",
  "changelog.meta.title": "QueerPulse changelog: what changed, and when",
  "changelog.meta.description":
    "Every update to QueerPulse in reverse order, from new features to small fixes, so you always know what is different and why.",
  "changelog.hero.eyebrow": "Platform changelog",
  "changelog.hero.title": "What's <em>changed,</em>",
  "changelog.hero.titleLine2": "and when.",
  "changelog.hero.sub":
    "Every update to QueerPulse, in reverse order. We publish changes here so you always know what's different and why. Nothing happens without a record.",
  "changelog.hero.backText": "Back to Roadmap",
  "changelog.filterAria": "Filter updates by type",
  "changelog.filter.all": "All",
  "changelog.filter.feature": "Features",
  "changelog.filter.improvement": "Improvements",
  "changelog.filter.infrastructure": "Infrastructure",
  "changelog.filter.fix": "Fixes",
  "changelog.controls.expandAll": "Expand all",
  "changelog.controls.collapseAll": "Collapse all",
  "changelog.release.highlights": "Highlights",
  "changelog.release.count.feature_one": "{count} feature",
  "changelog.release.count.feature_other": "{count} features",
  "changelog.release.count.improvement_one": "{count} improvement",
  "changelog.release.count.improvement_other": "{count} improvements",
  "changelog.release.count.fix_one": "{count} fix",
  "changelog.release.count.fix_other": "{count} fixes",
  "changelog.release.count.infrastructure_one": "{count} infrastructure change",
  "changelog.release.count.infrastructure_other":
    "{count} infrastructure changes",
  // Release headlines, one per shipping day (see changelogReleases.ts).
  "changelog.releases.2026-12-04.headline":
    "Waitlists keep to their space and staff-only community actions say why.",
  "changelog.entries.community-states-answer-the-same.title":
    "Archived and paused communities answer the same everywhere",
  "changelog.entries.community-states-answer-the-same.body":
    "Every change in an archived community now gets the same read-only answer, a paused community also holds join approvals and forum posts, and chat turns away suspended accounts as they connect.",
  "changelog.entries.staff-only-community-actions-say-why.title":
    "Staff-only community actions say why",
  "changelog.entries.staff-only-community-actions-say-why.body":
    "An action that needs a community owner or moderator now says so, where it used to show a general error.",
  "changelog.entries.waitlists-follow-spaces.title":
    "Waitlists stay inside their space",
  "changelog.entries.waitlists-follow-spaces.body":
    "A member who left a space keeps their waitlist place, and persona pages hide removed events from everyone.",
  "changelog.releases.2026-12-03.headline":
    "The signed-out homepage shows all its sections after every refresh.",
  "changelog.entries.space-events-stay-inside.title":
    "Space events stay inside their space",
  "changelog.entries.space-events-stay-inside.body":
    "Reminders, change and cancel alerts and profile going-to lists now reach only people in that space.",
  "changelog.entries.removed-events-stay-hidden.title":
    "Removed events stay hidden and film links get their card",
  "changelog.entries.removed-events-stay-hidden.body":
    "Events a moderator removed leave saved, going and past lists, venue inboxes and community cards, a space's events reach only the people in it, film links show their card in forums and share previews, and stalled uploads stop after a minute.",
  "changelog.entries.persona-film-cards-steadier-vj.title":
    "Film cards on persona posts and steadier VJ screens",
  "changelog.entries.persona-film-cards-steadier-vj.body":
    "A persona post that links a film shows its card, and VJ screens keep reconnecting when the server stumbles.",
  "changelog.entries.small-fixes-events-quizzes-pushes.title":
    "Tidier event lines and quiz saves",
  "changelog.entries.small-fixes-events-quizzes-pushes.body":
    "Event lines lose a stray space, saved quizzes stop reading as unsaved and Go together pushes speak Portuguese.",
  "changelog.entries.event-hosts-see-real-counts.title":
    "Real guest counts for event hosts",
  "changelog.entries.event-hosts-see-real-counts.body":
    "Hosts see real guest counts or why they are missing, topic and home-match pushes follow your switches, and your data export now carries your pinned messages and article versions.",
  "changelog.entries.featured-member-pronouns.title":
    "Pronouns beside featured members",
  "changelog.entries.featured-member-pronouns.body":
    "The featured member on the homepage now shows their pronouns next to their name, as their profile does.",
  "changelog.entries.homepage-faces-load-every-time.title":
    "Faces of queer Lisbon load on every visit",
  "changelog.entries.homepage-faces-load-every-time.body":
    "Signed-out visitors keep the homepage's featured sections after a refresh.",
  "changelog.releases.2026-12-02.headline":
    "Cinema across QueerPulse, blocks that hold everywhere and private Standalone personas.",
  "changelog.entries.member-photos-members-only.title":
    "Member photos are now for members only",
  "changelog.entries.member-photos-members-only.body":
    "Photos and chat images load only for signed-in members, and public pages show their own separate copies.",
  "changelog.entries.place-photos-hold-on-first-load.title":
    "Place photos appear together with the page",
  "changelog.entries.place-photos-hold-on-first-load.body":
    "When you open a place page from a link or after a refresh, its photos now appear together with the rest.",
  "changelog.entries.loading-screen-shows-the-new-logo.title":
    "Loading screens show the new logo",
  "changelog.entries.loading-screen-shows-the-new-logo.body":
    "While a page loads, the QueerPulse logo glows softly and its rings pulse out from the centre.",
  "changelog.entries.event-stories-cleaner-layout.title":
    "Event stories for Instagram look cleaner",
  "changelog.entries.event-stories-cleaner-layout.body":
    "The logo is gone, more of the event photo shows, and the details under it space out to fit the title.",
  "changelog.entries.marketing-messages-library.title":
    "The admin keeps our outreach messages in one place",
  "changelog.entries.marketing-messages-library.body":
    "A Marketing section holds the pitch, group intros and artist invites in English and Portuguese, ready to copy.",
  "changelog.entries.upright-type-everywhere.title":
    "Text across QueerPulse sits upright",
  "changelog.entries.upright-type-everywhere.body":
    "Headings, captions and quotes lose their slant, while the wordmark and your own italic formatting keep it.",
  "changelog.entries.landing-add-panel-roomier.title":
    "Adding someone to the homepage has more room",
  "changelog.entries.landing-add-panel-roomier.body":
    "In Admin, the panel opens wide over the preview and the quote box grows as you type.",
  "changelog.entries.landing-rail-drag-stays-in-the-list.title":
    "Reordering homepage picks stays inside the list",
  "changelog.entries.landing-rail-drag-stays-in-the-list.body":
    "A row dragged in the landing page editor stops at the list's edge, and the page stops scrolling with it.",
  "changelog.entries.safe-spaces-move-to-the-directory.title":
    "Safe spaces now live in the local directory",
  "changelog.entries.safe-spaces-move-to-the-directory.body":
    "The separate safe-spaces page and its nomination form are gone, and old links open the homepage.",
  "changelog.entries.anonymous-post-photos-stay-unlinked.title":
    "Forum photos keep your profile out of it",
  "changelog.entries.anonymous-post-photos-stay-unlinked.body":
    "A forum photo that reused your profile picture gets its own link, so an anonymous post can't be matched to your profile.",
  "changelog.entries.group-chats-say-why-an-action-failed.title":
    "Group chats say why an action didn't go through",
  "changelog.entries.group-chats-say-why-an-action-failed.body":
    "After you leave a group, reactions and Star step aside there, and a refused pin or reaction names the reason.",
  "changelog.entries.pin-errors-say-why.title": "Pin errors say why",
  "changelog.entries.pin-errors-say-why.body":
    "When a message can't be pinned or unpinned, you now see the reason in English and Portuguese.",
  "changelog.entries.space-staff-see-gated-feed.title":
    "Community staff see their spaces on the feed",
  "changelog.entries.space-staff-see-gated-feed.body":
    "If you help run a community, the members-only posts and threads of its spaces now reach your feed too.",
  "changelog.entries.event-reminders-show-the-event-photo.title":
    "Event reminders show the event's photo",
  "changelog.entries.event-reminders-show-the-event-photo.body":
    "The reminder for an event you're going to leads with its cover, with a small clock on the corner.",
  "changelog.entries.message-links-say-why-a-chat-wont-open.title":
    "Message links say why a conversation won't open",
  "changelog.entries.message-links-say-why-a-chat-wont-open.body":
    "A notification or link to a conversation you can't open now says it isn't available, and if your connection drops it tries again by itself.",
  "changelog.entries.mailbox-team-exits-say-why.title":
    "Mailbox conversations say when you've left the team",
  "changelog.entries.mailbox-team-exits-say-why.body":
    "If you're removed from a business, persona or company mailbox team, its conversations now tell you that you're no longer part of the team.",
  "changelog.entries.held-threads-tell-their-author.title":
    "Held threads tell their author why",
  "changelog.entries.held-threads-tell-their-author.body":
    "If your thread waits for its community to be unarchived, its page now says so and reminds you that you can still delete it.",
  "changelog.entries.community-mentions-follow-the-community-page.title":
    "Community mentions follow the community page",
  "changelog.entries.community-mentions-follow-the-community-page.body":
    "A community mention in a post, thread or message shows the community's name only if you could open its page.",
  "changelog.entries.scheduled-threads-wait-while-archived.title":
    "Scheduled threads wait while a community is archived",
  "changelog.entries.scheduled-threads-wait-while-archived.body":
    "A thread scheduled for after its community was archived stays hidden until the archive ends, and its author can still cancel it.",
  "changelog.entries.message-edits-say-why-they-failed.title":
    "Message edits say why they didn't save",
  "changelog.entries.message-edits-say-why-they-failed.body":
    "When an edit is refused, for example after the 15 minute window closes, you see the reason in your language.",
  "changelog.entries.who-reacted-removes-only-where-you-can-react.title":
    "Who reacted offers removal only where you can react",
  "changelog.entries.who-reacted-removes-only-where-you-can-react.body":
    "If you're no longer in a group, the list of who reacted stops offering to remove your reaction there.",
  "changelog.entries.mentions-name-only-what-you-can-open.title":
    "Your mentions name only what you can open",
  "changelog.entries.mentions-name-only-what-you-can-open.body":
    "If a thread or community was archived or taken down, or a block stands between you and its author, your mentions show it without its name.",
  "changelog.entries.older-photos-keep-uploader-private.title":
    "Older photos keep their uploader private",
  "changelog.entries.older-photos-keep-uploader-private.body":
    "Photos saved in an older link format now load like the rest, with no account id in their address.",
  "changelog.entries.mentions-keep-closed-threads-private.title":
    "Mentions keep closed threads private",
  "changelog.entries.mentions-keep-closed-threads-private.body":
    "A mention of a thread in an archived or hidden community shows its title only to people who can still open that thread.",
  "changelog.entries.sign-in-shows-the-constellation.title":
    "The sign-in stars show on the installed app",
  "changelog.entries.sign-in-shows-the-constellation.body":
    "Returning from Google in the installed app now goes straight to the constellation, without the launch screen.",
  "changelog.entries.sign-in-loader-ends-with-a-check.title":
    "A check when your feed is ready",
  "changelog.entries.sign-in-loader-ends-with-a-check.body":
    "After you sign in, the orange dot at the centre stops pulsing and shows a check once everything is ready.",
  "changelog.entries.tidier-homepage-on-phones.title":
    "A tidier homepage on your phone",
  "changelog.entries.tidier-homepage-on-phones.body":
    "The top bar and the communities filters line up and fit cleanly on every phone size, in light and dark.",
  "changelog.entries.one-clear-button-on-faces.title":
    "One clear button beside each member",
  "changelog.entries.one-clear-button-on-faces.body":
    "Each featured member now has a Join QueerPulse to meet button on any screen; Explore members is outlined.",
  "changelog.entries.closed-community-threads-stay-off-feed.title":
    "Closed community threads stay off your feed",
  "changelog.entries.closed-community-threads-stay-off-feed.body":
    "Threads and posts of an archived or hidden community no longer reach your feed, saved items, photos or notifications when you're outside it.",
  "changelog.entries.archived-threads-stay-as-they-are.title":
    "Archived threads stay as they are",
  "changelog.entries.archived-threads-stay-as-they-are.body":
    "In an archived community, nothing can be deleted, threads keep their votes, edits and accepted answers as they were, and you can still read all of it.",
  "changelog.entries.profile-photo-change-keeps-reused-ones.title":
    "Changing your profile photo keeps it where you reused it",
  "changelog.entries.profile-photo-change-keeps-reused-ones.body":
    "If you also used your old profile photo on a post, event or community, changing your profile photo no longer removes it from there.",
  "changelog.entries.more-group-messages-say-why.title":
    "More group messages say why",
  "changelog.entries.more-group-messages-say-why.body":
    "Group actions that can't go ahead now tell you the reason, and Go together groups no longer show settings you can't change.",
  "changelog.entries.volunteer-decisions-save-cleanly.title":
    "Volunteer decisions save without an error",
  "changelog.entries.volunteer-decisions-save-cleanly.body":
    "Accepting or declining a volunteer who has since left QueerPulse no longer shows an error once the decision is saved.",
  "changelog.entries.reused-photos-stay-put.title": "Photos you reuse stay put",
  "changelog.entries.reused-photos-stay-put.body":
    "Replacing the photo on a post, listing or review no longer removes it from other places where you used the same picture.",
  "changelog.entries.archived-communities-close-threads.title":
    "Archived communities close their forum threads",
  "changelog.entries.archived-communities-close-threads.body":
    "Forum threads of an archived or hidden community stay with its members, and an archived community's threads take no new replies.",
  "changelog.entries.mutual-counts-respect-privacy.title":
    "Mutual counts respect privacy",
  "changelog.entries.mutual-counts-respect-privacy.body":
    "Mutual connection counts on cards, suggestions and invites leave out people who are hidden from you.",
  "changelog.entries.group-errors-name-the-reason.title":
    "Group errors say what went wrong",
  "changelog.entries.group-errors-name-the-reason.body":
    "When removing someone or changing a role in a group can't go ahead, the message tells you why.",
  "changelog.entries.late-go-together-invites-say-so.title":
    "Late Go together invites say so",
  "changelog.entries.late-go-together-invites-say-so.body":
    "A Go together invite that reaches you later now says it was sent earlier.",
  "changelog.entries.moved-listings-link-ahead.title":
    "Moved businesses link to their new listing",
  "changelog.entries.moved-listings-link-ahead.body":
    "When you mark a listing as moved, you can pick your new listing and the old page links straight to it.",
  "changelog.entries.team-answers-reach-you.title":
    "Know when your team invites are answered",
  "changelog.entries.team-answers-reach-you.body":
    "You now hear when someone joins, declines or leaves your volunteering team, and a Go together invite reaches your friend once they can join.",
  "changelog.entries.cohost-invites-wait.title":
    "Co-host invites wait for the answer",
  "changelog.entries.cohost-invites-wait.body":
    "Accepting or declining a co-host invite now waits for the server, so a refused accept stays on the page and tells you why.",
  "changelog.entries.private-community-photos-stay-private.title":
    "Photos in private communities stay private",
  "changelog.entries.private-community-photos-stay-private.body":
    "Forum photos in private communities, and library photos used in posts and listings, follow the same access rules as the page they sit on.",
  "changelog.entries.hidden-members-leave-counts.title":
    "Hidden members leave the counts too",
  "changelog.entries.hidden-members-leave-counts.body":
    "Mutual connections, endorsement and follower counts leave out people who hid from you, blocked you or keep their network private.",
  "changelog.entries.sign-in-stays-signed-in.title":
    "Signing in keeps you signed in",
  "changelog.entries.sign-in-stays-signed-in.body":
    "A sign-out that hadn't finished can no longer end a session you started after it.",
  "changelog.entries.blocks-hold-everywhere.title":
    "Blocks hold across events, volunteering and communities",
  "changelog.entries.blocks-hold-everywhere.body":
    "Blocks are now checked on RSVPs, volunteer sign-ups and community posts, so blocked people can't reach you.",
  "changelog.entries.standalone-personas-stay-private.title":
    "Standalone personas stay separate from you",
  "changelog.entries.standalone-personas-stay-private.body":
    "Studio pages, Cinema and payment details no longer give away who runs a Standalone persona.",
  "changelog.entries.volunteer-teams-ask-first.title":
    "Volunteer teams ask before adding you",
  "changelog.entries.volunteer-teams-ask-first.body":
    "Being named on a team sends you an invite, and you appear on it only after you accept.",
  "changelog.entries.sign-out-signs-you-out.title":
    "Signing out fully signs you out",
  "changelog.entries.sign-out-signs-you-out.body":
    "Sign out and Quick Exit clear this device completely, and signing out everywhere says so if it fails.",
  "changelog.entries.removed-photos-stop-loading.title":
    "Removed photos stop loading straight away",
  "changelog.entries.removed-photos-stop-loading.body":
    "Taken-down community photos stop serving at once, and new avatar links no longer include your account id.",
  "changelog.entries.staff-cant-review-themselves.title":
    "Staff can't approve their own requests",
  "changelog.entries.staff-cant-review-themselves.body":
    "Moderators and admins need someone else on staff to review their own verification, listing or restriction.",
  "changelog.entries.patched-crash-libraries.title":
    "Patched libraries that could crash the server",
  "changelog.entries.patched-crash-libraries.body":
    "Updated request, websocket and HTTP libraries, and error reports no longer carry cookies or request bodies.",
  "changelog.entries.pick-a-time-beside-the-calendar.title":
    "Pick the hour and minute from the calendar",
  "changelog.entries.pick-a-time-beside-the-calendar.body":
    "Date and time pickers, like an event's start and end, open a list of times next to the days.",
  "changelog.entries.persona-editorial-index.title":
    "Personas read like a magazine contents page",
  "changelog.entries.persona-editorial-index.body":
    "A numbered list sits beside a live preview of each persona's cover with its avatar, details and Visit.",
  "changelog.entries.cinema-film-file-checked-on-pick.title":
    "Cinema tells you straight away when a file is not a film",
  "changelog.entries.cinema-film-file-checked-on-pick.body":
    "A file picked for Cinema is checked on your device the moment you choose it, and a file with sound and no picture is refused once it uploads.",
  "changelog.entries.cinema-submit-needs-film-persona.title":
    "Submit a film from your film or video persona",
  "changelog.entries.cinema-submit-needs-film-persona.body":
    "The Cinema submit form opens once you have a filmmaker, videomaker or other film persona, and you can create one right there.",
  "changelog.entries.cinema-across-queerpulse.title":
    "Upload your film to Cinema and find films all over QueerPulse",
  "changelog.entries.cinema-across-queerpulse.body":
    "Filmmakers can upload their film for our team to review, and films appear in search, the feed, persona pages and as cards in posts and chats.",
  "changelog.entries.cinema-back-to-queerpulse.title":
    "Cinema has a way back to QueerPulse",
  "changelog.entries.cinema-back-to-queerpulse.body":
    "An arrow at the start of the Cinema menu takes you back to your feed.",
  "changelog.releases.2026-12-01.headline":
    "QueerPulse opens faster, and the audience pages sit straight and level.",
  "changelog.entries.smaller-app-download.title": "QueerPulse opens faster",
  "changelog.entries.smaller-app-download.body":
    "The first download is half its old size; Studio, Cinema, Magazine and Admin now load when you open them.",
  "changelog.entries.communities-page-polish.title":
    "The page for communities shows the real tools",
  "changelog.entries.communities-page-polish.body":
    "Moderation, the governance log and photo reports appear as they work, and Try it keeps one steady size.",
  "changelog.entries.landing-preview-editor.title":
    "Edit the homepage right in its preview",
  "changelog.entries.landing-preview-editor.body":
    "In Admin, click any line of the homepage preview to rewrite it, and drag, zoom or replace a member's homepage photo.",
  "changelog.entries.audience-pages-straightened.title":
    "The pages for communities, performers and practitioners look tidier",
  "changelog.entries.audience-pages-straightened.body":
    "Their cards line up on an even grid, and every example reads as the real thing.",
  "changelog.releases.2026-11-30.headline":
    "Book clubs get their own home, and events can take RSVPs on another site.",
  "changelog.entries.cinema-reads-well-everywhere.title":
    "Cinema reads well on every screen",
  "changelog.entries.cinema-reads-well-everywhere.body":
    "Every Cinema page stays dark and legible in light mode and fits phones, from browse to the player.",
  "changelog.entries.cinema-credits-film-personas.title":
    "Films credit your film and video personas",
  "changelog.entries.cinema-credits-film-personas.body":
    "Submitting a film lists only your film and video personas, and you can create one right there.",
  "changelog.entries.filter-chips-with-results-first.title":
    "Filter chips with results come first",
  "changelog.entries.filter-chips-with-results-first.body":
    "In every chip filter, the options that still find someone sit at the top and the ones at 0 move below.",
  "changelog.entries.feed-posts-in-plain-type.title":
    "Feed posts are easier to read",
  "changelog.entries.feed-posts-in-plain-type.body":
    "Post text, event descriptions and member bios in the feed now use the app's plain, upright type.",
  "changelog.entries.ask-to-join.title": "Asking to join is clearer",
  "changelog.entries.ask-to-join.body":
    "Every invite button now says what it opens, and asking starts with whether you know a member.",
  "changelog.entries.cinema-instagram-posts.title":
    "Cinema Instagram posts and carousels in admin Marketing",
  "changelog.entries.cinema-instagram-posts.body":
    "Admins can download three Cinema feed posts in English and Portuguese, with carousel slides saved as one ZIP.",
  "changelog.entries.cinema-open-call-story.title":
    "A Cinema open call story in admin Marketing",
  "changelog.entries.cinema-open-call-story.body":
    "Admins can download an Instagram story, in English and Portuguese, inviting queer filmmakers to show their films on Cinema.",
  "changelog.entries.cinema-for-invited-members.title":
    "Cinema opens for invited members",
  "changelog.entries.cinema-for-invited-members.body":
    "Watch queer films free with Cinema access, request access from the Cinema page, and send your film to our team through Submit.",
  "changelog.entries.member-photo-reposition.title":
    "Reposition your photo on member cards",
  "changelog.entries.member-photo-reposition.body":
    "Drag and zoom your photo on the directory card preview, and members see it framed that way.",
  "changelog.entries.poem-reader-contents.title":
    "Poems open beside the poet's whole collection",
  "changelog.entries.poem-reader-contents.body":
    "The reader lists every poem beside the one you're reading, with text size and copy buttons in a quiet top bar.",
  "changelog.entries.studio-readable-links.title":
    "Studio links read as what they open",
  "changelog.entries.studio-readable-links.body":
    "Playlist, album and track links now carry the name and a short code, and every older link still opens.",
  "changelog.entries.landing-preview-device-sizes.title":
    "The homepage preview shows phone, tablet and desktop",
  "changelog.entries.landing-preview-device-sizes.body":
    "In Admin, the featured members preview lays the page out at each device's real width.",
  "changelog.entries.homepage-faces-mosaic.title":
    "The homepage shows its members as a photo mosaic",
  "changelog.entries.homepage-faces-mosaic.body":
    "Pick a face to see who they are and why they're here; on phones, swipe through one person at a time.",
  "changelog.entries.homepage-manifesto-statement.title":
    "The homepage manifesto is easier to take in",
  "changelog.entries.homepage-manifesto-statement.body":
    "A large statement over two short columns, and the five safety promises open one at a time.",
  "changelog.entries.homepage-vouch-tree-hero.title":
    "The homepage opens with the vouch tree",
  "changelog.entries.homepage-vouch-tree-hero.body":
    "Beside the headline, the tree grows face by face to show how every member is vouched in.",
  "changelog.entries.businesses-page-polish.title":
    "The page for small businesses looks sharper",
  "changelog.entries.businesses-page-polish.body":
    "Everything sits straight, people on it have illustrated faces, and a real map shows where you are.",
  "changelog.entries.code-forms-back-and-smooth-errors.title":
    "Invite and request code pages are easier to use",
  "changelog.entries.code-forms-back-and-smooth-errors.body":
    "Both pages have a Back link, the button waits for a code, and form errors slide in gently.",
  "changelog.entries.external-rsvp-links.title":
    "Events can take RSVPs on another site",
  "changelog.entries.external-rsvp-links.body":
    "Hosts add a Shotgun or Eventbrite link, and guests can still mark themselves going here.",
  "changelog.entries.event-links-follow-renames.title":
    "Renaming an event moves its link",
  "changelog.entries.event-links-follow-renames.body":
    "The link follows the new name, and every older link still opens the event.",
  "changelog.releases.2026-11-29.headline":
    "Instagram stories for events and Studio music, and installing the app shows its progress.",
  "changelog.releases.2026-11-24.headline":
    "Pulse Live adds TV pairing, practice lobbies and winner badges; listings load in place.",
  "changelog.releases.2026-11-23.headline":
    "Community badges, Quick Exit on every page and tighter privacy for everyone.",
  "changelog.releases.2026-11-22.headline":
    "Cultural Production's task list groups work by status and filters without flicker.",
  "changelog.releases.2026-11-20.headline":
    "Communities start from a phone, and the team gets Cultural Production to plan events.",
  "changelog.releases.2026-11-16.headline":
    "Leads get staff in charge, drafts wait on a Continue card, and admin gets a redesign.",
  "changelog.releases.2026-11-14.headline":
    "Leads gets a cleaner list, a sectioned Add lead form and a lead page that opens to read.",
  "changelog.releases.2026-11-13.headline":
    "Build VJ sequences of clips and scenes that play and loop on their own.",
  "changelog.releases.2026-11-09.headline":
    "Stop every live VJ screen at once, or move them all to a simple renderer from the remote.",
  "changelog.releases.2026-11-08.headline":
    "The bell and the notifications page on a computer now lead with the photo and the message.",
  "changelog.releases.2026-11-07.headline":
    "A new VJ operator role, failed actions now say why, and editors can unpublish with Undo.",
  "changelog.releases.2026-11-06.headline":
    "The VJ screen gets a live effects engine, and the remote plays scenes, set lists and MIDI.",
  "changelog.releases.2026-11-05.headline":
    "Personas get a redesigned directory and a team-picked wall of faces.",
  "changelog.releases.2026-11-04.headline":
    "Host an event offers the hosting guide or the form, and the Events page fits a phone.",
  "changelog.releases.2026-11-03.headline":
    "Team rows on a business listing fit a phone screen.",
  "changelog.releases.2026-11-02.headline":
    "Gigs get a rebuilt editor, and admins can pick partner businesses for the directory.",
  "changelog.releases.2026-11-01.headline":
    "Discography and Mixes on a persona page point to Studio for uploads.",
  "changelog.releases.2026-10-30.headline":
    "Businesses can add members to their team, and long voucher lists on member profiles fold into a short caption.",
  "changelog.releases.2026-10-29.headline":
    "Studio spotlights an Artist of the month and New stars, and music managers get a new role.",
  "changelog.releases.2026-10-28.headline":
    "Studio gets a new light mode, liked albums join the sidebar, and its page plays artists.",
  "changelog.releases.2026-10-27.headline":
    "A Now playing panel and your listening page in Studio, plus pages for each audience.",
  "changelog.releases.2026-10-26.headline":
    "Bulk invite refresh and revoke, Studio resume and landing page, a crisp iPhone bar.",
  "changelog.releases.2026-10-21.headline":
    "Invite connections to events you're going to, Studio genre tiles and a smoother seek bar.",
  "changelog.releases.2026-10-20.headline":
    "Architect personas, calendar-style feed events, and phone menus that close on page change.",
  "changelog.releases.2026-10-19.headline":
    "Tattoo artists get bookable pages, Studio music plays in chats, plus copyright claims.",
  "changelog.releases.2026-10-14.headline":
    "Studio adds podcasts, spoken word and performance audio, moods, scenes, staff picks, genre and mood radio, persona credits, a full player, scheduled releases and press kits.",
  "changelog.releases.2026-10-13.headline":
    "Studio gains playlists, follows and genre browsing, admin Marketing gets printable flyers, and you find your work by typing it.",
  "changelog.releases.2026-10-12.headline":
    "Host with guest communities, filter listings by what they offer, and listen in Studio.",
  "changelog.releases.2026-10-08.headline":
    "Businesses with no shop can list, and hosts edit events in a wider, guided editor.",
  "changelog.releases.2026-10-07.headline":
    "Online businesses get their own listing form, and you check guests in from Manage.",
  "changelog.releases.2026-10-06.headline":
    "Funding calls, fundraisers, real events for visitors and a language that follows you.",
  "changelog.releases.2026-10-05.headline":
    "Chats you have read stay read, BIPOC-run listing tags, and one log of every staff action.",
  "changelog.releases.2026-10-02.headline":
    "The directory gets an Online tab and tags for who runs a business, and personas can import a podcast feed.",
  "changelog.releases.2026-09-30.headline":
    "A new sign-in page with a living Q, and your data export covers nearly all your account.",
  "changelog.releases.2026-09-29.headline":
    "A redesigned editor desk, Blip and Tea stickers, and takedown notices with appeals.",
  "changelog.releases.2026-09-28.headline":
    "Go together for people going solo, QueerPulse Ambassadors and game master personas.",
  "changelog.releases.2026-09-25.headline":
    "Four new forum categories, in-app QueerPulse links, and a change history for listings.",
  "changelog.releases.2026-09-24.headline":
    "Therapist personas get a full profile page, and the directory map grows into full screen.",
  "changelog.releases.2026-09-23.headline":
    "Owners can ask for spaces from mod tools, and the directory map goes full-screen.",
  "changelog.releases.2026-09-22.headline":
    "You can reply as your business, and communities can open spaces.",
  "changelog.releases.2026-09-20.headline":
    "The team can put a place in your name, and messages carry stickers.",
  "changelog.releases.2026-09-18.headline":
    "Chat photos go from camera to caption in one screen, and back returns to your chats.",
  "changelog.releases.2026-09-16.headline":
    "Groups get consent-based invitations, block and report, and a way to end or hand one over.",
  "changelog.releases.2026-09-15.headline":
    "Chats reach their whole history, you choose what they reveal, and reports carry context.",
  "changelog.releases.2026-09-14.headline":
    "Chat photos open full screen with zoom and swipe, and closed communities stay closed.",
  "changelog.releases.2026-09-12.headline":
    "Your Now card shows what your openness does, and listing photos come from your uploads.",
  "changelog.releases.2026-09-11.headline":
    "Hosts create events in five short chapters, and guides get a full editor.",
  "changelog.releases.2026-09-10.headline":
    "Every chat can carry its own wallpaper, in a colour you choose.",
  "changelog.releases.2026-09-09.headline":
    "Hosts run an event from its own page, and the changelog reads as releases.",
  "changelog.releases.2026-09-08.headline":
    "Bios can link people and places, and the account menu switches language and theme.",
  "changelog.releases.2026-09-06.headline":
    "Housing, messages, the forum, the magazine and events all get a full pass.",
  "changelog.releases.2026-09-03.headline":
    "The installed app opens on a heartbeat to your feed, and community pages fit a phone.",
  "changelog.releases.2026-09-01.headline":
    "What you submit reaches a person, and every filter says what it would leave.",
  "changelog.releases.2026-08-31.headline":
    "Everything you sent us in one place, a way to write to a business, and a deep safety pass.",
  "changelog.releases.2026-08-30.headline":
    "See your persona as a visitor does, and every neighbourhood shows how many live there.",
  "changelog.releases.2026-08-29.headline":
    "Pages open the moment you click, and events and communities tidy their toolbars.",
  "changelog.releases.2026-08-28.headline":
    "Communities and the directory fold their filters away, and pages get to the point.",
  "changelog.releases.2026-08-27.headline":
    "Guides appear once an editor has checked them, and the rules open beside the queue.",
  "changelog.releases.2026-08-26.headline":
    "The housing board opens, hosts run their own door, and you can put something to a vote.",
  "changelog.releases.2026-08-25.headline":
    "Business pages are rebuilt, your profile says what you do, and issues run the desk.",
  "changelog.releases.2026-08-24.headline":
    "See your community's card as you edit it, and persona banners keep your framing.",
  "changelog.releases.2026-08-23.headline":
    "Communities get co-owners and announcements, and you choose how much each one reaches you.",
  "changelog.releases.2026-08-22.headline":
    "Communities can give you a membership card, with a design tool, two sides and print.",
  "changelog.releases.2026-08-21.headline":
    "Lock-screen notifications can hide, communities get tags, and your menu installs the app.",
  "changelog.releases.2026-08-20.headline":
    "Message someone new from your inbox, subscribe to your events calendar, and members vote.",
  "changelog.releases.2026-08-19.headline":
    "Badges and levels are redesigned, and Getting Started XP shows up again.",
  "changelog.releases.2026-08-18.headline":
    "Choose who sees your profile, claim a listing, and add events to your calendar.",
  "changelog.releases.2026-08-14.headline":
    "Earn XP, levels and badges, reframe your photos, and add translations of a poem.",
  "changelog.releases.2026-08-13.headline":
    "Housing gets a map and viewings, verification has a path, and first steps get a checklist.",
  "changelog.releases.2026-08-12.headline":
    "Vetted housing groups, explainable flatmate matches, and block and report in messages.",
  "changelog.releases.2026-08-11.headline":
    "Personas get a huge pass with galleries and drag-to-reorder, and poems read in full.",
  "changelog.releases.2026-08-10.headline":
    "Persona pages and the magazine desk are redesigned, and you can manage all your uploads.",
  "changelog.releases.2026-08-09.headline":
    "Vouch for a safe space, and settings and profile editing get easier on your phone.",
  "changelog.releases.2026-08-05.headline":
    "Save events into collections, follow topics, and see every mention in one place.",
  "changelog.releases.2026-08-04.headline":
    "Your feed shows community activity, the forum grows up, and your profile fits your phone.",
  "changelog.releases.2026-08-03.headline":
    "Search spans the whole platform, notification settings work, and stories come as slides.",
  "changelog.releases.2026-07-31.headline":
    "Place pages get a redesign, and reviews show who wrote them.",
  "changelog.releases.2026-07-30.headline":
    "Search arrives, verified safe spaces join the directory, and cinema streams real films.",
  "changelog.releases.2026-07-29.headline":
    "Group chats, message search and GIFs land in chat, and events get one home.",
  "changelog.releases.2026-07-28.headline":
    "Events get photo galleries, mentions arrive, and messages can push to your phone.",
  "changelog.releases.2026-07-25.headline":
    "Subprofiles get richer, and messages gain edit, reply and long-press actions.",
  "changelog.releases.2026-07-23.headline":
    "Housing and flatmate directories open to members, and routing is tidied up.",
  "changelog.releases.2026-07-22.headline":
    "The local directory and its venues open on an interactive map.",
  "changelog.releases.2026-07-21.headline":
    "A one-time Genesis flow sets up the platform's first administrator.",
  "changelog.releases.2026-07-20.headline":
    "QueerPulse installs as an app, and deploys ship reliably.",
  "changelog.releases.2026-07-19.headline":
    "Pages load faster, and official accounts wear a staff badge.",
  "changelog.releases.2026-07-18.headline":
    "Accessibility fixes and interface polish reach the whole app.",
  "changelog.releases.2026-07-17.headline":
    "The whole interface speaks Portuguese, switchable from the nav.",
  "changelog.releases.2026-07-16.headline":
    "Subprofiles let you hold several public presences under one account.",
  "changelog.releases.2026-07-15.headline":
    "The app runs on its real backend, with demo mode alongside.",
  "changelog.releases.2026-07-06.headline":
    "A redesigned landing page welcomes visitors.",
  "changelog.releases.2026-07-05.headline":
    "Cinema and Studio join the platform.",
  "changelog.releases.2026-07-03.headline":
    "Event tickets can be bought directly on the platform.",
  "changelog.releases.2026-07-01.headline":
    "A directory of local queer-friendly businesses opens, and owners can add their own.",
  "changelog.releases.2026-06-30.headline":
    "Sign-up runs on invitations, with a reworked onboarding to match.",
  "changelog.releases.2026-06-29.headline":
    "Moderation tools, event management and a trust network arrive.",
  "changelog.releases.2026-06-28.headline":
    "Member-run communities and a discussion forum launch together.",
  "changelog.releases.2026-06-20.headline":
    "New members get a guided onboarding and a smoother sign-in.",
  "changelog.releases.2026-06-10.headline":
    "QueerPulse goes live with its core pages and community navigation.",
  "changelog.tag.report": "Open the report form",
  "changelog.tag.changelog": "See the changelog",
  "changelog.entries.architect-personas.title":
    "Architects get their own persona",
  "changelog.entries.architect-personas.body":
    "Built work, projects, competitions and awards, for buildings, interiors, landscape and cities.",
  "changelog.entries.feed-upcoming-calendar-tiles.title":
    "Upcoming events in the feed read like a calendar",
  "changelog.entries.feed-upcoming-calendar-tiles.body":
    "Each event gets a date tile, today stands out in plum, and the line below shows the day, time and place.",
  "changelog.entries.feed-event-cards-show-date.title":
    "Event cards in the feed show when the event happens",
  "changelog.entries.feed-event-cards-show-date.body":
    "The day and time replace the posted date, and past events say when they took place.",
  "changelog.entries.events-hide-empty-highlights.title":
    "Events hides the highlights row when it has nothing to show",
  "changelog.entries.events-hide-empty-highlights.body":
    "With one upcoming event, the Worth showing up for heading no longer sits above an empty grid.",
  "changelog.entries.studio-creator-phone-layout.title":
    "Studio's creator pages fit a phone",
  "changelog.entries.studio-creator-phone-layout.body":
    "The top bar scrolls away, cards use the full width and the release button stays inside its card.",
  "changelog.entries.studio-resume-fades-in.title":
    "Songs ease back in when you press play",
  "changelog.entries.studio-resume-fades-in.body":
    "Resuming after a pause brings the sound up from silence in under half a second, so it never lands at full volume.",
  "changelog.entries.studio-player-go-to-track.title":
    "Jump back to the song you're playing",
  "changelog.entries.studio-player-go-to-track.body":
    "From anywhere in QueerPulse, the player's arrow or its settings panel takes you to that track's Studio page.",
  "changelog.entries.hide-community-events.title":
    "Hide events from communities you pick",
  "changelog.entries.hide-community-events.body":
    "Choose them in Browse, on an event card or in Settings, and their events stop showing up for you.",
  "changelog.entries.event-payment-details.title":
    "Tell guests how to pay for your event",
  "changelog.entries.event-payment-details.body":
    "Paid events can carry a payment link and instructions, like MB WAY or cash at the door.",
  "changelog.entries.finance-ledger-breakdown-bar.title":
    "Clearer income and spending cards",
  "changelog.entries.finance-ledger-breakdown-bar.body":
    "One bar shows each line's share of the total, and any amount still missing a line shows up as its own row.",
  "changelog.entries.landing-visitor-preview-links.title":
    "Preview the landing pages as a visitor",
  "changelog.entries.landing-visitor-preview-links.body":
    "Quick links in admin open the homepage and Studio the way signed-out visitors see them, with no sign-out.",
  "changelog.entries.spending-total-from-lines.title":
    "Spending total adds itself up",
  "changelog.entries.spending-total-from-lines.body":
    "The finance editor sums the shown spending lines into the total, and every expense reads as a negative.",
  "changelog.entries.studio-leftovers-sweep.title": "Studio loose ends tied up",
  "changelog.entries.studio-leftovers-sweep.body":
    "Studio now follows the light theme on its landing and sign-in pages, shows share cards with a retry, and sends one new-release push per artist a day.",
  "changelog.entries.profile-hosted-events.title":
    "See the events a member hosts",
  "changelog.entries.profile-hosted-events.body":
    "Member profiles list the events they host or co-host, upcoming dates first, with past ones in a fold.",
  "changelog.entries.choose-your-studio-page-header.title":
    "Choose what tops your Studio page",
  "changelog.entries.choose-your-studio-page-header.body":
    "Artists pick a banner, their round avatar or both, and see each one live from Edit Studio page.",
  "changelog.entries.more-ambassador-focus-areas.title":
    "Staff can give ambassadors more focus areas",
  "changelog.entries.more-ambassador-focus-areas.body":
    "New ones cover disability, harm reduction, faith and online safety, and you can filter the directory by each.",
  "changelog.entries.one-player-menu-at-a-time.title":
    "The player opens one menu at a time",
  "changelog.entries.one-player-menu-at-a-time.body":
    "Opening the queue closes the player options, and opening the options closes the queue.",
  "changelog.entries.genesis-closes-after-use.title":
    "Genesis closes for good once it has been used",
  "changelog.entries.genesis-closes-after-use.body":
    "The bootstrap page checks first and shows it is closed, with no claim or invite button left to press.",
  "changelog.entries.landing-page-visit-counts.title":
    "See landing page visits in the admin dashboard",
  "changelog.entries.landing-page-visit-counts.body":
    "Anonymous daily counts by source show which posts and links bring people to the homepage.",
  "changelog.entries.sign-in-with-an-email-code.title":
    "Sign in with a code sent to your email",
  "changelog.entries.sign-in-with-an-email-code.body":
    "Members on Proton or any other mail can sign in with a 6-digit code, and invited newcomers can join the same way.",
  "changelog.entries.pause-member-invites.title":
    "Admins can pause one member's invites",
  "changelog.entries.pause-member-invites.body":
    "Members whose invites are paused see why on every invite screen and keep the rest of their account.",
  "changelog.entries.invite-quotas-search.title":
    "Search members when setting invite limits",
  "changelog.entries.invite-quotas-search.body":
    "Admins see each member's invites this month against their limit, and can change it inline.",
  "changelog.entries.more-menu-clears-studio-player.title":
    "Search in the More menu no longer hides behind the Studio player",
  "changelog.entries.more-menu-clears-studio-player.body":
    "On a phone, the menu now leaves room above the player, so its last link stays in view.",
  "changelog.entries.listing-bands-fit-phones.title":
    "Fit the listing owner and moderator bands on phones",
  "changelog.entries.listing-bands-fit-phones.body":
    "The owner card loses its empty gap, and the moderator buttons share one row with the eye up top.",
  "changelog.entries.audience-links-move-to-admin.title":
    "Open the audience pages from the admin dashboard",
  "changelog.entries.audience-links-move-to-admin.body":
    "Quick links in admin now open all four, and the homepage drops its four-tile strip.",
  "changelog.entries.welcome-email-send-count.title":
    "Welcome emails show how often they went out",
  "changelog.entries.welcome-email-send-count.body":
    "The invite card counts each welcome email sent and asks before sending another copy.",
  "changelog.entries.community-filters-show-counts.title":
    "Community filters show how many results match",
  "changelog.entries.community-filters-show-counts.body":
    "Every filter on the Community pages counts its matches, and an option with none goes unclickable.",
  "changelog.entries.directory-filters-show-counts.title":
    "Directory filters show how many places match",
  "changelog.entries.directory-filters-show-counts.body":
    "Each chip in the filter sidebar counts its places, and a chip with none goes unclickable.",
  "changelog.entries.queue-health-at-a-glance.title":
    "Read moderation queue health at a glance",
  "changelog.entries.queue-health-at-a-glance.body":
    "Each queue shows bars against its warning levels, with totals and a refresh button on top.",
  "changelog.entries.safe-space-card-stops-floating.title":
    "Keep the safe-space cards in place on phones",
  "changelog.entries.safe-space-card-stops-floating.body":
    "The share card on a verified listing now scrolls with the page and leaves the promises below it clear.",
  "changelog.entries.studio-always-dark.title": "Studio is always dark",
  "changelog.entries.studio-always-dark.body":
    "Every Studio page now opens in dark mode, and the rest of QueerPulse keeps the theme you picked.",
  "changelog.entries.event-producer-page-revamp.title":
    "See what's on next, then the nights behind it",
  "changelog.entries.event-producer-page-revamp.body":
    "Event producer pages list what's coming up and past events by year, with poster dates, and each event opens with its line-up, venue and an Add to calendar button.",
  "changelog.entries.poet-page-revamp.title":
    "Read a poet's work like a book, poem after poem",
  "changelog.entries.poet-page-revamp.body":
    "Poems group by year, the reader sets verse with hanging indents, and Next poem moves through the collection.",
  "changelog.entries.persona-professions-by-work-area.title":
    "Find personas by the same work areas you pick when you join",
  "changelog.entries.persona-professions-by-work-area.body":
    "The Profession filter groups its chips under areas like Music or Food & drink, with clearer headings.",
  "changelog.entries.official-replies-reach-team-mailbox.title":
    "Older replies reach the QueerPulse Team mailbox",
  "changelog.entries.official-replies-reach-team-mailbox.body":
    "Members who answered our messages before the mailbox opened now show up there for staff.",
  "changelog.entries.persona-photo-on-every-layout.title":
    "Persona pages show their profile photo on every layout",
  "changelog.entries.persona-photo-on-every-layout.body":
    "Event producers, studios, designers and galleries without a banner had no picture on their page.",
  "changelog.entries.rsvp-notice-names-event.title":
    "RSVP notices name the event",
  "changelog.entries.rsvp-notice-names-event.body":
    "When someone RSVPs, your bell now shows which of your events they are coming to.",
  "changelog.entries.more-sheet-professional-card.title":
    "The Professional directory leads the More menu on phones",
  "changelog.entries.more-sheet-professional-card.body":
    "It now takes the coral card in Community, and Communities left the menu since the bottom bar already has it.",
  "changelog.entries.notifications-content-first-on-desktop.title":
    "Notifications lead with the photo on a computer too",
  "changelog.entries.notifications-content-first-on-desktop.body":
    "The bell and the notifications page now show the portrait photo and the message first, with the type and time below.",
  "changelog.entries.notifications-page-on-phones.title":
    "A cleaner notifications page on phones",
  "changelog.entries.notifications-page-on-phones.body":
    "Bigger portrait photos, the message first with its type and time below, and the filters on one row.",
  "changelog.entries.studio-payment-methods-save.title":
    "Studio payment methods save again",
  "changelog.entries.studio-payment-methods-save.body":
    "Adding the ways buyers can pay you in Studio failed every time, and now it saves.",
  "changelog.entries.studio-purchase-notices.title":
    "Studio purchase notices in your language",
  "changelog.entries.studio-purchase-notices.body":
    "Purchase pushes arrive in Portuguese, and a persona report can name a payment that was never confirmed.",
  "changelog.entries.invite-pickers-keep-unticked-picks.title":
    "Invite pickers keep someone you untick",
  "changelog.entries.invite-pickers-keep-unticked-picks.body":
    "After a new search, unticking a person you picked keeps them in the list so you can tick them again.",
  "changelog.entries.failed-actions-say-why.title":
    "Failed actions now say why",
  "changelog.entries.failed-actions-say-why.body":
    "Forms, uploads and replies name the real cause, such as a lost connection or a full event.",
  "changelog.entries.vj-remote-descriptions.title":
    "See what every VJ control does and which effects are on",
  "changelog.entries.vj-remote-descriptions.body":
    "A ? button explains each dock control, and a strip above the pads lists the effects on with one-tap off.",
  "changelog.entries.partner-cards-redesign.title":
    "Richer partner cards in the directory",
  "changelog.entries.partner-cards-redesign.body":
    "Partner businesses get a wide card with their photo, a Partner label and our team's note about them.",
  "changelog.entries.quick-start-community.title":
    "Start a community from your phone in three steps",
  "changelog.entries.quick-start-community.body":
    "Name it, say who it's for and open it, then a checklist on its page lists what to add next.",
  "changelog.entries.own-profile-preview-inert.title":
    "Previewing your profile as a visitor can't reach yourself",
  "changelog.entries.own-profile-preview-inert.body":
    "The Open to chips and board replies stay inert in the preview, so no request can go to your own account.",
  "changelog.entries.studio-persona-owner-names.title":
    "Studio artists named after their craft show who they are",
  "changelog.entries.studio-persona-owner-names.body":
    "A persona still called Poet or Musician now reads as its linked owner's name beside the craft.",
  "changelog.entries.chat-event-link-cards.title":
    "Event links in chat show the event",
  "changelog.entries.chat-event-link-cards.body":
    "A shared event shows its cover, date and place, and an event you can't open tells you so.",
  "changelog.entries.chat-back-keeps-conversation.title":
    "Going back on a phone returns you to your chat",
  "changelog.entries.chat-back-keeps-conversation.body":
    "Open an event from a conversation, go back, and you land in that same conversation.",
  "changelog.entries.sign-in-loader-vouch-tree.title":
    "Signing in now grows your vouch tree",
  "changelog.entries.sign-in-loader-vouch-tree.body":
    "Faces branch out from you as in our launch film while your feed gets ready.",
  "changelog.entries.community-discussion-tidier.title":
    "Community discussions are easier to read and reply to",
  "changelog.entries.community-discussion-tidier.body":
    "Start a discussion from the top of the tab, see when each reply was posted, and reply comfortably on a phone.",
  "changelog.entries.members-tab-cards-fit-any-screen.title":
    "Member cards on a community's Members tab line up on any screen",
  "changelog.entries.members-tab-cards-fit-any-screen.body":
    "Every card's buttons sit along the bottom, badges share one row, and phones get a tidy list.",
  "changelog.entries.studio-share-submenu.title":
    "Studio menus gather every way to share under Share",
  "changelog.entries.studio-share-submenu.body":
    "On phones it opens in place with a way back, and on computers it opens to the side.",
  "changelog.entries.dialog-close-easier-to-tap.title":
    "Closing a dialog is easier to tap",
  "changelog.entries.dialog-close-easier-to-tap.body":
    "The close button on every dialog and sheet has a full-size touch target on any screen.",
  "changelog.entries.book-clubs-own-home.title":
    "Book clubs have their own home",
  "changelog.entries.book-clubs-own-home.body":
    "Start a book club in one short form, find them at Book clubs, and keep them apart from your communities.",
  "changelog.entries.instagram-story-studio.title":
    "Share Studio music to your Instagram story",
  "changelog.entries.instagram-story-studio.body":
    "Tracks, releases, playlists and lyric lines make a story image, and phones go straight to the share sheet.",
  "changelog.entries.instagram-story-events.title":
    "Share events to your Instagram story",
  "changelog.entries.instagram-story-events.body":
    "Public events, and any event you host, make a story image from the cover photo with the link copied.",
  "changelog.entries.admin-members-sort.title": "Sort the admin member list",
  "changelog.entries.admin-members-sort.body":
    "Order members by name either way, or by who joined most recently or longest ago.",
  "changelog.entries.notifications-celebrate-good-news.title":
    "Notifications celebrate your good news",
  "changelog.entries.notifications-celebrate-good-news.body":
    "Every kind gets its own icon and colour, and approvals or wins glow warm with a star and sparkles.",
  "changelog.entries.page-endings-for-members.title":
    "Public pages stop asking members to join",
  "changelog.entries.page-endings-for-members.body":
    "Signed-in members now get a button into a related part of QueerPulse at the end of 14 pages.",
  "changelog.entries.community-reply-threads.title":
    "Community replies open as threads",
  "changelog.entries.community-reply-threads.body":
    "Replies show each member's photo, you can edit or delete your own, and more replies load in place.",
  "changelog.entries.sign-in-constellation-loader.title":
    "Signing in now draws your people together",
  "changelog.entries.sign-in-constellation-loader.body":
    "Coloured dots gather round you and link up while your feed gets ready, then open onto it.",
  "changelog.entries.communities-header-spotlight.title":
    "Communities page opens on a featured community",
  "changelog.entries.communities-header-spotlight.body":
    "The header now shows the featured community beside the title, with its photo, next event and a way in.",
  "changelog.entries.feed-newest-joined-week-first.title":
    "Newest joiners come first in the feed",
  "changelog.entries.feed-newest-joined-week-first.body":
    "The people who joined this week now show above last week's, whoever you already know among them.",
  "changelog.entries.communities-on-one-page.title": "Communities on one page",
  "changelog.entries.communities-on-one-page.body":
    "Your communities sit at the top for a quick way back, and a Joined / Not joined switch filters the directory.",
  "changelog.entries.feed-cards-fit-phones-and-tablets.title":
    "Feed cards tidied up for phones and tablets",
  "changelog.entries.feed-cards-fit-phones-and-tablets.body":
    "Count me in and Reply share one row, Connect folds to an icon in lists, and the community name shows once.",
  "changelog.entries.events-page-on-phones.title":
    "Events page rebuilt for phones and dark mode",
  "changelog.entries.events-page-on-phones.body":
    "Filters open in a sheet, tapping a calendar day shows its events right below, and cards lead with what matters.",
  "changelog.entries.watch-the-app-install.title":
    "See the app install as it happens",
  "changelog.entries.watch-the-app-install.body":
    "After you accept the install, a screen follows it, and you can keep browsing until a notice says it is ready.",
  "changelog.entries.quiz-win-badges.title":
    "Winners of official quiz nights earn badges",
  "changelog.entries.quiz-win-badges.body":
    "Our team attaches badges to an event's quiz games, and winners find each one on their Badges page.",
  "changelog.entries.pulse-live-tv-pairing.title":
    "Pair the big screen with a code",
  "changelog.entries.pulse-live-tv-pairing.body":
    "Open /play/tv on any TV and type its code on your remote; helpers can run the game from their phone.",
  "changelog.entries.pulse-live-studio-tools.title":
    "Build quizzes faster in the studio",
  "changelog.entries.pulse-live-studio-tools.body":
    "Paste questions or import a CSV, try one round on its own and print host and answer sheets.",
  "changelog.entries.pulse-live-practice-and-teams.title":
    "Rehearse in a practice lobby",
  "changelog.entries.pulse-live-practice-and-teams.body":
    "Practice games keep no results, teams get a beat to talk it over and a warm-up round can open the night.",
  "changelog.entries.pulse-live-giving-link.title":
    "Invite players to give at the end",
  "changelog.entries.pulse-live-giving-link.body":
    "When an event's community takes donations, the end screen links everyone to its giving page.",
  "changelog.entries.pulse-live-steadier-nights.title":
    "Keep live games steady on busy Wi-Fi",
  "changelog.entries.pulse-live-steadier-nights.body":
    "Phones reconnect by themselves after a blip or an update, and every refusal names its reason.",
  "changelog.entries.pulse-live-join-from-link.title":
    "Join a game straight from its link",
  "changelog.entries.pulse-live-join-from-link.body":
    "Signed out, the join link shows the game's name and status, with one tap to sign in and play.",
  "changelog.entries.community-insights-load-again.title":
    "Community insights open again",
  "changelog.entries.community-insights-load-again.body":
    "Member counts and weekly trends load again for the people who run a community.",
  "changelog.entries.iphone-install-screenshots.title":
    "iPhone install steps come with screenshots",
  "changelog.entries.iphone-install-screenshots.body":
    "Each step shows Safari's own screens in your language, with the button to tap circled.",
  "changelog.entries.back-keeps-your-place.title": "Back keeps your place",
  "changelog.entries.back-keeps-your-place.body":
    "Going back lands where you left the page, even on long lists that take a moment to fill in.",
  "changelog.entries.listing-page-skeleton.title": "See listings load in place",
  "changelog.entries.listing-page-skeleton.body":
    "Opening a listing shows the page's outline while it loads, then it fades in with every photo ready.",
  "changelog.entries.vj-default-cut.title": "VJ screens cut by default",
  "changelog.entries.vj-default-cut.body":
    "A new show switches clips instantly, and fades or other transitions are one tap away on the remote.",
  "changelog.entries.community-composer-formatting.title":
    "Write community posts with formatting",
  "changelog.entries.community-composer-formatting.body":
    "Pulse and Discussion get the forum's toolbar, a field that grows and a preview, so long posts stay readable.",
  "changelog.entries.quicker-app-install.title":
    "Install the app straight from the homepage",
  "changelog.entries.quicker-app-install.body":
    "On a phone, one tap opens Android's install dialog or the steps for your browser, Instagram included.",
  "changelog.entries.community-badges.title":
    "Communities celebrate their members with badges and gifts",
  "changelog.entries.community-badges.body":
    "Members earn badges by taking part and wear one by their name, and staff can send gifts as thanks.",
  "changelog.entries.quick-exit-everywhere.title":
    "Quick Exit works from every page",
  "changelog.entries.quick-exit-everywhere.body":
    "It signs you out and clears what this device kept, from the feed, a chat or a profile.",
  "changelog.entries.community-ownership-offers.title":
    "Community ownership moves by offer",
  "changelog.entries.community-ownership-offers.body":
    "The new owner accepts or declines, and a badge tells them when an offer is waiting.",
  "changelog.entries.invite-request-email-code.title":
    "Asking for an invite confirms your email first",
  "changelog.entries.invite-request-email-code.body":
    "You enter a code we send to your email before your request goes to our team.",
  "changelog.entries.private-members-stay-private.title":
    "Private members stay out of the member list and search",
  "changelog.entries.private-members-stay-private.body":
    "Members who choose Network only show to their direct connections.",
  "changelog.entries.hide-profile-from-them.title":
    "Hide your profile from one person",
  "changelog.entries.hide-profile-from-them.body":
    "Pick Hide my profile from them on any profile and that person stops seeing yours.",
  "changelog.entries.security-privacy-hardening.title":
    "Stronger security and privacy protections",
  "changelog.entries.security-privacy-hardening.body":
    "Anonymous posts and personas stay anonymous, photo links no longer name the poster, and sign-in is tighter.",
  "changelog.entries.cultural-production-task-list.title":
    "A sharper task list in Cultural Production",
  "changelog.entries.cultural-production-task-list.body":
    "Tasks group by status with their own due column, and the status menu opens cleanly over every row.",
  "changelog.entries.cultural-production.title":
    "Cultural Production for the team that runs QueerPulse events",
  "changelog.entries.cultural-production.body":
    "Event ideas, a shared task list with assignees and due dates, and guides that become an event's tasks.",
  "changelog.entries.vj-custom-speed.title":
    "Type any VJ speed, like 0.85x or 1.15x",
  "changelog.entries.vj-custom-speed.body":
    "Under the speed presets on the remote, a number field sets the live clip anywhere from 0.25x to 4x.",
  "changelog.entries.vj-fallback-transitions-cut.title":
    "VJ screens cut straight to the next clip when a transition can't play",
  "changelog.entries.vj-fallback-transitions-cut.body":
    "Zoom blur, glitch and luma fade on the backup renderer, or a flash the screen holds back, now hard cut.",
  "changelog.entries.admin-console-redesign.title":
    "Every admin page now shares one calm, compact design",
  "changelog.entries.admin-console-redesign.body":
    "A new sidebar, a Cmd+K page search, a real alerts list and one set of tabs, tables and notices.",
  "changelog.entries.staff-leads-assignees.title":
    "Staff can put teammates in charge of a lead",
  "changelog.entries.staff-leads-assignees.body":
    "Each lead shows who follows it up, the list filters to yours, and the Leads badge counts yours or nobody's.",
  "changelog.entries.listing-draft-continue.title":
    "Unfinished listings wait for you to continue",
  "changelog.entries.listing-draft-continue.body":
    "Leaving the business form on your phone keeps every edit, and coming back opens a Continue card at your step.",
  "changelog.entries.leads-list-and-add-lead-tidied.title":
    "A cleaner leads list and Add lead form",
  "changelog.entries.leads-list-and-add-lead-tidied.body":
    "Rows show overdue follow-ups and last activity at a glance, and Add lead groups its fields into sections.",
  "changelog.entries.lead-page-opens-to-read.title":
    "A lead's page opens as a clean record you can read",
  "changelog.entries.lead-page-opens-to-read.body":
    "Details sit in one card, the form opens only on Edit details, and Back to leads keeps your filters.",
  "changelog.entries.lead-stage-moves-undo-cleanly.title":
    "Move a lead's stage from the list and undo it cleanly",
  "changelog.entries.lead-stage-moves-undo-cleanly.body":
    "The move saves at once, and Undo takes it back for 10 minutes without a second line in the lead's history.",
  "changelog.entries.vj-sequences.title": "VJ sequences that play themselves",
  "changelog.entries.vj-sequences.body":
    "Line up clips and scenes with their own lengths, then press Play and let them run and loop.",
  "changelog.entries.vj-simple-renderer.title":
    "Simple renderer for VJ screens",
  "changelog.entries.vj-simple-renderer.body":
    "One switch on the remote moves every screen to plain clip fades and back, with no reload.",
  "changelog.entries.vj-live-connections.title":
    "See and stop live VJ screens and remotes",
  "changelog.entries.vj-live-connections.body":
    "The VJ library lists every connected screen and remote, and Stop everything frees them in one tap.",
  "changelog.entries.vj-smooth-fades-and-pack-switch.title":
    "Smooth VJ fades and pack switches",
  "changelog.entries.vj-smooth-fades-and-pack-switch.body":
    "Video to video fades keep the screen's full frame rate, and the remote grid crossfades between packs.",
  "changelog.entries.vj-ping-pong-no-flash.title":
    "Ping-pong clips turn without a flash",
  "changelog.entries.vj-ping-pong-no-flash.body":
    "A bouncing video holds its frame while it jumps back, so the far end no longer blinks on screen.",
  "changelog.entries.bulk-actions-skip-unchanged-listings.title":
    "Bulk listing actions only offer real changes",
  "changelog.entries.bulk-actions-skip-unchanged-listings.body":
    "Publish live and Back to review switch off when every selected listing is already there, and a mixed selection names how many will move.",
  "changelog.entries.vj-gifs-load-on-projector.title":
    "GIFs load on the VJ projector again",
  "changelog.entries.vj-gifs-load-on-projector.body":
    "The site's security rules stopped the screen reading its cached GIFs, so every GIF clip failed to play.",
  "changelog.entries.vj-operator-role.title":
    "Give staff VJ access without the admin console",
  "changelog.entries.vj-operator-role.body":
    "A new VJ operator role opens the clip library, the projector screen and the phone remote, and nothing else.",
  "changelog.entries.vj-clip-load-reasons.title":
    "See why a VJ clip won't load on the screen",
  "changelog.entries.vj-clip-load-reasons.body":
    "The remote says what to try next, and GIFs the decoder refuses now play through the browser.",
  "changelog.entries.unpublish-pieces-from-the-desk.title":
    "Unpublish pieces from the desk",
  "changelog.entries.unpublish-pieces-from-the-desk.body":
    "One Unpublish button on the board or row menu, a pick of draft or review in the confirm, then Undo.",
  "changelog.entries.vj-effects-engine.title":
    "VJ screens get a live effects engine",
  "changelog.entries.vj-effects-engine.body":
    "34 effects, beat-timed cuts, a crossfader mix layer and a flash limit that keeps every screen safe",
  "changelog.entries.vj-playable-remote.title":
    "The VJ remote plays like an instrument",
  "changelog.entries.vj-playable-remote.body":
    "Effect pads, tap tempo, keyboard and MIDI control, and the beat read from the screen's microphone",
  "changelog.entries.vj-scenes-and-set-lists.title":
    "Save VJ looks as scenes and play them in set lists",
  "changelog.entries.vj-scenes-and-set-lists.body":
    "Recall a look in one tap, step through a set list, and show the linked event's card with its QR",
  "changelog.entries.persona-type-change.title":
    "Change a persona's type and keep everything on it",
  "changelog.entries.persona-type-change.body":
    "Switch a persona to another type in its group. Its handle, followers, credits and posts stay, and sections the new type doesn't use are hidden until you switch back.",
  "changelog.entries.admin-vj-screen-and-remote.title":
    "Run visuals for DJ sets from your phone",
  "changelog.entries.admin-vj-screen-and-remote.body":
    "Clips and GIFs go into packs, fade or cut on a projector screen, and keep playing through wifi drops",
  "changelog.entries.staff-leads-directory.title":
    "Staff keep one shared list of the people they reach out to",
  "changelog.entries.staff-leads-directory.body":
    "Each lead holds its links, dated notes, a stage and a follow-up date, plus their persona once they join.",
  "changelog.entries.lyric-timing-keeps-page-scrolling.title":
    "Close Time the lyrics and the page scrolls again",
  "changelog.entries.lyric-timing-keeps-page-scrolling.body":
    "Switching between Tap along and Paste LRC used to leave the page frozen until a refresh.",
  "changelog.entries.studio-track-rows-open-smoothly.title":
    "Open a release in Your numbers and its tracks glide in",
  "changelog.entries.studio-track-rows-open-smoothly.body":
    "All the tracks open and fold together in one smooth motion, with the arrow turning in step.",
  "changelog.entries.business-event-public-address.title":
    "Run an event from your business and its address fills in",
  "changelog.entries.business-event-public-address.body":
    "A business's public address shows to everyone on the event page, with no RSVP needed to see it.",
  "changelog.entries.persona-wall-curation.title":
    "See the personas our team picked at the top of the people directory",
  "changelog.entries.persona-wall-curation.body":
    "Our team picks the first faces, and the rest fill in by endorsements, follows, newest or a daily shuffle.",
  "changelog.entries.persona-following-grid.title":
    "See the personas you follow as portrait cards",
  "changelog.entries.persona-following-grid.body":
    "Each card says when you started following, and unfollowing keeps the card in place so you can undo.",
  "changelog.entries.persona-directory-credits.title":
    "Browse personas in a redesigned directory",
  "changelog.entries.persona-directory-credits.body":
    "Cards show who each persona was credited with, and a Made together strip lists recent shared work.",
  "changelog.entries.profile-theme-removed.title":
    "Profile theme is gone from Settings",
  "changelog.entries.profile-theme-removed.body":
    "The pride flag cover picker never showed on your public profile, so we took it out of Settings.",
  "changelog.entries.footer-evenly-balanced.title":
    "Footer reads as one balanced block",
  "changelog.entries.footer-evenly-balanced.body":
    "Link columns spread evenly beside the brand, and the language switch sits opposite the copyright line.",
  "changelog.entries.browse-pages-share-members-layout.title":
    "Personas, communities, volunteering and housing match Members",
  "changelog.entries.browse-pages-share-members-layout.body":
    "Each now opens with the Members header and filters from the same sidebar, a bottom sheet on phones.",
  "changelog.entries.housing-dark-badges-pt-counts.title":
    "Housing labels show in dark mode",
  "changelog.entries.housing-dark-badges-pt-counts.body":
    "Type badges read on dark cards, the map list docks when narrow, and member counts follow your language.",
  "changelog.entries.directory-fits-phones.title":
    "The business directory fits a phone",
  "changelog.entries.directory-fits-phones.body":
    "One tidy toolbar, the place count beside Use my location, and the first place on the first screen.",
  "changelog.entries.events-page-fits-phones.title":
    "The Events page fits a phone",
  "changelog.entries.events-page-fits-phones.body":
    "Event cards, tabs and the calendar turn compact on small screens, so Browse shows about five events at once.",
  "changelog.entries.host-event-choice-modal.title":
    "Choose how to start hosting an event",
  "changelog.entries.host-event-choice-modal.body":
    "Host an event on the Events page now asks whether you want the hosting guide or the event form.",
  "changelog.entries.team-rows-fit-a-phone.title": "Team rows fit on a phone",
  "changelog.entries.team-rows-fit-a-phone.body":
    "On a narrow screen the order arrows sit beside the name, and Edit role and Remove from team share one line.",
  "changelog.entries.add-a-month-of-events.title":
    "Add a month of events at once",
  "changelog.entries.add-a-month-of-events.body":
    "Hosts with early access pick dates on a calendar and publish one event per date from one of their events.",
  "changelog.entries.past-events-sit-at-their-date.title":
    "Past events sit at their date in the feed",
  "changelog.entries.past-events-sit-at-their-date.body":
    "An event posted after it took place now sits in the feed at the date it happened.",
  "changelog.entries.local-directory-filters-sidebar.title":
    "Local directory filters sit in a sidebar",
  "changelog.entries.local-directory-filters-sidebar.body":
    "Like on Members, filters fold into sections beside the places, so the list, map and shops start higher up.",
  "changelog.entries.chat-composer-above-iphone-keyboard.title":
    "Chat box stays above the iPhone keyboard",
  "changelog.entries.chat-composer-above-iphone-keyboard.body":
    "On iOS 26 the conversation now fits the visible screen, so you see what you type and no gap sits below.",
  "changelog.entries.read-ticks-on-every-message.title":
    "Read ticks on every message",
  "changelog.entries.read-ticks-on-every-message.body":
    "When someone reads a few messages in a row, each one you sent now shows the read ticks.",
  "changelog.entries.photo-uploads-say-to-wait.title":
    "Photo uploads tell you to wait",
  "changelog.entries.photo-uploads-say-to-wait.body":
    "While a photo uploads, it says it can take up to a minute, so nobody adds the same photo twice.",
  "changelog.entries.admin-member-drawer-see-profile.title":
    "Admins can open a member's profile from the member panel",
  "changelog.entries.admin-member-drawer-see-profile.body":
    "A See profile button sits first in the panel footer and goes straight to that member's page.",
  "changelog.entries.persona-long-names-fit.title":
    "Long persona names fit on the first screen",
  "changelog.entries.persona-long-names-fit.body":
    "Poster-style pages shrink a long name to two or three lines, so your actions stay in view.",
  "changelog.entries.studio-playlist-save-waits-for-a-change.title":
    "Saving playlist details waits for a change",
  "changelog.entries.studio-playlist-save-waits-for-a-change.body":
    "Save details stays greyed out until you edit the name, description or who it shows as.",
  "changelog.entries.studio-top-listeners-on-by-default.title":
    "Top listeners are on by default",
  "changelog.entries.studio-top-listeners-on-by-default.body":
    "Artists see you among their top listeners as your account, and you can turn it off on any artist page.",
  "changelog.entries.studio-new-album-opens-at-top.title":
    "Opening another album starts at the top",
  "changelog.entries.studio-new-album-opens-at-top.body":
    "Picking a release from More from on an album or artist page now lands you at its cover.",
  "changelog.entries.studio-long-titles-fit.title":
    "Long release titles fit in Studio",
  "changelog.entries.studio-long-titles-fit.body":
    "Albums, singles and tracks with a very long title shrink to three lines, so the cover and Play stay in view.",
  "changelog.entries.chat-photos-swipe-smoothly.title":
    "Photos in chat slide smoothly as you swipe",
  "changelog.entries.chat-photos-swipe-smoothly.body":
    "The next photo comes in beside the one you're dragging, and a quick flick is enough to move on.",
  "changelog.entries.more-menu-icon-grid.title":
    "The More menu on mobile is now calmer and on brand",
  "changelog.entries.more-menu-icon-grid.body":
    "Communities and local businesses lead as coral and plum cards, with every other page in one quiet list.",
  "changelog.entries.gigs-editor-redo.title":
    "Manage your gigs in a rebuilt persona editor section",
  "changelog.entries.gigs-editor-redo.body":
    "Each gig shows its date, venue, doors time and status, and a form adds a poster, ticket link and live preview.",
  "changelog.entries.directory-partners.title":
    "See the businesses we partner with at the top of the directory",
  "changelog.entries.directory-partners.body":
    "Admins pick up to 12 partner businesses with an optional note, shown in a row above the directory results.",
  "changelog.entries.listing-editor-tabs-under-top-bar.title":
    "Place editor tabs stay pinned under the top bar on phones",
  "changelog.entries.listing-editor-tabs-under-top-bar.body":
    "They sit right below the bar and rise with it as you scroll, so the form no longer shows above them.",
  "changelog.entries.poster-persona-banners.title":
    "Show your banner on Poster persona pages",
  "changelog.entries.poster-persona-banners.body":
    "It now runs full width across the top of the page, and the Banner edge setting works there too.",
  "changelog.entries.chat-reaches-screen-edge.title":
    "Chats on iPhone reach the bottom of the screen",
  "changelog.entries.chat-reaches-screen-edge.body":
    "The installed app drops the empty strip that sat under the message box.",
  "changelog.entries.musician-page-name-higher.title":
    "Musician pages put the name higher up the page",
  "changelog.entries.musician-page-name-higher.body":
    "The name now sits over the cover photo, and the Musician and Founding artist tags share one line.",
  "changelog.entries.persona-studio-music-chapters.title":
    "Upload releases from your persona page chapters",
  "changelog.entries.persona-studio-music-chapters.body":
    "Discography and Mixes now link to the Studio upload, or let you request Studio access from the editor.",
  "changelog.entries.business-team-members.title":
    "Add members to your business team",
  "changelog.entries.business-team-members.body":
    "A business can invite its connections onto its team, and they appear on its page once they accept.",
  "changelog.entries.compact-voucher-roster.title":
    "Keep long voucher lists short on member profiles",
  "changelog.entries.compact-voucher-roster.body":
    "A few faces and names show first, and the full list opens under the row.",
  "changelog.entries.studio-tiled-layout.title":
    "Studio pages sit in separate tiles on desktop",
  "changelog.entries.studio-tiled-layout.body":
    "The rail, the page and the Now playing panel are rounded tiles with a gap between them.",
  "changelog.entries.studio-your-profile.title":
    "Open your own Studio profile from the account menu",
  "changelog.entries.studio-your-profile.body":
    "Your playlists, top artists, followed artists and recent plays sit together on one private page.",
  "changelog.entries.send-welcome-email-from-approvals.title":
    "Send the welcome email from the approvals queue",
  "changelog.entries.send-welcome-email-from-approvals.body":
    "Reviewers send the invite email in one click from an approved request, in English or Portuguese.",
  "changelog.entries.bulk-refresh-and-revoke-invites.title":
    "Refresh or revoke many invites at once",
  "changelog.entries.bulk-refresh-and-revoke-invites.body":
    "Admins can pick invites to refresh or revoke together, or bring every expired invite back in one go.",
  "changelog.entries.coverless-personas-skip-the-banner.title":
    "Persona pages without a banner open on the name",
  "changelog.entries.coverless-personas-skip-the-banner.body":
    "The empty striped band is gone, so the avatar and name sit right under the nav until a cover is added.",
  "changelog.entries.profile-activity-timeline.title":
    "Read a profile's recent activity as a timeline",
  "changelog.entries.profile-activity-timeline.body":
    "Moments are grouped by week with when each one happened, and a re-published persona shows only once.",
  "changelog.entries.studio-track-byline-links.title":
    "Jump from a track to its album or artist",
  "changelog.entries.studio-track-byline-links.body":
    "Tap the artist or album name under a track title and the page glides over, cover and all.",
  "changelog.entries.studio-sliders-easier-to-grab.title":
    "Drag the Studio player's sliders with ease",
  "changelog.entries.studio-sliders-easier-to-grab.body":
    "The handles are bigger, the equaliser bands run longer and crossfade and equaliser now share one look.",
  "changelog.entries.member-growth-shows-real-total.title":
    "Member growth shows your real total",
  "changelog.entries.member-growth-shows-real-total.body":
    "The admin chart now tracks total members week by week, and the leftover Pride label is gone.",
  "changelog.entries.event-map-pins-your-address.title":
    "Event maps pin the address once you RSVP",
  "changelog.entries.event-map-pins-your-address.body":
    "Once you are going, Getting there pins the exact address on the map so you can find the door.",
  "changelog.entries.feature-usage-reach-over-time.title":
    "See reach day by day on feature usage",
  "changelog.entries.feature-usage-reach-over-time.body":
    "Each feature shows daily bars against the previous period with its dates, and opens into a full chart.",
  "changelog.entries.member-growth-range-and-hover.title":
    "Pick the range on the member growth chart",
  "changelog.entries.member-growth-range-and-hover.body":
    "Switch between 4 weeks and a full year, and hover anywhere on the line to read that week.",
  "changelog.entries.crisp-app-bar-on-iphone.title":
    "Top bar icons stay sharp on iPhone",
  "changelog.entries.crisp-app-bar-on-iphone.body":
    "Top bar icons and unread badges look crisp on iPhone now that the bar is a solid strip like the bottom tabs.",
  "changelog.entries.trust-network-ties-in-full-colour.title":
    "Trust network ties show in full colour",
  "changelog.entries.trust-network-ties-in-full-colour.body":
    "Mutual, invited and withdrawn vouches now match the legend, so the rings read at a glance.",
  "changelog.entries.studio-account-menu-clears-the-player.title":
    "Sign out stays clear of the music player",
  "changelog.entries.studio-account-menu-clears-the-player.body":
    "The Studio account menu now ends above the player bar, so its last rows are always reachable.",
  "changelog.entries.studio-resume-where-you-left-off.title":
    "Pick up Studio where you left off",
  "changelog.entries.studio-resume-where-you-left-off.body":
    "Switch on Resume and your queue comes back after you close the tab, with Recently played on this device.",
  "changelog.entries.staff-pdf-page-tool.title": "A PDF page tool for staff",
  "changelog.entries.staff-pdf-page-tool.body":
    "Staff can remove, rotate, reorder, merge and split PDF pages in the browser, and files stay on the device.",
  "changelog.entries.listing-menu-subsections.title":
    "Menus get sub-sections, with prices per glass and per bottle",
  "changelog.entries.listing-menu-subsections.body":
    "List Red, White and Rosé under Wines, each wine with an optional glass price and bottle price.",
  "changelog.entries.directory-menu-peek.title":
    "A listing's menu shows a short peek and opens on request",
  "changelog.entries.directory-menu-peek.body":
    "The menu section starts folded to its first dishes and opens with one click; jump chips no longer clip on hover.",
  "changelog.entries.listing-view-as-visitor.title":
    "View a listing as a visitor",
  "changelog.entries.listing-view-as-visitor.body":
    "Moderators and owners can preview their listing page without any moderator, admin or owner controls.",
  "changelog.entries.listing-photo-reposition.title":
    "Reposition the photos on your listing page",
  "changelog.entries.listing-photo-reposition.body":
    "Owners, co-managers and admins can drag and zoom each gallery photo in place, and check it at phone size.",
  "changelog.entries.listing-public-questions-removed.title":
    "Public questions on listings are gone",
  "changelog.entries.listing-public-questions-removed.body":
    "Listing pages no longer have a public questions section. Use Message this business to write to them directly.",
  "changelog.entries.calendar-location-is-the-street-address.title":
    "Calendar entries now use the street address",
  "changelog.entries.calendar-location-is-the-street-address.body":
    "People going and hosts get the exact address, so Google, Apple and Outlook can map the event.",
  "changelog.entries.listing-whats-here-rows.title":
    "Listing pages group “What's here” into rows",
  "changelog.entries.listing-whats-here-rows.body":
    "Each group shows an icon and its name beside its pills, so even a long list stays compact.",
  "changelog.entries.studio-artist-spotlight.title":
    "Meet the Artist of the month and New stars in Studio",
  "changelog.entries.studio-artist-spotlight.body":
    "Music managers now curate all of Studio home from the admin, including both new sections.",
  "changelog.entries.music-manager-producer.title":
    "Run QueerPulse music events with a new staff role",
  "changelog.entries.music-manager-producer.body":
    "Music managers book Studio artists, run the guest list and the door, and Music is now its own event family.",
  "changelog.entries.now-playing-no-side-scroll.title":
    "Now playing stays still sideways",
  "changelog.entries.now-playing-no-side-scroll.body":
    "The More actions label in the Studio side panel no longer lets the column slide left and right.",
  "changelog.entries.notifications-show-their-text.title":
    "Notifications always show their text",
  "changelog.entries.notifications-show-their-text.body":
    "Rows in the bell and on the notifications page no longer open blank while your language is still loading.",
  "changelog.entries.bandcamp-artist-links.title":
    "Bandcamp links open the artist page",
  "changelog.entries.bandcamp-artist-links.body":
    "A Bandcamp name on a profile now links to name.bandcamp.com, where the music actually lives.",
  "changelog.entries.studio-buy-music.title":
    "Buy music straight from Studio artists",
  "changelog.entries.studio-buy-music.body":
    "You pay the artist directly, they confirm, then you download and can join the Supported by wall.",
  "changelog.entries.menu-currency.title": "Currency for your whole menu",
  "changelog.entries.menu-currency.body":
    "Pick one currency for your whole menu at the top of the editor. Each price field now takes a number and shows your currency next to it, and your page shows the amounts in that currency.",
  "changelog.entries.studio-gapless-badge.title":
    "See when a release plays without gaps",
  "changelog.entries.studio-gapless-badge.body":
    "A small icon by the track title explains why crossfade rests between that release's tracks",
  "changelog.entries.studio-shelves-console.title":
    "Curate Studio shelves with the covers up front",
  "changelog.entries.studio-shelves-console.body":
    "The featured slot is a hero card, shelves show cover sleeves, and the picker lists new releases first",
  "changelog.entries.studio-landing-v2.title":
    "Hear Studio artists before you join",
  "changelog.entries.studio-landing-v2.body":
    "The Studio page plays tracks from its artists, makes the case to artists, and lets members ask for access.",
  "changelog.entries.studio-several-genres.title":
    "Pick several genres for a release",
  "changelog.entries.studio-several-genres.body":
    "Albums, EPs and singles can carry up to five genres, and the first one leads.",
  "changelog.entries.studio-daylight-light-mode.title":
    "Studio gets a new light mode",
  "changelog.entries.studio-daylight-light-mode.body":
    "White pages, quiet greys and one coral for play and likes, with each release header tinted by its cover.",
  "changelog.entries.large-photos-upload.title":
    "Upload big phone photos without an error",
  "changelog.entries.large-photos-upload.body":
    "Big phone photos now shrink to size before they upload and look just as sharp on the platform.",
  "changelog.entries.library-folders-open-smoothly.title":
    "Open and close Library folders smoothly",
  "changelog.entries.library-folders-open-smoothly.body":
    "A folder's cards now ease in and fold away gently, and everything below glides along without a jump.",
  "changelog.entries.studio-liked-genre-filter.title":
    "Filter your Liked songs by genre",
  "changelog.entries.studio-liked-genre-filter.body":
    "Genre chips sit above your Liked songs, each with how many of your likes it holds, and a tap shows just that genre.",
  "changelog.entries.studio-welcome-once-per-account.title":
    "Studio welcome shows once per account",
  "changelog.entries.studio-welcome-once-per-account.body":
    "Finish the welcome once and every device you sign in on skips it and keeps your genre and mood picks.",
  "changelog.entries.studio-sidebar-covers.title":
    "Covers in the open Studio sidebar",
  "changelog.entries.studio-sidebar-covers.body":
    "With the sidebar open, every playlist, album and show sits beside its cover so you can spot it at a glance.",
  "changelog.entries.studio-menus-stay-below-header.title":
    "Studio menus stay out of the top bar",
  "changelog.entries.studio-menus-stay-below-header.body":
    'A "..." menu now closes once you scroll its button under the top bar, so it never covers the search.',
  "changelog.entries.studio-folded-sidebar.title":
    "A cleaner folded sidebar in Studio",
  "changelog.entries.studio-folded-sidebar.body":
    "Every icon and cover lines up on one centred column, and the page you're on lights up as a soft tile.",
  "changelog.entries.toasts-paper-slip.title":
    "A new look for confirmation messages",
  "changelog.entries.toasts-paper-slip.body":
    "A status mark that draws itself, room for a line of context, and several at once fold into a stack.",
  "changelog.entries.studio-hero-fits-now-playing.title":
    "Studio pages fit beside Now playing",
  "changelog.entries.studio-hero-fits-now-playing.body":
    "With Now playing open, buttons fold to icons to stay on one line and the cover tint runs under the panel.",
  "changelog.entries.studio-like-albums.title":
    "Like albums, shows and playlists",
  "changelog.entries.studio-like-albums.body":
    "Albums, shows and playlists get a heart in place of Save, and what you like sits beside your playlists.",
  "changelog.entries.badge-drawer-layout.title": "A tidier badge detail sheet",
  "changelog.entries.badge-drawer-layout.body":
    "Even spacing between sections, a cleaner stats strip, and a profile toggle that reads well on phones.",
  "changelog.entries.persona-open-studio-page.title":
    "Jump from a persona to its Studio page",
  "changelog.entries.persona-open-studio-page.body":
    "Artist personas now carry an Open Studio page button for anyone with Studio access.",
  "changelog.entries.studio-view-as-visitor.title":
    "See your Studio page as a visitor",
  "changelog.entries.studio-view-as-visitor.body":
    "Artists can preview their own Studio page with the owner tools hidden, then exit back to editing.",
  "changelog.entries.studio-link-previews.title":
    "Studio links preview when you share them",
  "changelog.entries.studio-link-previews.body":
    "A Studio link sent on WhatsApp, Instagram or iMessage shows its title, blurb and a picture of Studio.",
  "changelog.entries.studio-now-playing-panel.title":
    "A Now playing panel in Studio",
  "changelog.entries.studio-now-playing-panel.body":
    "The artist behind each track sits beside any Studio page, with their bio, Follow, events and support links.",
  "changelog.entries.studio-your-listening.title":
    "Your listening page, play counts and supporters in Studio",
  "changelog.entries.studio-your-listening.body":
    "Anonymous play counts for artists, your top artists, a history you can pause or clear, and opt-in supporters.",
  "changelog.entries.audience-landing-pages.title":
    "Pages for businesses, communities, performers and practitioners",
  "changelog.entries.audience-landing-pages.body":
    "Four new pages show each group what QueerPulse does for them, with sample listings, events and persona pages.",
  "changelog.entries.studio-dashboard-extras.title":
    "Follower growth, playlists and milestones on your Studio dashboard",
  "changelog.entries.studio-dashboard-extras.body":
    "See weekly new followers, the public playlists with your tracks, a release checklist and milestones to share.",
  "changelog.entries.studio-landing-page.title":
    "New Studio landing page with real screens",
  "changelog.entries.studio-landing-page.body":
    "Visitors see Studio in screenshots, how it compares with big streaming apps, and how to request an invite.",
  "changelog.entries.studio-playlist-folders.title":
    "File your playlists into folders",
  "changelog.entries.studio-playlist-folders.body":
    "Group playlists into folders in your library and the sidebar, and only you see how you file them.",
  "changelog.entries.studio-artist-banner-hero.title":
    "Give your Studio page a wide photo",
  "changelog.entries.studio-artist-banner-hero.body":
    "Add a cover photo to your artist page and pick a full-bleed layout or your avatar over the photo.",
  "changelog.entries.studio-select-many-tracks.title":
    "Pick several tracks at once",
  "changelog.entries.studio-select-many-tracks.body":
    "Long-press or tick rows, then queue, save or remove the whole batch from the bar that slides up.",
  "changelog.entries.studio-menus-everywhere.title":
    "Right-click or long-press anything in Studio",
  "changelog.entries.studio-menus-everywhere.body":
    "Cards, rows and playlists open the same action menu, and it stays open when you lift your finger.",
  "changelog.entries.studio-one-button-look.title":
    "One button style across Studio",
  "changelog.entries.studio-one-button-look.body":
    "Studio buttons now share one look with stronger contrast and a full-size touch target on phones.",
  "changelog.entries.studio-calmer-now-playing.title":
    "A calmer Now playing screen",
  "changelog.entries.studio-calmer-now-playing.body":
    "Cover and controls fit every screen, swipes skip without a flash and More opens as a sheet on phones.",
  "changelog.entries.studio-single-key-shortcuts-switch.title":
    "Turn single-key player shortcuts off",
  "changelog.entries.studio-single-key-shortcuts-switch.body":
    "A new Settings switch turns off the Studio player's letter-key shortcuts if they get in your way.",
  "changelog.entries.toasts-clear-the-notch.title":
    "Notifications clear the iPhone notch",
  "changelog.entries.toasts-clear-the-notch.body":
    "In the installed iPhone app, notifications now sit below the status bar, sharp and readable.",
  "changelog.entries.rsvp-connection-invites.title":
    "Bring connections to an event, each with their own invite",
  "changelog.entries.rsvp-connection-invites.body":
    "Pick connections in your RSVP. They accept with their own details, and hosts approve on invite-only events.",
  "changelog.entries.trust-network-filters-redesigned.title":
    "Cleaner trust network filters",
  "changelog.entries.trust-network-filters-redesigned.body":
    "Standing and connection type are colour-coded chips, and dates have quick ranges like the last 3 months.",
  "changelog.entries.studio-genre-mood-tiles.title":
    "Browse Studio genres and moods as colour tiles",
  "changelog.entries.studio-genre-mood-tiles.body":
    "Each genre and mood gets its own colour, a drawn motif and the cover of its newest release.",
  "changelog.entries.studio-rail-exit.title":
    "Leave Studio from the bottom of the sidebar",
  "changelog.entries.studio-rail-exit.body":
    "A Back to QueerPulse row now sits at the foot of the sidebar, and the logo opens Studio home.",
  "changelog.entries.cleaner-playlist-owner-view.title":
    "Manage your playlists from a cleaner page",
  "changelog.entries.cleaner-playlist-owner-view.body":
    "Delete and Leave sit apart in red in the quiet menu, and on desktop each row's buttons show on hover or focus.",
  "changelog.entries.studio-open-call-story.title":
    "A Studio open call story in admin Marketing",
  "changelog.entries.studio-open-call-story.body":
    "Admins can download an Instagram story, in English and Portuguese, inviting queer musicians and DJs in Lisbon to add their music to Studio.",
  "changelog.entries.playlist-invite-refusal-reasons.title":
    "A refused playlist invite now says why",
  "changelog.entries.playlist-invite-refusal-reasons.body":
    "Inviting editors names the reason each person can't join, such as having no Studio access yet.",
  "changelog.entries.studio-seek-bar.title":
    "Scrub through Studio tracks with a smoother seek bar",
  "changelog.entries.studio-seek-bar.body":
    "Hover shows the time you would jump to, a drag seeks once on release, and tapping the length shows time left.",
  "changelog.entries.rsvp-guest-stepper.title":
    "Choose how many people you bring with a plus and minus stepper",
  "changelog.entries.rsvp-guest-stepper.body":
    "Seat icons show your party at a glance, and the row fits on one line on a phone at any size.",
  "changelog.entries.team-portrait-cards.title":
    "Meet the team shows each member as a portrait card",
  "changelog.entries.team-portrait-cards.body":
    "Bigger photos over a tinted band, each @handle, the role as a coral pill and four cards to a row on desktop.",
  "changelog.entries.team-shows-persona-owner.title":
    "Business teams show the person behind each persona",
  "changelog.entries.team-shows-persona-owner.body":
    'A linked persona named just "Poet" or "Developer" now shows its owner\'s name and initials in Meet the team.',
  "changelog.entries.studio-headers-fit.title":
    "Studio headers fit their text again",
  "changelog.entries.studio-headers-fit.body":
    "Album and playlist pages keep Play and Shuffle on one row on tablets, and the QueerPulse wordmark has no gap.",
  "changelog.entries.studio-keeps-playing-when-locked.title":
    "Studio keeps playing on a locked Android phone",
  "changelog.entries.studio-keeps-playing-when-locked.body":
    "A song change with the screen off used to stop the music a few seconds into the next track.",
  "changelog.entries.studio-listening-sidebar.title":
    "Studio's sidebar is for listening",
  "changelog.entries.studio-listening-sidebar.body":
    "Your playlists now fill the sidebar, and creator tools live in your profile menu.",
  "changelog.entries.studio-play-without-gaps.title":
    "Releases can play without gaps",
  "changelog.entries.studio-play-without-gaps.body":
    "Crossfade now blends album tracks at a steady volume, and marked live albums and mixes run straight through.",
  "changelog.entries.studio-waveform-shows-loud-songs.title":
    "Loud songs get a real waveform in Studio",
  "changelog.entries.studio-waveform-shows-loud-songs.body":
    "Waveforms follow how loud each moment of a song is, so mastered tracks show their quiet and busy parts.",
  "changelog.entries.nav-closes-on-page-change.title":
    "Phone menus close when you change page",
  "changelog.entries.nav-closes-on-page-change.body":
    "Tap a tab or the bell with the You or More menu open and it slides shut as the new page opens.",
  "changelog.entries.community-giving.title": "Communities get a Support tab",
  "changelog.entries.community-giving.body":
    "Owners list donation links, MB WAY numbers and IBANs, and anyone can open or copy them in one tap.",
  "changelog.entries.mobile-profile-trust.title":
    "Phone profiles show who vouched and who you both know",
  "changelog.entries.mobile-profile-trust.body":
    "Under the bio you now see the faces and names behind each vouch, plus your mutual connections.",
  "changelog.entries.studio-safety-moderation.title":
    "Studio adds content warnings and copyright claims",
  "changelog.entries.studio-safety-moderation.body":
    "Tracks can carry a warning that asks before playing, and our team reviews each copyright claim.",
  "changelog.entries.community-volunteering-tab.title":
    "Find volunteer roles inside each community",
  "changelog.entries.community-volunteering-tab.body":
    "A Volunteering tab lists a community's open roles, and the people who run it can post one from there.",
  "changelog.entries.volunteer-closed-signups.title":
    "Closed volunteer roles stop taking sign-ups",
  "changelog.entries.volunteer-closed-signups.body":
    "Roles posted by private communities also stay off the public volunteering board.",
  "changelog.entries.admin-creator-drafts.title":
    "Creator drafts in the admin dashboard",
  "changelog.entries.admin-creator-drafts.body":
    "Admins preview unfinished community, persona and business drafts and can message the owner to help.",
  "changelog.entries.drafts-saved-to-your-account.title":
    "Drafts follow you across devices",
  "changelog.entries.drafts-saved-to-your-account.body":
    "Event, community and listing edit drafts now save to your account, so another device picks them up.",
  "changelog.entries.trust-network-rebuilt-for-admins.title":
    "Trust network rebuilt for safety reviews",
  "changelog.entries.trust-network-rebuilt-for-admins.body":
    "Case triage with reasons, an invite tree, filters, a list view, share links and a layout that works on phones.",
  "changelog.entries.tattoo-artist-pages.title":
    "Tattoo artists get a page to book from",
  "changelog.entries.tattoo-artist-pages.body":
    "Books status, prices, healed and scar work, guest spots and a shop, with client photos blurred until tapped.",
  "changelog.entries.business-team.title": "Meet the team on business pages",
  "changelog.entries.business-team.body":
    "Businesses show the personas who work there, and each persona links back to where it works.",
  "changelog.entries.studio-wav-aiff-uploads.title":
    "Upload WAV and AIFF masters to Studio",
  "changelog.entries.studio-wav-aiff-uploads.body":
    "Drop WAV or AIFF masters into Studio and your browser turns them into MP3 before they upload.",
  "changelog.entries.studio-rich-cards.title":
    "Share Studio music into chats and posts",
  "changelog.entries.studio-rich-cards.body":
    "Tracks, releases and playlists play right inside DMs, groups, posts, the feed, the forum and persona pages.",
  "changelog.entries.studio-collaborative-playlists.title":
    "Edit Studio playlists together",
  "changelog.entries.studio-collaborative-playlists.body":
    "Invite connections or your persona's co-owners to edit a Studio playlist with you.",
  "changelog.entries.event-cover-posters.title":
    "Event covers take vertical posters",
  "changelog.entries.event-cover-posters.body":
    "Upload your event's poster as the cover and it shows in full, framed by a soft blur of itself.",
  "changelog.entries.event-description-limit.title":
    "Event descriptions stop at 1,200 characters",
  "changelog.entries.event-description-limit.body":
    "The counter and the server use the same limit, so what you write fits the board card.",
  "changelog.entries.feed-connect-shows-pending.title":
    "Feed cards show Pending after you ask to connect",
  "changelog.entries.feed-connect-shows-pending.body":
    "A refresh no longer resets the button to Connect, and tapping it shows the request already waiting.",
  "changelog.entries.chat-stays-with-the-newest-message.title":
    "Messages stay on screen while you type on iPhone",
  "changelog.entries.chat-stays-with-the-newest-message.body":
    "Typing keeps your newest message in view, the header on screen and the message box resting on the keyboard.",
  "changelog.entries.manifesto-links-open-in-place.title":
    "Read where we stand without leaving the homepage",
  "changelog.entries.manifesto-links-open-in-place.body":
    "Where we stand and How we keep this safe now open as short summaries, each linking to the full page.",
  "changelog.entries.unread-count-in-browser-tab.title":
    "Unread count in the browser tab",
  "changelog.entries.unread-count-in-browser-tab.body":
    "The tab title reads like (3) QueerPulse, counting your unread chats and notifications together.",
  "changelog.entries.tags-and-snippets-type-normally.title":
    "Item tags take a comma, and code snippets a new line",
  "changelog.entries.tags-and-snippets-type-normally.body":
    "A comma or Enter you just typed no longer vanishes, so several tags and multi-line snippets can be typed, not only pasted.",
  "changelog.entries.directory-online-tab.title":
    "The directory gets an Online tab",
  "changelog.entries.directory-online-tab.body":
    "Queer-owned and queer-friendly businesses that only exist online get their own view beside List and Map.",
  "changelog.entries.online-only-businesses-no-blank-location.title":
    "Online-only businesses no longer show a blank location",
  "changelog.entries.online-only-businesses-no-blank-location.body":
    "Their page header reads Online only instead of two stray dots, and they never take a pin on the map.",
  "changelog.entries.item-editor-drawer-redesign.title":
    "A clearer drawer for editing persona items",
  "changelog.entries.item-editor-drawer-redesign.body":
    "Content sits in one column with settings in a side rail, and the footer says why Save is or isn't ready.",
  "changelog.entries.collaborators-from-your-connections.title":
    "Credit collaborators from your connections",
  "changelog.entries.collaborators-from-your-connections.body":
    "The collaborator picker now searches only people you're connected with. Credits you already gave others stay, and you can remove them.",
  "changelog.entries.new-sections-show-in-preview.title":
    "New sections appear in the live preview",
  "changelog.entries.new-sections-show-in-preview.body":
    "The first item added to an empty section, or a new Spotlight, no longer stays invisible in the preview.",
  "changelog.entries.product-manager-and-cultural-producer-roles.title":
    "Two new staff roles: Product Manager and Cultural Producer",
  "changelog.entries.product-manager-and-cultural-producer-roles.body":
    "Product Manager looks after the roadmap, feature usage and ideas queue; Cultural Producer, the landing page, press kit and films.",
  "changelog.entries.persona-preview-shows-every-edit.title":
    "The persona preview shows every edit as you make it",
  "changelog.entries.persona-preview-shows-every-edit.body":
    "Social links and Part of links now appear before you save, and the preview scrolls to the block you're filling in.",
  "changelog.entries.descriptions-keep-line-breaks.title":
    "Item descriptions keep their line breaks",
  "changelog.entries.descriptions-keep-line-breaks.body":
    "On your persona page, in the preview and in the Studio lightbox, lines and paragraphs read the way you wrote them.",
  "changelog.entries.game-master-page-blocks.title":
    "Game master pages are easier to fill in",
  "changelog.entries.game-master-page-blocks.body":
    "At the table splits into titled cards, formats and safety tools say what each option means, and systems offer one-tap suggestions.",
  "changelog.entries.campaigns-and-sessions-in-your-words.title":
    "Campaigns and sessions fit how tables actually run",
  "changelog.entries.campaigns-and-sessions-in-your-words.body":
    "A campaign says when you play in your own words, like Sundays, fortnightly. Sessions get day and time pickers and read Table full when full.",
  "changelog.entries.second-starred-item-stays.title":
    "A second starred item no longer disappears",
  "changelog.entries.second-starred-item-stays.body":
    "Only the item in your Spotlight leaves its section. Any other starred item stays on your page.",
  "changelog.entries.gathering-names-its-community.title":
    "An event's page names the community it's hosted with",
  "changelog.entries.gathering-names-its-community.body":
    "It shows in the header and under the host, linked. A private community's name shows only to its members and the organisers.",
  "changelog.entries.hosting-with-a-community-is-for-its-team.title":
    "Only a community's owners, co-owners and mods can host with it",
  "changelog.entries.hosting-with-a-community-is-for-its-team.body":
    "Hosting with a community puts its name on the event, so the picker lists only communities you help run.",
  "changelog.entries.host-with-a-community-is-not-visibility.title":
    "Hosting with a community no longer reads as a visibility setting",
  "changelog.entries.host-with-a-community-is-not-visibility.body":
    "The picker now says Host it with a community, and that this doesn't change who can see it. A Public event can have one too.",
  "changelog.entries.launch-films-and-marketing-videos.title":
    "Launch films, made from QueerPulse itself",
  "changelog.entries.launch-films-and-marketing-videos.body":
    "Three short films built from the app's own design and words, with a score generated in code, that staff preview in Admin.",
  "changelog.entries.podcast-feed-import.title":
    "Import a podcast's episodes from its feed",
  "changelog.entries.podcast-feed-import.body":
    "Paste your feed in the persona editor. New episodes wait for you to publish them, or publish themselves if you switch that on.",
  "changelog.entries.video-and-audio-persona-kinds.title":
    "Personas for video creators, podcast producers and radio hosts",
  "changelog.entries.video-and-audio-persona-kinds.body":
    "Four new kinds, and the create picker now suggests kinds that fit the work on your profile.",
  "changelog.entries.who-owns-and-runs-it-tags.title":
    "Show who owns and runs a business",
  "changelog.entries.who-owns-and-runs-it-tags.body":
    "Owners can tag a listing as run by women, trans or non-binary people, and the directory can filter by it.",
  "changelog.entries.listing-photos-use-the-photo-picker.title":
    "Listing, review and space photos use the photo picker",
  "changelog.entries.listing-photos-use-the-photo-picker.body":
    "Pick from past uploads or add a new one, confirm before removing, and see the cover cropped like your card.",
  "changelog.entries.persona-next-saves-chapter.title":
    "Next saves your persona's page blocks",
  "changelog.entries.persona-next-saves-chapter.body":
    "Moving on to the next chapter, or to Get it live, saves what you just changed.",
  "changelog.entries.publish-listing-confirm.title":
    "Confirm a listing before it goes live",
  "changelog.entries.publish-listing-confirm.body":
    "Publish live now asks first, from a queue row, the preview or a bulk selection, before members can see it.",
  "changelog.entries.every-sent-invite-shows.title":
    "Every invite you have sent shows in your list",
  "changelog.entries.every-sent-invite-shows.body":
    "Show more loads your older sent invites 20 at a time, and each tab counts every invite it holds.",
  "changelog.entries.forum-replies-read-as-a-tree.title":
    "Forum replies connect like a conversation tree",
  "changelog.entries.forum-replies-read-as-a-tree.body":
    "Lines link each reply to the one it answers. Tap a line to fold that branch; long threads open in place.",
  "changelog.entries.persona-chats-name-the-person.title":
    "Chats with a persona named after its craft show who is behind it",
  "changelog.entries.persona-chats-name-the-person.body":
    'A linked persona still named after its craft reads "Owner Name | Craft" in chats, quotes and push alerts.',
  "changelog.entries.listing-wizard-phone-and-dark-fixes.title":
    "Listing forms fit small phones and read in dark mode",
  "changelog.entries.listing-wizard-phone-and-dark-fixes.body":
    "The step bar shows in dark mode, stays on screen at 375px, and the editor's save bar clears the tab bar.",
  "changelog.entries.admin-listing-edits-save-anywhere.title":
    "Editing a listing in admin saves from any step",
  "changelog.entries.admin-listing-edits-save-anywhere.body":
    "Live listings get Save and publish, and the page names the listing and its status.",
  "changelog.entries.listing-languages-asked-once.title":
    "Languages asked once when listing a place",
  "changelog.entries.listing-languages-asked-once.body":
    "Spoken languages now sit only in their own field, so the tag picker keeps all six slots for other things.",
  "changelog.entries.flat-success-in-dialogs.title":
    "Confirmations inside a dialog sit flat",
  "changelog.entries.flat-success-in-dialogs.body":
    "Sending a message or flagging a safe space now ends on a done state drawn right on the dialog.",
  "changelog.entries.listing-queue-row-edit.title":
    "Edit a listing straight from the review queue",
  "changelog.entries.listing-queue-row-edit.body":
    "Admins get an Edit button on every listing nobody owns yet, beside View live.",
  "changelog.entries.admin-listing-full-editor.title":
    "Staff edit listings with every field owners have",
  "changelog.entries.admin-listing-full-editor.body":
    "The admin listing editor now has the menu, services and shop lists, accessibility answers and dated hours.",
  "changelog.entries.admin-listing-edit-jump-ahead.title":
    "Staff can skip straight to any step when editing a listing",
  "changelog.entries.admin-listing-edit-jump-ahead.body":
    "Every step pill on the edit page opens its step, while the steps before it are complete.",
  "changelog.entries.notes-on-declined-invite-requests.title":
    "Staff can keep notes on declined invite requests",
  "changelog.entries.notes-on-declined-invite-requests.body":
    "A private note on each declined request records the why, with who edited it last. Applicants never see it.",
  "changelog.entries.member-cards-full-photo.title":
    "Member cards lead with a full-height photo",
  "changelog.entries.member-cards-full-photo.body":
    "On desktop, feed and directory cards show the photo beside the details, or big initials when there is none.",
  "changelog.entries.online-listings-drop-place-fields.title":
    "Online-only businesses get a page that fits them",
  "changelog.entries.online-listings-drop-place-fields.body":
    "No directions, neighbourhood, hours or step-free questions; the online-only choice now comes first when you list.",
  "changelog.entries.community-invite-search-every-connection.title":
    "Community invites search all your connections",
  "changelog.entries.community-invite-search-every-connection.body":
    "Anyone past the first twenty is reachable, and invitations go only to people you are connected to.",
  "changelog.entries.draft-history-compact-timeline.title":
    "A tidier version history in the article editor",
  "changelog.entries.draft-history-compact-timeline.body":
    "Each saved version fits on one line, the newest is marked, and long histories fold away.",
  "changelog.entries.decided-requests-show-what-they-sent.title":
    "Decided requests keep what the applicant sent",
  "changelog.entries.decided-requests-show-what-they-sent.body":
    "Open a decided request to re-read their message, city, how they heard about us and who vouched.",
  "changelog.entries.iphone-push-keeps-arriving.title":
    "iPhone notifications keep arriving",
  "changelog.entries.iphone-push-keeps-arriving.body":
    "Push notifications on iPhone keep arriving after days away from the app, for messages and everything else.",
  "changelog.entries.lists-survive-failed-page.title":
    "Lists keep what they loaded",
  "changelog.entries.lists-survive-failed-page.body":
    "When loading more fails, the rows you have stay put and a Retry appears under them.",
  "changelog.entries.errors-follow-your-language.title":
    "Error messages follow your language",
  "changelog.entries.errors-follow-your-language.body":
    "Portuguese readers see refusals in Portuguese, and daily limits say plainly what happened.",
  "changelog.entries.update-always-finishes.title": "Updating never gets stuck",
  "changelog.entries.update-always-finishes.body":
    "The update card shows a progress line and always reloads, even in a tab opened with a hard refresh.",
  // 6 Oct 2026: carried scan rows (PRD-320, PRD-323, PRD-325, PRD-327, PRD-329, ENG-190).
  "changelog.entries.gathering-links-from-feed-open.title":
    "Event links from the feed now open",
  "changelog.entries.gathering-links-from-feed-open.body":
    "Links in the feed and notifications open the right event, past ones included, which show that they ended.",
  "changelog.entries.new-member-cards-show-what-you-share.title":
    "New member cards show what you have in common",
  "changelog.entries.new-member-cards-show-what-you-share.body":
    "Their own words lead, shared interests come first, and several newcomers fold into one card.",
  "changelog.entries.connect-request-note-when-answering.title":
    "See what someone wrote before answering their request",
  "changelog.entries.connect-request-note-when-answering.body":
    'The "asked you first" panel now quotes their message and reason, with all three answers on one row.',
  "changelog.entries.message-arrival-chime.title":
    "A soft chime when a message arrives",
  "changelog.entries.message-arrival-chime.body":
    "Plays with the new-message banner, skips muted chats, and turns off under Settings, Notifications.",
  "changelog.entries.new-members-grouped-by-week.title":
    "Newcomers grouped by the week they joined",
  "changelog.entries.new-members-grouped-by-week.body":
    "Each week gets its own card on the All tab, and Show all now unfolds smoothly.",
  "changelog.entries.gathering-venue-fills-address.title":
    "Linking a venue fills in its address",
  "changelog.entries.gathering-venue-fills-address.body":
    "Pick a place from the directory and its street address comes with it, so you only add how to get in.",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.title":
    "Co-hosts are tagged and the venue leads on an event",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.body":
    "Who's going marks co-hosts beside the host, and the venue name now opens Getting there in large type.",
  "changelog.entries.checkin-tab.title": "Check in guests from Manage",
  "changelog.entries.checkin-tab.body":
    "Scan cards back to back, search the whole list and keep the screen awake in focus mode at the door.",
  "changelog.entries.manage-field-editors.title":
    "Edit each event detail in its own editor",
  "changelog.entries.manage-field-editors.body":
    "Date, time, capacity and description each open a focused editor, and a date change now really saves.",
  "changelog.entries.film-preview-sound-at-once.title":
    "Marketing film previews play their music at once",
  "changelog.entries.film-preview-sound-at-once.body":
    "Each film ships a pre-recorded score, so the preview skips the wait while the music is composed.",
  "changelog.entries.film-full-screen-fills-the-window.title":
    "Marketing films expand in one smooth motion",
  "changelog.entries.film-full-screen-fills-the-window.body":
    "Full screen now fills the window in place, so the film grows and shrinks without the browser's jump.",
  "changelog.entries.resize-keeps-your-place.title":
    "Resizing the window keeps your place",
  "changelog.entries.resize-keeps-your-place.body":
    "Tabs and typed text survive crossing to phone width, and the Manage tab row shows its full focus ring.",
  "changelog.entries.feed-holds-still-while-loading.title":
    "The feed holds still as more cards load",
  "changelog.entries.feed-holds-still-while-loading.body":
    "New-member cards you can already see stay the same as you scroll, and later joiners get their own card.",
  "changelog.entries.tag-people-in-gathering-descriptions.title":
    "Tag members and businesses in event descriptions",
  "changelog.entries.tag-people-in-gathering-descriptions.body":
    "Type @ or b/ as you write, and tagged members and business owners get a mention notification.",
  "changelog.entries.edit-notified-count.title":
    "See how many guests an edit really notified",
  "changelog.entries.edit-notified-count.body":
    "The count after saving shows who was told about a new time or place, and it's hidden for other edits.",
  "changelog.entries.empty-now-card-leads-with-doors.title":
    "A Now card with no status leads with what you are open to",
  "changelog.entries.empty-now-card-leads-with-doors.body":
    "Visitors see the doors up top with no empty heading, and you get a prompt that opens the editor.",
  "changelog.entries.forum-post-menu-opens-smoothly.title":
    "The menu on forum posts and replies opens smoothly",
  "changelog.entries.forum-post-menu-opens-smoothly.body":
    "It fades in and grows out of the three-dot button, and appears instantly with reduced motion on.",
  "changelog.entries.social-profile-link-shows-destination.title":
    "Applicant links show where they really go",
  "changelog.entries.social-profile-link-shows-destination.body":
    "Reviewers see a new-tab icon on every social profile link, and the real address whenever the spelling looks unusual.",
  "changelog.entries.invite-social-profile.title":
    "Share a social profile when you ask to join",
  "changelog.entries.invite-social-profile.body":
    "It's optional and only our review team sees it, and it helps us welcome new people faster.",
  "changelog.entries.other-approval-note.title":
    "Explain an Other approval in your own words",
  "changelog.entries.other-approval-note.body":
    "Picking Other when welcoming someone in now asks for a short note, shown on the decided request.",
  "changelog.entries.tidier-applicant-card.title":
    "A tidier header on join requests",
  "changelog.entries.tidier-applicant-card.body":
    "The select box moves to the corner, and a request shows a red chip only once it is past due.",
  "changelog.entries.copy-applicant-email.title":
    "Copy an applicant's email in one click",
  "changelog.entries.copy-applicant-email.body":
    "Decided join requests have a copy button beside the email, ready to paste into your invite message.",
  "changelog.entries.out-and-about-access-questions.title":
    "Out-and-about listings ask their own access questions",
  "changelog.entries.out-and-about-access-questions.body":
    "Tours and mobile services answer access questions about the route, and event cards show who runs them.",
  "changelog.entries.suggested-people-reasons-line-up.title":
    "People you might know reasons line up across the cards",
  "changelog.entries.suggested-people-reasons-line-up.body":
    "Why each person is suggested now sits just above Connect, on the same line in every card.",
  "changelog.entries.tab-unread-count-clears.title":
    "The unread count in the browser tab clears when you read",
  "changelog.entries.tab-unread-count-clears.body":
    "On some pages the (1) stayed in the tab title after the bell emptied, until you reloaded.",
  "changelog.entries.share-my-plans-in-the-header.title":
    "Share my plans moves up to the event's header",
  "changelog.entries.share-my-plans-in-the-header.body":
    "Once you're going, a shield icon beside Add to calendar sends your plans to someone you trust.",
  "changelog.entries.studio-v2.title":
    "Playlists, follows and genres in Studio",
  "changelog.entries.studio-v2.body":
    "Make and share playlists, follow artists for new releases, browse by genre and see your numbers as an artist.",
  "changelog.entries.studio-phone-tabs.title":
    "Studio tabs and a side menu on phones",
  "changelog.entries.studio-phone-tabs.body":
    "Home, Search, Library and Open calls sit in a bottom bar, and your avatar opens the rest of Studio.",
  "changelog.entries.readable-placeholder-initials.title":
    "Easier-to-read initials on photo placeholders",
  "changelog.entries.readable-placeholder-initials.body":
    "Initials and labels on empty photo circles now meet contrast guidelines in light and dark mode.",
  "changelog.entries.studio-light-mode-account-menu.title":
    "Studio in light mode, with its own account menu",
  "changelog.entries.studio-light-mode-account-menu.body":
    "Studio follows your app theme, and your avatar opens your library, artist pages and a way back to QueerPulse.",
  "changelog.entries.studio-v2-fixes.title":
    "Clearer Studio pages, steady track order",
  "changelog.entries.studio-v2-fixes.body":
    "Studio pages read clearly on phones and in Portuguese, and removing a failed upload keeps your track order.",
  "changelog.entries.studio-liked-songs.title":
    "Like a song and keep it in Liked songs",
  "changelog.entries.studio-liked-songs.body":
    "Tap the heart on any track and it lands in a private playlist every member has from day one.",
  "changelog.entries.studio-close-player.title":
    "Close the Studio player when you are done",
  "changelog.entries.studio-close-player.body":
    "A close button stops the audio and hides the bar until you play something new.",
  "changelog.entries.studio-smooth-waveform.title":
    "The Studio player bar moves smoothly",
  "changelog.entries.studio-smooth-waveform.body":
    "The waveform glides every frame, and play, volume, track changes and the bar itself ease into place.",
  "changelog.entries.studio-queue-clears-nav.title":
    "The Studio queue sits below the site menu",
  "changelog.entries.studio-queue-clears-nav.body":
    "Outside Studio, the open queue starts under the menu bar, so its heading and close button stay in view.",
  "changelog.entries.studio-artist-kinds.title":
    "Podcasts, spoken word and performance audio in Studio",
  "changelog.entries.studio-artist-kinds.body":
    "Podcasters, poets and performers release in Studio: shows with episodes, transcripts and credited sources.",
  "changelog.entries.studio-listening.title": "A full player in Studio",
  "changelog.entries.studio-listening.body":
    "A queue, a Now playing screen, synced lyrics, chapters for mixes, a waveform, even loudness, crossfade, a sleep timer and keyboard shortcuts.",
  "changelog.entries.studio-v3-artist-tools.title":
    "Scheduled releases, press kits and updates in Studio",
  "changelog.entries.studio-v3-artist-tools.body":
    "Schedule releases with Notify me, share private previews, add buy links, print a one-sheet and post updates.",
  "changelog.entries.studio-discovery.title":
    "Discover Studio music by mood, scene and staff picks",
  "changelog.entries.studio-discovery.body":
    "Play genre or mood radio, and credit personas on your tracks once the credited artist accepts.",
  "changelog.entries.studio-open-pages.title":
    "Studio help, rights and settings are open",
  "changelog.entries.studio-open-pages.body":
    "Help, Rights, Terms and Settings now work for everyone with Studio access, a withdrawn release explains itself, and artists can dispute a takedown.",
  "changelog.entries.see-everyone-going.title":
    "See everyone going to an event",
  "changelog.entries.see-everyone-going.body":
    'Tap "+N more" under Who\'s going to open the rest of the list right there, minus anyone going privately.',
  "changelog.entries.pending-ownership-claims-count.title":
    "Waiting ownership claims show a count",
  "changelog.entries.pending-ownership-claims-count.body":
    "The admin rail and the claims tab count claims that wait, and approving one now asks you to confirm first.",
  "changelog.entries.balanced-headline-wraps.title":
    "Headlines no longer strand their last word",
  "changelog.entries.balanced-headline-wraps.body":
    "Page titles split evenly across lines, so a hero like the host guide's keeps its phrase together.",
  "changelog.entries.host-guide-fits-phones.title":
    "The host guide reads better on phones",
  "changelog.entries.host-guide-fits-phones.body":
    "Steps get the full screen width, format cards turn into compact rows, and the repeated create button is gone.",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.title":
    "Forum posts fit phones, unfollows stick",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.body":
    "Writing a forum post fits phone screens, and a persona you unfollow leaves your list right away.",
  "changelog.entries.calendar-entries-carry-description-and-host.title":
    "Calendar entries carry the event's description",
  "changelog.entries.calendar-entries-carry-description-and-host.body":
    "The notes hold the description, who hosts it and for which communities, above the link.",
  "changelog.entries.community-menu-local-places.title":
    "Local places now live in the Community menu",
  "changelog.entries.community-menu-local-places.body":
    "The directory and Housing sit in Events & places and Partners in People, so the top bar has one menu less.",
  "changelog.entries.marketing-flyers.title":
    "Event flyers and team tee files in admin Marketing",
  "changelog.entries.marketing-flyers.body":
    "Admins can view and download the first event flyer and the team tee's print files, ready for the print shop.",
  "changelog.entries.search-first-work-picker.title":
    "Find your work by typing it",
  "changelog.entries.search-first-work-picker.body":
    '"What do you do?" opens on a search box, with every field tucked into 10 groups to browse.',
  "changelog.entries.taken-down-gatherings-off-venue-pages.title":
    "Taken-down events leave venue pages",
  "changelog.entries.taken-down-gatherings-off-venue-pages.body":
    "They also stop counting toward the badge that says a venue hosts events.",
  "changelog.entries.settings-save-bar-on-phones.title":
    "The Settings save bar fits on phones",
  "changelog.entries.settings-save-bar-on-phones.body":
    "It stays clear of the field you just changed, and picker chips are a full thumb's height on touch.",
  "changelog.entries.guest-communities-on-gatherings.title":
    "Host an event with other communities",
  "changelog.entries.guest-communities-on-gatherings.body":
    "Invite other communities as guests: once their team accepts, it lists on their page and reaches their members.",
  "changelog.entries.studio-v1.title": "Listen and upload in Studio",
  "changelog.entries.studio-v1.body":
    "Members with Studio access play releases by musician and DJ personas anywhere in the app and upload their own.",
  "changelog.entries.private-notes-on-invites.title":
    "Private notes on the invites you send",
  "changelog.entries.private-notes-on-invites.body":
    "Jot down who each invite is for, when you create it or later. Only you and our team see it.",
  "changelog.entries.admin-refresh-expired-invites.title":
    "Admins can refresh anyone's expired invite",
  "changelog.entries.admin-refresh-expired-invites.body":
    "The same link works again for 7 days, and the sender keeps their monthly invites.",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.title":
    "Anonymous vouches stay anonymous in notifications",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.body":
    "Your bell and phone alerts say someone vouched for you, and older alerts stop naming the voucher.",
  "changelog.entries.update-card-waits-for-member-pages.title":
    "The update card waits until you are in",
  "changelog.entries.update-card-waits-for-member-pages.body":
    "It shows on your feed and other member pages, so signing up or signing in is never interrupted.",
  "changelog.entries.calendar-entries-link-to-the-gathering.title":
    "Calendar entries link back to the event",
  "changelog.entries.calendar-entries-link-to-the-gathering.body":
    "Adding an event to your calendar puts its QueerPulse link in the event's notes.",
  "changelog.entries.access-answers-lead-with-what-is-there.title":
    "Access answers lead with what is there",
  "changelog.entries.access-answers-lead-with-what-is-there.body":
    "Confirmed features form a light list and gaps share one quiet line; an unanswered event hides it.",
  "changelog.entries.gathering-shows-community-avatar.title":
    "An event shows its community's avatar",
  "changelog.entries.gathering-shows-community-avatar.body":
    "Under Hosted with, the community's own image replaces the generic icon whenever one is set.",
  "changelog.entries.listing-photo-buttons-easier-to-tap.title":
    "Photo buttons are easier to tap when you list a business",
  "changelog.entries.listing-photo-buttons-easier-to-tap.body":
    "On phones the upload buttons are full-size, and the preview's Add cover photo appears once the earlier steps are done.",
  "changelog.entries.listing-cover-photo.title":
    "Give your listing its own cover photo",
  "changelog.entries.listing-cover-photo.body":
    "A small cover photo for your directory card, separate from your gallery; without one, the card shows your wide shot.",
  "changelog.entries.no-fixed-premises-listings.title":
    "List a business that has no shop",
  "changelog.entries.no-fixed-premises-listings.body":
    "Tours and mobile services say where in Lisbon they work, and events can name the business that runs them.",
  "changelog.entries.listing-attributes.title":
    "Listings now say what they offer, and you can filter by it",
  "changelog.entries.listing-attributes.body":
    "Owners tick what fits their place and pick three for the card, and you filter by way in, payment or language.",
  "changelog.entries.wider-gathering-editor.title":
    "Edit your event in a wider, guided editor",
  "changelog.entries.wider-gathering-editor.body":
    "Jump between sections, see what changed on a live card preview, and get asked before edits are lost.",
  "changelog.entries.date-fields-keep-your-hour.title":
    "Date fields step and type hours correctly",
  "changelog.entries.date-fields-keep-your-hour.body":
    "Arrow keys move 11 AM to noon, typing 12 keeps both digits, and Escape closes only the calendar.",
  "changelog.entries.more-gathering-themes.title":
    "Choose from many more event themes",
  "changelog.entries.more-gathering-themes.body":
    "Themes now cover who it's for, language, access and mood, grouped so the right three are quick to find.",
  "changelog.entries.checkin-guest-details.title":
    "See a guest's photo and details at the door",
  "changelog.entries.checkin-guest-details.body":
    "Tap a guest to see their photo and RSVP answers before you check them in.",
  "changelog.entries.listed-venue-address-open.title":
    "See a listed venue's address before you RSVP",
  "changelog.entries.listed-venue-address-open.body":
    "Events at a business from the directory show its street address to everyone, as its own page does.",
  "changelog.entries.smoother-checkin-moves.title":
    "Checking in or undoing a guest moves them smoothly",
  "changelog.entries.smoother-checkin-moves.body":
    "A guest now folds out of one list and into the other, so no row slides over another mid-move.",
  "changelog.entries.smoother-focus-mode.title":
    "Focus mode opens and closes smoothly",
  "changelog.entries.smoother-focus-mode.body":
    "The guest list glides between its spot on the page and full screen while the page fades out behind it.",
  "changelog.entries.gathering-guest-preview.title":
    "Preview your event as a guest",
  "changelog.entries.gathering-guest-preview.body":
    "Hosts can see their event page as a member, a guest who's going, or someone on the waitlist.",
  "changelog.entries.roomier-venue-editor.title":
    "Pick an event's venue from a full list",
  "changelog.entries.roomier-venue-editor.body":
    "The venue editor opens wide, with nearby places in view and a row to use any name you type.",
  "changelog.entries.bell-hide-keeps-notifications.title":
    "Hide notifications from the bell and keep them on the page",
  "changelog.entries.bell-hide-keeps-notifications.body":
    "Deleting one from the Notifications page now asks first, then removes it on every device.",
  "changelog.entries.share-plans-side-by-side.title":
    "Share your plans picks and writes side by side",
  "changelog.entries.share-plans-side-by-side.body":
    "The connection list and your message sit in two columns, and the search stays in view as you scroll.",
  "changelog.entries.forum-replies-read-as-one-conversation.title":
    "Forum replies read as one conversation",
  "changelog.entries.forum-replies-read-as-one-conversation.body":
    "Replies are grouped by space and thread lines, Report sits in the reply menu, and edits show beside the date.",
  "changelog.entries.gathering-where-map.title":
    "Events show where they are on a map",
  "changelog.entries.gathering-where-map.body":
    "On a computer the venue sits on a map beside the details, with a button that opens directions in Google Maps.",
  "changelog.entries.thread-mentions-read-as-names.title":
    "Thread mentions read as names",
  "changelog.entries.thread-mentions-read-as-names.body":
    "Someone you tag in a forum or community thread now shows up by name, wherever they sit in the directory.",
  "changelog.entries.online-listings-own-fields.title":
    "Online businesses get their own listing form",
  "changelog.entries.online-listings-own-fields.body":
    "Online shops show how they ship, take payment and meet clients, with their own categories and shop items.",
  "changelog.entries.film-instagram-post-cut.title":
    "Render the Pro film as an Instagram post",
  "changelog.entries.film-instagram-post-cut.body":
    "A 1080 by 1350 portrait cut with its own layout for every scene, plus a 16:9 and 4:5 switch in the preview.",
  "changelog.entries.online-card-shows-its-website.title":
    "Online business cards show their own website",
  "changelog.entries.online-card-shows-its-website.body":
    "The little browser bar on each Online tab card names the shop's site, or its Instagram when it has no site.",
  "changelog.entries.logo-concepts-from-the-q.title":
    "Compare logo concepts built from the sign-in Q",
  "changelog.entries.logo-concepts-from-the-q.body":
    "The team previews three marks and five Thread variants in each colourway and avatar size, then downloads them.",
  "changelog.entries.smooth-tab-switching.title":
    "Switching tabs glides instead of jumping",
  "changelog.entries.smooth-tab-switching.body":
    "The underline slides to the tab you pick, and an event's Manage panels ease in from that side.",
  "changelog.entries.venue-change-opens-search.title":
    "Change on a linked venue lets you pick another",
  "changelog.entries.venue-change-opens-search.body":
    "Pressing Change in Edit venue or the create wizard now opens the directory search, with the cursor ready.",
  "changelog.entries.manage-description-keeps-line-breaks.title":
    "Event descriptions keep their line breaks in Manage and the feed",
  "changelog.entries.manage-description-keeps-line-breaks.body":
    "Paragraphs and spacing show on the Overview tab and on feed cards exactly as you typed them.",
  "changelog.entries.message-sound-plays-reliably.title":
    "The new-message sound plays reliably",
  "changelog.entries.message-sound-plays-reliably.body":
    "The first message after you open the app chimes too, and the sound comes back after your phone locks.",
  "changelog.entries.agenda-sections-spaced.title":
    "My Events sections have room to breathe",
  "changelog.entries.agenda-sections-spaced.body":
    '"Already happened" no longer sits flush against the card above, and event cards get a little more padding.',
  "changelog.entries.event-menu-stays-anchored.title":
    "Event menus stay beside their event",
  "changelog.entries.event-menu-stays-anchored.body":
    "The More menu in My Events follows its card as you scroll and opens upward near the bottom of the screen.",
  "changelog.entries.lineup-invites.title":
    "Performers accept a lineup invite before they're listed",
  "changelog.entries.lineup-invites.body":
    "Hosts invite connections or anyone going, and the performer joins or declines from their notification.",
  "changelog.entries.lineup-editor-in-manage.title":
    "Guests can see an event's lineup",
  "changelog.entries.lineup-editor-in-manage.body":
    "Hosts tag people from the Manage page, and the event page lists them once someone is tagged.",
  "changelog.entries.date-pickers-take-keyboard-focus.title":
    "Date pickers and host tools work from the keyboard",
  "changelog.entries.date-pickers-take-keyboard-focus.body":
    "Opening a date picker or the host menu now puts focus inside it, so the arrow keys work straight away.",
  "changelog.entries.gathering-share-menu.title":
    "Share events, communities, places and articles any way you like",
  "changelog.entries.gathering-share-menu.body":
    "One Share menu: send in a message, on WhatsApp or to any app, or copy a ready message with the link.",
  "changelog.entries.events-browse-poster-cards.title":
    "Browsing events feels like a poster wall",
  "changelog.entries.events-browse-poster-cards.body":
    "Next up becomes a big poster you can save, and each event gets a ticket card with its date and who is going.",
  "changelog.entries.hidden-going-counts-stay-hidden.title":
    "Hidden going counts stay hidden on lists",
  "changelog.entries.hidden-going-counts-stay-hidden.body":
    "When a host turns off the attendee count, lists, the homepage and the event page stop sending the number.",
  "changelog.entries.calendar-fits-every-month.title":
    "Your events calendar fits every month",
  "changelog.entries.calendar-fits-every-month.body":
    "Months that start midweek no longer spill the day grid past the edge of the calendar card.",
  "changelog.entries.gathering-description-keeps-line-breaks.title":
    "Event descriptions keep their paragraphs",
  "changelog.entries.gathering-description-keeps-line-breaks.body":
    "Line breaks and spacing a host types now show on the event page exactly as written.",
  "changelog.entries.my-events-ended-greyed-at-bottom.title":
    "See finished events greyed out at the bottom of My events",
  "changelog.entries.my-events-ended-greyed-at-bottom.body":
    "The page now reads today's real date, so an event that has ended stops showing as upcoming.",
  "changelog.entries.gathering-live-card-sits-straight.title":
    "A straight preview when your event goes live",
  "changelog.entries.gathering-live-card-sits-straight.body":
    'The card beside "Your event is live" now sits level, so it reads like it will on the board.',
  "changelog.entries.film-preview-full-screen.title":
    "Watch marketing films full screen",
  "changelog.entries.film-preview-full-screen.body":
    "The film grows smoothly out of the preview and glides back, and the controls step aside while it plays.",
  "changelog.entries.film-preview-closes-at-once.title":
    "Closing a film preview no longer freezes the page",
  "changelog.entries.film-preview-closes-at-once.body":
    "The soundtrack is composed out of sight and kept, so reopening a film plays it with sound at once.",
  "changelog.entries.spending-lines-split-into-items.title":
    "Spending lines split into items",
  "changelog.entries.spending-lines-split-into-items.body":
    "Admins list what each spending line covers, like hosting and AI tools, and the public breakdown adds them up.",
  "changelog.entries.feed-gatherings-show-their-photo.title":
    "Events in the feed show their photo",
  "changelog.entries.feed-gatherings-show-their-photo.body":
    "An event with a cover photo now leads its feed card with it, and each card has one Details button.",
  "changelog.entries.feed-cards-keep-their-column.title":
    "Feed cards stay put when one expands",
  "changelog.entries.feed-cards-keep-their-column.body":
    "Opening a card only slides the cards below it, and the ones you have seen keep their column.",
  "changelog.entries.dropdown-escape-keeps-dialog-open.title":
    "Escape in a dropdown closes just the dropdown",
  "changelog.entries.dropdown-escape-keeps-dialog-open.body":
    "Your draft stays in the dialog, and Ask to connect keeps its close button in reach as you scroll.",
  "changelog.entries.connect-request-preview.title":
    "See your connection request before you send it",
  "changelog.entries.connect-request-preview.body":
    "On wide screens the request card they'll receive sits beside the form and updates as you type.",
  "changelog.entries.connect-dialog-centred-on-desktop.title":
    "Ask to connect opens in the middle of the screen on desktop",
  "changelog.entries.connect-dialog-centred-on-desktop.body":
    "Wide screens get a centred dialog with rounded corners; phones keep the bottom sheet.",
  "changelog.entries.funding-grants-forum.title":
    "Share open funding calls in the new Funding & Grants forum",
  "changelog.entries.funding-grants-forum.body":
    "Calls show funder, amount and Lisbon deadline, close on time, and saved ones remind you 7 days and 1 day out.",
  "changelog.entries.community-fundraisers.title":
    "Ask the community to back your fundraiser",
  "changelog.entries.community-fundraisers.body":
    "Moderators check every crowdfunding page before it goes live, and QueerPulse never handles the money.",
  "changelog.entries.online-listings-get-their-own-tags.title":
    "Online businesses get tags that fit them",
  "changelog.entries.online-listings-get-their-own-tags.body":
    "Shipping, ways to pay and sessions replace terraces and DJ nights on online-only listings.",
  "changelog.entries.governance-shows-entered-figures.title":
    "Governance shows only figures people entered",
  "changelog.entries.governance-shows-entered-figures.body":
    "Sample finances and community health figures are off the page until the team publishes a real quarter.",

  "changelog.entries.sober-page-lists-what-exists.title":
    "The Sober page lists only what exists",
  "changelog.entries.sober-page-lists-what-exists.body":
    "Sample events, RSVPs and venue labels are gone, and you can still offer to host one.",

  "changelog.entries.sexual-health-guide-in-portuguese.title":
    "Sexual health guide in Portuguese",
  "changelog.entries.sexual-health-guide-in-portuguese.body":
    "PrEP, testing and HIV information reads in Portuguese, with up-to-date rules on where to collect PrEP.",

  "changelog.entries.safety-messages-reach-team-first.title":
    "Safety messages reach the team first",
  "changelog.entries.safety-messages-reach-team-first.body":
    "A safety concern sent from the contact page now alerts the team and sorts to the top of the inbox.",

  "changelog.entries.data-requests-work-signed-out.title":
    "Data requests explain what to do when signed out",
  "changelog.entries.data-requests-work-signed-out.body":
    "Visitors without a session get a sign-in link back to the form, or a privacy route through Contact.",

  "changelog.entries.volunteer-pages-in-portuguese.title":
    "Volunteer pages in Portuguese",
  "changelog.entries.volunteer-pages-in-portuguese.body":
    "Opportunity pages read fully in Portuguese, and visitors see an explainer before member-only links.",

  "changelog.entries.volunteer-teams-respect-blocks.title":
    "Volunteer pages respect blocks",
  "changelog.entries.volunteer-teams-respect-blocks.body":
    "Public pages name no members to visitors, and a team list leaves out anyone you blocked.",

  "changelog.entries.roadmap-counts-the-board.title":
    "Roadmap numbers count the board",
  "changelog.entries.roadmap-counts-the-board.body":
    "The roadmap header counts shipped, in-progress and planned items live, and visitors sign in before voting.",

  "changelog.entries.newsletter-signup-removed.title":
    "Unused newsletter signup removed",
  "changelog.entries.newsletter-signup-removed.body":
    "The signup stored email addresses with no purpose, so its endpoint and every stored address are gone.",

  "changelog.entries.changemaker-stories-members-only.title":
    "Change maker stories stay members-only",
  "changelog.entries.changemaker-stories-members-only.body":
    "The stories API now asks for a member session, matching the members-only page.",

  "changelog.entries.dates-follow-your-language.title":
    "Dates follow your language",
  "changelog.entries.dates-follow-your-language.body":
    "Privacy, Terms and changelog dates now print in Portuguese for Portuguese readers.",

  "changelog.entries.homepage-shows-real-gatherings.title":
    "Visitors see real events and stories",
  "changelog.entries.homepage-shows-real-gatherings.body":
    "The team can feature public events and published stories on the homepage for people who haven't joined.",
  "changelog.entries.group-join-shows-your-standing.title":
    "Housing groups show where your request stands",
  "changelog.entries.group-join-shows-your-standing.body":
    "Once you've asked to join, the group shows your request is waiting, and Your rooms marks report takedowns.",
  "changelog.entries.expired-listings-come-back-right.title":
    "Expired listings come back the right way",
  "changelog.entries.expired-listings-come-back-right.body":
    "Extend leads when it can relist, lapsed homes close pending viewing requests, and saved homes honour blocks.",
  "changelog.entries.message-rooms-in-housing-groups.title":
    "Message and report rooms in housing groups",
  "changelog.entries.message-rooms-in-housing-groups.body":
    "Rooms in housing groups now show who posted them, with buttons to message the poster or report the room.",
  "changelog.entries.call-off-accepted-viewing.title":
    "Call off an accepted viewing",
  "changelog.entries.call-off-accepted-viewing.body":
    "Either side can cancel a confirmed viewing, and blocking, filling or relisting a home closes its address.",
  "changelog.entries.housing-respects-blocks.title":
    "Housing respects blocks and keeps its record",
  "changelog.entries.housing-respects-blocks.body":
    "Blocked members' homes leave your board and alerts, and a deleted listing keeps its reviews on record.",
  "changelog.entries.safe-space-updates-read-right.title":
    "Safe-space updates read as updates",
  "changelog.entries.safe-space-updates-read-right.body":
    "Nomination and badge updates now arrive in your language, worded as the review news they are.",
  "changelog.entries.language-follows-you.title": "Your language follows you",
  "changelog.entries.language-follows-you.body":
    "Pick English or Portuguese once and every new phone or browser opens in it, push notifications included.",
  "changelog.entries.search-speaks-your-language.title":
    "Search speaks your language",
  "changelog.entries.search-speaks-your-language.body":
    "Page shortcuts are translated, an empty search offers a way forward, and tapped results join your recents.",
  "changelog.entries.lighter-app-install.title": "A lighter app install",
  "changelog.entries.lighter-app-install.body":
    "A first visit now downloads about 3.7 MB less, so the app is ready sooner on mobile data.",
  "changelog.entries.sign-in-keeps-your-link.title":
    "Signing in keeps the link you opened",
  "changelog.entries.sign-in-keeps-your-link.body":
    "Links with a tab, filter or search land exactly where they pointed once you sign in.",
  "changelog.entries.directory-cards-one-line.title":
    "Directory cards line up again",
  "changelog.entries.directory-cards-one-line.body":
    "The accessibility row stays on one line; hover the +N to see the rest.",
  "changelog.entries.who-runs-it-bipoc-tag.title":
    "Listings can show they are BIPOC-run",
  "changelog.entries.who-runs-it-bipoc-tag.body":
    "Owners can now also tag a listing as BIPOC-run, and the directory's Who runs it filter finds it.",
  "changelog.entries.local-filters-skip-empty-results.title":
    "Local filters that would find nothing are greyed out",
  "changelog.entries.local-filters-skip-empty-results.body":
    "Once every place has loaded, a place type, access need or quick filter with no matches can't be picked.",
  "changelog.entries.approvals-record-who-and-why.title":
    "Approvals now record who and why",
  "changelog.entries.approvals-record-who-and-why.body":
    "Welcoming someone in asks for a reason, and the Decided tab names the reviewer and that reason.",
  "changelog.entries.local-filter-chips-stop-flickering.title":
    "Local filter chips no longer blank out when ticked",
  "changelog.entries.local-filter-chips-stop-flickering.body":
    "Ticking or clearing a filter switches it in one step, so its label never fades into the fill.",
  "changelog.entries.bigger-new-member-photos.title":
    "See bigger faces on new member cards",
  "changelog.entries.bigger-new-member-photos.body":
    "On phones, the feed's new member card shows a larger photo with the name and pronouns stacked beside it.",
  "changelog.entries.admin-platform-log.title":
    "See every staff action in one log",
  "changelog.entries.admin-platform-log.body":
    "Filter it by category, time range or member, and admins also see members' public record events.",
  "changelog.entries.admin-platform-log.tag": "Staff tool: the platform log",
  "changelog.entries.back-arrow-after-the-more-menu.title":
    "The back arrow shows again after you open a page from More",
  "changelog.entries.back-arrow-after-the-more-menu.body":
    "Opening a page from More used to hide the arrow for the rest of the visit, on every profile you tapped next.",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.title":
    "Saying hello no longer zooms the page on iPhone",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.body":
    "The message box now uses 16px text, so the tab bar stays fully on screen once you close it.",
  "changelog.entries.dropdowns-reach-every-option-on-phones.title":
    "Dropdowns open taller and reach every option on phones",
  "changelog.entries.dropdowns-reach-every-option-on-phones.body":
    "The last choice no longer hides under the home indicator, and the list shows more rows before scrolling.",
  "changelog.entries.invite-pickers-search-every-connection.title":
    "Invite pickers search all your connections",
  "changelog.entries.invite-pickers-search-every-connection.body":
    "Group chats, events, personas, communities, listings and forum posts now search every connection you have.",
  "changelog.entries.own-messages-stay-yours-after-rename.title":
    "Your messages stay on your side after a username change",
  "changelog.entries.own-messages-stay-yours-after-rename.body":
    "Chats pick up your new @username straight away, so nothing you sent shows as the other person's.",
  "changelog.entries.inbox-no-stale-selection-on-phones.title":
    "Phones no longer highlight the last chat you opened",
  "changelog.entries.inbox-no-stale-selection-on-phones.body":
    "The inbox only marks the open chat when the list and the chat sit side by side, so it never looks unread.",
  "changelog.entries.gathering-page-shows-cover.title":
    "Event pages show their cover photo",
  "changelog.entries.gathering-page-shows-cover.body":
    "The photo the host uploaded now opens the page as a wide banner above the title, on phones too.",
  "changelog.entries.admin-listing-offers-search-members.title":
    "Offer a listing by searching for the member",
  "changelog.entries.admin-listing-offers-search-members.body":
    "Ownership offers and co-manager invites on admin listings find people by name, with no profile slug to type.",
  "changelog.entries.dropdowns-clear-sticky-bars.title":
    "Open dropdowns stay above sticky bars",
  "changelog.entries.dropdowns-clear-sticky-bars.body":
    "The Go together area picker no longer hides its search field under the Back and Next bar.",
  "changelog.entries.read-state-sticks.title": "Chats you have read stay read",
  "changelog.entries.read-state-sticks.body":
    "The unread badge stays cleared after you reopen the app, and each chat opens where you stopped reading.",
  "changelog.entries.staff-page-manage-in-place.title":
    "Staff & roles page you can act on",
  "changelog.entries.staff-page-manage-in-place.body":
    "Photos, search, tier filters, a coverage panel that flags unheld grants, and a Manage drawer on each row.",
  "changelog.entries.communities-header-drops-explainer-link.title":
    "The communities header is shorter",
  "changelog.entries.communities-header-drops-explainer-link.body":
    "The How communities work link under the greeting is gone from My communities and Discover.",
  "changelog.entries.quest-banner-under-nav.title":
    "Quest persona banners reach the top of the page",
  "changelog.entries.quest-banner-under-nav.body":
    "Game master and other quest personas left a dark strip above the cover; it now runs up behind the nav.",
  "changelog.entries.admin-menu-clears-status-bar.title":
    "Staff console and editor desk menus are easy to tap on iPhone",
  "changelog.entries.admin-menu-clears-status-bar.body":
    "In the installed app their top bars sat under the clock and battery; they now start below them.",
  "changelog.entries.hosts-are-going-to-their-own-gathering.title":
    "Hosts are going to their own events",
  "changelog.entries.hosts-are-going-to-their-own-gathering.body":
    "Creating an event saves your seat, and your page shows a hosting panel with a way to Manage.",
  "changelog.tag.vouch": "Vouch for someone",
  "changelog.tag.about": "Read where we stand",
  "changelog.tag.partners": "See our partners",
  "changelog.tag.aboutCommunities": "See how communities work",
  "changelog.tag.work": "Open your Work hub",
  "changelog.tag.settings": "Notification settings",
  "changelog.tag.privacySettings": "Open your privacy settings",
  "changelog.tag.messages": "Open messages",
  "changelog.tag.createGathering": "Create an event",
  "changelog.tag.startCommunity": "Start a community",
  "changelog.tag.communities": "Browse communities",
  "changelog.tag.bookClubs": "Book clubs",
  "changelog.tag.subprofiles": "See subprofiles",
  "changelog.tag.personas": "See personas",
  "changelog.tag.gettingStarted": "Getting started",
  "changelog.tag.housing": "See housing",
  "changelog.tag.housingViewings": "See your viewings",
  "changelog.tag.directory": "Open the directory",
  "changelog.tag.cinema": "Visit Cinema",
  "changelog.tag.forum": "Visit the forum",
  "changelog.tag.profile": "Open your profile",
  "changelog.tag.sessions": "See your active sessions",
  "changelog.tag.gatherings": "See events",
  "changelog.tag.members": "Meet the members",
  "changelog.tag.events": "Open the Events Hub",
  "changelog.tag.roadmap": "Open the roadmap",
  "changelog.tag.magazine": "Open the magazine",
  "changelog.tag.magazineSections": "Browse by section",
  "changelog.tag.magazineWriter": "Staff tool: the writer workspace",
  "changelog.tag.badges": "See badges & levels",
  "changelog.tag.safety": "See our safety approach",
  "changelog.tag.editProfile": "Edit your profile",
  "changelog.tag.employerReviews": "Read employer reviews",
  "changelog.tag.studio": "Visit the Studio",
  "changelog.tag.search": "Try global search",
  "changelog.tag.topics": "Browse topics",
  "changelog.tag.perks": "See your perks",
  "changelog.tag.volunteer": "Find a way in",
  "changelog.tag.postVolunteer": "Post an opportunity",
  "changelog.tag.comingOut": "Read the coming-out guide",
  "changelog.tag.notifications": "Open your notifications",
  "changelog.tag.connections": "Open your connections",
  "changelog.tag.trustNetwork": "Staff tool: the trust network",
  "changelog.tag.invite": "Invite someone",
  "changelog.tag.imprint": "Read the legal notice",
  "changelog.tag.terms": "Read the terms",
  "changelog.tag.library": "Open the library",
  "changelog.tag.feed": "Open your feed",
  "changelog.tag.myEvents": "Open My Events",
  "changelog.tag.safeSpaces": "Find a safe space",
  "changelog.tag.cookies": "See the full list",
  "changelog.tag.pressKit": "Open the press kit",
  "changelog.tag.pushDevices": "Manage your devices",
  "changelog.tag.magazineDesk": "Staff tool: the editorial desk",
  "changelog.tag.guidelines": "Read the community guidelines",
  "changelog.tag.guideIndex": "Browse every guide",
  "changelog.tag.requestInvite": "Join QueerPulse",
  "changelog.tag.privacy": "Read the privacy policy",
  "changelog.tag.flatmates": "See the flatmate board",
  "changelog.tag.tenantRights": "Know your rights",
  "changelog.tag.workProfile": "Open your work profile",
  "changelog.tag.help": "Open the help centre",
  "changelog.tag.glossary": "Open the glossary",
  "changelog.tag.governance": "See how QueerPulse is run",
  "changelog.tag.appealOutcome": "Check your appeal status",
  "changelog.tag.hateCrime": "Read hate crime resources",
  "changelog.tag.changemakers": "See our Changemakers",
  "changelog.tag.culture": "Visit Culture",
  "changelog.tag.myCards": "See your cards",
  "changelog.tag.magazineSearch": "Search the magazine",
  "changelog.tag.resources": "Browse the guides",
  "changelog.tag.readingGroups": "Find a reading group",

  "changelog.tag.arriving": "Just arrived in Lisbon?",
  "changelog.tag.housingGroups": "See housing groups",
  "changelog.empty.title": "Nothing logged under that filter yet",
  "changelog.empty.description":
    "No changes of this kind have shipped so far. Clear the filter to see the full history.",
  "changelog.empty.clearCta": "Clear filters",
  "changelog.tag.legal": "See Legal Aid",

  "changelog.tag.guideRating": "See the Legal guides",

  // Trust, safety and moderation (section 1 build).
  "changelog.tag.transparency": "Read the transparency report",
  "changelog.tag.constitution": "Read the constitution",
  "changelog.tag.codeOfConduct": "Read the code of conduct",
  // ACQ-01..04, ACQ-08, ACQ-11, ID-11, ID-12, ID-15: the applicant funnel,
  // account security and export depth.
  "changelog.tag.accountSecurity": "Open account security",
  "changelog.tag.dataExport": "Download your data",
  "changelog.tag.contact": "Get in touch",
  // 26 Aug 2026 batch: the claim tracker and the accessibility statement.
  "changelog.tag.listingClaims": "Track your claim",
  "changelog.tag.accessibility": "Read the accessibility statement",
  // Second 26 Aug 2026 batch. `changelog.tag.safety` already points at
  // `routes.report` on an older entry with the label "See our safety
  // approach", which reads as an explainer rather than the form itself.
  "changelog.tag.reportForm": "Open the report form",

  // Section 5 of the 2026-09-05 deep scan: forum, feed and saved items.
  "changelog.tag.saved": "Open your collections",
  "changelog.entries.co-author-credit-notice.title":
    "Co-authors hear when you credit them",
  "changelog.entries.co-author-credit-notice.body":
    "A credited member gets a notice and can remove their name, and a later block drops the credit.",
  "changelog.entries.unlinked-persona-fresh-start.title":
    "Unlinking a persona gives it a fresh start",
  "changelog.entries.unlinked-persona-fresh-start.body":
    "It gets a new id, new image addresses and a new mailbox, so nothing on its page points back to you.",
  "changelog.entries.matched-chats-keep-surnames-private.title":
    "Go together chats keep surnames private",
  "changelog.entries.matched-chats-keep-surnames-private.body":
    "Members appear by first name across a matched chat, including mentions, photos and notifications.",
  "changelog.entries.invite-link-use-limit.title":
    "Limit how many people an invite link lets in",
  "changelog.entries.invite-link-use-limit.body":
    "Pick 1, 5, 25 or unlimited uses when you create or reset a group invite link.",
  "changelog.entries.your-suggested-places.title":
    "See the places you suggested",
  "changelog.entries.your-suggested-places.body":
    "Your profile lists each place you suggested and where it stands, with a quick way to send a correction.",
  "changelog.entries.therapist-status-confirmed.title":
    "Therapist availability shows when it was confirmed",
  "changelog.entries.therapist-status-confirmed.body":
    "Statuses older than 60 days read as not confirmed, and therapists can confirm theirs in one tap.",
  "changelog.entries.housing-blocks-and-takedowns.title":
    "Housing respects blocks and explains takedowns",
  "changelog.entries.housing-blocks-and-takedowns.body":
    "Blocked members see a listing as gone, and a room taken down after a report says why and how to appeal.",
  "changelog.entries.desk-scheduling-clarity.title":
    "The magazine desk is clear about scheduled pieces",
  "changelog.entries.desk-scheduling-clarity.body":
    "Editors pick translators from the team, and the desk says when a writer or the community will hear.",
  "changelog.entries.more-in-portuguese.title":
    "More of QueerPulse speaks Portuguese",
  "changelog.entries.more-in-portuguese.body":
    "Push notifications, search topic counts, clinic details and library cards now follow your language.",
  "changelog.entries.retry-when-loading-fails.title":
    "Retry when a page fails to load",
  "changelog.entries.retry-when-loading-fails.body":
    "Comments, magazine sections, the library and employer reviews offer Retry and keep what already loaded.",
  "changelog.entries.finance-losses-in-red.title":
    "Spending and losses show in red",
  "changelog.entries.finance-losses-in-red.body":
    "In the finance editor, spending figures and a negative surplus now read in red at a glance.",
  "changelog.entries.sharper-staff-tools.title": "Sharper tools for the team",
  "changelog.entries.sharper-staff-tools.body":
    "Moderators see housing evidence, safety inquiries get their own queue, and guides edit section by section.",
};
