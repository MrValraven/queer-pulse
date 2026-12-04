import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { communityKeyRoots, communityKeysFor } from "./communityQueryKeys";
import type {
  CreateSpaceRequestBody,
  SpaceRequestDTO,
} from "./communitySpaceRequests.api";
import { useCommunitySource } from "./useCommunitySource";

/** Every cached space request of one community, in both scopes. */
export function spaceRequestPrefix(slug: string) {
  return communityKeyRoots.spaceRequest(slug);
}

/**
 * The community's most recent space request, or null when it never asked,
 * read through the communities port (`source/detail.ts`). Demo answers
 * through the query too, from the request filed this session, so the
 * writes below refresh it the same way in both modes.
 */
export function useLatestSpaceRequest(slug: string, isEnabled: boolean) {
  const source = useCommunitySource();
  return useQuery({
    queryKey: communityKeysFor(source.scope).spaceRequest(slug),
    enabled: isEnabled && Boolean(slug),
    queryFn: (): Promise<SpaceRequestDTO | null> =>
      source.readLatestSpaceRequest(slug),
  });
}

export function useCreateSpaceRequest(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<SpaceRequestDTO, Error, CreateSpaceRequestBody>({
    meta: { silentError: true },
    mutationFn: (body) => source.createSpaceRequest(slug, body),
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.spaceRequest(slug),
      });
    },
  });
}

export function useWithdrawSpaceRequest(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<SpaceRequestDTO | null, Error, void>({
    meta: { silentError: true },
    mutationFn: () => source.withdrawSpaceRequest(slug),
    onSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.spaceRequest(slug),
      });
    },
  });
}
