import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CommunityDetailDTO,
  CreateSubcommunityBody,
} from "./communities.api";
import { communityKeyRoots } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

/**
 * `POST /communities/:parentSlug/subcommunities`: found a space under
 * `parentSlug`. Resolves with the new space's detail DTO.
 *
 * Demo appends the space to the session's spaces fixtures, makes the founder
 * its owner in the membership store, and resolves with a built detail. Live
 * calls the API. Both invalidate the spaces lists and the parent's detail
 * (its `subcommunityCount` moved). The caller shows its own error, so the
 * global toast stays silent. Both paths live in the communities port
 * (`source/detail.ts`).
 */
export function useCreateSubcommunity(parentSlug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityDetailDTO, Error, CreateSubcommunityBody>({
    meta: { silentError: true },
    mutationFn: (body) => source.createSubcommunity(parentSlug, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.subcommunities,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(parentSlug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
    },
  });
}
