import { useQuery } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import type { RsvpInviteView } from "./memberInvites.adapters";
import { useEventSource } from "./useEventSource";

const NO_INVITES: RsvpInviteView[] = [];

/** True for an invite that still holds a seat under the guest cap. */
export function isOpenRsvpInvite(invite: RsvpInviteView): boolean {
  return invite.status === "invited" || invite.status === "awaiting_host";
}

/**
 * The invites the caller sent from their RSVP to one event, and how many of
 * them are still open (`invited` or `awaiting_host`), the number the guest
 * cap counts.
 *
 * Read through the events source port. Without a server to reconcile with
 * (`isServerReconciled`), the demo seed is served from the same key the demo
 * writes patch, with an infinite stale time so a patch is never refetched
 * away.
 */
export function useRsvpInvites(
  slug: string | undefined,
  options?: { isEnabled?: boolean },
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const isEnabled = options?.isEnabled ?? true;
  const query = useQuery<RsvpInviteView[]>({
    queryKey: keys.rsvpInvites(slug),
    enabled: Boolean(slug) && isEnabled,
    ...(isServerReconciled ? {} : { staleTime: Infinity }),
    queryFn: () => source.readRsvpInvites(slug ?? ""),
  });
  const invites = query.data ?? NO_INVITES;
  return {
    invites,
    openInviteCount: invites.filter(isOpenRsvpInvite).length,
    isPending: query.isPending,
    isError: query.isError,
    refetch: () => {
      void query.refetch();
    },
  };
}
