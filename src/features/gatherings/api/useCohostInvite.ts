import { useQuery } from "@tanstack/react-query";
import type { CohostInviteDetailDTO } from "./events.api";
import { eventKeysFor } from "./eventKeys";
import { useEventSource } from "./useEventSource";

/**
 * GET /event-cohost-invites/:id: the recipient's (or sender's) own view of
 * a cohost invite. Demo mode returns a static mock; live mode calls the
 * endpoint. `retry: false` because a 403/404 here means the invite isn't
 * yours, or it's gone: a permanent state that retrying won't fix.
 */
export function useCohostInvite(inviteId: string | undefined) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  return useQuery<CohostInviteDetailDTO>({
    queryKey: keys.cohostInvite(inviteId),
    enabled: Boolean(inviteId),
    retry: false,
    queryFn: () => source.readCohostInvite(inviteId ?? ""),
  });
}
