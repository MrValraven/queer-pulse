import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MemberRefDTO } from "../../../shared/api/refs";
import { communityBadgeKeys } from "../badges/api/communityBadgeKeys";
import type { CommunityOwnershipOfferDTO } from "./communityOwnershipOffers.api";
import { communityKeyRoots, communityKeysFor } from "./communityQueryKeys";
import type { OwnershipOfferAnswer } from "./source/roster";
import { useCommunitySource } from "./useCommunitySource";

export type { OwnershipOfferAnswer };

/**
 * PRD-514 hooks: the owner's open offer, sending and cancelling it, and the
 * offered member's inbox with its two answers, read and written through the
 * communities port (`source/roster.ts`).
 *
 * An adapter whose writes stay local (demo) keeps its state in the query
 * cache under the `"demo"`-suffixed key from `communityKeysFor`: the query
 * reads the colocated mock once (`staleTime: Infinity`) and each local write
 * sets the cache directly, so the panel and the inbox move exactly as they do
 * live without touching the network. Only a server-kept adapter ever
 * invalidates, so a local entry is never refetched back to the mock.
 */

export interface CommunityOwnershipOfferResult {
  offer: CommunityOwnershipOfferDTO | null;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/** `GET /communities/:slug/ownership-offer`: the owner's open offer. Demo
 *  starts with none. */
export function useCommunityOwnershipOffer(
  slug: string,
  enabled = true,
): CommunityOwnershipOfferResult {
  const source = useCommunitySource();
  const query = useQuery({
    queryKey: communityKeysFor(source.scope).ownershipOffer(slug),
    enabled: enabled && Boolean(slug),
    // A local adapter's entry is the state itself, so it never goes stale.
    staleTime: source.capabilities.isServerKept ? undefined : Infinity,
    queryFn: () => source.readCommunityOwnershipOffer(slug),
  });
  return {
    offer: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

/** `POST /communities/:slug/ownership-offer`. `offeree` is only read by demo
 *  mode, which builds the pending offer from it. */
export function useOfferCommunityOwnership(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityOwnershipOfferDTO,
    Error,
    { memberSlug: string; offeree: MemberRefDTO }
  >({
    // The modal says what went wrong itself, so silence the global toast.
    meta: { silentError: true },
    mutationFn: ({ memberSlug, offeree }) =>
      source.offerCommunityOwnership(slug, { memberSlug, offeree }),
    onSuccess: (offer) => {
      queryClient.setQueryData(
        communityKeysFor(source.scope).ownershipOffer(slug),
        offer,
      );
    },
    onError: () => {
      // OWNERSHIP_OFFER_OPEN means the panel is showing stale state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.ownershipOffer(slug),
      });
    },
  });
}

/** `DELETE /communities/:slug/ownership-offer`. */
export function useCancelCommunityOwnershipOffer(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    meta: { silentError: true },
    mutationFn: () => source.cancelCommunityOwnershipOffer(slug),
    onSettled: (_data, error) => {
      if (!source.capabilities.isServerKept) {
        if (!error) {
          queryClient.setQueryData(
            communityKeysFor(source.scope).ownershipOffer(slug),
            null,
          );
        }
        return;
      }
      // A refusal (the offer was answered or lapsed meanwhile) also means the
      // panel is out of date, so it re-reads either way.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.ownershipOffer(slug),
      });
    },
  });
}

export interface MyCommunityOwnershipOffersResult {
  offers: CommunityOwnershipOfferDTO[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/** `GET /me/community-ownership-offers`: the open offers addressed to the
 *  caller. `enabled` lets an every-page surface (the account-menu badge) wait
 *  for a settled, active session. Demo reads the colocated mock inbox. */
export function useMyCommunityOwnershipOffers(
  options: { enabled?: boolean; retry?: false } = {},
): MyCommunityOwnershipOffersResult {
  const { enabled = true, retry } = options;
  const source = useCommunitySource();
  const query = useQuery({
    queryKey: communityKeysFor(source.scope).myOwnershipOffers(),
    enabled,
    // A local adapter's entry is the state itself, so it never goes stale.
    staleTime: source.capabilities.isServerKept ? undefined : Infinity,
    ...(retry === false ? { retry: false } : {}),
    queryFn: () => source.readMyCommunityOwnershipOffers(),
  });
  return {
    offers: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

/** `POST /me/community-ownership-offers/:offerId/accept|decline`. */
export function useRespondToOwnershipOffer() {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { offerId: string; communitySlug: string; answer: OwnershipOfferAnswer }
  >({
    meta: { silentError: true },
    mutationFn: ({ offerId, answer }) =>
      source.respondToOwnershipOffer(offerId, answer),
    onSettled: (_data, error, { offerId, communitySlug, answer }) => {
      if (!source.capabilities.isServerKept) {
        if (!error) {
          queryClient.setQueryData<CommunityOwnershipOfferDTO[]>(
            communityKeysFor(source.scope).myOwnershipOffers(),
            (previous) =>
              (previous ?? []).filter((offer) => offer.id !== offerId),
          );
        }
        return;
      }
      // Answered, expired or cancelled meanwhile: the inbox re-reads so the
      // stale row leaves along with the answered one.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myOwnershipOffers,
      });
      if (error || answer === "decline") return;
      // Accepting moves the owner seat: the community, its roster, the badge
      // sheet and the caller's own memberships all change.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(communitySlug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(communitySlug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(communitySlug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
    },
  });
}
