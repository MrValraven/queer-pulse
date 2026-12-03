import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MemberSelectPerson } from "../../../shared/components/ui/MemberSelectList";
import { eventKeysFor } from "./eventKeys";
import type {
  InviteRequestAnswer,
  SendRsvpInvitesOutcome,
} from "./source/commands";
import { useEventSource } from "./useEventSource";
import { useEventHostScope } from "../eventHostScope";
import { MUSIC_ADMIN_LIST_KEY_ROOT } from "./eventApiTarget";

export type { SendRsvpInvitesOutcome };

/** POST /events/:slug/rsvp/invites, invite picked connections from the
 *  caller's RSVP. Demo mode patches the cached list and never hits the
 *  network. */
export function useSendRsvpInvites(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  return useMutation<SendRsvpInvitesOutcome, Error, MemberSelectPerson[]>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (people) => source.sendRsvpInvites(slug, people),
    onSettled: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.rsvpInvites(slug),
      });
    },
  });
}

/** POST /event-invites/:id/withdraw, take back an open invite the caller
 *  sent. Demo mode removes the row from the cached list. Live mode refetches
 *  whether or not it worked, so an invite answered in the meantime (a 409)
 *  shows its real state. */
export function useWithdrawRsvpInvite(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (inviteId) => source.withdrawRsvpInvite(slug, inviteId),
    onSettled: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.rsvpInvites(slug),
      });
    },
  });
}

/** One organiser answer to a request. Both answers share the same refresh:
 *  the queue, the inviter's own list and the guest list all change. The
 *  refresh runs on failure too: a 409 means the request was already
 *  answered or withdrawn elsewhere, so refetching drops the stale row
 *  and removes a button that would fail on every retry. In demo the source
 *  takes the request off the cached queue. */
function useAnswerInviteRequest(slug: string, answer: InviteRequestAnswer) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget, isHouseEvent } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (requestId) =>
      source.answerInviteRequest(slug, requestId, answer, apiTarget),
    onSettled: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.inviteRequests(slug, apiTarget),
      });
      void queryClient.invalidateQueries({
        queryKey: keys.rsvpInvites(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug, apiTarget),
      });
      // The admin list counts each house event's waiting requests.
      if (isHouseEvent) {
        void queryClient.invalidateQueries({
          queryKey: MUSIC_ADMIN_LIST_KEY_ROOT,
        });
      }
    },
  });
}

/** POST /event-invites/:id/approve, an organiser lets a request through. */
export function useApproveInviteRequest(slug: string) {
  return useAnswerInviteRequest(slug, "approve");
}

/** POST /event-invites/:id/decline-request, an organiser refuses a request. */
export function useDeclineInviteRequest(slug: string) {
  return useAnswerInviteRequest(slug, "decline");
}
