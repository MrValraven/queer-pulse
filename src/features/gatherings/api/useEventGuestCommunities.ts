import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCommunityMembership } from "../../../app/providers/useCommunityMembership";
import type {
  EventGuestCommunityView,
  GuestCommunityChanges,
} from "./eventCommunities.api";
import {
  eventCommunityKeysFor,
  invalidateHostingReaders,
} from "./eventCommunityKeys";
import type { GuestCommunityChangesResult } from "./source/invites";
import { useEventSource } from "./useEventSource";

export type { GuestCommunityChangesResult };

/** The roles that answer for a community, and whose invites the server
 *  accepts on the spot. */
const COMMUNITY_STAFF_ROLES = new Set<string>(["owner", "co_owner", "mod"]);

/**
 * `GET /events/:slug/communities`: every guest row with its status, for
 * the editors. Organisers only on the server, so only organiser surfaces
 * call it (the Manage page and the host bar). Demo reads
 * `eventGuestCommunities.data.ts`.
 */
export function useEventGuestCommunities(
  slug: string | undefined,
  options: { enabled?: boolean } = {},
) {
  const { enabled = true } = options;
  const source = useEventSource();
  const communityKeys = eventCommunityKeysFor(source.scope);
  return useQuery<EventGuestCommunityView[]>({
    queryKey: communityKeys.guestList(slug),
    enabled: enabled && Boolean(slug),
    queryFn: () => source.readGuestCommunities(slug ?? ""),
  });
}

/**
 * Sends one save's guest changes: removals first (each frees a place under
 * the cap of five), then invites. Every call settles on its own, so one
 * refusal never blocks the rest, and the promise always resolves with how
 * many failed and the first refusal's error. Where a server reconciles the
 * save the hosting readers refetch afterwards. Demo patches the cached list
 * and makes no request.
 */
export function useApplyGuestCommunityChanges(
  slug: string,
): (changes: GuestCommunityChanges) => Promise<GuestCommunityChangesResult> {
  const source = useEventSource();
  const queryClient = useQueryClient();
  const { roleIn } = useCommunityMembership();
  return async (changes) => {
    if (changes.invites.length === 0 && changes.removeSlugs.length === 0) {
      return { failedCount: 0, firstRejection: null };
    }
    const result = await source.applyGuestCommunityChanges(
      slug,
      changes,
      (communitySlug) => COMMUNITY_STAFF_ROLES.has(roleIn(communitySlug) ?? ""),
    );
    if (source.capabilities.isServerReconciled) {
      invalidateHostingReaders(queryClient);
    }
    return result;
  };
}
