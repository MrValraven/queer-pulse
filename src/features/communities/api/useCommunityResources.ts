import { useMutation, useQueryClient } from "@tanstack/react-query";
import { communityKeysFor, communityQueryKeys } from "./communityQueryKeys";
import type {
  CreateCommunityResourceDto,
  UpdateCommunityResourceDto,
} from "./communityResources.api";
import type { CommunityResourceShelf, ShelfResource } from "./source/detail";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export type { ShelfResource } from "./source/detail";

/**
 * A community's resource shelf. Demo returns the flagship's mock shelf
 * synchronously (the fixtures the About tab has always rendered) with no id
 * and no cap, so the editor stays out of demo mode entirely; live calls
 * GET /communities/:slug/resources and carries the server's `maxResources`
 * through so the add control can disable itself at the ceiling. Both answers
 * come through the communities port (`source/detail.ts`).
 */

export interface CommunityResourcesResult {
  resources: ShelfResource[];
  /** How many rows this community's shelf may hold (live only; `null` in demo,
   *  where nothing can be added anyway). */
  maxResources: number | null;
  isLoading: boolean;
  isError: boolean;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch: () => void;
}

export const communityResourcesKey = (
  slug: string | undefined,
  demoMode: boolean,
) => communityQueryKeys.resources(demoMode, slug);

export function useCommunityResources(
  slug: string | undefined,
  options: { enabled?: boolean } = {},
): CommunityResourcesResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const read = useCommunityRead<CommunityResourceShelf>({
    queryKey: communityKeysFor(source.scope).resources(slug),
    snapshot: source.communityResourcesSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readCommunityResources(slug!),
    enabled: enabled && Boolean(slug),
  });
  return {
    resources: read.data?.resources ?? [],
    maxResources: read.data?.maxResources ?? null,
    isLoading: read.isLoading,
    isError: read.isError,
    refetch: read.refetch,
  };
}

/** Every shelf write invalidates the one shelf key. Extracted so the four
 *  mutations below can't drift on which key they refresh. Returns the port
 *  with it, so each write calls the same adapter whose key it refreshes. */
function useShelfWrites(slug: string | undefined) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  const invalidateShelf = () => {
    void queryClient.invalidateQueries({
      queryKey: communityKeysFor(source.scope).resources(slug),
    });
  };
  return { source, invalidateShelf };
}

/** POST /communities/:slug/resources: appended to the end of the shelf. */
export function useCreateCommunityResource(slug: string | undefined) {
  const { source, invalidateShelf } = useShelfWrites(slug);
  return useMutation<void, Error, CreateCommunityResourceDto>({
    // The editor toasts its own failure, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: async (dto) => {
      if (!slug) return;
      await source.createCommunityResource(slug, dto);
    },
    onSuccess: invalidateShelf,
  });
}

/** PATCH /communities/:slug/resources/:id: edit one row in place. */
export function useUpdateCommunityResource(slug: string | undefined) {
  const { source, invalidateShelf } = useShelfWrites(slug);
  return useMutation<
    void,
    Error,
    { id: string; dto: UpdateCommunityResourceDto }
  >({
    meta: { silentError: true },
    mutationFn: async ({ id, dto }) => {
      if (!slug) return;
      await source.updateCommunityResource(slug, id, dto);
    },
    onSuccess: invalidateShelf,
  });
}

/** DELETE /communities/:slug/resources/:id: take one row off the shelf. */
export function useDeleteCommunityResource(slug: string | undefined) {
  const { source, invalidateShelf } = useShelfWrites(slug);
  return useMutation<void, Error, string>({
    meta: { silentError: true },
    mutationFn: async (id) => {
      if (!slug) return;
      await source.deleteCommunityResource(slug, id);
    },
    onSuccess: invalidateShelf,
  });
}

/**
 * PATCH /communities/:slug/resources/order — the whole shelf's order in one
 * call. The server refuses anything that is not every current id exactly once,
 * so callers send the full ordered list they are looking at rather than the
 * pair of rows that moved.
 */
export function useReorderCommunityResources(slug: string | undefined) {
  const { source, invalidateShelf } = useShelfWrites(slug);
  return useMutation<void, Error, string[]>({
    meta: { silentError: true },
    mutationFn: async (resourceIds) => {
      if (!slug) return;
      await source.reorderCommunityResources(slug, resourceIds);
    },
    onSuccess: invalidateShelf,
  });
}
