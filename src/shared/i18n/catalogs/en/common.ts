import type { Catalog } from "../../types";

/** Shared chrome: brand, primary CTAs, cross-cutting UI verbs, and examples. */
export const common: Catalog = {
  // Brand

  // Primary CTAs
  "cta.back": "Back",
  "cta.backHome": "Back to home",
  "cta.signIn": "Sign in",
  "cta.search": "Search",

  // Shared "Join QueerPulse" CTA (JoinCta): one label per join-request source
  "joinCta.label": "Join QueerPulse",
  "joinCta.label.navbar": "Ask to join",
  "joinCta.label.members": "Join QueerPulse to meet members",
  "joinCta.label.personas": "Join QueerPulse to browse personas",
  "joinCta.label.housing": "Join QueerPulse to see the housing board",
  "joinCta.label.network": "Join the QueerPulse network",
  "joinCta.label.employerReviews": "Join QueerPulse to read employer reviews",
  "joinCta.label.events": "Join QueerPulse to see every event",
  "joinCta.label.communities": "Join QueerPulse to find your communities",
  "joinCta.label.care": "Join QueerPulse to find sliding-scale care",
  "joinCta.label.peerSupport": "Join QueerPulse to find peer support",
  "joinCta.label.forum": "Join QueerPulse to read the forum",
  "joinCta.label.rsvp": "Join QueerPulse to RSVP",
  "joinCta.label.fullProfile": "Join QueerPulse to see the full profile",
  "joinCta.label.seeEvent": "Join QueerPulse to see this event",
  "joinCta.label.messageMember": "Join QueerPulse to message {name}",
  "joinCta.label.meetMember": "Join QueerPulse to meet {name}",

  // Language switcher
  "language.label": "Language",
  "language.en": "English",
  "language.pt": "Português",

  // Optimistic-write failures, shown when a save/remove is rolled back because
  // the API call failed (SavedProvider, DraftsProvider).
  "toast.saveFailed": "That didn't save. Check your connection and try again.",
  "toast.removeFailed":
    "That didn't update. Check your connection and try again.",

  // Reusable branded query-error state (a failed live fetch), shown by pages
  // that swap their whole board for a retryable error instead of a false-empty
  // or an eternal skeleton (events hub, community detail, admin moderation).
  "error.title": "Something went wrong",
  "error.description":
    "We couldn't load this right now. Check your connection and try again.",
  "error.retry": "Try again",
  // ENG-501: the inline footer line when only the NEXT page of a list failed.
  "error.loadMore": "We couldn't load more right now.",

  // Interpolation + pluralization examples (proves the helpers, and reusable).
  "greeting.welcome": "Welcome back, {name}",
  "members.count_one": "{count} member",
  "members.count_other": "{count} members",

  // Trust Network admin inspector's real deep-link into the moderation queue
  // (replaces two fake-success buttons that fired a toast and did nothing).
  // Lives here rather than admin.ts, which another change owns this wave.
  "cta.openModerationQueue": "Open in moderation queue",
  "toast.openedModerationQueue":
    "Opened {name}'s reports in the moderation queue.",
  "member.inactiveLabel": "[deactivated member]",
};
