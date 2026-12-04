import { useState } from "react";
import { useParams } from "react-router-dom";
import { communityHref } from "../../app/routeMap";
import { ApiError } from "../../shared/api/client";
import type { Person } from "./communityDetails";
import type { JoinCommunityPayload } from "./api/communityJoin.api";
import { useCommunity } from "./api/useCommunity";
import { useCommunitySource } from "./api/useCommunitySource";
import { useRelatedCommunities } from "./api/useRelatedCommunities";
import { useRoster } from "./api/useRoster";
import { useCommunityPosts } from "./api/useCommunityPosts";
import { useCommunityDiscussions } from "./api/useCommunityDiscussions";
import { useCommunityPulse } from "./api/useCommunityPulse";
import { useCommunityUpcomingGatherings } from "./api/useCommunityUpcomingGatherings";
import { useMyCommunityInvites } from "./api/useCommunityInvites";
import { useCommunityDetailActions } from "./useCommunityDetailActions";
import { useCommunityCopy } from "./useCommunityCopy";
import {
  buildSetupChecklist,
  type SetupChecklistView,
} from "./communitySetupChecklist.model";
import type { EditCommunityFocusField } from "./editCommunityFocusField";

/**
 * The edit modal's open state, plus the field a setup checklist row asked it
 * to open onto. The field is null when the modal opens from the hero, which
 * keeps the modal's default first focus.
 */
function useEditCommunityDialog() {
  const [editing, setEditing] = useState(false);
  const [editFocusField, setEditFocusField] =
    useState<EditCommunityFocusField | null>(null);
  // Opens the edit modal onto one field, for the setup checklist's edit rows.
  const openEditAt = (field: EditCommunityFocusField) => {
    setEditFocusField(field);
    setEditing(true);
  };
  // Closes the edit modal and forgets the field, so the next open from the
  // hero starts at the top of the form.
  const closeEditing = () => {
    setEditing(false);
    setEditFocusField(null);
  };
  return { editing, setEditing, editFocusField, openEditAt, closeEditing };
}

/**
 * All queries, membership state, derived values, and action handlers for the
 * community detail page. Extracted from `CommunityDetailPage` (now layout/JSX
 * only) so that component stays under the repo's 200-line-per-component limit.
 * This is a plain hook (returns no JSX), so the limit doesn't apply to it.
 *
 * Returns a discriminated status so the page renders the right frame:
 * `notFound` (redirect), `gated` (redirect to the discover grid, live or
 * demo), `error` (retryable), `loading` (skeleton), or `ready` with the
 * fully-resolved, non-optional community view-model + handlers.
 */
export function useCommunityDetailState() {
  const { t } = useCommunityCopy();
  const { slug } = useParams();
  const source = useCommunitySource();
  const [joining, setJoining] = useState(false);
  const editDialog = useEditCommunityDialog();
  // A space (subcommunity) join proactively gates on `living.parent.isMember`
  // below, which reads the page's own load. This flag covers the race where
  // the viewer left the parent between that load and clicking Join: it flips
  // true the moment the join mutation itself comes back with the coded 403,
  // so the CTA still lands on "Join {parent} first" with a way forward.
  const [
    hasParentMembershipRequiredFromJoinAttempt,
    setHasParentMembershipRequiredFromJoinAttempt,
  ] = useState(false);

  const {
    community,
    detail,
    living: baseLiving,
    myRole,
    isRosterMember: isRosterMemberFromSource,
    myJoinRequestStatus,
    invitedAt,
    editable,
    setupChecklist: setupChecklistStatus,
    notFound,
    gated,
    isLoading,
    isError,
    refetch,
  } = useCommunity(slug);
  const rosterResult = useRoster(slug);
  const roster = rosterResult.roster;
  const posts = useCommunityPosts(slug);
  const { threads, paging: discussionPaging } = useCommunityDiscussions(slug);
  // A book club's related list is other book clubs. A missing kind (an older
  // backend) reads as a community, which is the hook's default.
  const related = useRelatedCommunities(slug, community?.type, community?.kind);
  // `GET /communities/:slug/pulse` is roster-member-only (403 otherwise), so
  // it's only enabled once the viewer's own membership is known: computed
  // the same way `joined` is below, just ahead of that later derivation
  // (which needs `community`/`detail` to already be resolved, i.e. after the
  // early returns this hook call has to precede).
  // `myRole` is the effective role, so a parent's staff read a space's pulse
  // too; `hasMemberAccess` is that reach, and `isRosterMember` (below) is the
  // viewer's own roster row. Both adapters fill `myRole`: the demo snapshot
  // reads it from the session membership store.
  const hasMemberAccess = myRole != null;
  const communityPulse = useCommunityPulse(slug, { enabled: hasMemberAccess });
  // PRD-145. The pulse's mirror image, and the two are never both live: a
  // roster member gets the full three-arm pulse (which includes this
  // community's members-only gatherings), and a prospective member gets the
  // narrow public-facing list instead. Without this the Events tab told every
  // non-member "No gatherings on the calendar yet" however full the calendar
  // was, because the pulse it read from was disabled for them. An adapter
  // without `hasServerEventLanes` answers neither and the tab keeps reading
  // `baseLiving.events`.
  const nonMemberGatherings = useCommunityUpcomingGatherings(slug, {
    enabled: !hasMemberAccess,
  });
  // PRD-140. The detail DTO says THAT this viewer holds an invitation
  // (`invitedAt`); the id needed to decline it lives on `GET
  // /me/community-invites` and nowhere else, so that list is read here, and
  // only for a viewer the DTO already placed outside the roster with an
  // invitation waiting. Everybody else never fires it. It shares its cache
  // with the invitations shelf, so opening one warms the other.
  const hasStandingInvitation =
    source.capabilities.hasInvitations && myRole == null && invitedAt != null;
  const myInvites = useMyCommunityInvites({ enabled: hasStandingInvitation });
  // The invitation row for THIS community, when the shelf has arrived. Null
  // while it is still in flight, which is what keeps "Decline" from firing a
  // DELETE at an id that does not exist yet.
  const standingInviteId =
    myInvites.invites.find((invite) => invite.community.slug === slug)?.id ??
    null;
  // Every write this page can make, plus the confirm dialog each destructive
  // one sits behind. Called here, above the early returns below, because hook
  // order can never be conditional.
  const actions = useCommunityDetailActions({
    slug,
    community,
    standingInviteId,
  });

  // No `:slug` segment in the URL. The route is always `/community/:slug`,
  // so this should never be reached in practice; `useParams()` still types
  // `slug` as optional, so this guard is what lets every read below treat it
  // as a real string. Renders the same as an unmatched community.
  if (!slug) return { status: "notFound" as const };
  if (notFound) return { status: "notFound" as const };
  // A community this viewer isn't allowed into (the server answered the
  // coded 403). Checked before `isError`/`isLoading` so a gated viewer never
  // renders a skeleton of a community they cannot open; the page reads this
  // status and redirects to the discover grid instead. The browser's own gate
  // (`isGateComputedInBrowser`) is computed further down, once `tier` is known.
  if (gated) return { status: "gated" as const, slug };
  // A non-404 failure must render a retryable error state, not an eternal
  // skeleton (P1-14). Demo mode never errors (no live query runs).
  if (isError) return { status: "error" as const, refetch };
  if (isLoading || !community || !detail) return { status: "loading" as const };

  // Compose the enriched hub: roster + posts arrive from their own endpoints
  // (in demo they equal `baseLiving`'s, keeping this byte-for-byte). Events
  // come from `communityPulse` only with `hasServerEventLanes`: without it the
  // tab keeps `baseLiving.events` (the `nextEventFromGathering`-mirrored
  // mock), exactly as before this endpoint existed.
  const hasServerEventLanes = source.capabilities.hasServerEventLanes;
  const living = baseLiving
    ? {
        ...baseLiving,
        roster,
        pinned: posts.pinned,
        pulse: posts.pulse,
        events: !hasServerEventLanes
          ? baseLiving.events
          : hasMemberAccess
            ? communityPulse.events
            : nonMemberGatherings.events,
      }
    : undefined;

  // The Events tab reads its loading/error/retry off the pulse result. For a
  // prospective member the gatherings come from the other endpoint, so those
  // three fields come from it too. `threads`/`opportunities` stay `[]` here
  // (the pulse query is disabled for them), which is what keeps the sidebar's
  // members-only cards off a non-member's page.
  const communityPulseForTabs =
    !hasServerEventLanes || hasMemberAccess
      ? communityPulse
      : {
          ...communityPulse,
          isLoading: nonMemberGatherings.isLoading,
          isError: nonMemberGatherings.isError,
          refetch: nonMemberGatherings.refetch,
        };

  // Discussion threads: real `community_post` data is the source of truth,
  // but non-flagship demo communities have no living/mock posts seeded, so
  // `useCommunityDiscussions` returns empty and the tab would show an
  // EmptyState where the synthetic thread used to render. A board the server
  // does not keep (`isDiscussionBoardServerKept` false) falls back to the
  // synthetic `detail.topicThread` when there are no real threads. A server
  // kept board always uses the real threads: an empty state there is
  // intentional.
  const discussionThreads =
    !source.capabilities.isDiscussionBoardServerKept &&
    threads.length === 0 &&
    detail.topicThread
      ? [detail.topicThread]
      : threads;

  // Membership CTA state, read off the detail result in both modes: live
  // carries the viewer's role and request on the DTO, and the demo snapshot
  // fills the same fields from the session membership store.
  const joined = myRole != null;
  // `joined` follows the effective role and decides what the page shows. The
  // Join/Leave CTA, the invitation, the notification control and the parent
  // gate read the viewer's own roster row instead: a parent mod on a space
  // they never joined can moderate it, and can still join it.
  const isRosterMember = isRosterMemberFromSource;
  const requested = myJoinRequestStatus === "pending";
  const role = myRole;
  const canEdit = role === "owner" || role === "mod";
  // PRD-142. Only the single accountable owner is refused a self-removal by
  // the backend (`removeMember` throws "The owner cannot be removed"); a
  // co-owner may leave like anybody else, so this is an exact `"owner"` test
  // and `isOwnerRole` would be too wide. Read off the result's `myRole`.
  const isOwner = role === "owner";
  // The ownership offer lives in the mod console's danger pane, which is
  // addressed by `?tab=modtools&mod=danger`. Linking to it keeps
  // `CommunityDangerZone`'s modal state local and lets the owner-facing leave
  // dialog hand them the only real exit there is: offering the community to
  // someone who accepts.
  const transferOwnershipHref = `${communityHref({ kind: community.kind, slug })}?tab=modtools&mod=danger`;
  // PRD-140. A standing invitation only ever reaches a non-member, and only
  // with `hasInvitations`. It replaces the join CTA with accept/decline, and
  // for a `private` community it is the only reason this page rendered at all.
  const isInvited =
    source.capabilities.hasInvitations && !isRosterMember && invitedAt != null;

  // The one tier rule the card, the join modal and onboarding read too
  // (`source.accessTierOf`). Precedence: the enriched living data passed here
  // (flagship or live), then the community's own join policy (created and
  // live card DTOs carry it), then the legacy `privateBadge` heuristic.
  // Skipping `community.accessTier` is what made invite and request
  // communities show a public "Join" CTA, since `privateBadge` only knows
  // "private".
  const tier = source.accessTierOf(community, living);
  // With `isGateComputedInBrowser` there is no server to refuse anything, so
  // the gate is computed here, from the `tier` just derived above plus the
  // same `joined` / `requested` reads the join CTA already uses below. A
  // viewer who has already requested to join a `request`-tier demo community
  // keeps the hub, which matches how the "Requested" state behaves everywhere
  // else in the demo.
  const isGatedInBrowser =
    source.capabilities.isGateComputedInBrowser &&
    Boolean(slug) &&
    tier !== "public" &&
    !joined &&
    !requested;
  if (isGatedInBrowser) return { status: "gated" as const, slug };
  const joinLabel =
    tier === "invite"
      ? t("communities:detail.join.invite")
      : tier === "public"
        ? t("communities:detail.join.public")
        : t("communities:detail.join.request");
  // PRD-141. The `invite` tier now refuses an uninvited caller outright
  // (`outcome: "invite_required"`), so offering them a join wizard would walk
  // them through three steps to a refusal. The hero says so up front instead.
  // Only with `hasInvitations`: the demo prototype has no invitation record,
  // so its invite-tier communities keep the join flow they have always had.
  const isInviteOnlyLocked =
    source.capabilities.hasInvitations &&
    !isRosterMember &&
    !requested &&
    !isInvited &&
    tier === "invite";
  // A space (subcommunity) can only be joined by someone already on the
  // parent's roster (the backend refuses with `PARENT_MEMBERSHIP_REQUIRED`
  // otherwise). `living.parent.isMember` is the viewer's own standing there,
  // carried on the detail DTO, so no separate `/me/communities` lookup is needed.
  // `hasParentMembershipRequiredFromJoinAttempt` covers the race where a join
  // attempt itself comes back with that coded 403 (see its declaration above).
  const isParentMembershipRequired =
    (living?.parent != null && !living.parent.isMember && !isRosterMember) ||
    hasParentMembershipRequiredFromJoinAttempt;

  const memberNum = parseInt(community.count, 10);
  const hasCount = !Number.isNaN(memberNum);
  // The real roster: live mode fetches it, flagship demo communities supply it,
  // and a just-founded community has only its founder, so fall back to the
  // organiser rather than fabricating a crowd that isn't there.
  const members: Person[] = roster.length > 0 ? roster : [detail.organiser];
  const heroAvatars = members.slice(0, 5);

  // The two card-footer numbers the edit modal's live preview needs. `living`
  // holds the authoritative count in live mode; `memberNum` is the demo
  // registry's parsed one, and neither exists for a community with no count.
  const cardStats = {
    memberCount: living?.stats.members ?? (hasCount ? memberNum : undefined),
    activeThisWeek: living?.stats.activeThisWeek ?? community.activeThisWeek,
  };

  // The setup checklist; `buildSetupChecklist` documents when it hides.
  const setupChecklist: SetupChecklistView | null = buildSetupChecklist({
    slug,
    kind: community.kind ?? "community",
    status: setupChecklistStatus,
    role,
    isTopLevel: (living?.parent ?? null) === null,
    isFrozen: Boolean(living?.frozen || detail.frozen),
    isArchived: living?.isArchived === true,
    editable,
    memberCount: cardStats.memberCount,
    hasHubTabs: living != null,
  });

  // Wraps `actions.onJoined`/`actions.onRequested` so a live 403 coded
  // `PARENT_MEMBERSHIP_REQUIRED` (the parent-membership race described above
  // `hasParentMembershipRequiredFromJoinAttempt`'s declaration) flips that
  // flag as well as surfacing as a join failure. The error is
  // rethrown either way, so `JoinModal`'s own refusal handling is unaffected.
  const withParentMembershipGate = (
    joinHandler: (payload: JoinCommunityPayload) => void | Promise<unknown>,
  ) => {
    return async (payload: JoinCommunityPayload) => {
      try {
        return await joinHandler(payload);
      } catch (error) {
        if (
          error instanceof ApiError &&
          error.status === 403 &&
          (error.data as { code?: string } | undefined)?.code ===
            "PARENT_MEMBERSHIP_REQUIRED"
        ) {
          setHasParentMembershipRequiredFromJoinAttempt(true);
        }
        throw error;
      }
    };
  };

  return {
    status: "ready" as const,
    slug,
    // The loaded row's kind, which the page compares with the route's kind
    // (`kindRedirectPath`). A missing kind reads as a community.
    kind: community.kind ?? "community",
    community,
    cardStats,
    detail,
    editable,
    living,
    discussionThreads,
    joined,
    isRosterMember,
    requested,
    role,
    canEdit,
    isOwner,
    transferOwnershipHref,
    isInvited,
    isInviteOnlyLocked,
    isParentMembershipRequired,
    // Null while the invitations list is still in flight, so "Decline" waits
    // for it rather than firing at an id that does not exist yet.
    canDeclineInvite: standingInviteId != null,
    // PRD-148, the hero's withdraw action (`canWithdrawJoinRequest`): the
    // prototype keeps its inert "Requested" chip and behaves exactly as it did.
    canWithdrawRequest: source.capabilities.canWithdrawJoinRequest,
    tier,
    joinLabel,
    memberNum,
    hasCount,
    members,
    heroAvatars,
    // PRD-146. The community's own square identity mark, straight off the
    // detail DTO (`dtoToEditable` is the one mapper that keeps it; the card
    // mapper drops it, since the `Community` view-model has no such field).
    // "" for a community with no mark, in either mode, which is the hero's
    // signal to draw the generated initial instead.
    avatarImageUrl: editable?.avatarImageUrl ?? "",
    // `saved` / `onToggleSave` / `onJoined` / `onRequested` / `performLeave` /
    // `performWithdrawRequest` / `performDeclineInvite`, the three mutations
    // and the three confirm-dialog flags all ride in here.
    ...actions,
    // Overrides `actions.onJoined`/`onRequested` with the parent-membership
    // gate above, so a coded 403 updates `isParentMembershipRequired` too.
    onJoined: withParentMembershipGate(actions.onJoined),
    onRequested: withParentMembershipGate(actions.onRequested),
    posts,
    discussionPaging,
    rosterResult,
    related,
    communityPulse: communityPulseForTabs,
    nonMemberGatherings,
    joining,
    setJoining,
    setupChecklist,
    // `editing` / `setEditing` / `editFocusField` / `openEditAt` /
    // `closeEditing`, the edit modal's open state and the field it opens onto.
    ...editDialog,
  };
}
