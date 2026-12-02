import type { Cause, Commit } from "./volunteering.api";

/**
 * Per-domain react-query key factory for the volunteering / opportunities
 * domain. `demoMode` sits **LAST** in every key (audit P1-10 recommendation), so
 * the read site (query definition) and the write site (mutation invalidation)
 * share one source of truth and can never drift. The previous bug invalidated
 * `["opportunity", slug]` / `["opportunity-signups", slug]`, which put the slug
 * where the query held `demoMode`, so a signup / withdrawal / close never
 * refreshed the detail or roster.
 *
 * Use `.detail` / `.list` / `.signups` where a query is DEFINED; use the `*Root`
 * prefixes to INVALIDATE every matching query after a mutation.
 */
/** The `viewer` segment of `opportunityKeys.detail` for a signed-out reader. */
export const OPPORTUNITY_ANONYMOUS_VIEWER = "anonymous";

export const opportunityKeys = {
  detailRoot: ["opportunity"] as const,
  /** The detail carries viewer flags (`mySignup`, `canReviewApplicants`,
   *  `poster`, the named team), so the viewer is part of the key: the signed-in
   *  member's id, or `OPPORTUNITY_ANONYMOUS_VIEWER`. A copy fetched signed out
   *  can then never stand in for the member after they sign in. Invalidation
   *  still goes through `detailRoot`, which matches every viewer. */
  detail: (slug: string | undefined, viewer: string, demoMode: boolean) =>
    ["opportunity", slug, viewer, demoMode] as const,

  listRoot: ["opportunities"] as const,
  list: (params: { cause?: Cause; commit?: Commit }, demoMode: boolean) =>
    ["opportunities", params, demoMode] as const,

  /** A community's Volunteering tab: its open opportunities. Create, edit,
   *  close and an applicant decision can each change which are open (or how
   *  full they are), so those mutations invalidate the root. */
  communityRoot: ["community-opportunities"] as const,
  community: (slug: string, demoMode: boolean) =>
    ["community-opportunities", slug, demoMode] as const,

  signupsRoot: ["opportunity-signups"] as const,
  signups: (slug: string | undefined, demoMode: boolean) =>
    ["opportunity-signups", slug, demoMode] as const,

  /** The viewer's own confirmed sessions/hours. Invalidated after a poster
   *  confirms a session, since the same viewer can be both. */
  contributionRoot: ["volunteer-contribution"] as const,
  contribution: (demoMode: boolean) =>
    ["volunteer-contribution", demoMode] as const,

  /** SEC-112. The viewer's pending team invites. Accepting or declining one
   *  invalidates the root, together with `detailRoot`. */
  teamInvitesRoot: ["volunteer-team-invites"] as const,
  teamInvites: (demoMode: boolean) =>
    ["volunteer-team-invites", demoMode] as const,
};
