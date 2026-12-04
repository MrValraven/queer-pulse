import type { QueryClient } from "@tanstack/react-query";
import type { CommunityEditsContextValue } from "../../../app/providers/useCommunityEdits";
import type { CommunityMembershipContextValue } from "../../../app/providers/useCommunityMembership";
import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type { Language, TFunction } from "../../../shared/i18n/types";
import type { Post } from "../community.model";
import type { CreatedCommunity } from "../startCommunity/startCommunity.data";
import type { CommunityBadgesPort } from "./source/badges";
import type { CommunityDetailPort } from "./source/detail";
import type { CommunityDirectoryPort } from "./source/directory";
import type { CommunityHubPort } from "./source/hub";
import type { CommunityMembershipPort } from "./source/membership";
import type { CommunityModerationPort } from "./source/moderation";
import type { CommunityPostsPort } from "./source/posts";
import type { CommunityRosterPort } from "./source/roster";

/**
 * The prototype's session state, read only by demo area code. Each field is
 * the whole store the app already keeps; a missing provider reads as null so
 * the seam never throws while it builds the env.
 */
export interface CommunitySession {
  /** The demo memberships and pending join requests. */
  readonly membership: CommunityMembershipContextValue | null;
  /** The demo edit overrides per community. */
  readonly edits: CommunityEditsContextValue | null;
  /** Every community founded this session, newest first. */
  readonly created: readonly CreatedCommunity[];
  /** Posts shared into a community this session, per slug, newest first. */
  readonly sharedPostsBySlug: Readonly<Record<string, readonly Post[]>>;
}

/**
 * What a communities adapter needs at runtime. `useCommunitySource` builds it
 * from hooks, so the adapters stay plain functions with no React inside.
 */
export interface CommunitySourceEnv {
  readonly queryClient: QueryClient;
  /** Translates the catalog keys a view model carries (member counts, the
   *  founder line, kind copy). */
  readonly t: TFunction;
  readonly language: Language;
  readonly session: CommunitySession;
}

/**
 * What the adapter behind the port can do, each flag named after the UI it
 * enables. Hooks and screens read these to decide what to run and show.
 */
export interface CommunitySourceCapabilities {
  /**
   * Writes reach a server: a mutation refreshes the live name lines and the
   * cache re-reads what changed. Without it a write resolves locally and the
   * screen keeps its optimistic state.
   */
  readonly isServerKept: boolean;
  /**
   * The hero's invite-only lock and the standing invitation lookups (the
   * "Accept invitation" offer and the invitations page).
   */
  readonly hasInvitations: boolean;
  /** The hero's withdraw action on a pending join request. */
  readonly canWithdrawJoinRequest: boolean;
  /**
   * The Pulse search row, and the ownership offer modal's searching and
   * failed lines.
   */
  readonly hasServerSearch: boolean;
  /** The prototype's simulated first paint skeleton beat. */
  readonly hasSkeletonBeat: boolean;
  /** The Events tab's member lane and non-member lane. */
  readonly hasServerEventLanes: boolean;
  /** The resource shelf's edit button. */
  readonly hasResourceShelfEditor: boolean;
  /**
   * The detail page computes the members-only gate itself. A demo has no
   * server to answer 403, so the browser decides who sees the gate card.
   */
  readonly isGateComputedInBrowser: boolean;
  /**
   * People resolve to the static member registry: photos, "also in" lists
   * and the living fixtures. Screens call the port's view methods; this flag
   * serves the rare screen that only needs the fact.
   */
  readonly hasRegistryPeople: boolean;
  /**
   * Edit, delete, restore and history controls on posts and replies follow
   * the permission flags the server sends with each row. Without it the
   * viewer's own content is the content written as "You", and history is
   * never offered.
   */
  readonly hasServerContentPermissions: boolean;
  /**
   * The discussion board lists only the threads the server keeps, so an
   * empty board shows its empty state. Without it an empty board shows the
   * detail's topic thread.
   */
  readonly isDiscussionBoardServerKept: boolean;
  /**
   * The founding wizard's day-one invite chapter (chapter 7). POST
   * /communities stores no invites yet, so a founding that reaches the
   * server skips the chapter; the prototype's local founding keeps it and
   * seeds the preview roster from it.
   */
  readonly hasFoundingInviteStep: boolean;
  /**
   * The founding wizard opens for the prototype's mock member (`AuthProvider`
   * id "demo"). Until the signed-in member matches what this flag says, the
   * wizard holds on its loading state, so it never copies the other mode's
   * member into the owner steward.
   */
  readonly isFoundingWizardForMockMember: boolean;
  /** The founding wizard's handle field asks the directory whether the
   *  handle is already taken (`readHandleTaken`). */
  readonly hasHandleTakenProbe: boolean;
  /**
   * Moderators open the owner-level editors: the support section editor and
   * the badge management controls. A server refuses moderators there, so the
   * live adapter keeps those editors to the owner and co-owners. The
   * prototype's viewer is seeded as a moderator on the flagships and owns
   * none of them, so the demo adapter opens the editors to every staff seat.
   */
  readonly isOwnerEditorOpenToModerators: boolean;
  /**
   * `allCommunities()` lists the viewer's communities with their access tier
   * and member count, so a picker row can look them up there: the forum
   * composer's private-community note and roster size. The server keeps no
   * such list for a picker (`GET /me/communities` carries neither), so the
   * live adapter answers false and the rows go without them.
   */
  readonly hasDirectoryTierAndCount: boolean;
}

/**
 * The communities feature's data port (ADR 0002). `useCommunitySource` picks
 * the HTTP or the demo adapter once; each area file in `source/` holds one
 * area's port slice with both adapters, so one area can change without
 * touching the others.
 */
export type CommunitySource = FeatureSourceBase & {
  readonly capabilities: CommunitySourceCapabilities;
} & CommunityDirectoryPort &
  CommunityDetailPort &
  CommunityMembershipPort &
  CommunityRosterPort &
  CommunityPostsPort &
  CommunityModerationPort &
  CommunityHubPort &
  CommunityBadgesPort;
