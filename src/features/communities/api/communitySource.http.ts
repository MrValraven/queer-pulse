import type {
  CommunitySource,
  CommunitySourceCapabilities,
  CommunitySourceEnv,
} from "./communitySource";
import { httpCommunityBadges } from "./source/badges";
import { httpCommunityDetail } from "./source/detail";
import { httpCommunityDirectory } from "./source/directory";
import { httpCommunityHub } from "./source/hub";
import { httpCommunityMembership } from "./source/membership";
import { httpCommunityModeration } from "./source/moderation";
import { httpCommunityPosts } from "./source/posts";
import { httpCommunityRoster } from "./source/roster";

const HTTP_COMMUNITY_CAPABILITIES = {
  isServerKept: true,
  hasInvitations: true,
  canWithdrawJoinRequest: true,
  hasServerSearch: true,
  hasSkeletonBeat: false,
  hasServerEventLanes: true,
  hasResourceShelfEditor: true,
  isGateComputedInBrowser: false,
  hasRegistryPeople: false,
  hasServerContentPermissions: true,
  isDiscussionBoardServerKept: true,
  hasFoundingInviteStep: false,
  isFoundingWizardForMockMember: false,
  hasHandleTakenProbe: true,
  isOwnerEditorOpenToModerators: false,
  hasDirectoryTierAndCount: false,
} as const satisfies CommunitySourceCapabilities;

/** The live adapter behind the communities port: every area calls the
 *  communities API and maps its DTOs to the view models. */
export function createHttpCommunitySource(
  env: CommunitySourceEnv,
): CommunitySource {
  return {
    scope: "live",
    capabilities: HTTP_COMMUNITY_CAPABILITIES,
    ...httpCommunityDirectory(env),
    ...httpCommunityDetail(env),
    ...httpCommunityMembership(env),
    ...httpCommunityRoster(env),
    ...httpCommunityPosts(env),
    ...httpCommunityModeration(env),
    ...httpCommunityHub(env),
    ...httpCommunityBadges(env),
  } satisfies CommunitySource;
}
