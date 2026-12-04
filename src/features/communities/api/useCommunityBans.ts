import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CommunityBanDTO,
  CommunityBanListDTO,
  CommunityRuleOptionDTO,
  UpdateCommunityBanInput,
} from "./communityBans.api";
import { communityKeyRoots, communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityBansResult {
  bans: CommunityBanDTO[];
  /**
   * The community's house rules as they read right now, served alongside the
   * ban list so the citation picker needs no second request and no community
   * detail prop drilled through the mod-tools shell.
   */
  rules: CommunityRuleOptionDTO[];
  rulesVersion: number;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * Who is currently barred from this community (`GET /communities/:slug/bans`,
 * owner/co-owner/moderator only), newest ban first.
 *
 * The demo mock carries no ban rows, so demo mode answers with an empty list
 * without touching the network. That renders the panel's real empty state,
 * which is the honest demo outcome rather than an invented barred member.
 *
 * Gated by where it is mounted (`ModToolsBans`, inside the already staff-only
 * Mod tools tab), the same way `useCommunityReports` and `useJoinRequests` are.
 */
export function useCommunityBans(
  slug: string | undefined,
): CommunityBansResult {
  const source = useCommunitySource();
  const read = useCommunityRead<CommunityBanListDTO>({
    queryKey: communityKeysFor(source.scope).bans(slug),
    snapshot: source.communityBansSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityBans(slug!),
    enabled: Boolean(slug),
  });
  return {
    bans: read.data?.bans ?? [],
    rules: read.data?.rules ?? [],
    rulesVersion: read.data?.rulesVersion ?? 1,
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}

/**
 * `PATCH /communities/:slug/bans/:memberSlug` — revise a ban already in place.
 *
 * This is the route out of a life ban. Every community ban written before
 * timed bans existed is permanent, and this is what turns one of them into
 * something a member can serve out, or attaches the house rule it rests on to
 * a decision that until now carried free text at best.
 *
 * `makePermanent` PROPOSES the permanent bar to a second owner, co-owner or
 * moderator (PRD-25) and leaves the end date where it is, so the revised ban
 * comes back carrying `isPendingRatification`. The caller needs that to tell
 * the moderator what actually happened, so the mutation resolves to the
 * revised ban rather than to void. The ratification queue is invalidated for
 * the same reason: a proposal is a new row on it.
 *
 * The roster and the community itself are untouched by a revision, so neither
 * is invalidated.
 */
export function useUpdateCommunityBan(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityBanDTO | null,
    Error,
    { memberSlug: string; input: UpdateCommunityBanInput }
  >({
    // The panel toasts its own failure, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ memberSlug, input }) =>
      source.updateCommunityBan(slug, memberSlug, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.bans(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.banRatifications(slug),
      });
    },
  });
}

/**
 * `DELETE /communities/:slug/bans/:memberSlug` — lift a ban. Reversing a
 * moderation decision, so the caller confirms first.
 *
 * Only the ban list is invalidated: lifting reopens the door and does not put
 * the member back on the roster, so neither the roster nor the community
 * detail changes as a result.
 */
export function useLiftCommunityBan(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { memberSlug: string }>({
    // The panel toasts its own failure, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: async ({ memberSlug }) => {
      await source.liftCommunityBan(slug, memberSlug);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.bans(slug),
      });
    },
  });
}
