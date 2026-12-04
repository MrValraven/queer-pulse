import { routes } from "../../app/routeMap";

/** Dev-history category — drives the badge colour and the filter chips. */
export type ChangelogCategory =
  "feature" | "improvement" | "infrastructure" | "fix";

export interface ChangelogEntryTag {
  /** Catalog key for the "See X →" label. */
  labelKey: string;
  /** Destination route (from `routes`). Left out for a staff tool, whose tag
   *  renders as a plain label: the changelog is public, and a visitor
   *  following a link into `/admin` or the magazine desk meets a sign-in or
   *  403 wall. `ChangelogEntryRow` also drops the link for any staff-gated
   *  route, so a future entry pointing at one still renders as a label. */
  to?: string;
}

export interface ChangelogEntry {
  /** Stable slug; also the i18n sub-namespace for this entry. */
  id: string;
  category: ChangelogCategory;
  /** Date label in English short form (e.g. "28 Jul 2026"). The release
   *  header parses it through its slug and formats it per locale. */
  date: string;
  /** Catalog key: `<namespace>:changelog.entries.<id>.title`, where the
   *  namespace comes from the date (see {@link isArchivedDate}). Attached by
   *  `CHANGELOG_DATA`. */
  titleKey: string;
  /** Catalog key: `<namespace>:changelog.entries.<id>.body`. One short line. */
  bodyKey: string;
  /** Optional deep link chip. */
  tag?: ChangelogEntryTag;
}

export interface ChangelogYear {
  year: string;
  entries: ChangelogEntry[];
}

/** An entry as written in {@link CHANGELOG_SOURCE}: its catalog keys are
 *  attached afterwards, from its date. */
type ChangelogEntrySource = Omit<ChangelogEntry, "titleKey" | "bodyKey">;

/** Filter chips shown above the timeline. */
export const FILTERS: { id: ChangelogCategory | "all"; labelKey: string }[] = [
  { id: "all", labelKey: "changelog:changelog.filter.all" },
  { id: "feature", labelKey: "changelog:changelog.filter.feature" },
  { id: "improvement", labelKey: "changelog:changelog.filter.improvement" },
  {
    id: "infrastructure",
    labelKey: "changelog:changelog.filter.infrastructure",
  },
  { id: "fix", labelKey: "changelog:changelog.filter.fix" },
];

const MONTH_NUMBERS: Record<string, number> = {
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12,
};

/**
 * True for an entry dated before 1 Oct 2026. Those entries are frozen history
 * and keep their copy in the `changelogArchive` catalog namespace; every later
 * entry, and every new one added at the top, uses `changelog`. A date label
 * that does not parse counts as recent.
 */
function isArchivedDate(date: string): boolean {
  const match = /^\d{1,2} (\w{3}) (\d{4})$/.exec(date);
  const month = MONTH_NUMBERS[match?.[1] ?? ""];
  const year = Number(match?.[2]);
  if (month === undefined || !Number.isInteger(year)) return false;
  return year < 2026 || (year === 2026 && month < 10);
}

/** Attach the title/body keys to an entry, in the namespace its date picks.
 *  An entry with its own tag label writes that key out in full, in the same
 *  namespace (`changelogArchive:` before 1 Oct 2026, `changelog:` after). */
function withEntryKeys(entry: ChangelogEntrySource): ChangelogEntry {
  const namespace = isArchivedDate(entry.date)
    ? "changelogArchive"
    : "changelog";
  return {
    ...entry,
    titleKey: `${namespace}:changelog.entries.${entry.id}.title`,
    bodyKey: `${namespace}:changelog.entries.${entry.id}.body`,
  };
}

/**
 * Real development milestones, newest-first, curated from the project's commit
 * history plus the most recent (uncommitted) major pushes. All history is 2026,
 * so there is a single year block. Write an entry as `id`, `category`, `date`
 * and an optional `tag`; `CHANGELOG_DATA` at the bottom of this file attaches
 * the catalog keys.
 */
const CHANGELOG_SOURCE: { year: string; entries: ChangelogEntrySource[] }[] = [
  {
    year: "2026",
    entries: [
      {
        id: "community-states-answer-the-same",
        category: "fix",
        date: "4 Dec 2026",
      },
      {
        id: "staff-only-community-actions-say-why",
        category: "fix",
        date: "4 Dec 2026",
      },
      {
        id: "waitlists-follow-spaces",
        category: "fix",
        date: "4 Dec 2026",
      },
      {
        id: "space-events-stay-inside",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "removed-events-stay-hidden",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "persona-film-cards-steadier-vj",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "small-fixes-events-quizzes-pushes",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "event-hosts-see-real-counts",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "featured-member-pronouns",
        category: "improvement",
        date: "3 Dec 2026",
      },
      {
        id: "homepage-faces-load-every-time",
        category: "fix",
        date: "3 Dec 2026",
      },
      {
        id: "member-photos-members-only",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "place-photos-hold-on-first-load",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "loading-screen-shows-the-new-logo",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "event-stories-cleaner-layout",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "marketing-messages-library",
        category: "feature",
        date: "2 Dec 2026",
      },
      {
        id: "event-reminders-show-the-event-photo",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "message-links-say-why-a-chat-wont-open",
        category: "fix",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "mailbox-team-exits-say-why",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "held-threads-tell-their-author",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "community-mentions-follow-the-community-page",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "scheduled-threads-wait-while-archived",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "message-edits-say-why-they-failed",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "who-reacted-removes-only-where-you-can-react",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "mentions-name-only-what-you-can-open",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "group-chats-say-why-an-action-failed",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "older-photos-keep-uploader-private",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "sign-in-shows-the-constellation",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "sign-in-loader-ends-with-a-check",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "tidier-homepage-on-phones",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "upright-type-everywhere",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "landing-add-panel-roomier",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "landing-rail-drag-stays-in-the-list",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "safe-spaces-move-to-the-directory",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "anonymous-post-photos-stay-unlinked",
        category: "fix",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "pin-errors-say-why",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "space-staff-see-gated-feed",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "mentions-keep-closed-threads-private",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "one-clear-button-on-faces",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "closed-community-threads-stay-off-feed",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "archived-threads-stay-as-they-are",
        category: "fix",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "profile-photo-change-keeps-reused-ones",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "more-group-messages-say-why",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "volunteer-decisions-save-cleanly",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "cinema-back-to-queerpulse",
        category: "fix",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "cinema-film-file-checked-on-pick",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "cinema-submit-needs-film-persona",
        category: "improvement",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "reused-photos-stay-put",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "archived-communities-close-threads",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "mutual-counts-respect-privacy",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "group-errors-name-the-reason",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "late-go-together-invites-say-so",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "moved-listings-link-ahead",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "team-answers-reach-you",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "cohost-invites-wait",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "private-community-photos-stay-private",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "hidden-members-leave-counts",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "sign-in-stays-signed-in",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "blocks-hold-everywhere",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "standalone-personas-stay-private",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "volunteer-teams-ask-first",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "sign-out-signs-you-out",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "removed-photos-stop-loading",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "staff-cant-review-themselves",
        category: "fix",
        date: "2 Dec 2026",
      },
      {
        id: "patched-crash-libraries",
        category: "infrastructure",
        date: "2 Dec 2026",
      },
      {
        id: "pick-a-time-beside-the-calendar",
        category: "fix",
        date: "2 Dec 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "persona-editorial-index",
        category: "improvement",
        date: "2 Dec 2026",
      },
      {
        id: "cinema-across-queerpulse",
        category: "feature",
        date: "2 Dec 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "landing-preview-editor",
        category: "improvement",
        date: "1 Dec 2026",
      },
      {
        id: "smaller-app-download",
        category: "improvement",
        date: "1 Dec 2026",
      },
      {
        id: "communities-page-polish",
        category: "improvement",
        date: "1 Dec 2026",
      },
      {
        id: "audience-pages-straightened",
        category: "improvement",
        date: "1 Dec 2026",
      },
      {
        id: "landing-preview-device-sizes",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "homepage-faces-mosaic",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "homepage-manifesto-statement",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "homepage-vouch-tree-hero",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "businesses-page-polish",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "code-forms-back-and-smooth-errors",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "cinema-credits-film-personas",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "filter-chips-with-results-first",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "cinema-instagram-posts",
        category: "feature",
        date: "30 Nov 2026",
      },
      {
        id: "cinema-reads-well-everywhere",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "cinema-open-call-story",
        category: "feature",
        date: "30 Nov 2026",
      },
      {
        id: "feed-posts-in-plain-type",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "ask-to-join",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "cinema-for-invited-members",
        category: "feature",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cinema",
          to: routes.cinema,
        },
      },
      {
        id: "member-photo-reposition",
        category: "feature",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "studio-readable-links",
        category: "improvement",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "poem-reader-contents",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "external-rsvp-links",
        category: "feature",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "event-links-follow-renames",
        category: "improvement",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "own-profile-preview-inert",
        category: "fix",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "studio-persona-owner-names",
        category: "fix",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "chat-event-link-cards",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-back-keeps-conversation",
        category: "fix",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "sign-in-loader-vouch-tree",
        category: "improvement",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "community-discussion-tidier",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "members-tab-cards-fit-any-screen",
        category: "improvement",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "studio-share-submenu",
        category: "improvement",
        date: "30 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "dialog-close-easier-to-tap",
        category: "improvement",
        date: "30 Nov 2026",
      },
      {
        id: "book-clubs-own-home",
        category: "feature",
        date: "30 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.bookClubs",
          to: routes.bookClubs,
        },
      },
      {
        id: "instagram-story-studio",
        category: "feature",
        date: "29 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "instagram-story-events",
        category: "feature",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "admin-members-sort",
        category: "improvement",
        date: "29 Nov 2026",
      },
      {
        id: "notifications-celebrate-good-news",
        category: "improvement",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "page-endings-for-members",
        category: "fix",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.readingGroups",
          to: routes.readingGroups,
        },
      },
      {
        id: "community-reply-threads",
        category: "improvement",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "sign-in-constellation-loader",
        category: "improvement",
        date: "29 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "communities-header-spotlight",
        category: "improvement",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "feed-newest-joined-week-first",
        category: "fix",
        date: "29 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "communities-on-one-page",
        category: "improvement",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "feed-cards-fit-phones-and-tablets",
        category: "improvement",
        date: "29 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "events-page-on-phones",
        category: "improvement",
        date: "29 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "watch-the-app-install",
        category: "feature",
        date: "29 Nov 2026",
      },
      {
        id: "quiz-win-badges",
        category: "feature",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-tv-pairing",
        category: "feature",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-studio-tools",
        category: "feature",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-practice-and-teams",
        category: "feature",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-giving-link",
        category: "feature",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-steadier-nights",
        category: "improvement",
        date: "24 Nov 2026",
      },
      {
        id: "pulse-live-join-from-link",
        category: "improvement",
        date: "24 Nov 2026",
      },
      {
        id: "community-insights-load-again",
        category: "fix",
        date: "24 Nov 2026",
      },
      {
        id: "iphone-install-screenshots",
        category: "improvement",
        date: "24 Nov 2026",
      },
      {
        id: "back-keeps-your-place",
        category: "fix",
        date: "24 Nov 2026",
      },
      {
        id: "listing-page-skeleton",
        category: "improvement",
        date: "24 Nov 2026",
      },
      {
        id: "vj-default-cut",
        category: "improvement",
        date: "23 Nov 2026",
      },
      {
        id: "community-composer-formatting",
        category: "improvement",
        date: "23 Nov 2026",
      },
      {
        id: "quicker-app-install",
        category: "improvement",
        date: "23 Nov 2026",
      },
      {
        id: "community-badges",
        category: "feature",
        date: "23 Nov 2026",
      },
      {
        id: "quick-exit-everywhere",
        category: "feature",
        date: "23 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.safety },
      },
      {
        id: "community-ownership-offers",
        category: "feature",
        date: "23 Nov 2026",
      },
      {
        id: "invite-request-email-code",
        category: "improvement",
        date: "23 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "private-members-stay-private",
        category: "improvement",
        date: "23 Nov 2026",
      },
      {
        id: "hide-profile-from-them",
        category: "feature",
        date: "23 Nov 2026",
      },
      {
        id: "security-privacy-hardening",
        category: "fix",
        date: "23 Nov 2026",
      },
      {
        id: "cultural-production-task-list",
        category: "improvement",
        date: "22 Nov 2026",
      },
      {
        id: "quick-start-community",
        category: "feature",
        date: "20 Nov 2026",
      },
      {
        id: "cultural-production",
        category: "feature",
        date: "20 Nov 2026",
      },
      {
        id: "vj-custom-speed",
        category: "feature",
        date: "20 Nov 2026",
      },
      {
        id: "vj-fallback-transitions-cut",
        category: "improvement",
        date: "20 Nov 2026",
      },
      {
        id: "admin-console-redesign",
        category: "improvement",
        date: "16 Nov 2026",
      },
      {
        id: "staff-leads-assignees",
        category: "feature",
        date: "16 Nov 2026",
      },
      {
        id: "listing-draft-continue",
        category: "improvement",
        date: "16 Nov 2026",
      },
      {
        id: "leads-list-and-add-lead-tidied",
        category: "improvement",
        date: "14 Nov 2026",
      },
      {
        id: "lead-page-opens-to-read",
        category: "improvement",
        date: "14 Nov 2026",
      },
      {
        id: "lead-stage-moves-undo-cleanly",
        category: "improvement",
        date: "14 Nov 2026",
      },
      {
        id: "vj-sequences",
        category: "feature",
        date: "13 Nov 2026",
      },
      {
        id: "vj-simple-renderer",
        category: "feature",
        date: "9 Nov 2026",
      },
      {
        id: "partner-cards-redesign",
        category: "improvement",
        date: "9 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "bulk-actions-skip-unchanged-listings",
        category: "fix",
        date: "9 Nov 2026",
      },
      {
        id: "vj-remote-descriptions",
        category: "feature",
        date: "9 Nov 2026",
      },
      {
        id: "vj-live-connections",
        category: "feature",
        date: "9 Nov 2026",
      },
      {
        id: "vj-ping-pong-no-flash",
        category: "fix",
        date: "9 Nov 2026",
      },
      {
        id: "vj-smooth-fades-and-pack-switch",
        category: "fix",
        date: "9 Nov 2026",
      },
      {
        id: "rsvp-notice-names-event",
        category: "fix",
        date: "8 Nov 2026",
      },
      {
        id: "more-sheet-professional-card",
        category: "improvement",
        date: "8 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "notifications-content-first-on-desktop",
        category: "improvement",
        date: "8 Nov 2026",
      },
      {
        id: "persona-photo-on-every-layout",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "notifications-page-on-phones",
        category: "improvement",
        date: "7 Nov 2026",
      },
      {
        id: "vj-operator-role",
        category: "feature",
        date: "7 Nov 2026",
      },
      {
        id: "official-replies-reach-team-mailbox",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "studio-payment-methods-save",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "studio-purchase-notices",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "invite-pickers-keep-unticked-picks",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "failed-actions-say-why",
        category: "improvement",
        date: "7 Nov 2026",
      },
      {
        id: "vj-gifs-load-on-projector",
        category: "fix",
        date: "7 Nov 2026",
      },
      {
        id: "vj-clip-load-reasons",
        category: "improvement",
        date: "7 Nov 2026",
      },
      {
        id: "unpublish-pieces-from-the-desk",
        category: "improvement",
        date: "7 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "vj-effects-engine",
        category: "feature",
        date: "6 Nov 2026",
      },
      {
        id: "vj-playable-remote",
        category: "feature",
        date: "6 Nov 2026",
      },
      {
        id: "vj-scenes-and-set-lists",
        category: "feature",
        date: "6 Nov 2026",
      },
      {
        id: "persona-type-change",
        category: "feature",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "admin-vj-screen-and-remote",
        category: "feature",
        date: "5 Nov 2026",
      },
      {
        id: "staff-leads-directory",
        category: "feature",
        date: "5 Nov 2026",
      },
      {
        id: "lyric-timing-keeps-page-scrolling",
        category: "fix",
        date: "5 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-track-rows-open-smoothly",
        category: "improvement",
        date: "5 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "business-event-public-address",
        category: "improvement",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.createGathering",
          to: routes.createGathering,
        },
      },
      {
        id: "event-producer-page-revamp",
        category: "feature",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "poet-page-revamp",
        category: "feature",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-professions-by-work-area",
        category: "improvement",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-wall-curation",
        category: "feature",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-following-grid",
        category: "improvement",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-directory-credits",
        category: "feature",
        date: "5 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "profile-theme-removed",
        category: "improvement",
        date: "5 Nov 2026",
      },
      {
        id: "footer-evenly-balanced",
        category: "improvement",
        date: "4 Nov 2026",
      },
      {
        id: "browse-pages-share-members-layout",
        category: "improvement",
        date: "4 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "housing-dark-badges-pt-counts",
        category: "fix",
        date: "4 Nov 2026",
      },
      {
        id: "directory-fits-phones",
        category: "improvement",
        date: "4 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "events-page-fits-phones",
        category: "improvement",
        date: "4 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "queue-health-at-a-glance",
        category: "improvement",
        date: "4 Nov 2026",
      },
      {
        id: "safe-space-card-stops-floating",
        category: "fix",
        date: "4 Nov 2026",
      },
      {
        id: "studio-always-dark",
        category: "improvement",
        date: "4 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "listing-bands-fit-phones",
        category: "fix",
        date: "4 Nov 2026",
      },
      {
        id: "audience-links-move-to-admin",
        category: "improvement",
        date: "4 Nov 2026",
      },
      {
        id: "welcome-email-send-count",
        category: "improvement",
        date: "4 Nov 2026",
      },
      {
        id: "community-filters-show-counts",
        category: "improvement",
        date: "4 Nov 2026",
      },
      {
        id: "directory-filters-show-counts",
        category: "improvement",
        date: "4 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "host-event-choice-modal",
        category: "feature",
        date: "4 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "team-rows-fit-a-phone",
        category: "fix",
        date: "3 Nov 2026",
      },
      {
        id: "add-a-month-of-events",
        category: "feature",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.host,
        },
      },
      {
        id: "listing-editor-tabs-under-top-bar",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "poster-persona-banners",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "directory-partners",
        category: "feature",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "past-events-sit-at-their-date",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "local-directory-filters-sidebar",
        category: "improvement",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "chat-composer-above-iphone-keyboard",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "read-ticks-on-every-message",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "photo-uploads-say-to-wait",
        category: "improvement",
        date: "2 Nov 2026",
      },
      {
        id: "admin-member-drawer-see-profile",
        category: "feature",
        date: "2 Nov 2026",
      },
      {
        id: "studio-playlist-save-waits-for-a-change",
        category: "fix",
        date: "2 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-top-listeners-on-by-default",
        category: "improvement",
        date: "2 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-new-album-opens-at-top",
        category: "fix",
        date: "2 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "more-menu-icon-grid",
        category: "improvement",
        date: "2 Nov 2026",
      },
      {
        id: "more-menu-clears-studio-player",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "persona-long-names-fit",
        category: "fix",
        date: "2 Nov 2026",
      },
      {
        id: "studio-long-titles-fit",
        category: "improvement",
        date: "2 Nov 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "chat-photos-swipe-smoothly",
        category: "improvement",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-reaches-screen-edge",
        category: "fix",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "gigs-editor-redo",
        category: "feature",
        date: "2 Nov 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "musician-page-name-higher",
        category: "improvement",
        date: "2 Nov 2026",
      },
      {
        id: "persona-studio-music-chapters",
        category: "improvement",
        date: "1 Nov 2026",
      },
      {
        id: "business-team-members",
        category: "feature",
        date: "30 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "compact-voucher-roster",
        category: "improvement",
        date: "30 Oct 2026",
      },
      {
        id: "studio-tiled-layout",
        category: "improvement",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-your-profile",
        category: "feature",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "send-welcome-email-from-approvals",
        category: "feature",
        date: "29 Oct 2026",
      },
      {
        id: "listing-menu-subsections",
        category: "feature",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-menu-peek",
        category: "improvement",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-view-as-visitor",
        category: "feature",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-photo-reposition",
        category: "feature",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-public-questions-removed",
        category: "improvement",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "calendar-location-is-the-street-address",
        category: "fix",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "listing-whats-here-rows",
        category: "improvement",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "admin-listing-full-editor",
        category: "improvement",
        date: "29 Oct 2026",
      },
      {
        id: "studio-gapless-badge",
        category: "improvement",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-artist-spotlight",
        category: "feature",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-shelves-console",
        category: "improvement",
        date: "29 Oct 2026",
      },
      {
        id: "music-manager-producer",
        category: "feature",
        date: "29 Oct 2026",
      },
      {
        id: "notifications-show-their-text",
        category: "fix",
        date: "29 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "now-playing-no-side-scroll",
        category: "fix",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "bandcamp-artist-links",
        category: "fix",
        date: "29 Oct 2026",
      },
      {
        id: "menu-currency",
        category: "feature",
        date: "29 Oct 2026",
      },
      {
        id: "studio-buy-music",
        category: "feature",
        date: "29 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-landing-v2",
        category: "feature",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-several-genres",
        category: "feature",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-daylight-light-mode",
        category: "feature",
        date: "28 Oct 2026",
      },
      {
        id: "large-photos-upload",
        category: "improvement",
        date: "28 Oct 2026",
      },
      {
        id: "library-folders-open-smoothly",
        category: "fix",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-liked-genre-filter",
        category: "feature",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-welcome-once-per-account",
        category: "fix",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-sidebar-covers",
        category: "improvement",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-menus-stay-below-header",
        category: "fix",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-folded-sidebar",
        category: "improvement",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "toasts-paper-slip",
        category: "improvement",
        date: "28 Oct 2026",
      },
      {
        id: "studio-hero-fits-now-playing",
        category: "fix",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-like-albums",
        category: "improvement",
        date: "28 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "badge-drawer-layout",
        category: "fix",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.badges", to: routes.badges },
      },
      {
        id: "persona-open-studio-page",
        category: "improvement",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-view-as-visitor",
        category: "improvement",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-link-previews",
        category: "improvement",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "staff-pdf-page-tool",
        category: "feature",
        date: "27 Oct 2026",
      },
      {
        id: "studio-now-playing-panel",
        category: "feature",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-your-listening",
        category: "feature",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "audience-landing-pages",
        category: "feature",
        date: "27 Oct 2026",
      },
      {
        id: "studio-dashboard-extras",
        category: "feature",
        date: "27 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-landing-page",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "feature-usage-reach-over-time",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "event-map-pins-your-address",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "member-growth-range-and-hover",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "finance-ledger-breakdown-bar",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "landing-visitor-preview-links",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "spending-total-from-lines",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "studio-leftovers-sweep",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "profile-hosted-events",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "choose-your-studio-page-header",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "more-ambassador-focus-areas",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "one-player-menu-at-a-time",
        category: "fix",
        date: "26 Oct 2026",
      },
      {
        id: "genesis-closes-after-use",
        category: "fix",
        date: "26 Oct 2026",
      },
      {
        id: "landing-page-visit-counts",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "sign-in-with-an-email-code",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "pause-member-invites",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "invite-quotas-search",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "hide-community-events",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "event-payment-details",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "studio-resume-fades-in",
        category: "improvement",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-player-go-to-track",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "bulk-refresh-and-revoke-invites",
        category: "feature",
        date: "26 Oct 2026",
      },
      {
        id: "coverless-personas-skip-the-banner",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "profile-activity-timeline",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "studio-track-byline-links",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "studio-sliders-easier-to-grab",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "member-growth-shows-real-total",
        category: "fix",
        date: "26 Oct 2026",
      },
      {
        id: "crisp-app-bar-on-iphone",
        category: "fix",
        date: "26 Oct 2026",
      },
      {
        id: "trust-network-ties-in-full-colour",
        category: "improvement",
        date: "26 Oct 2026",
      },
      {
        id: "studio-account-menu-clears-the-player",
        category: "fix",
        date: "26 Oct 2026",
      },
      {
        id: "studio-resume-where-you-left-off",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-playlist-folders",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-artist-banner-hero",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-select-many-tracks",
        category: "feature",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-menus-everywhere",
        category: "improvement",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-one-button-look",
        category: "improvement",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-calmer-now-playing",
        category: "improvement",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-single-key-shortcuts-switch",
        category: "improvement",
        date: "26 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "toasts-clear-the-notch",
        category: "fix",
        date: "21 Oct 2026",
      },
      {
        id: "rsvp-connection-invites",
        category: "feature",
        date: "21 Oct 2026",
      },
      {
        id: "trust-network-filters-redesigned",
        category: "improvement",
        date: "21 Oct 2026",
      },
      {
        id: "studio-genre-mood-tiles",
        category: "improvement",
        date: "21 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-rail-exit",
        category: "improvement",
        date: "21 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "cleaner-playlist-owner-view",
        category: "improvement",
        date: "21 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-open-call-story",
        category: "feature",
        date: "21 Oct 2026",
      },
      {
        id: "playlist-invite-refusal-reasons",
        category: "fix",
        date: "21 Oct 2026",
      },
      {
        id: "studio-seek-bar",
        category: "improvement",
        date: "21 Oct 2026",
      },
      {
        id: "rsvp-guest-stepper",
        category: "improvement",
        date: "20 Oct 2026",
      },
      {
        id: "team-portrait-cards",
        category: "improvement",
        date: "20 Oct 2026",
      },
      {
        id: "team-shows-persona-owner",
        category: "improvement",
        date: "20 Oct 2026",
      },
      {
        id: "studio-keeps-playing-when-locked",
        category: "fix",
        date: "20 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-headers-fit",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "studio-listening-sidebar",
        category: "improvement",
        date: "20 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-play-without-gaps",
        category: "feature",
        date: "20 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-creator-phone-layout",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "studio-waveform-shows-loud-songs",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "architect-personas",
        category: "feature",
        date: "20 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "feed-upcoming-calendar-tiles",
        category: "improvement",
        date: "20 Oct 2026",
      },
      {
        id: "feed-event-cards-show-date",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "events-hide-empty-highlights",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "nav-closes-on-page-change",
        category: "fix",
        date: "20 Oct 2026",
      },
      {
        id: "admin-creator-drafts",
        category: "feature",
        date: "19 Oct 2026",
      },
      {
        id: "drafts-saved-to-your-account",
        category: "improvement",
        date: "19 Oct 2026",
      },
      {
        id: "trust-network-rebuilt-for-admins",
        category: "feature",
        date: "19 Oct 2026",
      },
      {
        id: "tattoo-artist-pages",
        category: "feature",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "business-team",
        category: "feature",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "studio-wav-aiff-uploads",
        category: "feature",
        date: "19 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "community-giving",
        category: "feature",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "studio-rich-cards",
        category: "feature",
        date: "19 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "community-volunteering-tab",
        category: "feature",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "volunteer-closed-signups",
        category: "fix",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "studio-collaborative-playlists",
        category: "feature",
        date: "19 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "event-cover-posters",
        category: "improvement",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.host,
        },
      },
      {
        id: "mobile-profile-trust",
        category: "improvement",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "studio-safety-moderation",
        category: "feature",
        date: "19 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "event-description-limit",
        category: "improvement",
        date: "19 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.host,
        },
      },
      {
        id: "feed-connect-shows-pending",
        category: "fix",
        date: "19 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "studio-liked-songs",
        category: "feature",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-close-player",
        category: "improvement",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-smooth-waveform",
        category: "fix",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-queue-clears-nav",
        category: "fix",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-artist-kinds",
        category: "feature",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-listening",
        category: "feature",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-v3-artist-tools",
        category: "feature",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-discovery",
        category: "feature",
        date: "14 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-open-pages",
        category: "feature",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "see-everyone-going",
        category: "improvement",
        date: "13 Oct 2026",
      },
      {
        id: "pending-ownership-claims-count",
        category: "improvement",
        date: "13 Oct 2026",
      },
      {
        id: "balanced-headline-wraps",
        category: "fix",
        date: "13 Oct 2026",
      },
      {
        id: "host-guide-fits-phones",
        category: "improvement",
        date: "13 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.host,
        },
      },
      {
        id: "studio-phone-tabs",
        category: "feature",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "readable-placeholder-initials",
        category: "fix",
        date: "13 Oct 2026",
      },
      {
        id: "studio-light-mode-account-menu",
        category: "feature",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "forum-compose-fits-phones-unfollows-stick",
        category: "fix",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "studio-v2",
        category: "feature",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "studio-v2-fixes",
        category: "fix",
        date: "13 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "calendar-entries-carry-description-and-host",
        category: "improvement",
        date: "13 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "community-menu-local-places",
        category: "improvement",
        date: "13 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "marketing-flyers",
        category: "feature",
        date: "13 Oct 2026",
      },
      {
        id: "search-first-work-picker",
        category: "improvement",
        date: "13 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "taken-down-gatherings-off-venue-pages",
        category: "fix",
        date: "13 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "settings-save-bar-on-phones",
        category: "fix",
        date: "13 Oct 2026",
      },
      {
        id: "listing-attributes",
        category: "feature",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "guest-communities-on-gatherings",
        category: "feature",
        date: "12 Oct 2026",
      },
      {
        id: "studio-v1",
        category: "feature",
        date: "12 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "private-notes-on-invites",
        category: "feature",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.invite",
          to: routes.invite,
        },
      },
      {
        id: "admin-refresh-expired-invites",
        category: "feature",
        date: "12 Oct 2026",
      },
      {
        id: "anonymous-vouches-stay-anonymous-in-notifications",
        category: "fix",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.vouch",
          to: routes.members,
        },
      },
      {
        id: "share-my-plans-in-the-header",
        category: "improvement",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "update-card-waits-for-member-pages",
        category: "fix",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "calendar-entries-link-to-the-gathering",
        category: "improvement",
        date: "12 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "access-answers-lead-with-what-is-there",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "gathering-shows-community-avatar",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "listing-photo-buttons-easier-to-tap",
        category: "fix",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "suggested-people-reasons-line-up",
        category: "fix",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "tab-unread-count-clears",
        category: "fix",
        date: "8 Oct 2026",
      },
      {
        id: "listing-cover-photo",
        category: "feature",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "empty-now-card-leads-with-doors",
        category: "improvement",
        date: "8 Oct 2026",
      },
      {
        id: "forum-post-menu-opens-smoothly",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "social-profile-link-shows-destination",
        category: "improvement",
        date: "8 Oct 2026",
      },
      {
        id: "tidier-applicant-card",
        category: "improvement",
        date: "8 Oct 2026",
      },
      {
        id: "invite-social-profile",
        category: "feature",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "other-approval-note",
        category: "improvement",
        date: "8 Oct 2026",
      },
      {
        id: "copy-applicant-email",
        category: "improvement",
        date: "8 Oct 2026",
      },
      {
        id: "out-and-about-access-questions",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "edit-notified-count",
        category: "fix",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "no-fixed-premises-listings",
        category: "feature",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "wider-gathering-editor",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "date-fields-keep-your-hour",
        category: "fix",
        date: "8 Oct 2026",
      },
      {
        id: "more-gathering-themes",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "checkin-guest-details",
        category: "feature",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "listed-venue-address-open",
        category: "improvement",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "smoother-checkin-moves",
        category: "fix",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "smoother-focus-mode",
        category: "fix",
        date: "8 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "gathering-guest-preview",
        category: "feature",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "roomier-venue-editor",
        category: "improvement",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "tag-people-in-gathering-descriptions",
        category: "feature",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "bell-hide-keeps-notifications",
        category: "improvement",
        date: "7 Oct 2026",
      },
      {
        id: "share-plans-side-by-side",
        category: "improvement",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "forum-replies-read-as-one-conversation",
        category: "improvement",
        date: "7 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "gathering-where-map",
        category: "improvement",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "thread-mentions-read-as-names",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "online-listings-own-fields",
        category: "feature",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "film-instagram-post-cut",
        category: "feature",
        date: "7 Oct 2026",
      },
      {
        id: "feed-holds-still-while-loading",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "online-card-shows-its-website",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "logo-concepts-from-the-q",
        category: "infrastructure",
        date: "7 Oct 2026",
      },
      {
        id: "resize-keeps-your-place",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "checkin-tab",
        category: "feature",
        date: "7 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "manage-field-editors",
        category: "improvement",
        date: "7 Oct 2026",
      },
      {
        id: "film-preview-sound-at-once",
        category: "improvement",
        date: "7 Oct 2026",
      },
      {
        id: "film-full-screen-fills-the-window",
        category: "improvement",
        date: "7 Oct 2026",
      },
      {
        id: "smooth-tab-switching",
        category: "improvement",
        date: "7 Oct 2026",
      },
      {
        id: "venue-change-opens-search",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "manage-description-keeps-line-breaks",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "message-sound-plays-reliably",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "agenda-sections-spaced",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "event-menu-stays-anchored",
        category: "fix",
        date: "7 Oct 2026",
      },
      {
        id: "lineup-invites",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "lineup-editor-in-manage",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "date-pickers-take-keyboard-focus",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-share-menu",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "events-browse-poster-cards",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "hidden-going-counts-stay-hidden",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-cohosts-and-venue-stand-out",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "calendar-fits-every-month",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-description-keeps-line-breaks",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "my-events-ended-greyed-at-bottom",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-venue-fills-address",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-live-card-sits-straight",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "film-preview-full-screen",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "film-preview-closes-at-once",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "spending-lines-split-into-items",
        category: "feature",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "feed-gatherings-show-their-photo",
        category: "improvement",
        date: "6 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "feed-cards-keep-their-column",
        category: "fix",
        date: "6 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "finance-losses-in-red",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "co-author-credit-notice",
        category: "improvement",
        date: "6 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "unlinked-persona-fresh-start",
        category: "fix",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "matched-chats-keep-surnames-private",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "invite-link-use-limit",
        category: "feature",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "your-suggested-places",
        category: "feature",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "therapist-status-confirmed",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "housing-blocks-and-takedowns",
        category: "fix",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "desk-scheduling-clarity",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "more-in-portuguese",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "retry-when-loading-fails",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "sharper-staff-tools",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "chat-stays-with-the-newest-message",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "manifesto-links-open-in-place",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "unread-count-in-browser-tab",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "message-arrival-chime",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "new-members-grouped-by-week",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "dropdown-escape-keeps-dialog-open",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "connect-request-preview",
        category: "feature",
        date: "6 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.connections",
          to: routes.connections,
        },
      },
      {
        id: "new-member-cards-show-what-you-share",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "connect-request-note-when-answering",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "connect-dialog-centred-on-desktop",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "funding-grants-forum",
        category: "feature",
        date: "6 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "community-fundraisers",
        category: "feature",
        date: "6 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "online-listings-get-their-own-tags",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "governance-shows-entered-figures",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "sober-page-lists-what-exists",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "sexual-health-guide-in-portuguese",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "safety-messages-reach-team-first",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "data-requests-work-signed-out",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "volunteer-pages-in-portuguese",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "volunteer-teams-respect-blocks",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "roadmap-counts-the-board",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "newsletter-signup-removed",
        category: "infrastructure",
        date: "6 Oct 2026",
      },
      {
        id: "changemaker-stories-members-only",
        category: "infrastructure",
        date: "6 Oct 2026",
      },
      {
        id: "dates-follow-your-language",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "gathering-links-from-feed-open",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "message-rooms-in-housing-groups",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "homepage-shows-real-gatherings",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "call-off-accepted-viewing",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "housing-respects-blocks",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "group-join-shows-your-standing",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "expired-listings-come-back-right",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "safe-space-updates-read-right",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "language-follows-you",
        category: "feature",
        date: "6 Oct 2026",
      },
      {
        id: "search-speaks-your-language",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "lighter-app-install",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "sign-in-keeps-your-link",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "decided-requests-show-what-they-sent",
        category: "improvement",
        date: "6 Oct 2026",
      },
      {
        id: "iphone-push-keeps-arriving",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "lists-survive-failed-page",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "errors-follow-your-language",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "update-always-finishes",
        category: "fix",
        date: "6 Oct 2026",
      },
      {
        id: "directory-cards-one-line",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "bigger-new-member-photos",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "admin-platform-log",
        category: "feature",
        date: "5 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.entries.admin-platform-log.tag",
        },
      },
      {
        id: "back-arrow-after-the-more-menu",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "saying-hello-no-longer-zooms-iphone",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "dropdowns-reach-every-option-on-phones",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "invite-pickers-search-every-connection",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "own-messages-stay-yours-after-rename",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "inbox-no-stale-selection-on-phones",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "approvals-record-who-and-why",
        category: "feature",
        date: "5 Oct 2026",
      },
      {
        id: "local-filter-chips-stop-flickering",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "draft-history-compact-timeline",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "who-runs-it-bipoc-tag",
        category: "improvement",
        date: "5 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-photos-use-the-photo-picker",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "persona-next-saves-chapter",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "publish-listing-confirm",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "every-sent-invite-shows",
        category: "fix",
        date: "5 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.invite",
          to: routes.invite,
        },
      },
      {
        id: "forum-replies-read-as-a-tree",
        category: "improvement",
        date: "5 Oct 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "persona-chats-name-the-person",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "listing-wizard-phone-and-dark-fixes",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "admin-listing-edits-save-anywhere",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "listing-languages-asked-once",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "flat-success-in-dialogs",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "listing-queue-row-edit",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "admin-listing-edit-jump-ahead",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "notes-on-declined-invite-requests",
        category: "feature",
        date: "5 Oct 2026",
      },
      {
        id: "member-cards-full-photo",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "online-listings-drop-place-fields",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "community-invite-search-every-connection",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "local-filters-skip-empty-results",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "gathering-page-shows-cover",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "admin-listing-offers-search-members",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "dropdowns-clear-sticky-bars",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "read-state-sticks",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "staff-page-manage-in-place",
        category: "feature",
        date: "5 Oct 2026",
      },
      {
        id: "communities-header-drops-explainer-link",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "quest-banner-under-nav",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "admin-menu-clears-status-bar",
        category: "fix",
        date: "5 Oct 2026",
      },
      {
        id: "hosts-are-going-to-their-own-gathering",
        category: "improvement",
        date: "5 Oct 2026",
      },
      {
        id: "tags-and-snippets-type-normally",
        category: "fix",
        date: "2 Oct 2026",
      },
      {
        id: "directory-online-tab",
        category: "feature",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "online-only-businesses-no-blank-location",
        category: "fix",
        date: "2 Oct 2026",
      },
      {
        id: "item-editor-drawer-redesign",
        category: "improvement",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "collaborators-from-your-connections",
        category: "improvement",
        date: "2 Oct 2026",
      },
      {
        id: "new-sections-show-in-preview",
        category: "fix",
        date: "2 Oct 2026",
      },
      {
        id: "product-manager-and-cultural-producer-roles",
        category: "infrastructure",
        date: "2 Oct 2026",
      },
      {
        id: "persona-preview-shows-every-edit",
        category: "improvement",
        date: "2 Oct 2026",
      },
      {
        id: "descriptions-keep-line-breaks",
        category: "fix",
        date: "2 Oct 2026",
      },
      {
        id: "game-master-page-blocks",
        category: "improvement",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "campaigns-and-sessions-in-your-words",
        category: "improvement",
        date: "2 Oct 2026",
      },
      {
        id: "second-starred-item-stays",
        category: "fix",
        date: "2 Oct 2026",
      },
      {
        id: "gathering-names-its-community",
        category: "improvement",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "hosting-with-a-community-is-for-its-team",
        category: "improvement",
        date: "2 Oct 2026",
      },
      {
        id: "host-with-a-community-is-not-visibility",
        category: "improvement",
        date: "2 Oct 2026",
      },
      {
        id: "launch-films-and-marketing-videos",
        category: "infrastructure",
        date: "2 Oct 2026",
      },
      {
        id: "podcast-feed-import",
        category: "feature",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "video-and-audio-persona-kinds",
        category: "feature",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "who-owns-and-runs-it-tags",
        category: "feature",
        date: "2 Oct 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "cohost-picker-reaches-every-connection",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "gathering-goes-live-screen",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "edit-gathering-capacity",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "gathering-invite-reaches-every-connection",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "share-kit-story-preview-calendar-picker",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "gathering-review-step",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "no-connect-to-yourself",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "gathering-preview-stays-whole",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "update-card-version-every-deploy",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "sign-in-welcome-home",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "sign-in-back-to-home",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "export-covers-nearly-everything",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "erasure-page-for-paused-accounts",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "no-focus-frame-around-pages",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "editor-desk-fits-on-phones",
        category: "fix",
        date: "30 Sep 2026",
      },
      {
        id: "quest-personas-adventurer-look",
        category: "improvement",
        date: "30 Sep 2026",
      },
      {
        id: "export-covers-your-whole-account",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "erasure-leaves-no-trace",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "identity-check-after-a-break",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "identity-chips-in-portuguese",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "consent-banner-stays-clear",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "accent-folded-search",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "paged-lists-keep-loaded-items",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "camera-and-location-restored",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "error-messages-in-portuguese",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "update-card-names-version",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "magazine-desk-writer-picker",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "magazine-scheduled-pieces-locked",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "magazine-pitch-pass-bell",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "takedown-notices-and-appeals",
        category: "feature",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.appealOutcome",
          to: routes.appealOutcome,
        },
      },
      {
        id: "one-appeal-per-decision",
        category: "improvement",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "safer-report-forms",
        category: "fix",
        date: "29 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.report", to: routes.report },
      },
      {
        id: "takedowns-reach-everywhere",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "my-reports-show-what",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "lighter-first-load",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "dark-mode-chip-washes",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "mobile-app-bar-search",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "enquiries-share-first-contact-composer",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "homepage-member-feed-cta",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "private-message-files-out-of-media-console",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "housing-group-join-requests-reach-staff",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "staff-queues-show-load-errors",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "chat-list-keeps-opened-chats-in-place",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "taken-down-communities-stay-closed",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "work-taxonomy-isco",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "shared-values-search-from-first-letter",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "community-edit-saves-without-values",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "like-forum-threads-from-feed",
        category: "improvement",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "sheets-stay-put-on-iphone",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "onboarding-community-join",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "forward-to-any-group",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "mentions-respect-private-spaces",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "emoji-safe-captions",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "stickers-in-portuguese",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "open-chats-stay-current",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "forum-draft-card",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "listings-queue-table",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "going-visibility-honoured",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "go-together-member-safety",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "go-together-host-changes",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "go-together-sturdier",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "notifications-sync-across-screens",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "directory-cards-fit-long-names",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "persona-craft-search",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "listing-actions-menu-animates",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "added-listing-next-steps",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "empty-search-dropdowns-stay-on-top",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "badge-notifications-open-the-badge",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "listing-review-keeps-line-breaks",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "persona-takedowns-take-effect",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "persona-renames-stay-live",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "persona-editor-save-conflicts",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "unclaimed-listings-take-no-questions",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "mailbox-staff-names-stay-private",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "suggested-places-notify-suggesters",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "ambassador-grant-history",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "therapist-registration-self-declared",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "member-profiles-respect-hiding",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "membership-cards-respect-suspension",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "community-rosters-respect-blocks",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "forum-review-queue",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "forum-privacy-everywhere",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "homepage-faces-respect-privacy",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "town-square-cross-posting",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "forum-co-author-consent",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "forum-drafts-and-polls-hold",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "erasure-keeps-forum-replies",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "sticker-search",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "notifications-say-what-happened",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "notification-boundaries-hold",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "gathering-reminders-follow-settings",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "notification-bell-reads-unread-count",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "group-history-from-join",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "private-chat-mentions-stay-private",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "sign-out-clears-message-drafts",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "jump-to-any-message",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "gated-community-joining",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "community-invites-expire",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "community-reads-follow-moderation",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "feed-tab-switch-no-stale-cards",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "admin-edit-ownerless-listing",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "profile-recognition-in-rail",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "update-ready-card",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "one-loader-on-first-load",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "work-picker-smooth-motion",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "guidelines-checkbox-opens-guidelines",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "editor-desk-redesign",
        category: "feature",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "editor-desk-planning-tools",
        category: "feature",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "editor-desk-workflow",
        category: "improvement",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "editor-desk-due-dates-and-shortcuts",
        category: "improvement",
        date: "29 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "onboarding-steps-arrive-sharp",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "invite-flat-on-phones",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "page-change-no-flash",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "profile-staff-shield-icon",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "onboarding-age-asked-once",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "feed-tab-footer-steady",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "meet-ping-404",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "directory-map-single-load",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "local-multi-place-types",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "map-photo-pins",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "map-holds-zoom-leaving-place",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "blip-and-tea-sticker-packs",
        category: "feature",
        date: "29 Sep 2026",
      },
      {
        id: "map-fullscreen-search",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "map-streets-read-clearly",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "calm-crash-page",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "directory-card-shows-tags",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "branded-page-loader",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "forum-new-post-tags-from-list",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "directory-drops-member-age-filter",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "volunteer-card-community-avatar",
        category: "improvement",
        date: "29 Sep 2026",
      },
      {
        id: "map-parish-follows-the-pin",
        category: "fix",
        date: "29 Sep 2026",
      },
      {
        id: "map-pin-follows-card-hover",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "practice-pages-one-place-per-fact",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "slimmer-phone-save-bar",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "list-business-more-neighbourhoods",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "profile-actions-toolbar",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "go-together",
        category: "feature",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "friendly-businesses-keep-their-listing",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "focus-and-glossary-language-fixes",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "admin-guide-and-glossary-preview",
        category: "feature",
        date: "28 Sep 2026",
      },
      {
        id: "admin-member-search-whole-directory",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "queerpulse-ambassadors",
        category: "feature",
        date: "28 Sep 2026",
      },
      {
        id: "screen-info-chips-retired",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "decided-invite-requests-fold-and-revoke",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "tag-fields-match-everywhere",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "suggested-places-held-by-queerpulse",
        category: "feature",
        date: "28 Sep 2026",
      },
      {
        id: "standalone-personas-need-own-address",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "persona-page-in-one-place",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "submissions-join-writer-workspace",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "date-picker-calendar-fits-again",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "personas-live-at-one-address",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "volunteer-org-typed-or-linked",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "directory-search-finds-professions",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "volunteer-why-it-matters-upfront",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "volunteer-cause-and-commitment-pickers",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "messages-badge-matches-inbox",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "volunteer-role-edits-save-only-changes",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "profile-photos-keep-your-framing",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "community-guidelines-in-mod-tools",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "onboarding-flat-on-phones",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "onboarding-fields-clear-the-keyboard",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "feed-masonry-layout",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "search-roles-when-picking-work",
        category: "improvement",
        date: "28 Sep 2026",
      },
      {
        id: "every-job-in-the-work-picker",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "business-work-fields",
        category: "improvement",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "quest-personas",
        category: "feature",
        date: "28 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "staff-notification-rows-read-cleanly",
        category: "fix",
        date: "28 Sep 2026",
      },
      {
        id: "changelog-releases-open-smoothly",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "people-you-might-know-one-row",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "housing-map-like-directory",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "welcome-email-preview",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "numbers-roll-everywhere",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "members-results-shuffle",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-restore-review",
        category: "feature",
        date: "25 Sep 2026",
      },
      {
        id: "listing-hours-roomier",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-form-no-contact-email",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-danger-zone-on-demand",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "shared-places-show-place-card",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "homepage-community-card-opens-community",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "account-menu-clear-labels",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "chat-list-row-seams",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-preview-animates-edits",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-editor-live-preview",
        category: "feature",
        date: "25 Sep 2026",
      },
      {
        id: "listing-change-history",
        category: "feature",
        date: "25 Sep 2026",
      },
      {
        id: "email-template-editor-compact",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-topics-one-blank-line",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "persona-picker-chips-animate",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "persona-editor-wider",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "inbox-row-menu-never-clipped",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "forum-composer-smooth-motion",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-tags-pick-existing",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "email-template-editor-save-and-back",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-editor-save-needs-changes",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "email-template-mail-client-preview",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-preview-full-width",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "location-maps-scroll-zoom",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "listing-description-rich-text",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "mailbox-settings-open-in-switcher",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "unpublished-personas-no-mailbox",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "directory-map-reaches-hours",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "community-suggestions-show-mark",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-insurer-picker",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "inbox-row-menu-under-date",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "page-editor-rows-glide",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-expectations-as-rows",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-approach-rich-text",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "persona-preview-device-morph",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "therapist-cost-rolling-total",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "forum-four-new-categories",
        category: "feature",
        date: "25 Sep 2026",
      },
      {
        id: "persona-editor-back-button",
        category: "improvement",
        date: "25 Sep 2026",
      },
      {
        id: "inbox-header-fits-small-phones",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "chat-app-links-stay-in-app",
        category: "fix",
        date: "25 Sep 2026",
      },
      {
        id: "listing-page-essentials-first",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "editor-savebar-above-tab-bar",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-editor-refined-fields",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "listing-page-alignment",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "directory-map-full-width",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "save-and-leave-editor",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "trade-and-service-professions",
        category: "improvement",
        date: "24 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "therapist-topics-inline-editor",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "page-change-scroll-flash",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "listing-delete-danger-zone",
        category: "feature",
        date: "24 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "email-template-masthead-design",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "persona-editor-rail-collapse",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-lived-languages-select",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "studio-teaser-page",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "email-template-list-preview",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "editor-leave-dialog",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "persona-preview-desktop",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "persona-order-glide",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "cinema-teaser-page",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-fee-quick-picks",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-page-training-photos",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-page-editor-chapters",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "persona-dashboard-list-view",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "persona-preview-owner-name",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-page-edit-links",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "email-template-library",
        category: "feature",
        date: "24 Sep 2026",
      },
      {
        id: "persona-part-of-real-links",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "persona-address-preview",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "portuguese-loads-on-first-visit",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "therapist-persona-profile",
        category: "feature",
        date: "24 Sep 2026",
      },
      {
        id: "compact-mailbox-switcher",
        category: "fix",
        date: "24 Sep 2026",
      },
      {
        id: "smooth-directory-map-expand",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "quieter-community-hero-actions",
        category: "improvement",
        date: "24 Sep 2026",
      },
      {
        id: "space-requests",
        category: "feature",
        date: "23 Sep 2026",
      },
      {
        id: "create-a-space-redesigned",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "reading-groups-get-their-own-names",
        category: "feature",
        date: "23 Sep 2026",
      },
      {
        id: "housing-coops-members-only",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "document-upload-thumbnails",
        category: "fix",
        date: "23 Sep 2026",
      },
      {
        id: "progress-and-intersex-stickers",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "persona-linking-creator-only",
        category: "fix",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-creator-handoff",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "gathering-page-header-toolbar",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "listing-menus",
        category: "feature",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "owner-name-from-account",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "search-shows-loading-state",
        category: "fix",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.search",
          to: routes.search,
        },
      },
      {
        id: "listing-role-dropdown",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "shared-lists-members-only",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.saved",
          to: routes.collections,
        },
      },
      {
        id: "sticker-pack-builder-redesign",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "listings-reachable-through-co-managers",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "business-chat-clear-is-personal",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "listing-answers-earn-no-points",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "share-to-chat-shows-a-preview",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "moderator-band-reaches-the-top",
        category: "improvement",
        date: "23 Sep 2026",
      },
      {
        id: "suggested-communities-no-duplicates",
        category: "fix",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "directory-map-full-screen",
        category: "improvement",
        date: "23 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "pages-stay-in-one-language",
        category: "fix",
        date: "22 Sep 2026",
      },
      {
        id: "invite-requests-ask-where-you-heard-about-us",
        category: "improvement",
        date: "22 Sep 2026",
      },
      {
        id: "reply-as-your-business",
        category: "feature",
        date: "22 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "community-spaces",
        category: "feature",
        date: "22 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "hosts-can-delete-a-gathering-from-manage",
        category: "improvement",
        date: "22 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "uno-reverse-stickers-look-like-the-real-card",
        category: "improvement",
        date: "22 Sep 2026",
      },
      {
        id: "admin-authored-listings",
        category: "feature",
        date: "20 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "stickers-in-messages",
        category: "feature",
        date: "20 Sep 2026",
      },
      {
        id: "a-listing-with-no-photos-skips-the-cover",
        category: "fix",
        date: "20 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "a-listing-header-says-who-each-button-is-for",
        category: "improvement",
        date: "20 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "who-runs-a-place-is-one-line",
        category: "improvement",
        date: "20 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "the-map-on-a-listing-draws-every-time",
        category: "fix",
        date: "20 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "reply-quotes-look-like-whatsapp",
        category: "improvement",
        date: "18 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-camera-in-one-screen",
        category: "improvement",
        date: "18 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "photo-captions-sit-in-a-bubble",
        category: "improvement",
        date: "18 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "saving-a-chat-photo-downloads-it",
        category: "fix",
        date: "18 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "back-from-a-chat-returns-to-your-chats",
        category: "fix",
        date: "18 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "choose-who-can-add-you-to-a-group",
        category: "feature",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "end-a-group-or-hand-it-to-someone-else",
        category: "feature",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "give-a-group-a-description-and-a-join-link",
        category: "feature",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "block-and-report-now-reach-into-groups",
        category: "improvement",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "group-timelines-explain-what-changed",
        category: "improvement",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "sanctioned-members-lose-their-group-powers",
        category: "fix",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "leaving-a-group-actually-leaves-it-behind",
        category: "fix",
        date: "16 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "choose-what-your-chats-reveal",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.privacySettings",
          to: routes.settings,
        },
      },
      {
        id: "spot-a-risky-link-or-request",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "moderators-read-a-report-in-context",
        category: "feature",
        date: "15 Sep 2026",
      },
      {
        id: "a-message-straight-from-queerpulse",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "report-and-block-in-one-move",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "a-deleted-message-can-still-be-reported",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "slow-down-unwanted-first-contact",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "erasing-an-account-keeps-a-report-readable",
        category: "improvement",
        date: "15 Sep 2026",
      },
      {
        id: "your-download-carries-what-you-reported",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.dataExport",
          to: routes.dataExport,
        },
      },
      {
        id: "media-links-and-docs-in-every-chat",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "read-recent-chats-offline",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "search-and-filter-starred-messages",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-actions-match-what-you-can-do",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-photo-albums-message-info",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-group-attribution-accessibility",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "send-several-photos-and-files-at-once",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "forward-to-several-chats",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "paste-or-drop-files-into-a-chat",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-actions-for-keyboards-and-screen-readers",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "safety-notice-ignores-dates-and-prices",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "reply-to-an-enquiry-straight-away",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "send-things-in-a-message",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "mute-a-chat-for-a-while",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "message-buttons-open-the-right-person",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "inbox-rows-show-drafts-and-mentions",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "unread-badge-matches-your-inbox",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "inbox-says-when-loading-failed",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "scroll-back-through-a-whole-conversation",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-realtime-reliability",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "group-notifications-say-which-group",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "new-messages-reach-you-inside-the-app",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "signing-out-stops-this-devices-notifications",
        category: "fix",
        date: "15 Sep 2026",
      },
      {
        id: "photos-in-chat-lost-their-square-corners",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "media-caption-screen",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "the-emoji-panel-sits-square",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "emoji-sections-you-can-jump-between",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "pick-an-emoji-from-the-message-box",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "staff-roles-fold-into-one-panel",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.staff-roles-fold-into-one-panel.tag",
          to: routes.members,
        },
      },
      {
        id: "photos-grow-out-of-the-bubble",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-photo-viewer-whatsapp-layout",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "writing-a-post-has-a-page-of-its-own",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forumNew,
        },
      },
      {
        id: "inbox-search-stops-flashing-empty",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-wallpapers-are-patterns",
        category: "feature",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "you-can-tell-which-links-leave-queerpulse",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "links-you-share-preview-in-the-bubble",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "the-messages-panel-is-just-messages",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "sent-messages-settle-instantly",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "other-chats-now-show-their-unread-dot",
        category: "fix",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "send-button-waits-for-your-words",
        category: "improvement",
        date: "15 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "message-box-sits-on-the-keyboard",
        category: "fix",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "photos-you-attach-actually-send",
        category: "fix",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "older-messages-keep-their-time",
        category: "improvement",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "a-clearer-inbox-filter-row",
        category: "improvement",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "forum-tags-come-from-a-list",
        category: "improvement",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "a-tighter-community-history-log",
        category: "improvement",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "tidier-chat-message-bar",
        category: "improvement",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-photo-viewer",
        category: "feature",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "arrange-the-personas-on-your-profile",
        category: "feature",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "mutual-connections-show-real-faces",
        category: "fix",
        date: "14 Sep 2026",
      },
      {
        id: "edit-a-persona-on-a-phone",
        category: "improvement",
        date: "14 Sep 2026",
      },
      {
        id: "publish-a-persona-knowing-what-is-left",
        category: "improvement",
        date: "14 Sep 2026",
      },
      {
        id: "closed-communities-stay-closed",
        category: "feature",
        date: "14 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.aboutCommunities",
          to: routes.communities,
        },
      },
      {
        id: "board-posts-that-breathe",
        category: "feature",
        date: "14 Sep 2026",
      },
      {
        id: "people-close-by-cards-say-why",
        category: "feature",
        date: "12 Sep 2026",
      },
      {
        id: "your-now-card-shows-what-your-openness-does",
        category: "feature",
        date: "12 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "the-app-opens-on-your-feed-not-a-blank-screen",
        category: "fix",
        date: "12 Sep 2026",
      },
      {
        id: "admins-see-which-address-you-sign-in-with",
        category: "improvement",
        date: "12 Sep 2026",
      },
      {
        id: "sign-in-with-a-different-google-account",
        category: "fix",
        date: "12 Sep 2026",
      },
      {
        id: "listing-photos-come-from-your-uploads",
        category: "improvement",
        date: "12 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "accepting-a-connection-request-works-again",
        category: "fix",
        date: "11 Sep 2026",
      },
      {
        id: "read-more-on-a-workshop-persona-keeps-your-place",
        category: "fix",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "turn-a-blocked-location-back-on",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-photos-flag-problems-before-you-submit",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "show-a-photo-of-your-certificate-on-a-persona",
        category: "feature",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "the-directory-stops-pitching-invites-to-members",
        category: "fix",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "list-your-business-from-the-directory-hero",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "reposition-a-photo-you-already-uploaded",
        category: "improvement",
        date: "11 Sep 2026",
      },
      {
        id: "edit-a-gatherings-care-and-rsvps-after-publishing",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.createGathering",
          to: routes.createGathering,
        },
      },
      {
        id: "calendars-open-in-front-of-dialogs",
        category: "fix",
        date: "11 Sep 2026",
      },
      {
        id: "the-personas-section-shows-who-sees-each-side",
        category: "improvement",
        date: "11 Sep 2026",
      },
      {
        id: "guide-editor-workspace",
        category: "feature",
        date: "11 Sep 2026",
      },
      {
        id: "create-a-gathering-in-five-short-chapters",
        category: "feature",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.createGathering",
          to: routes.createGathering,
        },
      },
      {
        id: "the-landing-page-drops-the-bottom-bar-for-visitors",
        category: "improvement",
        date: "11 Sep 2026",
      },
      {
        id: "the-phone-top-bar-slides-away-as-you-scroll",
        category: "improvement",
        date: "11 Sep 2026",
      },
      {
        id: "vouching-happens-on-each-profile",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.vouch",
          to: routes.members,
        },
      },
      {
        id: "communities-takes-the-members-tab",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "the-bell-opens-your-recent-notifications",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "messages-on-a-phone-gets-its-own-header",
        category: "improvement",
        date: "11 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "writer-and-poet-personas-show-their-photo",
        category: "fix",
        date: "11 Sep 2026",
      },
      {
        id: "pick-a-wallpaper-for-each-chat",
        category: "feature",
        date: "10 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "messages-fills-the-screen",
        category: "improvement",
        date: "9 Sep 2026",
      },
      {
        id: "the-landing-page-has-its-own-nav",
        category: "improvement",
        date: "9 Sep 2026",
      },
      {
        id: "a-long-bio-folds-until-you-open-it",
        category: "improvement",
        date: "9 Sep 2026",
      },
      {
        id: "housing-explains-itself-before-the-door",
        category: "improvement",
        date: "9 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "bio-mentions-read-as-names",
        category: "improvement",
        date: "9 Sep 2026",
      },
      {
        id: "pick-the-gathering-you-actually-want-to-host",
        category: "feature",
        date: "9 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "a-gathering-can-run-past-midnight",
        category: "feature",
        date: "9 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "the-changelog-reads-as-releases",
        category: "improvement",
        date: "9 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changelog",
          to: routes.changelog,
        },
      },
      {
        id: "run-your-gathering-from-its-own-page",
        category: "feature",
        date: "9 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "delete-a-piece-from-the-desk",
        category: "feature",
        date: "9 Sep 2026",
      },
      {
        id: "the-homepage-card-walks-itself",
        category: "improvement",
        date: "9 Sep 2026",
      },
      {
        id: "tap-what-is-missing-to-go-straight-to-it",
        category: "improvement",
        date: "9 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.createGathering",
          to: routes.createGathering,
        },
      },
      {
        id: "the-gathering-wizard-says-what-it-needs",
        category: "improvement",
        date: "9 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.createGathering",
          to: routes.createGathering,
        },
      },
      {
        id: "a-persona-page-is-one-colour-again",
        category: "fix",
        date: "9 Sep 2026",
      },
      {
        id: "link-people-and-places-from-your-bio",
        category: "feature",
        date: "8 Sep 2026",
      },
      {
        id: "see-what-a-save-will-change-before-you-save-it",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "the-tag-list-folds-away-once-you-have-picked",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "switch-language-from-your-account-menu",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "one-place-to-switch-between-light-and-dark",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "a-library-of-shared-values-to-choose-from",
        category: "feature",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.startCommunity",
          to: routes.startCommunity,
        },
      },
      {
        id: "find-any-admin-page-by-name",
        category: "feature",
        date: "8 Sep 2026",
      },
      {
        id: "the-theme-switch-moves-into-your-account-menu",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "the-account-menu-drops-the-maintenance-controls",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "the-homepage-personas-take-turns",
        category: "improvement",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "how-communities-work-fits-on-one-screen",
        category: "improvement",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "pick-your-neighbourhood-from-a-list",
        category: "improvement",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "persona-cards-now-show-the-banner",
        category: "improvement",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "save-profile-stays-off-until-you-change-something",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "hear-your-name-before-you-save-it",
        category: "improvement",
        date: "8 Sep 2026",
      },
      {
        id: "every-cookie-we-set-now-has-its-real-name",
        category: "improvement",
        date: "8 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.cookies",
          to: routes.cookies,
        },
      },
      {
        id: "a-safe-space-badge-has-to-be-earned",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safeSpaces",
          to: routes.directory,
        },
      },
      {
        id: "rooms-in-a-vetted-group-are-for-its-members",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housingGroups,
        },
      },
      {
        id: "a-viewing-that-tells-you-what-happened",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housingViewings",
          to: routes.housingViewings,
        },
      },
      {
        id: "the-exact-address-once-you-connect",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "an-answer-on-your-housing-application",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "filter-for-pets-furnishing-and-deposit",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "a-warning-before-your-listing-expires",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "landlord-recommendations-say-what-they-are",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "counts-and-dates-you-can-trust",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "reporting-without-an-account",
        category: "feature",
        date: "6 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.report", to: routes.report },
      },
      {
        id: "report-from-where-you-are",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "a-receipt-when-you-report",
        category: "improvement",
        date: "6 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.report", to: routes.report },
      },
      {
        id: "every-decision-carries-a-reason",
        category: "improvement",
        date: "6 Sep 2026",
      },
      {
        id: "appeal-dates-you-can-hold-us-to",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.appealOutcome",
          to: routes.appealOutcome,
        },
      },
      {
        id: "help-centre-search",
        category: "feature",
        date: "6 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.help", to: routes.help },
      },
      {
        id: "guides-and-partners-without-signing-in",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.glossary",
          to: routes.glossary,
        },
      },
      {
        id: "a-code-to-follow-your-concern",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "the-decision-log-can-grow",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "partners-keep-their-own-page",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.partners",
          to: routes.partners,
        },
      },
      {
        id: "one-way-to-apply-as-a-partner",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.partners",
          to: routes.partners,
        },
      },
      {
        id: "the-glossary-reads-in-portuguese",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.glossary",
          to: routes.glossary,
        },
      },
      {
        id: "suggest-a-glossary-term",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.glossary",
          to: routes.glossary,
        },
      },
      {
        id: "reach-the-team-behind-an-opportunity",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "approved-resources-appear-straight-away",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.resources",
          to: routes.resources,
        },
      },
      {
        id: "guides-get-reviewed-on-time",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.resources",
          to: routes.resources,
        },
      },
      {
        id: "the-trans-healthcare-guide-in-portuguese",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.resources",
          to: routes.transHealthcare,
        },
      },
      {
        id: "forms-instead-of-email-links",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.contact",
          to: routes.contact,
        },
      },
      {
        id: "send-a-document-in-a-message",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "delete-a-message-just-for-you",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "mark-a-conversation-unread",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "new-messages-reach-you-wherever-you-are",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "an-enquiry-reply-no-longer-fails-in-silence",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "notifications-you-can-clear-that-open-the-right-thing",
        category: "improvement",
        date: "6 Sep 2026",
        // No tag chip: the only near-fit label is "Notification settings",
        // which would send a reader to the preferences screen rather than the
        // list this entry is about. An honest missing chip beats a wrong one.
      },
      {
        id: "you-can-step-back-from-a-connection-without-blocking",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "hiding-your-photo-now-holds-everywhere",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "someone-you-blocked-can-no-longer-vouch-for-you",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.vouch",
          to: routes.members,
        },
      },
      {
        id: "a-hidden-vouch-list-no-longer-reads-as-none",
        category: "fix",
        date: "6 Sep 2026",
      },
      {
        id: "a-private-profile-now-says-so-instead-of-looking-abandoned",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "hiding-yourself-now-holds-on-the-people-like-you-row",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "renaming-your-username-no-longer-breaks-every-link-to-you",
        category: "improvement",
        date: "6 Sep 2026",
      },
      {
        id: "you-can-search-the-member-directory-by-name",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "the-persona-directory-now-searches-all-of-it-at-once",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "a-co-owned-persona-link-opens-the-right-persona",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "no-more-persona-share-links-and-qr-codes-that-lead-nowhere",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "co-owners-are-offered-leave-instead-of-a-delete-that-fails",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "the-personas-you-follow-now-have-a-home",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "badges-levels-and-perks-now-read-in-your-language",
        category: "improvement",
        date: "6 Sep 2026",
      },
      {
        id: "a-membership-card-check-shows-a-real-role-name",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "invite-only-communities-can-finally-let-people-in",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "your-invitations-now-wait-for-you-in-one-place",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "an-archived-community-stays-readable-to-its-members",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "leaving-a-community-you-run-now-points-you-somewhere",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "the-communities-home-tab-shows-your-real-week",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "you-can-see-a-communitys-gatherings-before-you-join",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "communities-can-set-a-mark-and-a-welcome-note",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "a-post-taken-down-now-comes-with-a-reason",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "you-can-take-back-a-request-to-join",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "finding-the-busiest-communities-is-instant",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "a-post-you-start-on-one-device-reopens-on-another",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "link-previews-no-longer-run-out-on-shared-wifi",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "saved-lists-flag-a-dead-item-before-you-file-it",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.saved",
          to: routes.collections,
        },
      },
      {
        id: "you-can-take-down-a-whole-forum-post",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "a-thread-always-shows-its-real-opening-post",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "sorting-replies-reorders-the-whole-conversation",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "the-forum-opens-on-active-and-top-means-this-month",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "forum-search-looks-inside-replies",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "you-can-move-a-post-to-the-right-category",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "see-how-many-replies-arrived-since-you-last-looked",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "the-composer-keeps-your-whole-draft",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "links-in-threads-and-the-feed-open-up",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "votes-on-the-forum-are-honest",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "threads-show-a-preview-of-what-was-asked",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "hidden-members-stay-hidden-in-the-feed",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "new-this-week-now-means-this-week",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "saved-items-tell-you-when-something-is-gone",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.saved",
          to: routes.collections,
        },
      },
      {
        id: "a-piece-can-no-longer-go-live-with-consent-unresolved",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "the-desk-can-see-what-is-published-and-take-it-down",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "writers-hear-when-they-are-commissioned-and-when-they-are-published",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "an-issue-dated-for-later-now-ships-on-that-morning",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "shipping-an-issue-holds-back-what-is-not-ready-and-says-why",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "an-accepted-story-now-arrives-on-the-desk-as-a-real-piece",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "your-submitted-stories-page-is-open-to-everyone-who-submitted-one",
        category: "fix",
        date: "6 Sep 2026",
        // Its tag used to open `/magazine/pitches`, which now redirects into
        // the writer-only workspace, so a plain member would be bounced.
      },
      {
        id: "you-can-withdraw-a-story-you-submitted",
        category: "feature",
        date: "6 Sep 2026",
        // Its tag used to open `/magazine/pitches`, which now redirects into
        // the writer-only workspace, so a plain member would be bounced.
      },
      {
        id: "two-editors-can-no-longer-overwrite-each-other-silently",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "a-published-deck-can-no-longer-vanish-from-under-readers",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "issue-cover-art-can-be-uploaded-from-the-desk",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "the-writer-workspace-reads-in-plain-language",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "every-story-on-the-magazine-front-now-opens",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "articles-show-the-kicker-and-standfirst-the-desk-wrote",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "issue-pages-show-the-cover-the-desk-chose",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.issues,
        },
      },
      {
        id: "interactive-decks-have-their-own-index",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazineDecks,
        },
      },
      {
        id: "magazine-lists-no-longer-stop-at-twenty",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineSearch",
          to: routes.magazineSearch,
        },
      },
      {
        id: "the-magazine-now-browses-in-your-language",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "long-reads-have-contents-progress-and-a-resume-point",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "published-pieces-now-reach-your-feed",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "blocks-and-mutes-now-apply-under-magazine-articles",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.blockMute,
        },
      },
      {
        id: "article-comments-page-and-keep-your-paragraphs",
        category: "improvement",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "the-submit-form-names-the-issue-that-is-actually-open",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.submitStory,
        },
      },
      {
        id: "unshipped-headlines-no-longer-appear-on-issue-pages",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.issues,
        },
      },
      {
        id: "the-authors-directory-only-lists-writers-who-have-published",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazineAuthors,
        },
      },
      {
        id: "your-reminder-and-cancellation-links-now-open-the-gathering",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "online-gatherings-now-have-a-join-link",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "a-cancelled-gathering-now-says-so",
        category: "fix",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "maybe-add-to-calendar-and-your-details-on-the-gathering-itself",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "choose-when-your-gathering-reminder-arrives",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "hosts-can-run-a-gathering-again-and-take-the-door-list-offline",
        category: "feature",
        date: "6 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "the-install-tip-now-opens-the-steps-in-place",
        category: "improvement",
        date: "3 Sep 2026",
      },
      {
        id: "a-community-page-now-fits-a-phone-screen",
        category: "fix",
        date: "3 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "the-installed-app-opens-in-one-motion",
        category: "improvement",
        date: "3 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "opening-the-installed-app-no-longer-flashes-the-homepage",
        category: "fix",
        date: "3 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "the-app-icon-is-now-the-pulse-dot",
        category: "improvement",
        date: "3 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.pressKit",
          to: routes.pressKit,
        },
      },
      {
        id: "the-installed-app-now-opens-on-your-feed",
        category: "fix",
        date: "3 Sep 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "text-that-vanished-in-dark-mode-is-back",
        category: "fix",
        date: "3 Sep 2026",
      },
      {
        id: "the-installed-app-now-opens-on-a-heartbeat",
        category: "feature",
        date: "3 Sep 2026",
      },
      {
        id: "opening-the-installed-app-no-longer-flashes-a-bare-icon",
        category: "fix",
        date: "3 Sep 2026",
      },
      {
        id: "what-you-submit-now-reaches-a-person",
        category: "feature",
        date: "1 Sep 2026",
      },
      {
        id: "every-filter-now-tells-you-how-many-it-would-leave",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "browse-the-professional-directory-by-profession",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "personas-named-after-a-craft-now-show-whose-they-are",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "empty-profile-tabs-say-so",
        category: "fix",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "the-professional-directory-is-in-the-main-menu",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "tag-filters-show-how-many-communities-are-behind-them",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "housing-filters-fold-away-until-you-need-them",
        category: "improvement",
        date: "1 Sep 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "empty-category-filters-can-no-longer-be-picked",
        category: "improvement",
        date: "1 Sep 2026",
      },
      {
        id: "the-app-follows-your-browsers-text-size",
        category: "improvement",
        date: "1 Sep 2026",
      },
      {
        id: "faint-outlines-are-visible-again-in-dark-mode",
        category: "fix",
        date: "1 Sep 2026",
      },
      {
        id: "deep-links-no-longer-flash-the-homepage",
        category: "fix",
        date: "1 Sep 2026",
      },
      {
        id: "report-one-photo-not-the-whole-gathering",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "report-one-landlord-warning",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "your-landlord-warning-outlives-your-account",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "correct-a-review-until-it-goes-public",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "take-down-your-flatmate-profile",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "message-a-business-without-leaving",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "remove-a-photo-from-a-gathering-album",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "your-own-jobs-and-a-way-to-correct-them",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "your-own-swap-board",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "one-place-for-everything-you-have-sent",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "employers-and-listers-can-answer-a-review",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "register-interest-in-a-commission",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "the-nav-says-what-is-still-being-built",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "search-stops-offering-what-it-cannot-find",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "a-hidden-review-stays-hidden",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "erasing-your-account-keeps-what-others-rely-on",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "an-anonymous-owner-stays-anonymous",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "an-outage-no-longer-looks-like-an-empty-page",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "onboarding-never-guesses-your-visibility",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "reporting-a-person-says-what-actually-happens",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "mod-tools-bans-read-in-words-again",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "offline-no-longer-clears-what-youre-typing",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "back-button-leaves-an-editor-cleanly",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "signed-out-tab-bar-is-whole-again",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "installing-the-app-takes-one-tap-again",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "notification-taps-land-on-the-right-screen",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "the-installed-app-keeps-itself-current",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "pausing-your-account-now-pauses-it",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "pause-and-delete-live-in-one-place",
        category: "improvement",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "content-settings-actually-filter-your-feed",
        category: "feature",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "you-can-stop-being-suggested-to-strangers",
        category: "feature",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "the-activity-switch-is-one-switch",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "answer-a-connection-request-where-you-read-it",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "a-gathering-tells-you-when-it-is-nearly-full",
        category: "feature",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "blocked-and-muted-in-one-place",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "your-join-request-shows-its-deadline",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "losing-your-google-account-is-no-longer-final",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "vouching-has-a-front-door",
        category: "improvement",
        date: "31 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.vouch", to: routes.members },
      },
      {
        id: "recognition-counts-people-not-volume",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "declining-a-connection-request-now-holds",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "you-can-report-a-whole-community",
        category: "feature",
        date: "31 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.report", to: routes.report },
      },
      {
        id: "housing-reports-can-reach-the-urgent-queue",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "hiding-a-housing-profile-now-hides-it",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "you-choose-whether-a-report-is-anonymous",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "barring-someone-forever-needs-two-people",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "a-community-can-read-its-own-history",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "we-now-publish-government-data-requests",
        category: "feature",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.transparency",
          to: routes.transparencyReport,
        },
      },
      {
        id: "dark-mode-gives-feedback-again",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "persona-pages-had-text-you-could-barely-read",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "things-that-were-meant-to-move-now-move",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "your-identity-details-now-reach-only-real-matches",
        category: "fix",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "review-queues-no-longer-hide-people-who-are-waiting",
        category: "fix",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "press-kit-photos-can-be-uploaded-again",
        category: "fix",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.pressKit",
          to: routes.pressKit,
        },
      },
      {
        id: "a-mistyped-address-says-not-found",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "signing-a-device-out-now-signs-it-out",
        category: "fix",
        date: "31 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.sessions",
          to: routes.sessions,
        },
      },
      {
        id: "names-that-speak-for-queerpulse-are-reserved",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "badges-for-the-people-who-run-each-part",
        category: "feature",
        date: "31 Aug 2026",
      },
      {
        id: "staying-signed-in-on-shared-wifi",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "clearer-keyboard-focus-across-the-platform",
        category: "improvement",
        date: "31 Aug 2026",
      },
      {
        id: "screen-readers-follow-along-in-more-places",
        category: "fix",
        date: "31 Aug 2026",
      },
      {
        id: "see-your-persona-the-way-a-visitor-does",
        category: "feature",
        date: "30 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "filters-you-add-ease-in-and-out",
        category: "improvement",
        date: "30 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "every-neighbourhood-says-how-many-people-are-there",
        category: "improvement",
        date: "30 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "a-persona-leads-with-its-name",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "pages-open-the-moment-you-click-them",
        category: "improvement",
        date: "29 Aug 2026",
      },
      {
        id: "people-you-might-know-swipes-sideways-on-a-phone",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.connections",
          to: routes.connections,
        },
      },
      {
        id: "member-filters-show-how-many-people-are-behind-each-one",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "an-empty-browse-stops-blaming-your-filters",
        category: "fix",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "one-row-of-tabs-on-events",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "the-recap-card-leaves-ways-to-gather",
        category: "fix",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "a-nomination-can-say-where-to-find-them",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changemakers",
          to: routes.changemakers,
        },
      },
      {
        id: "the-communities-toolbar-becomes-one-line",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "three-icons-leave-the-events-header",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "browse-events-gets-the-same-refine",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "your-events-filters-fold-away",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "the-nomination-form-becomes-a-form",
        category: "improvement",
        date: "29 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changemakers",
          to: routes.changemakers,
        },
      },
      {
        id: "the-communities-filters-fold-away",
        category: "improvement",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "your-sort-and-your-location-both-count",
        category: "improvement",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "one-line-of-controls-on-the-directory",
        category: "improvement",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "an-empty-partner-roster-says-so",
        category: "fix",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.partners",
          to: routes.partners,
        },
      },
      {
        id: "the-tag-filter-opens-in-line",
        category: "fix",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "pages-that-get-to-the-point",
        category: "improvement",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "your-communities-start-at-the-cards",
        category: "improvement",
        date: "28 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      // Staff-facing, and it stays on the public log for the same reason the
      // moderator entries below do: a member reading it learns what a
      // moderator has in front of them when a case about them is decided.
      {
        id: "guides-appear-once-an-editor-has-checked-them",
        category: "improvement",
        date: "27 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guideIndex",
          to: routes.guideIndex,
        },
      },
      {
        id: "the-rules-open-without-leaving-the-queue",
        category: "improvement",
        date: "27 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guidelines",
          to: routes.guidelines,
        },
      },
      // Second batch of 26 Aug 2026. The reporting entry leads the day: it
      // corrects a gap on the platform's most sensitive surface, and a member
      // who tried to report being outed in the last few months should meet it
      // first rather than find it below a feature announcement.
      {
        id: "reporting-that-someone-outed-you",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.reportForm",
          to: routes.report,
        },
      },
      {
        id: "a-quieter-option-before-you-go",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      // Staff-facing, same rationale as the first batch's moderator entries:
      // a member reading them learns how a report about them is handled.
      {
        id: "a-refused-moderation-action-says-why",
        category: "fix",
        date: "26 Aug 2026",
      },
      {
        id: "the-decision-sample-says-who-decided",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "communities-your-connections-already-joined",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "follow-your-listing-claim",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.listingClaims",
          to: routes.listingClaims,
        },
      },
      {
        id: "the-accessibility-statement-is-published",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.accessibility",
          to: routes.policiesAccessibility,
        },
      },
      {
        id: "the-privacy-policy-says-what-it-keeps",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.privacy",
          to: routes.privacy,
        },
      },
      {
        id: "what-we-said-we-would-delete-gets-deleted",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.dataExport",
          to: routes.dataExport,
        },
      },
      {
        id: "reporting-says-why-it-is-slowing-you-down",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.safety,
        },
      },
      // Staff-facing work. The changelog already carries admin and moderator
      // entries, so these belong in the same timeline rather than a separate
      // one. A member reading them learns how their request is handled.
      {
        id: "bulk-invite-decisions-ask-before-they-fire",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "decision-sampling-sits-with-the-queue",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "every-moderation-queue-reports-its-health",
        category: "feature",
        date: "26 Aug 2026",
      },
      {
        id: "housekeeping-the-mailer-and-two-dead-ends",
        category: "infrastructure",
        date: "26 Aug 2026",
      },
      {
        id: "the-about-page-shows-its-work-in-place",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.about",
          to: routes.about,
        },
      },
      {
        id: "perks-that-grant-something-real",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.perks",
          to: routes.perks,
        },
      },
      {
        id: "renew-your-card-before-it-runs-out",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "volunteering-that-counts",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "support-offers-a-community-receives",
        category: "feature",
        date: "26 Aug 2026",
      },
      {
        id: "see-how-often-your-cards-are-checked",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "check-what-happened-to-your-invite-request",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "an-invite-you-can-address-to-a-person",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.invite",
          to: routes.invite,
        },
      },
      {
        id: "your-invites-are-where-you-can-find-them",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.invite",
          to: routes.invite,
        },
      },
      {
        id: "account-security-has-a-real-home",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.accountSecurity",
          to: routes.security,
        },
      },
      {
        id: "your-photos-come-with-your-export",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.dataExport",
          to: routes.dataExport,
        },
      },
      {
        id: "every-page-announces-itself",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "the-contact-form-reaches-a-person",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.contact",
          to: routes.contact,
        },
      },
      {
        id: "an-approved-invite-can-be-found-again",
        category: "fix",
        date: "26 Aug 2026",
      },
      {
        id: "no-stock-photo-on-a-real-application",
        category: "fix",
        date: "26 Aug 2026",
      },
      {
        id: "the-transparency-report-is-published",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.transparency",
          to: routes.transparencyReport,
        },
      },
      {
        id: "a-permanent-ban-needs-two-moderators",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.constitution",
          to: routes.constitution,
        },
      },
      {
        id: "appeals-have-a-deadline",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.codeOfConduct",
          to: routes.codeOfConduct,
        },
      },
      {
        id: "a-community-ban-can-end",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "a-warning-now-reaches-you",
        category: "fix",
        date: "26 Aug 2026",
      },
      {
        id: "community-mods-can-read-what-was-reported",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "post-a-room-in-a-housing-group",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housingGroups",
          to: routes.housingGroups,
        },
      },
      {
        id: "the-housing-board-is-open",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "gatherings-say-where-and-what-they-cost",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "hosts-run-their-own-door",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "the-safe-space-badge-has-a-mechanism",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safeSpaces",
          to: routes.directory,
        },
      },
      {
        id: "the-directory-answers-is-it-open-and-can-i-get-in",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "a-venue-is-asked-before-it-hosts-you",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "arriving-points-at-real-things",
        category: "improvement",
        date: "26 Aug 2026",
        // Tag removed 2026-10-13: the Arriving guide is admin-only for now.
      },
      {
        id: "what-you-send-in-now-gets-an-answer",
        category: "fix",
        date: "26 Aug 2026",
      },
      {
        id: "the-magazine-has-pictures",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "an-older-piece-tells-you-where-it-stands",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "corrections-and-content-notes-reach-the-reader",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "the-magazine-front-page-is-editors-work",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "search-the-whole-magazine-archive",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineSearch",
          to: routes.magazineSearch,
        },
      },
      {
        id: "a-byline-is-a-person-now",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "your-story-submission-gets-an-answer",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "every-guide-says-when-it-was-last-checked",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.resources",
          to: routes.guideIndex,
        },
      },
      {
        id: "the-reading-group-directory-is-real",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.readingGroups",
          to: routes.readingGroups,
        },
      },
      {
        id: "in-this-issue-replaces-the-members-digest",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "the-press-kit-carries-real-brand-assets",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.pressKit",
          to: routes.pressKit,
        },
      },
      {
        id: "cinema-and-culture-say-what-they-are",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "an-issue-stays-under-wraps-until-it-ships",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "the-directory-stopped-going-blank",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "notification-previews-stay-hidden-on-iphone",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "leaving-no-longer-deletes-other-peoples-gatherings",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "a-new-device-signing-in-tells-you",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.sessions",
          to: routes.sessions,
        },
      },
      {
        id: "nothing-promises-you-an-email-any-more",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "the-status-page-works-without-an-account",
        category: "feature",
        date: "26 Aug 2026",
      },
      {
        id: "data-requests-get-a-real-answer",
        category: "improvement",
        date: "26 Aug 2026",
      },
      {
        id: "we-ask-again-when-the-rules-change",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.terms",
          to: routes.terms,
        },
      },
      {
        id: "iphone-notifications-explain-the-install-step",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "a-heads-up-before-your-account-is-deleted",
        category: "feature",
        date: "26 Aug 2026",
      },
      {
        id: "moderators-see-the-positions-at-the-queue",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guidelines",
          to: routes.guidelines,
        },
      },
      {
        id: "where-we-stand-intersectionality-and-palestine",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.about",
          to: routes.about,
        },
      },
      {
        id: "directory-cards-show-who-runs-the-place",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "members-can-put-something-to-a-vote",
        category: "feature",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "a-governance-vote-now-needs-enough-people-to-count",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet",
        category: "improvement",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "the-constitution-links-through-to-the-code-of-conduct",
        category: "fix",
        date: "26 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "mod-tools-sections-fade-in-as-you-switch",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "member-rows-in-mod-tools-hold-their-actions-in-one-menu",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "studio-and-cinema-speak-portuguese-in-more-places",
        category: "improvement",
        date: "25 Aug 2026",
      },
      {
        id: "your-devices-list-stops-collecting-old-sign-ins",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.sessions",
          to: routes.sessions,
        },
      },
      {
        id: "devices-say-when-you-signed-in-and-when-you-were-last-there",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.sessions",
          to: routes.sessions,
        },
      },
      {
        id: "sessions-page-links-reach-a-person",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.sessions",
          to: routes.sessions,
        },
      },
      {
        id: "profile-sections-share-one-left-edge",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "my-communities-waits-instead-of-saying-you-have-none",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "say-what-you-do-on-your-profile",
        category: "feature",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "admin-account-menu-is-real",
        category: "feature",
        date: "25 Aug 2026",
      },
      {
        id: "admin-sidebar-grouped-sections",
        category: "improvement",
        date: "25 Aug 2026",
      },
      {
        id: "since-friday-panel-removed",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "writer-desk-header-says-whats-due",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "editors-can-write-their-own-pieces",
        category: "feature",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "editor-pages-start-at-the-top",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "issue-publish-date-optional",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "cohost-invite-form-reads-properly",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "desk-activity-reads-in-plain-language",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "mod-tools-became-a-console",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "share-card-shows-your-own-gathering",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "place-page-reads-in-one-piece",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "browse-every-tag-by-category",
        category: "feature",
        date: "25 Aug 2026",
      },
      {
        id: "place-pages-open-all-at-once",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "backspace-keeps-your-tags",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "map-loader-stays-in-its-panel",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "invites-go-out-by-hand",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "plum-headers-reach-the-top",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "volunteer-applicants-community-organisers",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "footer-closes-the-page",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "tab-title-follows-the-page",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "magazine-issues-run-the-desk",
        category: "feature",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "local-map-reads-clearly",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "menu-resizes-smoothly",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "directory-filters-in-one-row",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "reviews-sort-on-quiet-listings",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "map-narrows-to-the-area-you-pick",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "pages-open-at-the-top",
        category: "fix",
        date: "25 Aug 2026",
      },
      {
        id: "queer-owned-says-queer-owned",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "review-appears-immediately",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "star-pickers-follow-your-cursor",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "review-line-breaks",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "review-stars-hint",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "filters-keep-your-place",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "nearby-places-full-cards",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "map-pin-opens-place",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-card-cover-photo",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "persona-banner-reposition",
        category: "feature",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "listing-owner-photo",
        category: "fix",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "persona-savebar-compact",
        category: "improvement",
        date: "25 Aug 2026",
      },
      {
        id: "sharper-photos",
        category: "improvement",
        date: "25 Aug 2026",
      },
      {
        id: "listing-pages-rebuild",
        category: "feature",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "listing-owner-control",
        category: "improvement",
        date: "25 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "persona-banner-framing",
        category: "improvement",
        date: "24 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "card-check-page-rebuild",
        category: "improvement",
        date: "24 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "persona-rights-footer-once",
        category: "improvement",
        date: "24 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "community-card-live-preview",
        category: "improvement",
        date: "24 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "card-co-owner-role",
        category: "fix",
        date: "24 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "profile-community-cards",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "profile-places-directory-cards",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "community-co-owners",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "card-art-counted-as-in-use",
        category: "fix",
        date: "23 Aug 2026",
      },
      {
        id: "community-house-rules",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-removal-bars-return",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-announcements",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-notification-levels",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-invites-any-time",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-join-review-context",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-resources-shelf",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-co-ownership",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-governance-history",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-public-teaser",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-place-and-language",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-welcome-and-search",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-insight-trends",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-pause-reason",
        category: "fix",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-card-covers",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-founded-month",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "card-text-legibility",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "my-communities-cards",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "cards-load-whole",
        category: "improvement",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "pronouns-on-membership-cards",
        category: "feature",
        date: "23 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "printed-membership-cards",
        category: "feature",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "profile-back-to-origin",
        category: "improvement",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "card-holder-open-card",
        category: "improvement",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "card-photo-legibility",
        category: "improvement",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "card-member-photos",
        category: "feature",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "card-two-sides",
        category: "feature",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "cohost-invite-copy",
        category: "fix",
        date: "22 Aug 2026",
      },
      {
        id: "card-backgrounds",
        category: "feature",
        date: "22 Aug 2026",
      },
      {
        id: "card-designer",
        category: "improvement",
        date: "22 Aug 2026",
      },
      {
        id: "membership-cards",
        category: "feature",
        date: "22 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myCards",
          to: routes.myCards,
        },
      },
      {
        id: "push-preview-privacy",
        category: "feature",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "honest-success-states",
        category: "fix",
        date: "21 Aug 2026",
      },
      {
        id: "reports-really-filed",
        category: "fix",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.safety,
        },
      },
      {
        id: "message-previews-and-drafts",
        category: "fix",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "moderation-holds",
        category: "improvement",
        date: "21 Aug 2026",
      },
      {
        id: "housing-listings-stay-reviewed",
        category: "improvement",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "article-titles-render-plain",
        category: "fix",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "communities-hub-hero-restore",
        category: "improvement",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-tags-discovery",
        category: "feature",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-tags",
        category: "feature",
        date: "21 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "account-menu-install-app",
        category: "feature",
        date: "21 Aug 2026",
      },
      {
        id: "homepage-housing-personas-showcase",
        category: "improvement",
        date: "21 Aug 2026",
      },
      {
        id: "resources-guide-rating",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guideRating",
          to: routes.legal,
        },
      },
      {
        id: "resource-listings-and-suggestions",
        category: "feature",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.legal", to: routes.legal },
      },
      {
        id: "admin-sitewide-announcement",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "admin-reports-page",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "magazine-sections-browse",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineSections",
          to: routes.magazineSections,
        },
      },
      {
        id: "magazine-digest-real-send",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "magazine-deck-convert-to-article",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "magazine-writer-read-brief",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "admin-trust-network-cite-evidence",
        category: "fix",
        date: "20 Aug 2026",
      },
      {
        id: "admin-trust-network-ring-detection",
        category: "improvement",
        date: "20 Aug 2026",
      },
      {
        id: "admin-reporter-credibility",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "admin-housing-moderator-role",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "gatherings-manage-attendees-remove-promote",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "myevents-calendar-feed-subscribe",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "gatherings-recap-more-from-host",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "myevents-rsvp-actions-real",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "myevents-block-host-real",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "myevents-reminder-indicator-honest",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "gatherings-edit-date-time-fix",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "gatherings-cancelled-page-real-content",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "gatherings-cohost-roster-visible",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "gatherings-remove-pricing-step",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "messages-message-requests",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "messages-mute-conversation",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "messages-search-in-chat",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "governance-proposals-voting",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "governance-figures-honesty",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "communities-sister-demo-only",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "communities-category-filter",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "communities-archive-reversible",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "changemakers-nomination-reason",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changemakers",
          to: routes.changemakers,
        },
      },
      {
        id: "changemakers-nomination-review",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changemakers",
          to: routes.changemakers,
        },
      },
      {
        id: "changemakers-connect-honest",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.changemakers",
          to: routes.changemakers,
        },
      },
      {
        id: "moderation-assign-to-me",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "moderation-report-history-link",
        category: "improvement",
        date: "20 Aug 2026",
      },
      {
        id: "moderation-resolution-detail",
        category: "fix",
        date: "20 Aug 2026",
      },
      {
        id: "moderation-sla-overdue",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "moderation-bulk-actions-expanded",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "moderation-appeal-integrity",
        category: "fix",
        date: "20 Aug 2026",
      },
      {
        id: "forum-write-rate-limit",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "forum-first-post-accuracy",
        category: "fix",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "forum-lock-reason",
        category: "feature",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "forum-shareable-filters",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "forum-search-hint",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "forum-most-helpful-real",
        category: "fix",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "recognition-locked-badges-honest",
        category: "fix",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.badges", to: routes.badges },
      },
      {
        id: "recognition-vouch-perk-copy",
        category: "fix",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.vouch", to: routes.members },
      },
      {
        id: "recognition-visible-on-profiles",
        category: "feature",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.badges", to: routes.badges },
      },
      {
        id: "vouch-daily-cap",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.vouch", to: routes.members },
      },
      {
        id: "magazine-article-publish-schedule",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-writer-draft-paste-fix",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "magazine-live-discovery",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "culture-submissions-real",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.culture",
          to: routes.culture,
        },
      },
      {
        id: "culture-radio-honest",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.culture",
          to: routes.culture,
        },
      },
      {
        id: "newsletter-unsubscribe",
        category: "feature",
        date: "20 Aug 2026",
      },
      {
        id: "resources-crisis-hotline-coverage",
        category: "fix",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.safety },
      },
      {
        id: "resources-library-consolidated",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.library",
          to: routes.resources,
        },
      },
      {
        id: "resources-guide-freshness",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.library",
          to: routes.resources,
        },
      },
      {
        id: "resources-suggest-edit-expanded",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.library",
          to: routes.resources,
        },
      },
      {
        id: "directory-review-reporting",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-search-pagination",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-edit-suggestions-applied",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "topics-follow-notifications-and-directory",
        category: "feature",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.topics", to: routes.topics },
      },
      {
        id: "search-topics-real-results",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.search", to: routes.search },
      },
      {
        id: "push-devices-list",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.pushDevices",
          to: routes.pushDevices,
        },
      },
      {
        id: "feed-connections-tab",
        category: "feature",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.feed", to: routes.feed },
      },
      {
        id: "connections-report-now-files",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.connections",
          to: routes.connections,
        },
      },
      {
        id: "housing-my-listings",
        category: "feature",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "appeal-outcome-tracking",
        category: "fix",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.appealOutcome",
          to: routes.appealOutcome,
        },
      },
      {
        id: "quickexit-more-pages",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.safety },
      },
      {
        id: "legal-links-reconciled",
        category: "improvement",
        date: "20 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.terms", to: routes.terms },
      },
      {
        id: "hate-crime-resources-linked",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.hateCrime",
          to: routes.hateCrime,
        },
      },
      {
        id: "listing-quick-edit",
        category: "improvement",
        date: "20 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "getting-started-xp-not-awarded-fix",
        category: "fix",
        date: "19 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "badges-levels-v2-redesign",
        category: "feature",
        date: "19 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.badges", to: routes.badges },
      },
      {
        id: "listing-preview-matches-card",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "profile-shapings-editor",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "xp-breakdown",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "profile-hero-rail-redesign",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "profile-rail-stats-redesign",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "profile-who-sees-what-controls",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "profile-your-data-panel",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "profile-board-work-name-qr-updates",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "gathering-venue-directory-link",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "add-to-calendar-picker-redesign",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "local-directory-card-redesign",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "forum-thread-pinning",
        category: "feature",
        date: "18 Aug 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "magazine-desk-notifications-cleanup",
        category: "fix",
        date: "18 Aug 2026",
      },
      {
        id: "volunteer-opportunity-edit-parity",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "local-directory-sort-fix",
        category: "fix",
        date: "18 Aug 2026",
      },
      {
        id: "side-quests-getting-started",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "member-directory-filters-fix",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "directory-ownership-claims",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "session-expired-toast-fix",
        category: "fix",
        date: "18 Aug 2026",
      },
      {
        id: "join-request-form-fix",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "community-pulse-and-insights",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "onboarding-identity-and-notifications",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "getting-started-vouch-fix",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "admin-invite-quota-controls",
        category: "improvement",
        date: "18 Aug 2026",
      },
      {
        id: "invite-approval-email",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "join-request-mutual-member-field",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "post-opportunity-team-picker",
        category: "improvement",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.postVolunteer",
          to: routes.postVolunteer,
        },
      },
      {
        id: "join-request-invite-email",
        category: "fix",
        date: "18 Aug 2026",
      },
      {
        id: "article-editor-header-and-send-on",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "gathering-rsvp-fix",
        category: "fix",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "add-to-calendar-modal",
        category: "feature",
        date: "18 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "recognition-xp",
        category: "feature",
        date: "14 Aug 2026",
      },
      {
        id: "communities-explained",
        category: "improvement",
        date: "14 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.aboutCommunities",
          to: routes.communities,
        },
      },
      {
        id: "smoother-drag-reorder",
        category: "improvement",
        date: "14 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "poem-translations",
        category: "feature",
        date: "14 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "reframe-your-photos",
        category: "feature",
        date: "14 Aug 2026",
      },
      {
        id: "guidelines-agree-self-tick",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "adults-only-explainer-modal",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "unified-date-picker",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "protect-your-work",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "verification-signals-bulk-keyboard",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "excerpt-line-editor-reorder",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "collaborator-member-picker",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "unified-searchable-select",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "persona-date-month-picker",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "verification-request-review",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "verification-audit-trail",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "community-safety-enforcement",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "member-directory-filter-crossfade",
        category: "fix",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "community-settings-persist",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "community-health-explainer",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "modals-cover-full-screen",
        category: "fix",
        date: "13 Aug 2026",
      },
      {
        id: "inbox-menu-dropdown-visibility",
        category: "fix",
        date: "13 Aug 2026",
      },
      {
        id: "governance-editable-finances",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "governance-chart-upgrade",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "landing-live-preview",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "personas-in-directory",
        category: "improvement",
        date: "13 Aug 2026",
      },
      {
        id: "therapist-personas-directory",
        category: "feature",
        date: "13 Aug 2026",
      },
      {
        id: "housing-neighbourhoods-map",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "concern-intake-live",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.governance",
          to: routes.governance,
        },
      },
      {
        id: "housing-outro-band",
        category: "fix",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "gathering-audience-scope",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "unified-pronoun-picker",
        category: "improvement",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "work-profile-skills-focus",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.workProfile",
          to: routes.workProfile,
        },
      },
      {
        id: "profile-personal-fields",
        category: "improvement",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "feed-avatar-to-profile",
        category: "improvement",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "affirming-housing-baseline",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "housing-listing-discovery",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "housing-viewings-reviews",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housingViewings",
          to: routes.housingViewings,
        },
      },
      {
        id: "housing-listing-integrity",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "vouch-multiple-relationships",
        category: "improvement",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "getting-started-checklist",
        category: "feature",
        date: "13 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gettingStarted",
          to: routes.gettingStarted,
        },
      },
      {
        id: "housing-scam-safety-tenant-rights",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.tenantRights",
          to: routes.tenantRights,
        },
      },
      {
        id: "housing-map-area-privacy",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "messaging-safety-block-report-pii",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "flatmate-pronoun-pre-share",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.flatmates",
          to: routes.flatmates,
        },
      },
      {
        id: "flatmate-discovery-mode",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.flatmates",
          to: routes.flatmates,
        },
      },
      {
        id: "vetted-housing-groups",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housingGroups,
        },
      },
      {
        id: "onboarding-set-up-personas-after",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "pin-favorite-chats-inbox-tabs",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "identity-verification-honest-badges",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.flatmates",
          to: routes.flatmates,
        },
      },
      {
        id: "flatmate-explainable-matching",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.flatmates",
          to: routes.flatmates,
        },
      },
      {
        id: "flatmate-safe-space-identity",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.flatmates",
          to: routes.flatmates,
        },
      },
      {
        id: "gatherings-manage-rsvp-recap-live",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "coop-template-portuguese",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housingCoop,
        },
      },
      {
        id: "privacy-policy-refresh",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.privacy",
          to: routes.privacy,
        },
      },
      {
        id: "members-explainer-modal",
        category: "feature",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "invite-request-mutual-email",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.requestInvite",
          to: routes.requestInvite,
        },
      },
      {
        id: "report-form-guide-split",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.reporting,
        },
      },
      {
        id: "safety-page-report-form",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.safety,
        },
      },
      {
        id: "public-profile-eligibility-live",
        category: "improvement",
        date: "12 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "public-profile-eligibility-tracker",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "how-communities-work-page",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.aboutCommunities",
          to: routes.communities,
        },
      },
      {
        id: "guidelines-read-gate",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guidelines",
          to: routes.guidelines,
        },
      },
      {
        id: "guidelines-in-sheet",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.guidelines",
          to: routes.guidelines,
        },
      },
      {
        id: "coming-out-guide-public",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.comingOut",
          to: routes.comingOut,
        },
      },
      {
        id: "poem-editor-v2",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "under18-open-invite",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.library",
          to: routes.library,
        },
      },
      {
        id: "adults-only-explainer",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.terms",
          to: routes.terms,
        },
      },
      {
        id: "persona-excerpt-crash-fix",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "poem-line-break-fix",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "meganav-highlight-illustrations",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "poet-rich-poems",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-editor-drag-reorder",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-item-link-picker-size",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-editor-wide-sheet",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "community-featured-cards",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "media-in-use-references",
        category: "feature",
        date: "11 Aug 2026",
      },
      {
        id: "homepage-featured-photo-fix",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "admin-media-filter-by-uploader",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "persona-preview-banner-bleed",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "magazine-archive-truthful-hero",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.issues,
        },
      },
      {
        id: "persona-families-expansion",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "pole-dancer-persona",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "astrologer-persona",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        // The 11 Aug photo work. It shared the `crisp-profile-photos` id with
        // the 3 Aug entry until 6 Sep, so the same words rendered on two dates.
        // Both shipments were real and distinct: 3 Aug made the profile hero
        // request a resolution matching its slot; 11 Aug (e9b37d2a) made every
        // image ask for the viewer's ACTUAL device pixel ratio instead of a
        // hardcoded 2x, and rewrote the photo picker and the upload field.
        id: "photos-match-your-screen-instead-of-a-guess",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "developer-persona-banner",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-preview-edit-hidden",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-solo-card-wide",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-performance-row-mobile",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "endorse-persona-by-owner-name",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "landing-featured-member-card",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "session-expiry-csrf-fix",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "persona-image-remove-confirm",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-craft-pass",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-audit-hardening",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-followers-owner-view",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-image-reuse-uploads",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-banner-quality",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "modal-close-scroll-jump",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "persona-gallery-multi-add",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-gallery-lightbox",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-gig-images",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-save-all-changes",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-project-links",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "fix-persona-avatar-overlap",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "network-modal-search",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "persona-page-motion",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "endorse-with-note",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-banner-bleed",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-hero-actions-tidy",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "fix-member-filter-collapse",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "fix-persona-hero-theme-colors",
        category: "fix",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "persona-photo-gallery",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "profile-your-network",
        category: "feature",
        date: "11 Aug 2026",
      },
      {
        id: "fix-page-top-nav-overlap",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "nav-rail-redesign",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "persona-photo-enlarge",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "persona-mobile-hero",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "fix-persona-save-conflict",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "magazine-desk-two-tracks",
        category: "feature",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "photo-metadata-strip-hardening",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "fix-persona-cover-overlay-leak",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "members-filter-panel-polish",
        category: "improvement",
        date: "11 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "fix-persona-stage-dark-legibility",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "fix-persona-preview-avatar",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "fix-vouch-success-self-face",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "persona-readiness-estimate",
        category: "improvement",
        date: "11 Aug 2026",
      },
      {
        id: "fix-persona-item-drawer-scroll",
        category: "fix",
        date: "11 Aug 2026",
      },
      {
        id: "my-uploads",
        category: "feature",
        date: "10 Aug 2026",
      },
      {
        id: "profile-photo-picker",
        category: "feature",
        date: "10 Aug 2026",
      },
      {
        id: "fix-persona-image-persistence",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "dark-ghost-button-contrast",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "admin-media-delete-and-preview-fix",
        category: "improvement",
        date: "10 Aug 2026",
      },
      {
        id: "persona-editor-live-preview",
        category: "improvement",
        date: "10 Aug 2026",
      },
      {
        id: "fix-uploaded-avatar-not-showing",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "fix-image-preview-csp",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "use-google-profile-photo",
        category: "feature",
        date: "10 Aug 2026",
      },
      {
        id: "skip-link-keyboard-only",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "enlarge-profile-photo",
        category: "improvement",
        date: "10 Aug 2026",
      },
      {
        id: "tap-notification-to-profile",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "more-push-notifications",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "localized-push-notifications",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "magazine-desk-workspace-nav",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineDesk",
        },
      },
      {
        id: "richer-push-notifications",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "admin-uploaded-images",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.admin-uploaded-images.tag",
        },
      },
      {
        id: "magazine-desk-polish-sweep",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-piece-messaging",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "live-press-kit-real-data",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.pressKit",
          to: routes.pressKit,
        },
      },
      {
        id: "communities-and-home-merged",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "silent-session-recovery",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "magazine-article-versions",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-article-comments",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-desk-live-notifications",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-desk-wave-b-fixes",
        category: "fix",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "magazine-commission-editor-fix",
        category: "fix",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "events-page-utility-redesign",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "magazine-writer-workspace",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazineWriter",
        },
      },
      {
        id: "magazine-issue-production",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "persona-discovery-nudges",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.personas",
          to: routes.subprofiles,
        },
      },
      {
        id: "magazine-deck-editor-redesign",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "persona-directory-redesign",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "persona-editor-redesign",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "magazine-article-editor",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "events-and-my-events-merged",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.events",
          to: routes.events,
        },
      },
      {
        id: "persona-dashboard-redesign",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "magazine-piece-record",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "persona-page-unavailable-reasons",
        category: "improvement",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "saved-and-searched-lists-load",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "magazine-desk-redesign",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.magazine,
        },
      },
      {
        id: "admin-overview-stat-grid-responsive",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "trust-network-mobile-graph-first",
        category: "fix",
        date: "10 Aug 2026",
      },
      {
        id: "persona-pages-redesigned",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "meet-the-table",
        category: "feature",
        date: "10 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "settings-mobile-nav-strips",
        category: "improvement",
        date: "9 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "places-card-mobile-foot",
        category: "fix",
        date: "9 Aug 2026",
      },
      {
        id: "vouch-for-a-safe-space",
        category: "feature",
        date: "9 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safeSpaces",
          to: routes.directory,
        },
      },
      {
        id: "my-events-change-list-live",
        category: "improvement",
        date: "9 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.myEvents",
          to: routes.myEvents,
        },
      },
      {
        id: "applications-inside-work-hub",
        category: "improvement",
        date: "9 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.work",
          to: routes.work,
        },
      },
      {
        id: "invite-only-community-tier",
        category: "fix",
        date: "9 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "navbar-wordmark-no-wrap",
        category: "fix",
        date: "5 Aug 2026",
      },
      {
        id: "mobile-edit-profile-refresh",
        category: "improvement",
        date: "5 Aug 2026",
      },
      {
        id: "mobile-profile-header-refresh",
        category: "improvement",
        date: "5 Aug 2026",
      },
      {
        id: "onboarding-join-and-leave",
        category: "fix",
        date: "5 Aug 2026",
      },
      {
        id: "profile-edit-save-bar-mobile",
        category: "fix",
        date: "5 Aug 2026",
      },
      {
        id: "follow-topics-you-care-about",
        category: "feature",
        date: "5 Aug 2026",
      },
      {
        id: "event-change-alerts",
        category: "feature",
        date: "5 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "forms-that-really-submit",
        category: "improvement",
        date: "5 Aug 2026",
      },
      {
        id: "trust-network-replay-timeline",
        category: "improvement",
        date: "5 Aug 2026",
      },
      {
        id: "pronouns-on-member-cards",
        category: "improvement",
        date: "5 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "trust-network-legend-withdrawn",
        category: "fix",
        date: "5 Aug 2026",
      },
      {
        id: "save-events-for-later",
        category: "feature",
        date: "5 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "collections-are-here",
        category: "feature",
        date: "5 Aug 2026",
      },
      {
        id: "your-mentions-in-one-place",
        category: "feature",
        date: "5 Aug 2026",
      },
      {
        id: "new-moderation-tools",
        category: "improvement",
        date: "5 Aug 2026",
      },
      {
        id: "reports-reach-the-team",
        category: "fix",
        date: "5 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.forum",
          to: routes.forum,
        },
      },
      {
        id: "chat-recovers-after-reconnect",
        category: "improvement",
        date: "5 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "honest-live-states",
        category: "fix",
        date: "5 Aug 2026",
      },
      {
        id: "community-activity-in-your-feed",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "assignable-staff-roles",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.assignable-staff-roles.tag",
          to: routes.members,
        },
      },
      {
        id: "feed-scroll-no-longer-sticks",
        category: "fix",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "fresh-feed-card-layout",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "mobile-profile-top-breathing-room",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "accessible-names-screen-readers",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "feature-communities-cta-jump",
        category: "fix",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.feature-communities-cta-jump.tag",
          to: `${routes.editProfile}#communities`,
        },
      },
      {
        id: "live-homepage-curated-sections",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "featured-homepage-consent-toggle",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.featured-homepage-consent-toggle.tag",
          to: `${routes.settings}?pane=visibility`,
        },
      },
      {
        id: "icons-not-text-symbols",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "message-alerts-out-of-notifications",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "shared-ui-consistency",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "balanced-feed-grid",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.feed",
          to: routes.feed,
        },
      },
      {
        id: "no-sideways-scroll-on-mobile",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "no-placeholder-people-in-live",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "honest-roadmap-promises",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.roadmap",
          to: routes.roadmap,
        },
      },
      {
        id: "invite-resend-and-qr",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.invite-resend-and-qr.tag",
          to: routes.invite,
        },
      },
      {
        id: "smoother-onboarding-first-minutes",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "events-open-at-top",
        category: "fix",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelogArchive:changelog.entries.events-open-at-top.tag",
          to: routes.events,
        },
      },
      {
        id: "chat-header-tap-to-profile",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.chat-header-tap-to-profile.tag",
          to: routes.messages,
        },
      },
      {
        id: "sheet-close-scroll-jump-fix",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "listings-moderation-console",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "mobile-account-you-tab",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "instagram-style-mobile-profile",
        category: "improvement",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "forum-upvotes-tags-search",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.forum-upvotes-tags-search.tag",
          to: routes.forum,
        },
      },
      {
        id: "list-business-wizard-overhaul",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey:
            "changelogArchive:changelog.entries.list-business-wizard-overhaul.tag",
          to: routes.listBusiness,
        },
      },
      {
        id: "mobile-experience-pass",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "magazine-deck-authoring",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "moderation-outcome-notifications",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "community-page-polish",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "job-application-status",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "data-request-history",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "community-settings-controls",
        category: "feature",
        date: "4 Aug 2026",
      },
      {
        id: "feed-keeps-loading",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "faster-first-load",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "readable-text-contrast",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "ios-splash-screens",
        category: "improvement",
        date: "4 Aug 2026",
      },
      {
        id: "removed-content-stays-hidden",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "help-demo-example-live-hidden",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "smaller-help-icon",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "community-rules-and-tags-polish",
        category: "fix",
        date: "4 Aug 2026",
      },
      {
        id: "co-owned-subprofiles",
        category: "feature",
        date: "4 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "smoother-mobile-navigation",
        category: "improvement",
        date: "3 Aug 2026",
      },
      {
        id: "magazine-slide-decks",
        category: "feature",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.issues,
        },
      },
      {
        id: "real-notification-settings",
        category: "feature",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.settings,
        },
      },
      {
        id: "platform-wide-search",
        category: "feature",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.search",
          to: routes.search,
        },
      },
      {
        id: "save-events-communities",
        category: "feature",
        date: "3 Aug 2026",
      },
      {
        id: "invite-revoke-oversight",
        category: "feature",
        date: "3 Aug 2026",
      },
      {
        id: "moderation-completeness",
        category: "improvement",
        date: "3 Aug 2026",
      },
      {
        id: "account-media-safety",
        category: "improvement",
        date: "3 Aug 2026",
      },
      {
        id: "legal-notice-imprint",
        category: "feature",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.imprint",
          to: routes.imprint,
        },
      },
      {
        id: "messages-list-virtualization",
        category: "improvement",
        date: "3 Aug 2026",
      },
      {
        id: "live-mode-honesty-sweep",
        category: "fix",
        date: "3 Aug 2026",
      },
      {
        id: "trust-network-invite-vs-vouch",
        category: "improvement",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.trustNetwork",
        },
      },
      {
        id: "frontend-reliability-hardening",
        category: "fix",
        date: "3 Aug 2026",
      },
      {
        id: "screen-help-signs",
        category: "feature",
        date: "3 Aug 2026",
      },
      {
        id: "crisp-profile-photos",
        category: "fix",
        date: "3 Aug 2026",
      },
      {
        id: "performance-cost-hardening",
        category: "infrastructure",
        date: "3 Aug 2026",
      },
      {
        id: "accessibility-i18n-pwa-hardening",
        category: "improvement",
        date: "3 Aug 2026",
      },
      {
        id: "launch-hardening-p1",
        category: "fix",
        date: "3 Aug 2026",
      },
      {
        id: "remove-listings-from-moderation",
        category: "feature",
        date: "3 Aug 2026",
      },
      {
        id: "sent-invites-status-filter",
        category: "improvement",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.invite",
          to: routes.invite,
        },
      },
      {
        id: "onboarding-one-time-guard",
        category: "fix",
        date: "3 Aug 2026",
      },
      {
        id: "trust-network-replay-by-joins",
        category: "improvement",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.trustNetwork",
        },
      },
      {
        id: "chef-mixologist-therapist-personas",
        category: "feature",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "connections-card-polish",
        category: "fix",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.connections",
          to: routes.connections,
        },
      },
      {
        id: "lightbox-focus-a11y",
        category: "fix",
        date: "3 Aug 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-detail-polish",
        category: "improvement",
        date: "31 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "review-author-avatars",
        category: "feature",
        date: "31 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "verification-in-context",
        category: "improvement",
        date: "31 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-collapsible-filters",
        category: "improvement",
        date: "31 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "safe-spaces-in-directory",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "session-refresh-csrf-race",
        category: "fix",
        date: "30 Jul 2026",
      },
      {
        id: "directory-category-unify",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "messages-badge-count",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "notifications-coverage",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.notifications",
          to: routes.notifications,
        },
      },
      {
        id: "members-collapsible-filters",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "activism-volunteer-merge",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.volunteer",
          to: routes.volunteer,
        },
      },
      {
        id: "spaces-map-pins",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "creatives-subprofile",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "gathering-create-fix",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "moderation-takedowns",
        category: "fix",
        date: "30 Jul 2026",
      },
      {
        id: "directory-photos-crisp",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "admin-role-management",
        category: "infrastructure",
        date: "30 Jul 2026",
      },
      {
        id: "appeal-submission",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.safety",
          to: routes.appealSubmit,
        },
      },
      {
        id: "honest-report-failures",
        category: "fix",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.report },
      },
      {
        id: "directory-filters-and-accurate-recognition",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "navigation-resilience",
        category: "improvement",
        date: "30 Jul 2026",
      },
      {
        id: "search-page-launcher",
        category: "improvement",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.search", to: routes.search },
      },
      {
        id: "donate-honest-live",
        category: "fix",
        date: "30 Jul 2026",
      },
      {
        id: "gathering-manage-coming-soon",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.events,
        },
      },
      {
        id: "search-member-avatars",
        category: "improvement",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.search", to: routes.search },
      },
      {
        id: "search-real-topics",
        category: "fix",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.search", to: routes.search },
      },
      {
        id: "cinema-honest-live",
        category: "fix",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.cinema", to: routes.cinema },
      },
      {
        id: "global-search",
        category: "feature",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.search", to: routes.search },
      },
      {
        id: "studio-coming-soon",
        category: "fix",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.studio", to: routes.studio },
      },
      {
        id: "cinema-live-streaming",
        category: "feature",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.cinema", to: routes.cinema },
      },
      {
        id: "employer-reviews-live",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.employerReviews",
          to: routes.employerReviews,
        },
      },
      {
        id: "block-mute-from-profile",
        category: "feature",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.safety },
      },
      {
        id: "event-push-reminders",
        category: "improvement",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "report-more-surfaces",
        category: "feature",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.safety", to: routes.safety },
      },
      {
        id: "profile-photo-pronouns",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.editProfile",
          to: routes.editProfile,
        },
      },
      {
        id: "mobile-form-keyboard",
        category: "fix",
        date: "30 Jul 2026",
      },
      {
        id: "magazine-real-content",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.magazine",
          to: routes.issues,
        },
      },
      {
        id: "community-roadmap",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.roadmap",
          to: routes.roadmap,
        },
      },
      {
        id: "listing-photos",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "business-page-live",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "business-actions",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "business-reviews-trust",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "business-discovery",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "directory-filters-upgrade",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "public-profile-badge",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "here-for-hero",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "directory-view-switcher",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "profile-links-fix",
        category: "fix",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "subprofiles-showcase",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "real-directory-map",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "reply-threads",
        category: "feature",
        date: "30 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "copy-subprofile",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofilesDashboard,
        },
      },
      {
        id: "smoother-chat",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "safe-space-view-page",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "swipe-members-highlight",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.members",
          to: routes.members,
        },
      },
      {
        id: "mention-names",
        category: "improvement",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "forward-to-groups",
        category: "feature",
        date: "30 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "invite-state-page",
        category: "improvement",
        date: "30 Jul 2026",
      },
      {
        id: "chat-shortcuts",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "events-hub",
        category: "feature",
        date: "29 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.events", to: routes.events },
      },
      {
        id: "gifs-in-chat",
        category: "feature",
        date: "29 Jul 2026",
      },
      {
        id: "privacy-and-speed",
        category: "improvement",
        date: "29 Jul 2026",
      },
      {
        id: "leaner-prerendering",
        category: "infrastructure",
        date: "29 Jul 2026",
      },
      {
        id: "admin-governance-real-data",
        category: "improvement",
        date: "29 Jul 2026",
      },
      {
        id: "sign-in-fix",
        category: "fix",
        date: "29 Jul 2026",
      },
      {
        id: "accessibility-mobile-polish",
        category: "improvement",
        date: "29 Jul 2026",
      },
      {
        id: "platform-hardening",
        category: "infrastructure",
        date: "29 Jul 2026",
      },
      {
        id: "composer-reaction-polish",
        category: "fix",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "chat-mentions",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "group-chats",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "message-search",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "link-previews",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "forward-pin-star",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "read-receipts",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "message-gestures",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "message-drafts",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "offline-outbox",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "typing-indicator",
        category: "improvement",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "moderation-actions",
        category: "fix",
        date: "29 Jul 2026",
      },
      {
        id: "listing-preview-and-ask",
        category: "improvement",
        date: "29 Jul 2026",
      },
      {
        id: "business-map-pin",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "profile-editing",
        category: "feature",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "profile-communities-save",
        category: "fix",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.profile",
          to: routes.accountProfile,
        },
      },
      {
        id: "mention-types",
        category: "improvement",
        date: "29 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "clear-errors",
        category: "improvement",
        date: "29 Jul 2026",
      },
      {
        id: "messaging-reactions",
        category: "fix",
        date: "29 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "event-photos",
        category: "feature",
        date: "28 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.gatherings",
          to: routes.gatherings,
        },
      },
      {
        id: "mentions",
        category: "feature",
        date: "28 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "push-notifications",
        category: "feature",
        date: "28 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.settings",
          to: routes.messages,
        },
      },
      {
        id: "delete-conversation",
        category: "feature",
        date: "28 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "profile-communities",
        category: "feature",
        date: "28 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.communities",
          to: routes.communities,
        },
      },
      {
        id: "subprofiles-upgrade",
        category: "feature",
        date: "25 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "messaging-upgrades",
        category: "feature",
        date: "25 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.messages",
          to: routes.messages,
        },
      },
      {
        id: "housing",
        category: "feature",
        date: "23 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.housing",
          to: routes.housing,
        },
      },
      {
        id: "routing-cleanup",
        category: "fix",
        date: "23 Jul 2026",
      },
      {
        id: "maps",
        category: "feature",
        date: "22 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "genesis",
        category: "infrastructure",
        date: "21 Jul 2026",
      },
      {
        id: "pwa-mobile",
        category: "infrastructure",
        date: "20 Jul 2026",
      },
      {
        id: "deploy-stability",
        category: "fix",
        date: "20 Jul 2026",
      },
      {
        id: "performance-staff",
        category: "improvement",
        date: "19 Jul 2026",
      },
      {
        id: "accessibility",
        category: "improvement",
        date: "18 Jul 2026",
      },
      {
        id: "i18n-complete",
        category: "infrastructure",
        date: "17 Jul 2026",
      },
      {
        id: "subprofiles",
        category: "feature",
        date: "16 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.subprofiles",
          to: routes.subprofiles,
        },
      },
      {
        id: "live-backend",
        category: "infrastructure",
        date: "15 Jul 2026",
      },
      {
        id: "landing",
        category: "improvement",
        date: "6 Jul 2026",
      },
      {
        id: "studio-cinema",
        category: "feature",
        date: "5 Jul 2026",
        tag: { labelKey: "changelog:changelog.tag.cinema", to: routes.cinema },
      },
      {
        id: "tickets",
        category: "feature",
        date: "3 Jul 2026",
      },
      {
        id: "business-directory",
        category: "feature",
        date: "1 Jul 2026",
        tag: {
          labelKey: "changelog:changelog.tag.directory",
          to: routes.directory,
        },
      },
      {
        id: "invite-flow",
        category: "feature",
        date: "30 Jun 2026",
      },
      {
        id: "moderation-trust",
        category: "feature",
        date: "29 Jun 2026",
      },
      {
        id: "communities-forum",
        category: "feature",
        date: "28 Jun 2026",
        tag: { labelKey: "changelog:changelog.tag.forum", to: routes.forum },
      },
      {
        id: "onboarding",
        category: "feature",
        date: "20 Jun 2026",
      },
      {
        id: "launch",
        category: "feature",
        date: "10 Jun 2026",
      },
    ],
  },
];

/** The changelog with every entry's catalog keys attached. */
export const CHANGELOG_DATA: ChangelogYear[] = CHANGELOG_SOURCE.map((year) => ({
  year: year.year,
  entries: year.entries.map(withEntryKeys),
}));
