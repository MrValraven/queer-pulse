import { useQuery } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import { useEventHostScope } from "../eventHostScope";
import type { InviteRequestView } from "./memberInvites.adapters";
import { useEventSource } from "./useEventSource";

const NO_REQUESTS: InviteRequestView[] = [];

/**
 * The organiser's approval queue for one invite-only event: member invites
 * waiting for a host to approve or decline them.
 *
 * Read through the events source port. Without a server to reconcile with
 * (`isServerReconciled`), the demo seed is served from the same key the demo
 * approve and decline writes patch, with an infinite stale time so a patch
 * holds.
 */
export function useInviteRequests(slug: string | undefined) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget } = useEventHostScope();
  const query = useQuery<InviteRequestView[]>({
    queryKey: keys.inviteRequests(slug, apiTarget),
    enabled: Boolean(slug),
    ...(isServerReconciled ? {} : { staleTime: Infinity }),
    queryFn: () => source.readInviteRequests(slug ?? "", apiTarget),
  });
  return {
    requests: query.data ?? NO_REQUESTS,
    isPending: query.isPending,
    isError: query.isError,
  };
}
