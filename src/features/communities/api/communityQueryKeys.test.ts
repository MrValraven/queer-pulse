import { describe, expect, it } from "vitest";
import type { SourceScope } from "../../../shared/api/sourceScope";
import {
  communityKeyRoots,
  communityKeysFor,
  communityQueryKeys,
} from "./communityQueryKeys";
import type { CommunitiesListQuery } from "./useCommunities";

/**
 * Pins every community key family against the literal the hooks build today
 * (file:line above each case, under src/features/communities). The expected
 * arrays are written by hand so a drift in the builder fails here first.
 */

const SLUG = "queer-climbers";
const POST_ID = "post-1";
const REPLY_ID = "reply-1";
const LIST_PARAMS: CommunitiesListQuery = { filter: "mine", page: 1 };
const DEMO_SOURCE_KEY = "queer-climbers:Queer Climbers";

interface KeyCase {
  family: string;
  build: (demoMode: boolean) => readonly unknown[];
  buildFromScope: (scope: SourceScope) => readonly unknown[];
  roots: readonly (readonly unknown[])[];
  expectedRoots: readonly (readonly unknown[])[];
  expectedDemo: readonly unknown[];
  expectedLive: readonly unknown[];
}

const KEY_CASES: KeyCase[] = [
  // api/useCommunity.ts:279 ["community", slug, language]; root used by
  // api/useCommunityJoin.ts:115 and giving/useGivingTab.ts:64
  {
    family: "detail",
    build: (demoMode) => communityQueryKeys.detail(demoMode, SLUG, "en"),
    buildFromScope: (scope) => communityKeysFor(scope).detail(SLUG, "en"),
    roots: [communityKeyRoots.detail(SLUG)],
    expectedRoots: [["community", SLUG]],
    expectedDemo: ["community", SLUG, "en", true],
    expectedLive: ["community", SLUG, "en", false],
  },
  // api/useCommunities.ts:188 ["communities", demoMode, params, language, demoSourceKey];
  // root used by api/useCommunityJoin.ts:119
  {
    family: "directory",
    build: (demoMode) =>
      communityQueryKeys.directory(
        demoMode,
        LIST_PARAMS,
        "pt",
        DEMO_SOURCE_KEY,
      ),
    buildFromScope: (scope) =>
      communityKeysFor(scope).directory(LIST_PARAMS, "pt", DEMO_SOURCE_KEY),
    roots: [communityKeyRoots.directory],
    expectedRoots: [["communities"]],
    expectedDemo: [
      "communities",
      true,
      { filter: "mine", page: 1 },
      "pt",
      DEMO_SOURCE_KEY,
    ],
    expectedLive: [
      "communities",
      false,
      { filter: "mine", page: 1 },
      "pt",
      DEMO_SOURCE_KEY,
    ],
  },
  // api/useSuggestedCommunities.ts:47 ["communities", "suggested"]
  {
    family: "suggested",
    build: (demoMode) => communityQueryKeys.suggested(demoMode),
    buildFromScope: (scope) => communityKeysFor(scope).suggested(),
    roots: [communityKeyRoots.suggested, communityKeyRoots.directory],
    expectedRoots: [["communities", "suggested"], ["communities"]],
    expectedDemo: ["communities", "suggested", true],
    expectedLive: ["communities", "suggested", false],
  },
  // api/useFeaturedCommunity.ts:64 ["communities", "featured", demoMode, language]
  {
    family: "featured",
    build: (demoMode) => communityQueryKeys.featured(demoMode, "en"),
    buildFromScope: (scope) => communityKeysFor(scope).featured("en"),
    roots: [communityKeyRoots.featured, communityKeyRoots.directory],
    expectedRoots: [["communities", "featured"], ["communities"]],
    expectedDemo: ["communities", "featured", true, "en"],
    expectedLive: ["communities", "featured", false, "en"],
  },
  // api/useMyCommunities.ts:38 ["my-communities", language]; root used by
  // api/useCommunityJoin.ts:127
  {
    family: "myCommunities",
    build: (demoMode) => communityQueryKeys.myCommunities(demoMode, "en"),
    buildFromScope: (scope) => communityKeysFor(scope).myCommunities("en"),
    roots: [communityKeyRoots.myCommunities],
    expectedRoots: [["my-communities"]],
    expectedDemo: ["my-communities", "en", true],
    expectedLive: ["my-communities", "en", false],
  },
  // api/useSubcommunities.ts:42 ["subcommunities", demoMode, slug, language];
  // root used by api/useCommunityJoin.ts:130
  {
    family: "subcommunities",
    build: (demoMode) =>
      communityQueryKeys.subcommunities(demoMode, SLUG, "en"),
    buildFromScope: (scope) =>
      communityKeysFor(scope).subcommunities(SLUG, "en"),
    roots: [communityKeyRoots.subcommunities],
    expectedRoots: [["subcommunities"]],
    expectedDemo: ["subcommunities", true, SLUG, "en"],
    expectedLive: ["subcommunities", false, SLUG, "en"],
  },
  // api/useRoster.ts:39 ["roster", slug, demoMode, language]; root used by
  // api/useCommunityJoin.ts:120
  {
    family: "roster",
    build: (demoMode) => communityQueryKeys.roster(demoMode, SLUG, "en"),
    buildFromScope: (scope) => communityKeysFor(scope).roster(SLUG, "en"),
    roots: [communityKeyRoots.roster(SLUG)],
    expectedRoots: [["roster", SLUG]],
    expectedDemo: ["roster", SLUG, true, "en"],
    expectedLive: ["roster", SLUG, false, "en"],
  },
  // api/useRoster.ts:163 ["rosterSearch", slug, searchTerm, demoMode, language];
  // root used by badges/api/communityBadgeKeys.ts:110
  {
    family: "rosterSearch",
    build: (demoMode) =>
      communityQueryKeys.rosterSearch(demoMode, SLUG, "ana", "en"),
    buildFromScope: (scope) =>
      communityKeysFor(scope).rosterSearch(SLUG, "ana", "en"),
    roots: [communityKeyRoots.rosterSearch(SLUG)],
    expectedRoots: [["rosterSearch", SLUG]],
    expectedDemo: ["rosterSearch", SLUG, "ana", true, "en"],
    expectedLive: ["rosterSearch", SLUG, "ana", false, "en"],
  },
  // api/useCommunityPosts.ts:99 ["community-posts", slug, demoMode]; root used
  // by api/useCommunityMutations.ts:65
  {
    family: "posts",
    build: (demoMode) => communityQueryKeys.posts(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).posts(SLUG),
    roots: [communityKeyRoots.posts(SLUG)],
    expectedRoots: [["community-posts", SLUG]],
    expectedDemo: ["community-posts", SLUG, true],
    expectedLive: ["community-posts", SLUG, false],
  },
  // api/useCommunityPost.ts:59 ["community-posts", slug, "post", postId, demoMode]
  {
    family: "post",
    build: (demoMode) => communityQueryKeys.post(demoMode, SLUG, POST_ID),
    buildFromScope: (scope) => communityKeysFor(scope).post(SLUG, POST_ID),
    roots: [communityKeyRoots.posts(SLUG)],
    expectedRoots: [["community-posts", SLUG]],
    expectedDemo: ["community-posts", SLUG, "post", POST_ID, true],
    expectedLive: ["community-posts", SLUG, "post", POST_ID, false],
  },
  // api/useCommunityPosts.ts:188 ["community-posts-search", slug, trimmedTerm, demoMode];
  // root used by badges/api/communityBadgeKeys.ts:112
  {
    family: "postSearch",
    build: (demoMode) => communityQueryKeys.postSearch(demoMode, SLUG, "hike"),
    buildFromScope: (scope) => communityKeysFor(scope).postSearch(SLUG, "hike"),
    roots: [communityKeyRoots.postSearch(SLUG)],
    expectedRoots: [["community-posts-search", SLUG]],
    expectedDemo: ["community-posts-search", SLUG, "hike", true],
    expectedLive: ["community-posts-search", SLUG, "hike", false],
  },
  // api/useCommunityReplies.ts:41 ["community-post-replies", slug, postId];
  // roots used by badges/api/communityBadgeKeys.ts:126 and
  // api/useCommunityMutations.ts:155
  {
    family: "postReplies",
    build: (demoMode) =>
      communityQueryKeys.postReplies(demoMode, SLUG, POST_ID),
    buildFromScope: (scope) =>
      communityKeysFor(scope).postReplies(SLUG, POST_ID),
    roots: [
      communityKeyRoots.postReplies(SLUG),
      communityKeyRoots.postRepliesOfPost(SLUG, POST_ID),
    ],
    expectedRoots: [
      ["community-post-replies", SLUG],
      ["community-post-replies", SLUG, POST_ID],
    ],
    expectedDemo: ["community-post-replies", SLUG, POST_ID, true],
    expectedLive: ["community-post-replies", SLUG, POST_ID, false],
  },
  // api/useCommunityPostHistory.ts:62 ["community-post-history", slug, postId]
  {
    family: "postHistory",
    build: (demoMode) =>
      communityQueryKeys.postHistory(demoMode, SLUG, POST_ID),
    buildFromScope: (scope) =>
      communityKeysFor(scope).postHistory(SLUG, POST_ID),
    roots: [communityKeyRoots.postHistory(SLUG)],
    expectedRoots: [["community-post-history", SLUG]],
    expectedDemo: ["community-post-history", SLUG, POST_ID, true],
    expectedLive: ["community-post-history", SLUG, POST_ID, false],
  },
  // api/useCommunityPostHistory.ts:84 ["community-reply-history", slug, postId, replyId]
  {
    family: "replyHistory",
    build: (demoMode) =>
      communityQueryKeys.replyHistory(demoMode, SLUG, POST_ID, REPLY_ID),
    buildFromScope: (scope) =>
      communityKeysFor(scope).replyHistory(SLUG, POST_ID, REPLY_ID),
    roots: [communityKeyRoots.replyHistory(SLUG)],
    expectedRoots: [["community-reply-history", SLUG]],
    expectedDemo: ["community-reply-history", SLUG, POST_ID, REPLY_ID, true],
    expectedLive: ["community-reply-history", SLUG, POST_ID, REPLY_ID, false],
  },
  // api/useJoinRequests.ts:97 ["join-requests", slug]; root used by
  // api/useCommunityJoin.ts:126
  {
    family: "joinRequests",
    build: (demoMode) => communityQueryKeys.joinRequests(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).joinRequests(SLUG),
    roots: [communityKeyRoots.joinRequests(SLUG)],
    expectedRoots: [["join-requests", SLUG]],
    expectedDemo: ["join-requests", SLUG, true],
    expectedLive: ["join-requests", SLUG, false],
  },
  // api/useCommunityGateCard.ts:49 ["community-gate-card", slug]; root used by
  // api/useCommunityJoin.ts:134
  {
    family: "gateCard",
    build: (demoMode) => communityQueryKeys.gateCard(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).gateCard(SLUG),
    roots: [communityKeyRoots.gateCard(SLUG)],
    expectedRoots: [["community-gate-card", SLUG]],
    expectedDemo: ["community-gate-card", SLUG, true],
    expectedLive: ["community-gate-card", SLUG, false],
  },
  // api/useCommunityJoin.ts:67 ["community-rules", slug]; root used by
  // api/useCommunityJoin.ts:117
  {
    family: "rules",
    build: (demoMode) => communityQueryKeys.rules(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).rules(SLUG),
    roots: [communityKeyRoots.rules(SLUG)],
    expectedRoots: [["community-rules", SLUG]],
    expectedDemo: ["community-rules", SLUG, true],
    expectedLive: ["community-rules", SLUG, false],
  },
  // api/useCommunityPulse.ts:66 ["community-pulse", slug]; bare root used by
  // src/features/gatherings/api/eventCommunityKeys.ts:48
  {
    family: "pulse",
    build: (demoMode) => communityQueryKeys.pulse(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).pulse(SLUG),
    roots: [communityKeyRoots.pulse, communityKeyRoots.pulseOf(SLUG)],
    expectedRoots: [["community-pulse"], ["community-pulse", SLUG]],
    expectedDemo: ["community-pulse", SLUG, true],
    expectedLive: ["community-pulse", SLUG, false],
  },
  // api/useCommunityUpcomingGatherings.ts:59 ["community-upcoming-gatherings", slug];
  // bare root used by src/features/gatherings/api/eventCommunityKeys.ts:50
  {
    family: "upcomingGatherings",
    build: (demoMode) => communityQueryKeys.upcomingGatherings(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).upcomingGatherings(SLUG),
    roots: [
      communityKeyRoots.upcomingGatherings,
      communityKeyRoots.upcomingGatheringsOf(SLUG),
    ],
    expectedRoots: [
      ["community-upcoming-gatherings"],
      ["community-upcoming-gatherings", SLUG],
    ],
    expectedDemo: ["community-upcoming-gatherings", SLUG, true],
    expectedLive: ["community-upcoming-gatherings", SLUG, false],
  },
  // api/useCommunityInvites.ts:196 ["community-invites", slug]; root used by
  // api/useCommunityInvites.ts:52
  {
    family: "invites",
    build: (demoMode) => communityQueryKeys.invites(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).invites(SLUG),
    roots: [communityKeyRoots.invites(SLUG)],
    expectedRoots: [["community-invites", SLUG]],
    expectedDemo: ["community-invites", SLUG, true],
    expectedLive: ["community-invites", SLUG, false],
  },
  // api/useCommunityInvites.ts:96 ["my-community-invites"]; root used by
  // api/useCommunityInvites.ts:142
  {
    family: "myInvites",
    build: (demoMode) => communityQueryKeys.myInvites(demoMode),
    buildFromScope: (scope) => communityKeysFor(scope).myInvites(),
    roots: [communityKeyRoots.myInvites],
    expectedRoots: [["my-community-invites"]],
    expectedDemo: ["my-community-invites", true],
    expectedLive: ["my-community-invites", false],
  },
  // api/useCommunityInviteCandidates.ts:86 ["community-invite-candidates", slug,
  // demoMode, trimmedSearchTerm]; root used by api/useCommunityInvites.ts:55
  {
    family: "inviteCandidates",
    build: (demoMode) =>
      communityQueryKeys.inviteCandidates(demoMode, SLUG, "bea"),
    buildFromScope: (scope) =>
      communityKeysFor(scope).inviteCandidates(SLUG, "bea"),
    roots: [communityKeyRoots.inviteCandidates(SLUG)],
    expectedRoots: [["community-invite-candidates", SLUG]],
    expectedDemo: ["community-invite-candidates", SLUG, true, "bea"],
    expectedLive: ["community-invite-candidates", SLUG, false, "bea"],
  },
  // api/useCommunityReports.ts:33 ["community-reports", slug]; root used by
  // api/useCommunityReportActions.ts:37
  {
    family: "reports",
    build: (demoMode) => communityQueryKeys.reports(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).reports(SLUG),
    roots: [communityKeyRoots.reports(SLUG)],
    expectedRoots: [["community-reports", SLUG]],
    expectedDemo: ["community-reports", SLUG, true],
    expectedLive: ["community-reports", SLUG, false],
  },
  // api/useCommunityBans.ts:42 ["community-bans", slug]; root used by
  // api/useCommunityBans.ts:101
  {
    family: "bans",
    build: (demoMode) => communityQueryKeys.bans(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).bans(SLUG),
    roots: [communityKeyRoots.bans(SLUG)],
    expectedRoots: [["community-bans", SLUG]],
    expectedDemo: ["community-bans", SLUG, true],
    expectedLive: ["community-bans", SLUG, false],
  },
  // api/useCommunityBanRatifications.ts:31 [...prefix(slug), demoMode, status];
  // root used by api/useCommunityBans.ts:104
  {
    family: "banRatifications",
    build: (demoMode) =>
      communityQueryKeys.banRatifications(demoMode, SLUG, "pending"),
    buildFromScope: (scope) =>
      communityKeysFor(scope).banRatifications(SLUG, "pending"),
    roots: [communityKeyRoots.banRatifications(SLUG)],
    expectedRoots: [["community-ban-ratifications", SLUG]],
    expectedDemo: ["community-ban-ratifications", SLUG, true, "pending"],
    expectedLive: ["community-ban-ratifications", SLUG, false, "pending"],
  },
  // api/useCommunityBanEvasion.ts:73 ["community-ban-evasion-flags", slug,
  // demoMode, sorted ids joined by commas]
  {
    family: "banEvasionFlags",
    build: (demoMode) =>
      communityQueryKeys.banEvasionFlags(demoMode, SLUG, ["jr-2", "jr-1"]),
    buildFromScope: (scope) =>
      communityKeysFor(scope).banEvasionFlags(SLUG, ["jr-2", "jr-1"]),
    roots: [communityKeyRoots.banEvasionFlags(SLUG)],
    expectedRoots: [["community-ban-evasion-flags", SLUG]],
    expectedDemo: ["community-ban-evasion-flags", SLUG, true, "jr-1,jr-2"],
    expectedLive: ["community-ban-evasion-flags", SLUG, false, "jr-1,jr-2"],
  },
  // api/useCommunityBanEvasion.ts:85 ["community-ban-evasion-escalations", slug, demoMode]
  {
    family: "banEvasionEscalations",
    build: (demoMode) =>
      communityQueryKeys.banEvasionEscalations(demoMode, SLUG),
    buildFromScope: (scope) =>
      communityKeysFor(scope).banEvasionEscalations(SLUG),
    roots: [communityKeyRoots.banEvasionEscalations(SLUG)],
    expectedRoots: [["community-ban-evasion-escalations", SLUG]],
    expectedDemo: ["community-ban-evasion-escalations", SLUG, true],
    expectedLive: ["community-ban-evasion-escalations", SLUG, false],
  },
  // api/useCommunityGovernanceLog.ts:27 [...prefix(slug), demoMode, page, action ?? "all"]
  {
    family: "governanceLog",
    build: (demoMode) =>
      communityQueryKeys.governanceLog(demoMode, SLUG, 2, undefined),
    buildFromScope: (scope) =>
      communityKeysFor(scope).governanceLog(SLUG, 2, undefined),
    roots: [communityKeyRoots.governanceLog(SLUG)],
    expectedRoots: [["community-governance-log", SLUG]],
    expectedDemo: ["community-governance-log", SLUG, true, 2, "all"],
    expectedLive: ["community-governance-log", SLUG, false, 2, "all"],
  },
  // api/useCommunityInsights.ts:121 ["community-insights", slug]
  {
    family: "insights",
    build: (demoMode) => communityQueryKeys.insights(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).insights(SLUG),
    roots: [communityKeyRoots.insights(SLUG)],
    expectedRoots: [["community-insights", SLUG]],
    expectedDemo: ["community-insights", SLUG, true],
    expectedLive: ["community-insights", SLUG, false],
  },
  // api/useCommunityOwnerReview.ts:41 ["community-owner-review", slug]; root
  // used by api/useCommunityOwnerReview.ts:75
  {
    family: "ownerReview",
    build: (demoMode) => communityQueryKeys.ownerReview(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).ownerReview(SLUG),
    roots: [communityKeyRoots.ownerReview(SLUG)],
    expectedRoots: [["community-owner-review", SLUG]],
    expectedDemo: ["community-owner-review", SLUG, true],
    expectedLive: ["community-owner-review", SLUG, false],
  },
  // api/useCommunityFreezeDetail.ts:57 ["community-freeze-detail", slug]
  {
    family: "freezeDetail",
    build: (demoMode) => communityQueryKeys.freezeDetail(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).freezeDetail(SLUG),
    roots: [communityKeyRoots.freezeDetail(SLUG)],
    expectedRoots: [["community-freeze-detail", SLUG]],
    expectedDemo: ["community-freeze-detail", SLUG, true],
    expectedLive: ["community-freeze-detail", SLUG, false],
  },
  // api/useSimilarCommunities.ts:33 ["community-related", slug]
  {
    family: "related",
    build: (demoMode) => communityQueryKeys.related(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).related(SLUG),
    roots: [communityKeyRoots.related(SLUG)],
    expectedRoots: [["community-related", SLUG]],
    expectedDemo: ["community-related", SLUG, true],
    expectedLive: ["community-related", SLUG, false],
  },
  // api/useMyCommunityDigest.ts:49 ["my-community-digest"]
  {
    family: "myDigest",
    build: (demoMode) => communityQueryKeys.myDigest(demoMode),
    buildFromScope: (scope) => communityKeysFor(scope).myDigest(),
    roots: [communityKeyRoots.myDigest],
    expectedRoots: [["my-community-digest"]],
    expectedDemo: ["my-community-digest", true],
    expectedLive: ["my-community-digest", false],
  },
  // api/useCommunityPreferences.ts:47 ["community-preferences", slug, demoMode];
  // root used by api/useCommunityMutations.ts:409
  {
    family: "preferences",
    build: (demoMode) => communityQueryKeys.preferences(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).preferences(SLUG),
    roots: [communityKeyRoots.preferences(SLUG)],
    expectedRoots: [["community-preferences", SLUG]],
    expectedDemo: ["community-preferences", SLUG, true],
    expectedLive: ["community-preferences", SLUG, false],
  },
  // api/useCommunityResources.ts:55 ["community-resources", slug, demoMode]
  {
    family: "resources",
    build: (demoMode) => communityQueryKeys.resources(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).resources(SLUG),
    roots: [communityKeyRoots.resources(SLUG)],
    expectedRoots: [["community-resources", SLUG]],
    expectedDemo: ["community-resources", SLUG, true],
    expectedLive: ["community-resources", SLUG, false],
  },
  // api/useCommunityGiving.ts:45 ["community-giving", slug, isDemoMode, language]
  {
    family: "giving",
    build: (demoMode) => communityQueryKeys.giving(demoMode, SLUG, "en"),
    buildFromScope: (scope) => communityKeysFor(scope).giving(SLUG, "en"),
    roots: [communityKeyRoots.giving(SLUG)],
    expectedRoots: [["community-giving", SLUG]],
    expectedDemo: ["community-giving", SLUG, true, "en"],
    expectedLive: ["community-giving", SLUG, false, "en"],
  },
  // api/useCommunityGiving.ts:115 setQueriesData ["community-giving", slug, false]
  {
    family: "givingAnyLanguage",
    build: (demoMode) => communityQueryKeys.givingAnyLanguage(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).givingAnyLanguage(SLUG),
    roots: [communityKeyRoots.giving(SLUG)],
    expectedRoots: [["community-giving", SLUG]],
    expectedDemo: ["community-giving", SLUG, true],
    expectedLive: ["community-giving", SLUG, false],
  },
  // api/useCommunitySupportOffers.ts:22 ["community-support-offers", demoMode, slug]
  {
    family: "supportOffers",
    build: (demoMode) => communityQueryKeys.supportOffers(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).supportOffers(SLUG),
    roots: [communityKeyRoots.supportOffers],
    expectedRoots: [["community-support-offers"]],
    expectedDemo: ["community-support-offers", true, SLUG],
    expectedLive: ["community-support-offers", false, SLUG],
  },
  // api/useCommunityTagRequests.ts:19 [...prefix(slug), demoMode]; root used by
  // SuggestCommunityTagModal.tsx:82
  {
    family: "tagRequests",
    build: (demoMode) => communityQueryKeys.tagRequests(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).tagRequests(SLUG),
    roots: [communityKeyRoots.tagRequests(SLUG)],
    expectedRoots: [["community-tag-requests", SLUG]],
    expectedDemo: ["community-tag-requests", SLUG, true],
    expectedLive: ["community-tag-requests", SLUG, false],
  },
  // api/useSpaceRequest.ts:25 [...spaceRequestPrefix(slug), demoMode]; root
  // used by SpaceRequestPanel.tsx:118
  {
    family: "spaceRequest",
    build: (demoMode) => communityQueryKeys.spaceRequest(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).spaceRequest(SLUG),
    roots: [communityKeyRoots.spaceRequest(SLUG)],
    expectedRoots: [["space-request", SLUG]],
    expectedDemo: ["space-request", SLUG, true],
    expectedLive: ["space-request", SLUG, false],
  },
  // api/useCommunityOwnershipOffers.ts:52 modeKey(owner(slug), demoMode): demo
  // appends "demo", live stays unmarked; root used at line 92
  {
    family: "ownershipOffer",
    build: (demoMode) => communityQueryKeys.ownershipOffer(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).ownershipOffer(SLUG),
    roots: [communityKeyRoots.ownershipOffer(SLUG)],
    expectedRoots: [["community-ownership-offer", SLUG]],
    expectedDemo: ["community-ownership-offer", SLUG, "demo"],
    expectedLive: ["community-ownership-offer", SLUG],
  },
  // api/useCommunityOwnershipOffers.ts:143 modeKey(mine(), demoMode); root
  // used at line 190
  {
    family: "myOwnershipOffers",
    build: (demoMode) => communityQueryKeys.myOwnershipOffers(demoMode),
    buildFromScope: (scope) => communityKeysFor(scope).myOwnershipOffers(),
    roots: [communityKeyRoots.myOwnershipOffers],
    expectedRoots: [["my-community-ownership-offers"]],
    expectedDemo: ["my-community-ownership-offers", "demo"],
    expectedLive: ["my-community-ownership-offers"],
  },
  // startCommunity/useHandleTaken.ts:26 ["community-handle-taken", debouncedHandle]
  {
    family: "handleTaken",
    build: (demoMode) => communityQueryKeys.handleTaken(demoMode, SLUG),
    buildFromScope: (scope) => communityKeysFor(scope).handleTaken(SLUG),
    roots: [communityKeyRoots.handleTaken],
    expectedRoots: [["community-handle-taken"]],
    expectedDemo: ["community-handle-taken", SLUG, true],
    expectedLive: ["community-handle-taken", SLUG, false],
  },
];

function isPrefixOf(
  prefix: readonly unknown[],
  key: readonly unknown[],
): boolean {
  return (
    prefix.length <= key.length &&
    prefix.every((part, index) => Object.is(part, key[index]))
  );
}

describe("communityQueryKeys", () => {
  it("covers every builder with a pinned case", () => {
    const pinnedFamilies = new Set(KEY_CASES.map((keyCase) => keyCase.family));
    expect(pinnedFamilies).toEqual(new Set(Object.keys(communityQueryKeys)));
  });

  it.each(KEY_CASES)("$family pins the demo key", (keyCase) => {
    expect(keyCase.build(true)).toEqual(keyCase.expectedDemo);
  });

  it.each(KEY_CASES)("$family pins the live key", (keyCase) => {
    expect(keyCase.build(false)).toEqual(keyCase.expectedLive);
  });

  it.each(KEY_CASES)(
    "$family from the demo scope equals the demoMode true key",
    (keyCase) => {
      expect(keyCase.buildFromScope("demo")).toEqual(keyCase.build(true));
    },
  );

  it.each(KEY_CASES)(
    "$family from the live scope equals the demoMode false key",
    (keyCase) => {
      expect(keyCase.buildFromScope("live")).toEqual(keyCase.build(false));
    },
  );

  it.each(KEY_CASES)("$family roots match today's literals", (keyCase) => {
    expect(keyCase.roots).toEqual(keyCase.expectedRoots);
  });

  it.each(KEY_CASES)(
    "$family roots prefix the key in both scopes",
    (keyCase) => {
      for (const root of keyCase.roots) {
        expect(isPrefixOf(root, keyCase.build(true))).toBe(true);
        expect(isPrefixOf(root, keyCase.build(false))).toBe(true);
        expect(isPrefixOf(root, keyCase.buildFromScope("demo"))).toBe(true);
        expect(isPrefixOf(root, keyCase.buildFromScope("live"))).toBe(true);
      }
    },
  );

  it("keeps the two scopes in separate cache entries", () => {
    for (const keyCase of KEY_CASES) {
      expect(keyCase.build(true)).not.toEqual(keyCase.build(false));
    }
  });
});

describe("join-requests keys", () => {
  // The admin queue's isPlatformQueueQuery
  // (src/features/admin/api/useUpdateJoinRequestNote.ts:33) treats a boolean at
  // index 1 as its own entry, so a community key must never put one there.
  it.each([true, false])(
    "never holds a boolean at index 1 (demoMode %s)",
    (demoMode) => {
      for (const slug of [SLUG, undefined]) {
        const scope: SourceScope = demoMode ? "demo" : "live";
        expect(
          typeof communityQueryKeys.joinRequests(demoMode, slug)[1],
        ).not.toBe("boolean");
        expect(typeof communityKeysFor(scope).joinRequests(slug)[1]).not.toBe(
          "boolean",
        );
        expect(typeof communityKeyRoots.joinRequests(slug)[1]).not.toBe(
          "boolean",
        );
      }
    },
  );
});
