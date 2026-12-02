import type { Catalog } from "../../types";

/**
 * The Feed page chrome. Post bodies/authors/timestamps, gathering/article/
 * member specifics (`FEED_POST`, `NEW_THIS_WEEK`, the sidebar's upcoming
 * gatherings, `SavedArticleCard`/`RecapCard` titles) are deliberately NOT in
 * this catalog — `GET /feed` serves that content in live mode (see
 * `api/feed.adapters.ts`), so it's member-authored content, never translated.
 * `FEED_TABS` values stay the canonical English ids the rest of the app
 * filters/persists on — only the `tab.*` display labels below are translated
 * (label-key indirection; see `FEED_TAB_COPY`'s doc comment in feed.data.ts).
 */
export const feed: Catalog = {
  // ── Tab labels (canonical id stays English; this is the display label) ──
  "tab.all": "All",
  "tab.communities": "Communities",
  "tab.connections": "Connections",
  "tab.gatherings": "Events",
  "tab.people": "People",
  "tab.posts": "Posts",
  // Accessible name for the tablist itself (shared <Tabs label>).
  "tab.listAria": "Filter your feed",

  // ── Per-tab empty/error copy (FEED_TAB_COPY) — kept distinct per tab ────
  "tab.all.empty.title": "Your feed is quiet",
  "tab.all.empty.description":
    "When the people and communities you follow post, gather, or welcome someone new, it lands here.",
  "tab.all.empty.action": "Find people to follow",
  "tab.all.error.title": "Couldn't load your feed",
  "tab.all.error.description":
    "Something got in the way reaching the community. Give it another try.",

  "tab.communities.empty.title": "No community pulse yet",
  "tab.communities.empty.description":
    "Join a community and its plans, pinned notes, and conversations will gather here.",
  "tab.communities.empty.action": "Browse communities",
  "tab.communities.error.title": "Couldn't reach your communities",
  "tab.communities.error.description":
    "The pulse from your communities didn't come through. Try again in a moment.",

  "tab.connections.empty.title": "Nothing from your connections yet",
  "tab.connections.empty.description":
    "Once you connect with people here, what they post and host will show up in this tab.",
  "tab.connections.empty.action": "Find people to connect with",
  "tab.connections.error.title": "Couldn't load your connections' feed",
  "tab.connections.error.description":
    "We couldn't reach your connections' activity. Give it another try.",

  "tab.gatherings.empty.title": "Nothing on the calendar yet",
  "tab.gatherings.empty.description":
    "When an event you're part of is announced or recapped, you'll find it here.",
  "tab.gatherings.empty.action": "See what's on",
  "tab.gatherings.error.title": "Couldn't load events",
  "tab.gatherings.error.description":
    "We couldn't reach what's coming up. Give it another try.",

  "tab.people.empty.title": "No new faces yet",
  "tab.people.empty.description":
    "As people you're connected to arrive or share something, they'll show up here.",
  "tab.people.empty.action": "Meet the community",
  "tab.people.error.title": "Couldn't load new faces",
  "tab.people.error.description":
    "We couldn't reach the latest arrivals. Try again in a moment.",

  "tab.posts.empty.title": "Quiet in here for now",
  "tab.posts.empty.description":
    "Follow more people, or start the conversation yourself, and posts will fill this space.",
  "tab.posts.empty.action": "Go to the forum",
  "tab.posts.error.title": "Couldn't load posts",
  "tab.posts.error.description":
    "The conversation didn't come through this time. Give it another try.",

  "common.viewEverything": "View everything",
  "common.tryAgain": "Try again",

  // ── Infinite-scroll pager (FeedLoadMore) ────────────────────────────────
  "loadMore.cta": "Load more",
  "loadMore.loading": "Loading more…",
  "loadMore.error": "We couldn't load more of your feed.",
  "loadMore.footerAria": "More from your feed",

  // ── Greeting ────────────────────────────────────────────────────────────
  "greeting.morning": "Good morning",
  "greeting.afternoon": "Good afternoon",
  "greeting.evening": "Good evening",
  "greeting.dateLine": "{weekday} · {city} · {date}",
  "greeting.city": "Lisbon",

  // ── FeedCards: GatheringCard ────────────────────────────────────────────

  // ── FeedCards: NewMemberCard ────────────────────────────────────────────

  // ── FeedCards: SavedArticleCard / RecapCard ─────────────────────────────
  "card.savedArticle.eyebrow": "From your saves",
  "card.recap.eyebrow": "Event recap",
  "card.recap.attended": "You attended",
  "card.recap.attendees_one": "{count} person was there",
  "card.recap.attendees_other": "{count} people were there",

  // ── Shared action labels ────────────────────────────────────────────────
  "action.connect": "Connect",
  "action.cancel": "Cancel",
  "action.reply": "Reply",
  "action.done": "Done",
  "action.continueReading": "Continue reading",
  "action.readRecap": "Read the recap",

  // ── Reply composer ──────────────────────────────────────────────────────
  "composer.srLabel": "Write a reply",
  "composer.placeholder": "Write a reply…",

  // ── PostCard / PostActions ──────────────────────────────────────────────
  // The `<words>` run is the part a narrow card's action bar hides, leaving
  // the icon and the count; the button's aria-label keeps the full name.
  "post.replyCount": "<words>Reply · </words>{count}",
  "post.replyAria": "Reply to post",

  // ── FeedModeration: MoreMenu / BlockConfirmModal / ReportModal ──────────
  "moderation.reportPost": "Report post",
  "moderation.mute": "Mute {name}",
  "moderation.unmute": "Unmute {name}",
  "moderation.block": "Block {name}",
  "moderation.unblock": "Unblock {name}",
  "moderation.mutedToast": "Muted {name}",
  "moderation.unmutedToast": "Unmuted {name}",
  "moderation.unblockedToast": "Unblocked {name}",
  "moderation.postOptionsAria": "Post options",

  "moderation.blockConfirm.title": "You blocked <em>{name}</em>",
  "moderation.blockConfirm.body":
    "They can no longer message you, see your profile, or find you here{reportNote}. You can undo this anytime from your connections.",
  "moderation.blockConfirm.alsoReported":
    ", and our safety team has your report",
  "moderation.blockDialog.title": "Block {name}?",
  "moderation.blockDialog.sub":
    "They won't be able to message you, see your profile, or find you, and any connection between you will be removed. This works both ways.",
  "moderation.blockDialog.alsoReportLabel":
    "Also report {name} to our safety team",
  "moderation.blockDialog.submitCta": "Block {name}",

  "moderation.reportConfirm.title": "Thank you, <em>we're on it</em>",
  // This used to end by pointing anyone with something urgent at the general
  // hello@ mailbox, which has no triage path and is the same inbox as press,
  // rights and the 500 page. Severity and the review deadline are derived
  // server-side from the reason code, so the honest thing to show is the band
  // the report actually landed in. The band lines mirror `SLA_WINDOW_MS` in
  // the backend's `report-severity.ts`.
  "moderation.reportConfirm.body":
    "Our moderation team will review this post about {name}.",
  "moderation.reportConfirm.band.emergency":
    "It went to the emergency band: the reason you picked is one of the two that gets looked at within the hour.",
  "moderation.reportConfirm.band.high":
    "It went to the high-priority band, which is reviewed within 24 hours.",
  "moderation.reportConfirm.band.medium":
    "It is in the standard queue, which is reviewed within three days.",
  "moderation.reportConfirm.band.low":
    "It is in the standard queue, which is reviewed within seven days.",
  "moderation.reportDialog.title": "Report this post",
  "moderation.reportDialog.sub":
    "Tell us what's wrong. Reports are confidential and reviewed by our safety team.",
  "moderation.reportDialog.detailPlaceholder": "Add any details (optional)",
  "moderation.reportDialog.submitCta": "Submit report",
  "moderation.reportDialog.retryCta": "Try again",
  "moderation.reportDialog.failed":
    "We couldn't send that report. Nothing has been submitted yet. Check your connection and try again.",
  "moderation.sending": "Sending…",

  // ── FeedSidebar ─────────────────────────────────────────────────────────
  "sidebar.upcomingHeading": "Upcoming",
  "sidebar.upcomingEmpty": "No events on your calendar yet.",
  "sidebar.seeCalendar": "See full calendar",
  "sidebar.today": "Today",
  "sidebar.tomorrow": "Tomorrow",
  "sidebar.newThisWeekHeading": "Recently joined",
  "sidebar.newMembersEmpty": "No new members to show yet.",
  "sidebar.browseMembers": "Browse all members",
  "sidebar.connectionsHeading": "Your connections",
  "sidebar.connectionsEmpty": "You haven't connected with anyone yet.",
  "sidebar.connectionsCount_one": "{count} connection",
  "sidebar.connectionsCount_other": "{count} connections",
  "sidebar.manage": "Manage",

  // ── Redesigned card chrome (eyebrows, actions, proof/stat templates) ──
  "card.eyebrow.gathering": "Event",
  "card.eyebrow.community": "Community",
  "card.eyebrow.communityPost": "From a community you're in",
  "card.eyebrow.forumThread": "Forum thread",
  "card.forumThread.officialAuthor": "QueerPulse",
  "list.regionAria": "Your feed: {tab}",
  "card.forumThread.revealWarned": "Show it anyway",
  "card.forumThread.meta": "{category} · {replies}",
  "card.forumThread.replies_one": "{count} reply",
  "card.forumThread.replies_other": "{count} replies",
  "card.forumThread.likeAria": "Like this thread",
  "card.communityPost.flatContext": "Posted to everyone",
  "action.viewProfileAria": "View {name}'s profile",
  "action.join": "Join",
  "action.peekInside": "Peek inside",
  "action.about": "About",
  "action.saveSpot": "Save my spot",
  "action.maybe": "Maybe",
  "action.details": "Details",
  "action.seeEvent": "See event",
  "action.countMeIn": "Count me in · {count}",
  "action.countMeInBar": "<words>Count me in · </words>{count}",
  "action.openThread": "Open thread",
  "gathering.spots": "{going} going · {spots} spots left",
  "gathering.full": "{going} going · full",
  "gathering.hostedBy": "Hosted by {host}",
  // The live event card's date row, in the event's own zone.
  "gathering.when": "{date} · {time}",
  "gathering.whenToday": "Today · {time}",
  "gathering.whenTomorrow": "Tomorrow · {time}",
  "gathering.tookPlace": "Took place on {date}",
  "card.gathering.anonymousHost": "QueerPulse",
  "card.gathering.free": "Free",
  "card.gathering.tag.stepFree": "Step-free venue",
  "card.gathering.tag.soberFriendly": "Sober-friendly",
  // A member the reader knows who is going, under the attendance meter.
  "card.gathering.memberGoing": "{name} is going",
  "community.members_one": "{count} member",
  "community.members_other": "{count} members",
  "community.newThisWeek": "{count} new this week",
  "community.posts7d": "{count} posts in 7 days",
  "community.activity.daily": "Active daily",
  "place.lisbon": "Lisbon",
  // {community} is a link to the community, filled through <Translation slots>.
  "post.inCommunityLink": "in {community}",
  "post.replies_one": "{count} reply",
  "post.replies_other": "{count} replies",
  "banner.joined": "{count} people joined near you this week",
  "banner.sharing": "{count} share your communities",

  // ── Why an item is in the feed (SOC-04) ─────────────────────────────────
  // Ranking that cannot explain itself is a black box. Every reason names a
  // fact the member created on purpose and can undo.
  "reason.membership": "You're in {subject}",
  "reason.connection": "From {subject}, in your connections",
  "reason.topic": "You follow {subject}",
  "reason.recent": "New across QueerPulse",

  // ── Inline card actions (SOC-04) ────────────────────────────────────────
  "action.react": "Count me in",
  "action.reactionFailed": "That reaction didn't save. Try again?",
  "action.replySent": "Reply posted.",
  "action.replyFailed": "That reply didn't send. Try again?",
  "action.replyForbidden":
    "You can only reply in communities you've joined, and replies are closed while a community is archived or paused.",
  "action.reactionForbidden":
    "You can only react to posts in communities you've joined, and reactions are closed while a community is archived or paused.",
  "action.postGone":
    "That post is gone, so nothing was saved. Refresh your feed to see what's there now.",

  // ── Feed source mutes (SOC-18) ──────────────────────────────────────────
  // Muting turns a source down in your own feed. It never removes you from
  // anything, and the community is never told.
  "mute.showLess": "Show less of {name}",
  "mute.showAgain": "Show {name} again",
  "mute.mutedToast": "You'll see less of {name}. You're still a member.",
  "mute.unmutedToast": "{name} is back in your feed.",
  "mute.failedToast": "That didn't save. Try again?",
  "mute.sourceGone":
    "That source isn't available any more. Refresh your feed to see what's there now.",
  "mute.sidebarHeading": "Quieter feed",
  "mute.sidebarBlurb": "Turn a community or a thread down without leaving it.",
  "mute.manageLink": "Sources you've turned down",
  "mute.pageTitle": "Sources you've turned down",
  "mute.pageBlurb":
    "These are quieter in your feed. You are still a member of every community here, you still have full access, and nobody was told.",
  "mute.backToFeed": "Back to your feed",
  "mute.emptyTitle": "Nothing turned down",
  "mute.emptyDescription":
    "When a community or a thread is more than you want in your feed, choose \u2018Show less\u2019 on one of its cards. It will appear here so you can bring it back.",
  "mute.kind.community": "Community",
  "mute.kind.forum_thread": "Thread",
  "mute.mutedOn": "Turned down {date}",
  "mute.unmute": "Show again",

  // ── The magazine as a feed source (PRD-107) ─────────────────────────────
  // A published piece never reached the home screen, so the one place every
  // member lands could not show the magazine at all. The byline falls back to
  // the publication name for a piece credited to no named writer.
  "card.eyebrow.article": "From the magazine",
  "card.article.anonymousByline": "QueerPulse",
  "article.byline": "By {name}",
  "article.inLanguage": "This piece is in {language}.",
  "action.readPiece": "Read the piece",

  // ── New member card ─────────────────────────────────────────────────────
  "memberCard.context.connected": "You're connected",
  "memberCard.context.sharedCommunity": "Also in {community}",
  "memberCard.context.mutualConnections_one": "{count} mutual connection",
  "memberCard.context.mutualConnections_other": "{count} mutual connections",
  "memberCard.context.sharedInterest": "You both like {interest}",
  "memberCard.context.sharedTopic": "Also into {topic}",
  "memberCard.context.newcomer": "New to QueerPulse",
  "memberCard.time.justNow": "just now",
  "memberCard.time.hours": "{count}h",
  "memberCard.time.days": "{count}d",
  "memberCard.action.sayHi": "Say hi",
  "memberCard.action.sayHiAria": "Say hi to {name}",
  "memberCard.action.connectAria": "Connect with {name}",
  "memberCard.action.pending": "Pending",
  "memberCard.action.pendingAria":
    "Your request to connect with {name} is pending",
  "memberCard.emptyPrompt": "Just arrived. A quick hello goes a long way.",
  "memberCard.emptyPromptConnected":
    "Already connected. Say hi and welcome them in.",
  "memberCard.group.thisWeek_one": "{count} person joined this week",
  "memberCard.group.thisWeek_other": "{count} people joined this week",
  "memberCard.group.lastWeek_one": "{count} person joined last week",
  "memberCard.group.lastWeek_other": "{count} people joined last week",
  "memberCard.group.weekOf_one": "{count} person joined the week of {date}",
  "memberCard.group.weekOf_other": "{count} people joined the week of {date}",
  "memberCard.group.thisWeekMore_one": "{count} more person joined this week",
  "memberCard.group.thisWeekMore_other": "{count} more people joined this week",
  "memberCard.group.lastWeekMore_one": "{count} more person joined last week",
  "memberCard.group.lastWeekMore_other": "{count} more people joined last week",
  "memberCard.group.weekOfMore_one":
    "{count} more person joined the week of {date}",
  "memberCard.group.weekOfMore_other":
    "{count} more people joined the week of {date}",
  "memberCard.group.showAll": "Show all {count}",
  "memberCard.group.showFewer": "Show fewer",
  "memberCard.tags.inCommon": "in common",
  "memberCard.tags.more": "+{count}",
  "memberCard.tags.moreAria_one": "+1 more interest",
  "memberCard.tags.moreAria_other": "+{count} more interests",
  "memberCard.tags.less": "Fewer",
  // Cinema follow-ups: new films on the feed
  "card.eyebrow.cinema": "New on Cinema",
  "cinema.sourceName": "New on Cinema",
  "cinema.groupTitle": "{count} new films",
  "cinema.watchCta": "Watch film",
  "cinema.seeAllCta": "See them on Cinema",
  "cinema.posterLink": "Open {title}",
  "cinema.directedBy": "Directed by {names}",
  "cinema.runtime": "{minutes} min",
  "cinema.muteCta": "Hide new films from my feed",
  "cinema.unmuteCta": "Show new films in my feed",
  "cinema.mutedToast":
    "New films from Cinema are off your feed. Cinema, search and shared links keep working.",
  "cinema.unmutedToast": "New films from Cinema are back in your feed.",
  "mute.kind.cinema": "Cinema",
};
