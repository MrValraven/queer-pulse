import type {
  CommunitySource,
  CommunitySourceCapabilities,
  CommunitySourceEnv,
} from "./communitySource";
import { demoCommunityBadges } from "./source/badges";
import { demoCommunityDetail } from "./source/detail";
import { demoCommunityDirectory } from "./source/directory";
import { demoCommunityHub } from "./source/hub";
import { demoCommunityMembership } from "./source/membership";
import { demoCommunityModeration } from "./source/moderation";
import { demoCommunityPosts } from "./source/posts";
import { demoCommunityRoster } from "./source/roster";

const DEMO_COMMUNITY_CAPABILITIES = {
  isServerKept: false,
  hasInvitations: false,
  canWithdrawJoinRequest: false,
  hasServerSearch: false,
  hasSkeletonBeat: true,
  hasServerEventLanes: false,
  hasResourceShelfEditor: false,
  isGateComputedInBrowser: true,
  hasRegistryPeople: true,
  hasServerContentPermissions: false,
  isDiscussionBoardServerKept: false,
  hasFoundingInviteStep: true,
  isFoundingWizardForMockMember: true,
  hasHandleTakenProbe: false,
  isOwnerEditorOpenToModerators: true,
  hasDirectoryTierAndCount: true,
} as const satisfies CommunitySourceCapabilities;

/** The demo adapter behind the communities port: every area answers from
 *  the fixtures and the session stores and never touches the network. */
export function createDemoCommunitySource(
  env: CommunitySourceEnv,
): CommunitySource {
  return {
    scope: "demo",
    capabilities: DEMO_COMMUNITY_CAPABILITIES,
    ...demoCommunityDirectory(env),
    ...demoCommunityDetail(env),
    ...demoCommunityMembership(env),
    ...demoCommunityRoster(env),
    ...demoCommunityPosts(env),
    ...demoCommunityModeration(env),
    ...demoCommunityHub(env),
    ...demoCommunityBadges(env),
  } satisfies CommunitySource;
}
