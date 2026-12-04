import { useState } from "react";
import { useAuth } from "../../app/providers/authContext";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import { useSaved } from "../../app/providers/useSaved";
import { communityHref } from "../../app/routeMap";
import { useToast } from "../../shared/components/feedback/useToast";
import type { Community } from "../homepage/data/types";
import { useRemoveMember } from "./api/useCommunityMutations";
import type { JoinCommunityPayload } from "./api/communityJoin.api";
import { useJoinCommunityWithRules } from "./api/useCommunityJoin";
import { useWithdrawJoinRequestWithFeedback } from "./api/useWithdrawJoinRequestWithFeedback";
import { useDeclineCommunityInvite } from "./api/useCommunityInvites";
import { useCommunitySource } from "./api/useCommunitySource";
import { communityErrorText } from "./communityErrors";
import { useCommunityCopy } from "./useCommunityCopy";

/**
 * Everything the community detail page can DO, and the confirm-dialog state
 * each destructive action sits behind: save, join, leave, withdraw a
 * pending request (PRD-148) and decline a standing invitation (PRD-140).
 *
 * Split out of `useCommunityDetailState` so both stay under the repo's
 * 200-line limit, and because the split falls on a real seam: everything here
 * is a write plus the dialog that gates it, and everything left there is a
 * read plus the view-model it derives.
 *
 * `community` is nullable because this hook runs BEFORE its caller's
 * loading/error/not-found early returns (hook order cannot be conditional).
 * Every handler that needs it is only ever invoked from the resolved page, so
 * the null guards below are belt and braces rather than a real state.
 */
export function useCommunityDetailActions({
  slug,
  community,
  standingInviteId,
}: {
  slug: string | undefined;
  community: Community | null;
  /** The id of this viewer's standing invitation here, once the invitations
   *  list has arrived. Null while it is in flight, which is what keeps
   *  "Decline" from firing a DELETE at an id that does not exist yet. */
  standingInviteId: string | null;
}) {
  const { t } = useCommunityCopy();
  const source = useCommunitySource();
  const { isServerKept, canWithdrawJoinRequest, hasInvitations } =
    source.capabilities;
  const { user } = useAuth();
  const { showToast } = useToast();
  const { isSaved, toggleSave } = useSaved();
  const { join, leave, requestToJoin } = useCommunityMembership();
  const [confirmingLeave, setConfirmingLeave] = useState(false);
  const [confirmingWithdraw, setConfirmingWithdraw] = useState(false);
  const [decliningInvite, setDecliningInvite] = useState(false);

  // The rules-aware join: the payload carries the applicant's note, their
  // involvement answer and the house-rules version they agreed to in the
  // wizard, and the wizard reads the refusal codes off the failure.
  const joinMutation = useJoinCommunityWithRules(slug ?? "");
  // Self-leave reuses the member-removal mutation with the viewer's own slug —
  // it hits the same DELETE /communities/:slug/members/:memberSlug the backend
  // treats as "leave the community yourself" (P1-11).
  const leaveMutation = useRemoveMember(slug ?? "");
  // PRD-148, and PRD-140's other half. The demo membership store has no
  // primitive for either, so the affordances behind them are gated on
  // `canWithdrawJoinRequest` and `hasInvitations` and the prototype behaves
  // exactly as it did.
  const withdrawFlow = useWithdrawJoinRequestWithFeedback(slug ?? "");
  const withdrawMutation = withdrawFlow.mutation;
  const declineInviteMutation = useDeclineCommunityInvite();

  // Bookmark this community via the backend-wired SavedProvider (kind "group") —
  // independent of membership: you can save a community to revisit without
  // joining it.
  const savedId = `group:${slug}`;
  const saved = isSaved(savedId);
  const onToggleSave = () => {
    if (!community) return;
    const nowSaved = toggleSave({
      id: savedId,
      kind: "group",
      title: community.name,
      // A saved book club opens under `/book-club/`.
      href: communityHref({ kind: community.kind, slug: slug ?? "" }),
      meta: community.count,
      description: community.description,
    });
    showToast(
      t(
        nowSaved
          ? "communities:detail.save.savedToast"
          : "communities:detail.save.removedToast",
      ),
      "success",
    );
  };

  // Join / request-to-join. Both resolve only once the write has actually
  // landed, so `JoinModal` can hold its welcome step until then. Without
  // `isServerKept` the session membership store takes the write; a server
  // kept adapter never writes it (membership comes back off the refetched
  // detail DTO).
  //
  // The RESOLVED VALUE matters now: `POST /join` answers an uninvited caller to
  // an `invite`-tier community with a successful `outcome: "invite_required"`
  // (PRD-141), which the wizard reads off what these return.
  const onJoined = async (payload: JoinCommunityPayload) => {
    if (!isServerKept) {
      if (slug) join(slug);
      return;
    }
    return joinMutation.mutateAsync(payload);
  };
  const onRequested = async (payload: JoinCommunityPayload) => {
    if (!isServerKept) {
      if (slug) requestToJoin(slug);
      return;
    }
    return joinMutation.mutateAsync(payload);
  };

  // Leave: without `isServerKept` it drives the session provider (unchanged);
  // with it the hook fires the real DELETE with the viewer's own slug, then
  // invalidates so the CTA flips back to "Join". On failure the cause is
  // toasted below. Membership is never optimistically dropped, so there's no
  // false success.
  // Only ever reached after the member confirms in LeaveCommunityModal — leaving
  // is destructive, so it never fires straight off the "Joined" button. An
  // OWNER never reaches it at all: that dialog offers the transfer instead
  // (PRD-142), because the backend refuses to remove the owner.
  const performLeave = () => {
    if (!slug) return;
    if (!isServerKept) {
      setConfirmingLeave(false);
      leave(slug);
      return;
    }
    const mySlug = user?.profile.slug;
    if (!mySlug) {
      setConfirmingLeave(false);
      showToast(t("communities:error.noProfile"), "error");
      return;
    }
    // The modal stays mounted until the DELETE settles, so its `pending` state
    // can actually render and a second tap can't fire a second request. It used
    // to close first, which made `pending={leaveMutation.isPending}` dead.
    // The mutation is `silentError`, so the cause is named here: the owner
    // who cannot leave, a community archived underneath the member, offline.
    leaveMutation.mutate(mySlug, {
      onError: (error) => showToast(communityErrorText(t, error), "error"),
      onSettled: () => setConfirmingLeave(false),
    });
  };

  // PRD-148. Withdraw the caller's own pending join request. Only ever reached
  // after the applicant confirms, because withdrawing throws the request away:
  // the row is deleted, which is exactly what lets them ask again straight
  // afterwards with no wait attached. The toasts live in the shared flow so
  // the gate card reports the same outcomes in the same words.
  const performWithdrawRequest = () => {
    if (!slug || !canWithdrawJoinRequest) return;
    withdrawFlow.withdraw(() => setConfirmingWithdraw(false));
  };

  // PRD-140. Decline a standing invitation. Nobody is told: the community
  // never learns the answer was no, which is the whole reason declining is
  // safe to offer at all.
  const performDeclineInvite = () => {
    if (!slug || !hasInvitations || !standingInviteId) return;
    declineInviteMutation.mutate(
      { inviteId: standingInviteId, communitySlug: slug },
      {
        onSuccess: () =>
          showToast(t("communities:detail.invite.declinedToast"), "success"),
        onError: (error) => showToast(communityErrorText(t, error), "error"),
        onSettled: () => setDecliningInvite(false),
      },
    );
  };

  return {
    saved,
    onToggleSave,
    onJoined,
    onRequested,
    performLeave,
    performWithdrawRequest,
    performDeclineInvite,
    leaveMutation,
    withdrawMutation,
    declineInviteMutation,
    confirmingLeave,
    setConfirmingLeave,
    confirmingWithdraw,
    setConfirmingWithdraw,
    decliningInvite,
    setDecliningInvite,
  };
}
