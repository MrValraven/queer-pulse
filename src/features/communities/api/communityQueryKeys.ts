import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type { Language } from "../../../shared/i18n/types";
import type { CommunityBanRatificationStatus } from "./communityBanRatifications.api";
import type { CommunityGovernanceLogAction } from "./communityGovernanceLog.api";
import type { CommunitiesListQuery } from "./useCommunities";

/**
 * Every query key the communities feature caches under, in one place.
 *
 * Why the scope sits in every key: a demo answer and a live answer must never
 * share a cache entry. ADR 0002 traces a past persona leak to demo data and
 * live data meeting on one surface, and a key without its scope is how the
 * cache would let that happen again after a runtime switch of the demo toggle.
 *
 * The slot rule. A family that already carried `demoMode` keeps its key byte
 * for byte, in the same position with the same extra parts, so callers
 * outside the seam that still pass `useDemoMode()` keep matching. A family
 * that had no mode gets the boolean appended LAST, so every prefix used today
 * still matches. One family keeps an older shape on purpose: the ownership
 * offers mark demo with a trailing `"demo"` and leave the live key unmarked,
 * exactly as `useCommunityOwnershipOffers.ts` writes them.
 *
 * Invalidations, cancels, `setQueriesData` and `useIsFetching` use
 * `communityKeyRoots`. Each root is scope-free and byte-identical to the
 * literal those calls use today, so a write still reaches both scopes the way
 * it does now. Reads use `communityQueryKeys` (callers holding a `demoMode`
 * boolean) or `communityKeysFor(scope)` (hooks reading through the source
 * seam); both build the same arrays.
 *
 * `["join-requests", ...]` never holds a boolean at index 1: the admin queue's
 * `isPlatformQueueQuery` (src/features/admin/api/useUpdateJoinRequestNote.ts)
 * tells its own entries apart by exactly that slot.
 *
 * Badge keys live in `../badges/api/communityBadgeKeys.ts` and stay there.
 */

/** Scope-free prefixes, one per family, for every call that must reach both scopes. */
export const communityKeyRoots = {
  detail: (slug: string | undefined) => ["community", slug] as const,
  /** Every directory list, the suggested rail and the featured card. */
  directory: ["communities"] as const,
  suggested: ["communities", "suggested"] as const,
  featured: ["communities", "featured"] as const,
  myCommunities: ["my-communities"] as const,
  subcommunities: ["subcommunities"] as const,
  roster: (slug: string | undefined) => ["roster", slug] as const,
  rosterSearch: (slug: string | undefined) => ["rosterSearch", slug] as const,
  /** The posts list and every single-post key of one community. */
  posts: (slug: string | undefined) => ["community-posts", slug] as const,
  postSearch: (slug: string | undefined) =>
    ["community-posts-search", slug] as const,
  /** Every loaded replies list of one community. */
  postReplies: (slug: string | undefined) =>
    ["community-post-replies", slug] as const,
  /** The loaded replies of one post. */
  postRepliesOfPost: (slug: string | undefined, postId: string | undefined) =>
    ["community-post-replies", slug, postId] as const,
  postHistory: (slug: string | undefined) =>
    ["community-post-history", slug] as const,
  replyHistory: (slug: string | undefined) =>
    ["community-reply-history", slug] as const,
  joinRequests: (slug: string | undefined) => ["join-requests", slug] as const,
  gateCard: (slug: string | undefined) =>
    ["community-gate-card", slug] as const,
  rules: (slug: string | undefined) => ["community-rules", slug] as const,
  /** Every community's pulse (event hosting and opportunity writes). */
  pulse: ["community-pulse"] as const,
  pulseOf: (slug: string | undefined) => ["community-pulse", slug] as const,
  /** Every community's upcoming events lane. */
  upcomingGatherings: ["community-upcoming-gatherings"] as const,
  upcomingGatheringsOf: (slug: string | undefined) =>
    ["community-upcoming-gatherings", slug] as const,
  invites: (slug: string | undefined) => ["community-invites", slug] as const,
  myInvites: ["my-community-invites"] as const,
  inviteCandidates: (slug: string | undefined) =>
    ["community-invite-candidates", slug] as const,
  reports: (slug: string | undefined) => ["community-reports", slug] as const,
  bans: (slug: string | undefined) => ["community-bans", slug] as const,
  banRatifications: (slug: string | undefined) =>
    ["community-ban-ratifications", slug] as const,
  banEvasionFlags: (slug: string | undefined) =>
    ["community-ban-evasion-flags", slug] as const,
  banEvasionEscalations: (slug: string | undefined) =>
    ["community-ban-evasion-escalations", slug] as const,
  governanceLog: (slug: string | undefined) =>
    ["community-governance-log", slug] as const,
  insights: (slug: string | undefined) => ["community-insights", slug] as const,
  ownerReview: (slug: string | undefined) =>
    ["community-owner-review", slug] as const,
  freezeDetail: (slug: string | undefined) =>
    ["community-freeze-detail", slug] as const,
  related: (slug: string | undefined) => ["community-related", slug] as const,
  myDigest: ["my-community-digest"] as const,
  preferences: (slug: string | undefined) =>
    ["community-preferences", slug] as const,
  resources: (slug: string | undefined) =>
    ["community-resources", slug] as const,
  giving: (slug: string | undefined) => ["community-giving", slug] as const,
  /** The mode sits at index 1 of this family, so its only scope-free prefix is the bare name. */
  supportOffers: ["community-support-offers"] as const,
  tagRequests: (slug: string | undefined) =>
    ["community-tag-requests", slug] as const,
  spaceRequest: (slug: string) => ["space-request", slug] as const,
  ownershipOffer: (slug: string) =>
    ["community-ownership-offer", slug] as const,
  myOwnershipOffers: ["my-community-ownership-offers"] as const,
  handleTaken: ["community-handle-taken"] as const,
};

/** Full keys, `demoMode` first, for callers that hold the boolean. */
export const communityQueryKeys = {
  detail: (demoMode: boolean, slug: string | undefined, language: Language) =>
    ["community", slug, language, demoMode] as const,
  directory: (
    demoMode: boolean,
    params: CommunitiesListQuery,
    language: Language,
    demoSourceKey: string | null,
  ) => ["communities", demoMode, params, language, demoSourceKey] as const,
  suggested: (demoMode: boolean) =>
    ["communities", "suggested", demoMode] as const,
  featured: (demoMode: boolean, language: Language) =>
    ["communities", "featured", demoMode, language] as const,
  myCommunities: (demoMode: boolean, language: Language) =>
    ["my-communities", language, demoMode] as const,
  subcommunities: (
    demoMode: boolean,
    slug: string | undefined,
    language: Language,
  ) => ["subcommunities", demoMode, slug, language] as const,
  roster: (demoMode: boolean, slug: string | undefined, language: Language) =>
    ["roster", slug, demoMode, language] as const,
  rosterSearch: (
    demoMode: boolean,
    slug: string | undefined,
    searchTerm: string,
    language: Language,
  ) => ["rosterSearch", slug, searchTerm, demoMode, language] as const,
  posts: (demoMode: boolean, slug: string | undefined) =>
    ["community-posts", slug, demoMode] as const,
  post: (
    demoMode: boolean,
    slug: string | undefined,
    postId: string | undefined,
  ) => ["community-posts", slug, "post", postId, demoMode] as const,
  postSearch: (
    demoMode: boolean,
    slug: string | undefined,
    trimmedTerm: string,
  ) => ["community-posts-search", slug, trimmedTerm, demoMode] as const,
  postReplies: (demoMode: boolean, slug: string, postId: string | undefined) =>
    ["community-post-replies", slug, postId, demoMode] as const,
  postHistory: (demoMode: boolean, slug: string, postId: string | undefined) =>
    ["community-post-history", slug, postId, demoMode] as const,
  replyHistory: (
    demoMode: boolean,
    slug: string,
    postId: string | undefined,
    replyId: string | undefined,
  ) => ["community-reply-history", slug, postId, replyId, demoMode] as const,
  joinRequests: (demoMode: boolean, slug: string | undefined) =>
    ["join-requests", slug, demoMode] as const,
  gateCard: (demoMode: boolean, slug: string | undefined) =>
    ["community-gate-card", slug, demoMode] as const,
  rules: (demoMode: boolean, slug: string | undefined) =>
    ["community-rules", slug, demoMode] as const,
  pulse: (demoMode: boolean, slug: string | undefined) =>
    ["community-pulse", slug, demoMode] as const,
  upcomingGatherings: (demoMode: boolean, slug: string | undefined) =>
    ["community-upcoming-gatherings", slug, demoMode] as const,
  invites: (demoMode: boolean, slug: string | undefined) =>
    ["community-invites", slug, demoMode] as const,
  myInvites: (demoMode: boolean) => ["my-community-invites", demoMode] as const,
  inviteCandidates: (
    demoMode: boolean,
    slug: string,
    trimmedSearchTerm: string,
  ) =>
    ["community-invite-candidates", slug, demoMode, trimmedSearchTerm] as const,
  reports: (demoMode: boolean, slug: string | undefined) =>
    ["community-reports", slug, demoMode] as const,
  bans: (demoMode: boolean, slug: string | undefined) =>
    ["community-bans", slug, demoMode] as const,
  banRatifications: (
    demoMode: boolean,
    slug: string | undefined,
    status: CommunityBanRatificationStatus,
  ) => ["community-ban-ratifications", slug, demoMode, status] as const,
  banEvasionFlags: (
    demoMode: boolean,
    slug: string | undefined,
    joinRequestIds: readonly string[],
  ) =>
    [
      "community-ban-evasion-flags",
      slug,
      demoMode,
      // Sorted so that a queue re-ordering on its own does not look like a new
      // question. Adding a page of rows genuinely is one, and does refetch.
      [...joinRequestIds].sort().join(","),
    ] as const,
  banEvasionEscalations: (demoMode: boolean, slug: string | undefined) =>
    ["community-ban-evasion-escalations", slug, demoMode] as const,
  governanceLog: (
    demoMode: boolean,
    slug: string | undefined,
    page: number,
    action: CommunityGovernanceLogAction | undefined,
  ) =>
    [
      "community-governance-log",
      slug,
      demoMode,
      page,
      action ?? "all",
    ] as const,
  insights: (demoMode: boolean, slug: string | undefined) =>
    ["community-insights", slug, demoMode] as const,
  ownerReview: (demoMode: boolean, slug: string | undefined) =>
    ["community-owner-review", slug, demoMode] as const,
  freezeDetail: (demoMode: boolean, slug: string | undefined) =>
    ["community-freeze-detail", slug, demoMode] as const,
  related: (demoMode: boolean, slug: string | undefined) =>
    ["community-related", slug, demoMode] as const,
  myDigest: (demoMode: boolean) => ["my-community-digest", demoMode] as const,
  preferences: (demoMode: boolean, slug: string | undefined) =>
    ["community-preferences", slug, demoMode] as const,
  resources: (demoMode: boolean, slug: string | undefined) =>
    ["community-resources", slug, demoMode] as const,
  giving: (demoMode: boolean, slug: string | undefined, language: Language) =>
    ["community-giving", slug, demoMode, language] as const,
  /** Every language of one community's giving in one scope, for the live save's `setQueriesData`. */
  givingAnyLanguage: (demoMode: boolean, slug: string | undefined) =>
    ["community-giving", slug, demoMode] as const,
  supportOffers: (demoMode: boolean, slug: string | undefined) =>
    ["community-support-offers", demoMode, slug] as const,
  tagRequests: (demoMode: boolean, slug: string | undefined) =>
    ["community-tag-requests", slug, demoMode] as const,
  spaceRequest: (demoMode: boolean, slug: string) =>
    ["space-request", slug, demoMode] as const,
  ownershipOffer: (demoMode: boolean, slug: string) =>
    demoMode
      ? (["community-ownership-offer", slug, "demo"] as const)
      : (["community-ownership-offer", slug] as const),
  myOwnershipOffers: (demoMode: boolean) =>
    demoMode
      ? (["my-community-ownership-offers", "demo"] as const)
      : (["my-community-ownership-offers"] as const),
  handleTaken: (demoMode: boolean, handle: string) =>
    ["community-handle-taken", handle, demoMode] as const,
};

/**
 * `communityQueryKeys` with the mode slot filled from a source scope, for
 * hooks that read through `useCommunitySource`. Every array matches the one
 * `communityQueryKeys` builds for the same mode byte for byte, so a key
 * written here and one written outside the seam still meet.
 */
export function communityKeysFor(scope: SourceScope) {
  const demoMode = isDemoScope(scope);
  return {
    detail: (slug: string | undefined, language: Language) =>
      communityQueryKeys.detail(demoMode, slug, language),
    directory: (
      params: CommunitiesListQuery,
      language: Language,
      demoSourceKey: string | null,
    ) =>
      communityQueryKeys.directory(demoMode, params, language, demoSourceKey),
    suggested: () => communityQueryKeys.suggested(demoMode),
    featured: (language: Language) =>
      communityQueryKeys.featured(demoMode, language),
    myCommunities: (language: Language) =>
      communityQueryKeys.myCommunities(demoMode, language),
    subcommunities: (slug: string | undefined, language: Language) =>
      communityQueryKeys.subcommunities(demoMode, slug, language),
    roster: (slug: string | undefined, language: Language) =>
      communityQueryKeys.roster(demoMode, slug, language),
    rosterSearch: (
      slug: string | undefined,
      searchTerm: string,
      language: Language,
    ) => communityQueryKeys.rosterSearch(demoMode, slug, searchTerm, language),
    posts: (slug: string | undefined) =>
      communityQueryKeys.posts(demoMode, slug),
    post: (slug: string | undefined, postId: string | undefined) =>
      communityQueryKeys.post(demoMode, slug, postId),
    postSearch: (slug: string | undefined, trimmedTerm: string) =>
      communityQueryKeys.postSearch(demoMode, slug, trimmedTerm),
    postReplies: (slug: string, postId: string | undefined) =>
      communityQueryKeys.postReplies(demoMode, slug, postId),
    postHistory: (slug: string, postId: string | undefined) =>
      communityQueryKeys.postHistory(demoMode, slug, postId),
    replyHistory: (
      slug: string,
      postId: string | undefined,
      replyId: string | undefined,
    ) => communityQueryKeys.replyHistory(demoMode, slug, postId, replyId),
    joinRequests: (slug: string | undefined) =>
      communityQueryKeys.joinRequests(demoMode, slug),
    gateCard: (slug: string | undefined) =>
      communityQueryKeys.gateCard(demoMode, slug),
    rules: (slug: string | undefined) =>
      communityQueryKeys.rules(demoMode, slug),
    pulse: (slug: string | undefined) =>
      communityQueryKeys.pulse(demoMode, slug),
    upcomingGatherings: (slug: string | undefined) =>
      communityQueryKeys.upcomingGatherings(demoMode, slug),
    invites: (slug: string | undefined) =>
      communityQueryKeys.invites(demoMode, slug),
    myInvites: () => communityQueryKeys.myInvites(demoMode),
    inviteCandidates: (slug: string, trimmedSearchTerm: string) =>
      communityQueryKeys.inviteCandidates(demoMode, slug, trimmedSearchTerm),
    reports: (slug: string | undefined) =>
      communityQueryKeys.reports(demoMode, slug),
    bans: (slug: string | undefined) => communityQueryKeys.bans(demoMode, slug),
    banRatifications: (
      slug: string | undefined,
      status: CommunityBanRatificationStatus,
    ) => communityQueryKeys.banRatifications(demoMode, slug, status),
    banEvasionFlags: (
      slug: string | undefined,
      joinRequestIds: readonly string[],
    ) => communityQueryKeys.banEvasionFlags(demoMode, slug, joinRequestIds),
    banEvasionEscalations: (slug: string | undefined) =>
      communityQueryKeys.banEvasionEscalations(demoMode, slug),
    governanceLog: (
      slug: string | undefined,
      page: number,
      action: CommunityGovernanceLogAction | undefined,
    ) => communityQueryKeys.governanceLog(demoMode, slug, page, action),
    insights: (slug: string | undefined) =>
      communityQueryKeys.insights(demoMode, slug),
    ownerReview: (slug: string | undefined) =>
      communityQueryKeys.ownerReview(demoMode, slug),
    freezeDetail: (slug: string | undefined) =>
      communityQueryKeys.freezeDetail(demoMode, slug),
    related: (slug: string | undefined) =>
      communityQueryKeys.related(demoMode, slug),
    myDigest: () => communityQueryKeys.myDigest(demoMode),
    preferences: (slug: string | undefined) =>
      communityQueryKeys.preferences(demoMode, slug),
    resources: (slug: string | undefined) =>
      communityQueryKeys.resources(demoMode, slug),
    giving: (slug: string | undefined, language: Language) =>
      communityQueryKeys.giving(demoMode, slug, language),
    givingAnyLanguage: (slug: string | undefined) =>
      communityQueryKeys.givingAnyLanguage(demoMode, slug),
    supportOffers: (slug: string | undefined) =>
      communityQueryKeys.supportOffers(demoMode, slug),
    tagRequests: (slug: string | undefined) =>
      communityQueryKeys.tagRequests(demoMode, slug),
    spaceRequest: (slug: string) =>
      communityQueryKeys.spaceRequest(demoMode, slug),
    ownershipOffer: (slug: string) =>
      communityQueryKeys.ownershipOffer(demoMode, slug),
    myOwnershipOffers: () => communityQueryKeys.myOwnershipOffers(demoMode),
    handleTaken: (handle: string) =>
      communityQueryKeys.handleTaken(demoMode, handle),
  } satisfies Record<keyof typeof communityQueryKeys, unknown>;
}

export type CommunityKeys = ReturnType<typeof communityKeysFor>;
