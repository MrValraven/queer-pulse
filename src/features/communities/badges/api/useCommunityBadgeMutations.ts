import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type { CommunitySource } from "../../api/communitySource";
import { useCommunitySource } from "../../api/useCommunitySource";
import type {
  CommunityBadgeAdminDTO,
  CommunityFlairResponse,
  CreateCommunityBadgeBody,
  DeleteCommunityBadgeResult,
  UpdateCommunityBadgeBody,
} from "./communityBadges.api";
import { communityBadgeKeys, refreshLiveNameLines } from "./communityBadgeKeys";

/**
 * Badge writes through the communities port. Each caller toasts its own
 * failure with the badge error copy, so the global duplicate is silenced.
 * Every success re-reads the community's badge lists; a server kept write
 * that can change a name line also re-reads the roster and posts. An adapter
 * that is not server kept answers the name lines from its store at render
 * (`memberDecorOf`), which re-renders them itself.
 */

function refreshBadges(queryClient: QueryClient, slug: string): Promise<void> {
  return queryClient.invalidateQueries({
    queryKey: communityBadgeKeys.all(slug),
  });
}

function refreshNameLinesWhenServerKept(
  queryClient: QueryClient,
  slug: string,
  source: CommunitySource,
): void {
  if (!source.capabilities.isServerKept) return;
  refreshLiveNameLines(queryClient, slug);
}

/** `POST /communities/:slug/badges`. A new badge is on nobody's name line yet. */
export function useCreateCommunityBadge(
  slug: string,
): UseMutationResult<CommunityBadgeAdminDTO, Error, CreateCommunityBadgeBody> {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityBadgeAdminDTO, Error, CreateCommunityBadgeBody>({
    meta: { silentError: true },
    mutationFn: (body) => source.createCommunityBadge(slug, body),
    onSuccess: () => refreshBadges(queryClient, slug),
  });
}

/** `PATCH /communities/:slug/badges/:badgeId`: rename, restyle, switch on or off. */
export function useUpdateCommunityBadge(
  slug: string,
): UseMutationResult<
  CommunityBadgeAdminDTO,
  Error,
  { badgeId: string; body: UpdateCommunityBadgeBody }
> {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityBadgeAdminDTO,
    Error,
    { badgeId: string; body: UpdateCommunityBadgeBody }
  >({
    meta: { silentError: true },
    mutationFn: ({ badgeId, body }) =>
      source.updateCommunityBadge(slug, badgeId, body),
    onSuccess: () => {
      refreshNameLinesWhenServerKept(queryClient, slug, source);
      return refreshBadges(queryClient, slug);
    },
  });
}

/** `DELETE /communities/:slug/badges/:badgeId`: the awards go with it. */
export function useDeleteCommunityBadge(
  slug: string,
): UseMutationResult<DeleteCommunityBadgeResult, Error, { badgeId: string }> {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<DeleteCommunityBadgeResult, Error, { badgeId: string }>({
    meta: { silentError: true },
    mutationFn: ({ badgeId }) => source.deleteCommunityBadge(slug, badgeId),
    onSuccess: () => {
      refreshNameLinesWhenServerKept(queryClient, slug, source);
      return refreshBadges(queryClient, slug);
    },
  });
}

/**
 * `PUT /communities/:slug/flair`: wear a badge, or stop wearing with a null
 * id. The slug rides in the variables because one sheet can wear in whichever
 * community it is open on.
 */
export function useWearCommunityBadge(): UseMutationResult<
  CommunityFlairResponse,
  Error,
  { slug: string; badgeId: string | null }
> {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityFlairResponse,
    Error,
    { slug: string; badgeId: string | null }
  >({
    meta: { silentError: true },
    mutationFn: ({ slug, badgeId }) => source.wearCommunityBadge(slug, badgeId),
    onSuccess: (_response, { slug }) => {
      refreshNameLinesWhenServerKept(queryClient, slug, source);
      return refreshBadges(queryClient, slug);
    },
  });
}
