import type { Catalog } from "../../types";

/** Shared chrome: brand, primary CTAs, cross-cutting UI verbs, and examples. */
export const common: Catalog = {
  // Brand

  // Primary CTAs
  "cta.backHome": "Back to home",
  "cta.signIn": "Sign in",
  "cta.search": "Search",

  // Shared "Ask to join" CTA (JoinCta): one label per join-request source
  "joinCta.label": "Ask to join",
  "joinCta.nextStep": "A few questions, read by our team, answer in a few days",
  "joinCta.label.members": "Ask to join and meet members",
  "joinCta.label.personas": "Ask to join and browse personas",
  "joinCta.label.housing": "Ask to join and see the housing board",
  "joinCta.label.network": "Ask to join the network",
  "joinCta.label.employerReviews": "Ask to join and read employer reviews",
  "joinCta.label.events": "Ask to join and see every event",
  "joinCta.label.communities": "Ask to join and find your communities",
  "joinCta.label.care": "Ask to join and find sliding-scale care",
  "joinCta.label.peerSupport": "Ask to join and find peer support",
  "joinCta.label.forum": "Ask to join and read the forum",
  "joinCta.label.rsvp": "Ask to join and RSVP",
  "joinCta.label.fullProfile": "Ask to join and see the full profile",
  "joinCta.label.seeEvent": "Ask to join and see this event",
  "joinCta.label.messageMember": "Ask to join and message {name}",
  "joinCta.inlineStart.label": "What should we call you?",
  "joinCta.inlineStart.placeholder": "Your name",
  "joinCta.inlineStart.cta": "Start my request",

  // Language switcher
  "language.label": "Language",
  "language.en": "English",
  "language.pt": "Português",

  // Optimistic-write failures — shown when a save/remove is rolled back because
  // the API call failed (SavedProvider, DraftsProvider).
  "toast.saveFailed": "That didn't save. Check your connection and try again.",
  "toast.removeFailed":
    "That didn't update. Check your connection and try again.",

  // Reusable branded query-error state (a failed live fetch) — shown by pages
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
