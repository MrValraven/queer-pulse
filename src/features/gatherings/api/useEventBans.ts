import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EventBanDTO } from "./events.api";
import { eventKeysFor } from "./eventKeys";
import { useEventHostScope } from "../eventHostScope";
import { useEventSource } from "./useEventSource";

/**
 * The host's own door (LOC-08).
 *
 * Before this, a host afraid of one person had two tools: remove them, and
 * watch them RSVP again a second later, or cancel the whole gathering. A bar
 * is checked in the same guard the audience tiers go through, so it holds on
 * every path back onto the roster.
 *
 * The barred member is not notified, and the organiser's `reason` never leaves
 * the organisers' own list: a host has to be able to write down why without it
 * becoming a message to the person it is about.
 *
 * Read and written through the events source port. The demo adapter never
 * reads it (`canReadBans`) and writes nothing: the barred list is a real
 * safety record, and a mock one would be a lie in the one place it matters.
 */
export function useEventBans(slug: string | undefined, enabled = true) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget } = useEventHostScope();
  return useQuery<EventBanDTO[]>({
    queryKey: keys.bans(slug, apiTarget),
    enabled: source.canReadBans(slug) && enabled,
    queryFn: () => source.readBans(slug!, apiTarget),
  });
}

/** POST /events/:slug/bans — bar a member. Cancels any RSVP they hold in the
 *  same call, so the guest list and the door agree. */
export function useBanFromEvent(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<
    EventBanDTO | void,
    Error,
    { memberSlug: string; reason?: string }
  >({
    meta: { silentError: true },
    mutationFn: ({ memberSlug, reason }) =>
      source.banMember(slug, memberSlug, reason, apiTarget),
    onSuccess: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.bans(slug, apiTarget),
      });
      // Barring removes their RSVP too, so the roster is stale the moment
      // this resolves.
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug, apiTarget),
      });
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
    },
  });
}

/** DELETE /events/:slug/bans/:memberSlug — lift a bar. Lifting does not put
 *  them back on the guest list: they choose whether to come back. */
export function useLiftEventBan(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    meta: { silentError: true },
    mutationFn: (memberSlug) => source.liftBan(slug, memberSlug, apiTarget),
    onSuccess: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.bans(slug, apiTarget),
      });
    },
  });
}
