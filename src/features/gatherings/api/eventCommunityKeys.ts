import type { QueryClient } from "@tanstack/react-query";
import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import { eventKeys } from "./eventKeys";

/**
 * Query keys for guest communities. `demoMode` sits last, the convention
 * `eventKeys` documents, so a bare root invalidates every variant.
 */
export const eventCommunityKeys = {
  guestListRoot: ["event-guest-communities"] as const,
  guestList: (slug: string | undefined, demoMode: boolean) =>
    ["event-guest-communities", slug, demoMode] as const,
  collabInviteRoot: ["collab-invite"] as const,
  collabInvite: (inviteId: string | undefined, demoMode: boolean) =>
    ["collab-invite", inviteId, demoMode] as const,
};

/**
 * `eventCommunityKeys` with the mode slot filled from a source scope, for
 * hooks that read through `useEventSource`. Every array matches the one
 * `eventCommunityKeys` builds for the same mode byte for byte, so a key
 * written here and an invalidation written outside the seam still meet.
 */
export function eventCommunityKeysFor(scope: SourceScope) {
  const demoMode = isDemoScope(scope);
  return {
    guestListRoot: eventCommunityKeys.guestListRoot,
    guestList: (slug: string | undefined) =>
      eventCommunityKeys.guestList(slug, demoMode),
    collabInviteRoot: eventCommunityKeys.collabInviteRoot,
    collabInvite: (inviteId: string | undefined) =>
      eventCommunityKeys.collabInvite(inviteId, demoMode),
  } satisfies Record<keyof typeof eventCommunityKeys, unknown>;
}

/**
 * Every reader that shows who hosts a gathering: the organisers' guest list,
 * the gathering detail (hero line and sidebar card) and an organiser's
 * `?viewAs` preview of it, and both community Events tab lanes (the member
 * pulse and the prospective-member list).
 */
export function invalidateHostingReaders(queryClient: QueryClient): void {
  void queryClient.invalidateQueries({
    queryKey: eventCommunityKeys.guestListRoot,
  });
  void queryClient.invalidateQueries({ queryKey: eventKeys.detailRoot });
  void queryClient.invalidateQueries({ queryKey: eventKeys.detailPreviewRoot });
  void queryClient.invalidateQueries({ queryKey: ["community-pulse"] });
  void queryClient.invalidateQueries({
    queryKey: ["community-upcoming-gatherings"],
  });
}
