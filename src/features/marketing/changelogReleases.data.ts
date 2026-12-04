/**
 * Per-day release notes: the curated highlight entry ids for each shipping day,
 * keyed by the entry date label, newest first. Up to three ids a member would
 * care about most; a day with three entries or fewer lists none, the page shows
 * them all anyway. The one-line headline for the day lives in the catalogs as
 * `changelog:changelog.releases.<yyyy-mm-dd>.headline`. Versions are computed,
 * see `assignVersions` in changelogReleases.ts.
 *
 * `pushes` counts the commits pushed on that day; leaving it out means 1.
 * Raise it by one on every new push of the day: a day with a feature bumps
 * the minor once and each further push bumps the patch, any other day bumps
 * the patch once per push.
 */
export const CHANGELOG_RELEASE_NOTES: Record<
  string,
  { highlights: string[]; pushes?: number }
> = {
  "4 Dec 2026": { highlights: [], pushes: 3 },
  "3 Dec 2026": {
    highlights: [
      "event-hosts-see-real-counts",
      "homepage-faces-load-every-time",
      "removed-events-stay-hidden",
    ],
    pushes: 5,
  },
  "2 Dec 2026": {
    highlights: [
      "cinema-across-queerpulse",
      "blocks-hold-everywhere",
      "standalone-personas-stay-private",
    ],
    pushes: 21,
  },
  "1 Dec 2026": { highlights: [], pushes: 2 },
  "30 Nov 2026": {
    highlights: [
      "book-clubs-own-home",
      "external-rsvp-links",
      "chat-event-link-cards",
    ],
    pushes: 17,
  },
  "29 Nov 2026": {
    highlights: [
      "instagram-story-studio",
      "instagram-story-events",
      "watch-the-app-install",
    ],
    pushes: 2,
  },
  "24 Nov 2026": {
    highlights: [
      "pulse-live-tv-pairing",
      "quiz-win-badges",
      "pulse-live-practice-and-teams",
    ],
  },
  "23 Nov 2026": {
    highlights: [
      "community-badges",
      "quick-exit-everywhere",
      "hide-profile-from-them",
    ],
    pushes: 2,
  },
  "20 Nov 2026": {
    highlights: ["cultural-production", "quick-start-community"],
    pushes: 4,
  },
  "14 Nov 2026": { highlights: [], pushes: 2 },
  "9 Nov 2026": {
    highlights: [
      "vj-live-connections",
      "vj-simple-renderer",
      "vj-remote-descriptions",
    ],
    pushes: 2,
  },
  "8 Nov 2026": { highlights: [] },
  "7 Nov 2026": {
    highlights: [
      "vj-operator-role",
      "failed-actions-say-why",
      "unpublish-pieces-from-the-desk",
    ],
    pushes: 3,
  },
  "5 Nov 2026": {
    highlights: ["persona-directory-credits", "persona-wall-curation"],
    pushes: 6,
  },
  "4 Nov 2026": {
    highlights: [
      "host-event-choice-modal",
      "community-filters-show-counts",
      "studio-always-dark",
    ],
  },
  "2 Nov 2026": {
    highlights: [
      "gigs-editor-redo",
      "directory-partners",
      "chat-photos-swipe-smoothly",
    ],
    pushes: 5,
  },
  "1 Nov 2026": { highlights: [] },
  "30 Oct 2026": { highlights: [], pushes: 2 },
  "29 Oct 2026": {
    highlights: [
      "music-manager-producer",
      "studio-artist-spotlight",
      "studio-buy-music",
    ],
    pushes: 12,
  },
  "28 Oct 2026": {
    highlights: [
      "studio-landing-v2",
      "studio-daylight-light-mode",
      "studio-like-albums",
    ],
    pushes: 3,
  },
  "27 Oct 2026": {
    highlights: [
      "studio-now-playing-panel",
      "studio-your-listening",
      "audience-landing-pages",
    ],
    pushes: 7,
  },
  "26 Oct 2026": {
    highlights: [
      "bulk-refresh-and-revoke-invites",
      "studio-resume-where-you-left-off",
      "studio-landing-page",
    ],
    pushes: 3,
  },
  "21 Oct 2026": {
    highlights: [
      "rsvp-connection-invites",
      "studio-open-call-story",
      "studio-genre-mood-tiles",
    ],
    pushes: 2,
  },
  "20 Oct 2026": {
    highlights: [
      "architect-personas",
      "feed-upcoming-calendar-tiles",
      "studio-play-without-gaps",
    ],
    pushes: 2,
  },
  "19 Oct 2026": {
    highlights: [
      "tattoo-artist-pages",
      "studio-rich-cards",
      "studio-safety-moderation",
    ],
  },
  "14 Oct 2026": {
    highlights: [
      "studio-artist-kinds",
      "studio-listening",
      "studio-v3-artist-tools",
    ],
    pushes: 5,
  },
  "13 Oct 2026": {
    highlights: ["studio-v2", "marketing-flyers", "search-first-work-picker"],
    pushes: 7,
  },
  "12 Oct 2026": {
    highlights: [
      "guest-communities-on-gatherings",
      "studio-v1",
      "listing-attributes",
    ],
  },
  "8 Oct 2026": {
    pushes: 5,
    highlights: [
      "no-fixed-premises-listings",
      "checkin-guest-details",
      "wider-gathering-editor",
    ],
  },
  "7 Oct 2026": {
    pushes: 2,
    highlights: [
      "online-listings-own-fields",
      "checkin-tab",
      "manage-field-editors",
    ],
  },
  "6 Oct 2026": {
    // 70 entries, so three highlights, features first: Funding &
    // Grants leads as the largest build, then real gatherings for visitors,
    // then a language that follows you. Fourth push of the day.
    pushes: 4,
    highlights: [
      "funding-grants-forum",
      "homepage-shows-real-gatherings",
      "language-follows-you",
    ],
  },
  "5 Oct 2026": {
    // More than seven entries this day, so three highlights, features first:
    // the Platform log of every staff action leads as the largest build, then
    // the Staff & roles page staff can act on, then approvals that record who
    // decided and why. The headline also names chats staying read, the
    // change most members will notice, and the new BIPOC-run tag.
    highlights: [
      "admin-platform-log",
      "staff-page-manage-in-place",
      "approvals-record-who-and-why",
    ],
  },
  "2 Oct 2026": {
    // Nineteen entries this day, so three highlights. The Online tab and the
    // who-runs-it tags change the directory every member uses; podcast feed
    // import is the largest new tool for creators.
    // The who-runs-it tags, podcast import and the new persona kinds went
    // live late on 30 Sep, after that day's notes (v1.52.1) were written.
    // They are listed here so 30 Sep keeps the version it shipped under
    // instead of being renumbered after the fact.
    highlights: [
      "directory-online-tab",
      "who-owns-and-runs-it-tags",
      "podcast-feed-import",
    ],
  },
  "30 Sep 2026": {
    // More than seven entries this day, so three highlights: the sign-in
    // redesign first, since every member sees it, then the export coverage,
    // then the review step every host now passes before publishing.
    highlights: [
      "sign-in-welcome-home",
      "export-covers-nearly-everything",
      "gathering-review-step",
    ],
  },
  "29 Sep 2026": {
    // Well over seven entries this day, so three highlights; features first,
    // the editor desk redesign leads as the largest build of the day, and
    // takedown notices with appeals outrank group history from join as a
    // trust and safety feature.
    highlights: [
      "editor-desk-redesign",
      "blip-and-tea-sticker-packs",
      "takedown-notices-and-appeals",
    ],
  },
  "28 Sep 2026": {
    // More than seven entries this day, so three highlights; features first.
    highlights: ["go-together", "queerpulse-ambassadors", "quest-personas"],
  },
  "25 Sep 2026": {
    // Thirty-one entries this day, so three highlights; the features come first.
    highlights: [
      "forum-four-new-categories",
      "listing-change-history",
      "chat-app-links-stay-in-app",
    ],
  },
  "24 Sep 2026": {
    // Eleven entries this day, so three highlights; the feature comes first.
    highlights: [
      "therapist-persona-profile",
      "persona-part-of-real-links",
      "smooth-directory-map-expand",
    ],
  },
  "23 Sep 2026": {
    // Twenty entries this day, so the rule in the file header asks for
    // curated highlights; the feature comes first.
    highlights: [
      "space-requests",
      "directory-map-full-screen",
      "share-to-chat-shows-a-preview",
    ],
  },
  "22 Sep 2026": {
    // Five entries this day, so the rule in the file header asks for
    // curated highlights; the two features come first.
    highlights: ["reply-as-your-business", "community-spaces"],
  },
  "20 Sep 2026": {
    // Six entries this day, so the rule in the file header asks for two
    // curated highlights; both features come first.
    highlights: ["admin-authored-listings", "stickers-in-messages"],
  },
  "18 Sep 2026": {
    highlights: [
      "chat-camera-in-one-screen",
      "back-from-a-chat-returns-to-your-chats",
    ],
  },
  "16 Sep 2026": {
    highlights: [
      "choose-who-can-add-you-to-a-group",
      "end-a-group-or-hand-it-to-someone-else",
      "block-and-report-now-reach-into-groups",
    ],
  },
  "15 Sep 2026": {
    highlights: [
      "scroll-back-through-a-whole-conversation",
      "choose-what-your-chats-reveal",
      "send-several-photos-and-files-at-once",
    ],
  },
  "14 Sep 2026": {
    highlights: [
      "chat-photo-viewer",
      "closed-communities-stay-closed",
      "board-posts-that-breathe",
    ],
  },
  "12 Sep 2026": {
    highlights: [
      "your-now-card-shows-what-your-openness-does",
      "people-close-by-cards-say-why",
    ],
  },
  "11 Sep 2026": {
    highlights: [
      "create-a-gathering-in-five-short-chapters",
      "guide-editor-workspace",
      "the-bell-opens-your-recent-notifications",
    ],
  },
  "10 Sep 2026": {
    // One entry this day, so the page shows it in full and needs no
    // curated highlights (see the rule in the file header).
    highlights: [],
  },
  "9 Sep 2026": {
    highlights: [
      "run-your-gathering-from-its-own-page",
      "delete-a-piece-from-the-desk",
      "the-changelog-reads-as-releases",
    ],
  },
  "8 Sep 2026": {
    highlights: [
      "link-people-and-places-from-your-bio",
      "a-library-of-shared-values-to-choose-from",
      "switch-language-from-your-account-menu",
    ],
  },
  "6 Sep 2026": {
    highlights: [
      "send-a-document-in-a-message",
      "online-gatherings-now-have-a-join-link",
      "reporting-without-an-account",
    ],
  },
  "3 Sep 2026": {
    highlights: [
      "the-installed-app-now-opens-on-a-heartbeat",
      "the-installed-app-now-opens-on-your-feed",
      "a-community-page-now-fits-a-phone-screen",
    ],
  },
  "1 Sep 2026": {
    highlights: [
      "what-you-submit-now-reaches-a-person",
      "browse-the-professional-directory-by-profession",
      "the-app-follows-your-browsers-text-size",
    ],
  },
  "31 Aug 2026": {
    highlights: [
      "one-place-for-everything-you-have-sent",
      "message-a-business-without-leaving",
      "losing-your-google-account-is-no-longer-final",
    ],
  },
  "30 Aug 2026": { highlights: [] },
  "29 Aug 2026": {
    highlights: [
      "pages-open-the-moment-you-click-them",
      "member-filters-show-how-many-people-are-behind-each-one",
      "the-nomination-form-becomes-a-form",
    ],
  },
  "28 Aug 2026": {
    highlights: [
      "the-communities-filters-fold-away",
      "your-sort-and-your-location-both-count",
      "pages-that-get-to-the-point",
    ],
  },
  "27 Aug 2026": { highlights: [] },
  "26 Aug 2026": {
    highlights: [
      "the-housing-board-is-open",
      "members-can-put-something-to-a-vote",
      "hosts-run-their-own-door",
    ],
  },
  "25 Aug 2026": {
    highlights: [
      "listing-pages-rebuild",
      "say-what-you-do-on-your-profile",
      "magazine-issues-run-the-desk",
    ],
  },
  "24 Aug 2026": {
    highlights: ["community-card-live-preview", "card-co-owner-role"],
  },
  "23 Aug 2026": {
    highlights: [
      "community-co-owners",
      "community-announcements",
      "community-notification-levels",
    ],
  },
  "22 Aug 2026": {
    highlights: [
      "membership-cards",
      "card-designer",
      "printed-membership-cards",
    ],
  },
  "21 Aug 2026": {
    highlights: [
      "push-preview-privacy",
      "community-tags-discovery",
      "account-menu-install-app",
    ],
  },
  "20 Aug 2026": {
    highlights: [
      "messages-message-requests",
      "myevents-calendar-feed-subscribe",
      "governance-proposals-voting",
    ],
  },
  "19 Aug 2026": { highlights: [] },
  "18 Aug 2026": {
    highlights: [
      "profile-who-sees-what-controls",
      "directory-ownership-claims",
      "add-to-calendar-modal",
    ],
  },
  "14 Aug 2026": { highlights: ["recognition-xp", "reframe-your-photos"] },
  "13 Aug 2026": {
    highlights: [
      "housing-listing-discovery",
      "verification-request-review",
      "getting-started-checklist",
    ],
  },
  "12 Aug 2026": {
    highlights: [
      "vetted-housing-groups",
      "flatmate-explainable-matching",
      "messaging-safety-block-report-pii",
    ],
  },
  "11 Aug 2026": {
    highlights: [
      "poet-rich-poems",
      "persona-photo-gallery",
      "profile-your-network",
    ],
  },
  "10 Aug 2026": {
    highlights: [
      "persona-pages-redesigned",
      "magazine-article-editor",
      "my-uploads",
    ],
  },
  "9 Aug 2026": {
    highlights: ["vouch-for-a-safe-space", "invite-only-community-tier"],
  },
  "5 Aug 2026": {
    highlights: [
      "collections-are-here",
      "follow-topics-you-care-about",
      "your-mentions-in-one-place",
    ],
  },
  "4 Aug 2026": {
    highlights: [
      "community-activity-in-your-feed",
      "forum-upvotes-tags-search",
      "instagram-style-mobile-profile",
    ],
  },
  "3 Aug 2026": {
    highlights: [
      "platform-wide-search",
      "real-notification-settings",
      "save-events-communities",
    ],
  },
  "31 Jul 2026": {
    highlights: ["directory-detail-polish", "review-author-avatars"],
  },
  "30 Jul 2026": {
    highlights: [
      "global-search",
      "safe-spaces-in-directory",
      "cinema-live-streaming",
    ],
  },
  "29 Jul 2026": {
    highlights: ["group-chats", "message-search", "events-hub"],
  },
  "28 Jul 2026": { highlights: ["event-photos", "push-notifications"] },
  "25 Jul 2026": { highlights: [] },
  "23 Jul 2026": { highlights: [] },
  "22 Jul 2026": { highlights: [] },
  "21 Jul 2026": { highlights: [] },
  "20 Jul 2026": { highlights: [] },
  "19 Jul 2026": { highlights: [] },
  "18 Jul 2026": { highlights: [] },
  "17 Jul 2026": { highlights: [] },
  "16 Jul 2026": { highlights: [] },
  "15 Jul 2026": { highlights: [] },
  "6 Jul 2026": { highlights: [] },
  "5 Jul 2026": { highlights: [] },
  "3 Jul 2026": { highlights: [] },
  "1 Jul 2026": { highlights: [] },
  "30 Jun 2026": { highlights: [] },
  "29 Jun 2026": { highlights: [] },
  "28 Jun 2026": { highlights: [] },
  "20 Jun 2026": { highlights: [] },
  "10 Jun 2026": { highlights: [] },
};
