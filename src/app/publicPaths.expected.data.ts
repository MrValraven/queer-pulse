/**
 * The mounted paths that no access rule matches, each kept public on purpose
 * with the reason it is public. `accessRules.coverage.test.ts` holds every
 * mounted path to a decision: an `ACCESS_RULES` rule in `accessRules.ts`
 * matches it, or it appears here.
 *
 * A new page under no rule fails that spec until it gets one of the two. Gate
 * a members page with a rule; list a page here only when signed-out visitors
 * should reach it, and say why. A path that leaves the route tables, or that a
 * rule starts to match, has to leave this list too.
 *
 * Paths are written as the route tables mount them (`:param` segments
 * included) and sorted by plain string order. Legacy redirects in
 * `routes.redirects.data.ts` are left out: they render only the hop, and the
 * gate then decides the page they land on.
 */
export interface DeliberatelyPublicPath {
  /** The mounted route path, exactly as its route table writes it. */
  path: string;
  /** Why a signed-out visitor may open it. */
  reason: string;
}

export const DELIBERATELY_PUBLIC_PATHS: readonly DeliberatelyPublicPath[] = [
  {
    path: "/about/governance/code-of-conduct",
    reason: "The code of conduct, a public policy page.",
  },
  {
    path: "/about/governance/concern-status",
    reason:
      "Concern status lookup, open so a person who raised a concern can follow it signed out (PRD-261).",
  },
  {
    path: "/about/governance/constitution",
    reason: "The constitution, a public policy page.",
  },
  {
    path: "/about/governance/transparency",
    reason:
      "The transparency report the constitution names, published for everyone.",
  },
  {
    path: "/about/platforms",
    reason: "About page on the platforms QueerPulse runs on.",
  },
  {
    path: "/about/press-kit/archive",
    reason: "Press kit archive for journalists.",
  },
  {
    path: "/about/roadmap",
    reason: "The public roadmap, where every unlaunched surface sends a visit.",
  },
  {
    path: "/about/roadmap/changelog",
    reason: "The public changelog.",
  },
  {
    path: "/auth/invite",
    reason:
      "Invite entry in the auth flow, for people who are not members yet.",
  },
  {
    path: "/auth/invite-code",
    reason:
      "Invite code entry in the auth flow, for people who are not members yet.",
  },
  {
    path: "/auth/invite/:code",
    reason:
      "Invite link landing in the auth flow, for people who are not members yet.",
  },
  {
    path: "/auth/request-invite/status",
    reason: "Invite request status, for people who are not members yet.",
  },
  {
    path: "/barter/:id",
    reason: "Retired link that redirects to the gated `/work/barter/:id`.",
  },
  {
    path: "/cards/verify/:token",
    reason:
      "Membership card check a venue opens from a scanned card; the backend read takes an optional session.",
  },
  {
    path: "/film",
    reason:
      "Short Cinema link: signed out it shows the Cinema teaser, like the public `/cinema`.",
  },
  {
    path: "/for/businesses",
    reason: "Audience marketing page.",
  },
  {
    path: "/for/communities",
    reason: "Audience marketing page.",
  },
  {
    path: "/for/performers",
    reason: "Audience marketing page.",
  },
  {
    path: "/for/practitioners",
    reason: "Audience marketing page.",
  },
  {
    path: "/genesis",
    reason: "First admin claim for a fresh install; its status read is public.",
  },
  {
    path: "/housing/:slug",
    reason: "Retired link that redirects to the gated `/local/housing/:slug`.",
  },
  {
    path: "/invite/:code",
    reason: "Retired invite link that redirects to `/auth/invite/:code`.",
  },
  {
    path: "/jobs/:slug",
    reason: "Retired link that redirects to the gated `/work/jobs/:slug`.",
  },
  {
    path: "/landlord-reply",
    reason:
      "A landlord's right of reply, a form for someone with no account (PRD-249).",
  },
  {
    path: "/landlord/:slug",
    reason: "Retired link that redirects to the gated `/work/landlord/:slug`.",
  },
  {
    path: "/local/safe-spaces/:slug",
    reason:
      "Retired safe-space link that redirects to the business page in the gated directory.",
  },
  {
    path: "/magazine",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/article",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/author",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/author/:slug",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/authors",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/deck",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/decks",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/issue",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/issue/:number",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/issues",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/search",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/sections",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/sections/:section",
    reason: "The magazine, public reading.",
  },
  {
    path: "/magazine/story",
    reason: "Retired story link that redirects to its magazine article.",
  },
  {
    path: "/magazine/story-safety",
    reason: "Retired story link that redirects to its magazine article.",
  },
  {
    path: "/magazine/story-tomas",
    reason: "Retired story link that redirects to its magazine article.",
  },
  {
    path: "/mentorship/:slug",
    reason:
      "Retired link that redirects to the gated `/work/mentorship/:slug`.",
  },
  {
    path: "/p/:handle",
    reason:
      "Standalone persona page; its backend read is public (see the `/subprofiles` rule).",
  },
  {
    path: "/partner/:slug",
    reason: "Retired link that redirects to the gated `/about/partners/:slug`.",
  },
  {
    path: "/play/:code",
    reason: "Pulse Live join page, open so a guest can join a game signed out.",
  },
  {
    path: "/play/tv",
    reason:
      "Pulse Live TV pairing page, open so a TV with no session can pair.",
  },
  {
    path: "/policies/imprint",
    reason: "Legal imprint, a public policy page.",
  },
  {
    path: "/policies/privacy/data-request",
    reason: "Data request form, open to anyone whose data we hold.",
  },
  {
    path: "/profile/:slug",
    reason: "Retired link that redirects to the gated `/members/:slug`.",
  },
  {
    path: "/public-profile",
    reason: "The public profile page, public by design.",
  },
  {
    path: "/public-profile/:slug",
    reason: "A member's addressable public profile, public by design.",
  },
  {
    path: "/resources",
    reason:
      "The resources library, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/101",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/accessible-lisbon",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/art-crit-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/coming-out-at-work",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/community-privacy",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/disability-healthcare",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/first-meetup-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/glossary",
    reason: "The glossary, public like the rest of the library.",
  },
  {
    path: "/resources/group-show-archive",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/guide/:slug",
    reason: "A managed resource guide, public like the rest of the library.",
  },
  {
    path: "/resources/guides",
    reason:
      "Index of every resource guide, public like the rest of the library.",
  },
  {
    path: "/resources/harm-reduction",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/ingredients-map",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/intersectionality",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/lgbtq-aging-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/library",
    reason: "Redirect inside the public resources library.",
  },
  {
    path: "/resources/mental-health",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/oral-history-project",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/peer-support",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/pronouns-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/qtipoc-archive",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/qtipoc-organisations",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/queer-paediatricians",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/running-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/school-forms-guide",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/sexual-health",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/shared-equipment",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/sober",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/spoon-theory",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/trans-healthcare",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/trans-hub",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/resources/wellbeing",
    reason:
      "A resource guide, public so support reaches people who are not signed in.",
  },
  {
    path: "/safe-space/:slug",
    reason:
      "Retired safe-space link that redirects to the business page in the gated directory.",
  },
  {
    path: "/safety/appeal",
    reason:
      "Appeal against a moderation decision, for an account the member gate turns away.",
  },
  {
    path: "/safety/appeal-outcome",
    reason: "Appeal outcome, for an account the member gate turns away.",
  },
  {
    path: "/safety/reporting",
    reason: "Reporting guide, a public safety page.",
  },
  {
    path: "/space/:slug",
    reason:
      "Retired link that redirects to the gated `/local/directory/:slug`.",
  },
  {
    path: "/system/account-banned",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/account-locked",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/account-suspended",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/invite-expired",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/maintenance",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/offline",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/pwa-prompt",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/status",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/system/verification-needed",
    reason:
      "System state page an account or a visitor lands on outside a session.",
  },
  {
    path: "/topic/:tag",
    reason:
      "Topic feed by tag, ungated today; its backend reads need a member session.",
  },
  {
    path: "/topics",
    reason:
      "Topics directory, ungated today; its backend reads need a member session.",
  },
  {
    path: "/volunteer-opportunity/:slug",
    reason:
      "Retired link that redirects to the gated volunteer opportunity page.",
  },
];
