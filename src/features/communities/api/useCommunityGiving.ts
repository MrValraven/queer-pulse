import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type {
  CommunityGivingDTO,
  UpdateCommunityGivingBody,
} from "./communityGiving.api";
import { communityKeyRoots, communityKeysFor } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";

/**
 * A community's support section. Demo answers synchronously from the session
 * store (`CommunityEditsProvider`) and falls back to the seeded fixtures; live
 * calls GET /communities/:slug/giving. The page decides tab and sidebar card
 * visibility from `useGivingMethodCount`, so it never fetches the values just
 * to know whether there are any.
 */

export interface CommunityGivingResult {
  giving: CommunityGivingDTO | null;
  isLoading: boolean;
  isError: boolean;
  /** Re-runs the failed request. Wire it to `LoadErrorState`'s `onRetry`. */
  refetch: () => void;
}

const NOOP = () => {};

/** Language is in the key per house convention; the data is language-free, so
 *  a language switch costs one refetch. */
export const communityGivingKey = (
  slug: string | undefined,
  isDemoMode: boolean,
  language: string,
) => ["community-giving", slug, isDemoMode, language] as const;

export function useCommunityGiving(
  slug: string | undefined,
  options: { enabled?: boolean } = {},
): CommunityGivingResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  // The snapshot pair of the communities port (`source/detail.ts`), read with
  // `useQuery` itself because this hook reports `isPending` (see below) and
  // `useCommunityRead` reports `isLoading`.
  const snapshot = source.communityGivingSnapshot(slug);
  const isSnapshotAnswered = snapshot !== undefined;
  const query = useQuery<CommunityGivingDTO | null>({
    queryKey: communityKeysFor(source.scope).giving(slug, language),
    enabled: enabled && !isSnapshotAnswered && Boolean(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    queryFn: () => source.readCommunityGiving(slug!),
  });

  if (isSnapshotAnswered) {
    return {
      giving: snapshot,
      isLoading: false,
      isError: false,
      refetch: NOOP,
    };
  }
  // Status-based: a query paused offline has no data and is not fetching, so
  // `isLoading` would read false and the section would pass for empty.
  return {
    giving: query.data ?? null,
    isLoading: query.isPending,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

/** Demo derives the count from the session giving data; live reads the detail
 *  DTO's count and never fetches here. */
export function useGivingMethodCount(
  slug: string | undefined,
  liveCount: number,
): number {
  const source = useCommunitySource();
  const { giving } = useCommunityGiving(slug, { enabled: false });
  return source.capabilities.isServerKept
    ? liveCount
    : (giving?.methods.length ?? 0);
}

/**
 * PUT /communities/:slug/giving, replacing the whole set. Demo stores the
 * saved section in the session store instead. Live writes the answer into the
 * giving cache and refetches the detail query so `givingMethodCount` (tab and
 * sidebar card visibility) follows the save.
 */
export function useSaveCommunityGiving(
  slug: string | undefined,
): UseMutationResult<CommunityGivingDTO, Error, UpdateCommunityGivingBody> {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityGivingDTO, Error, UpdateCommunityGivingBody>({
    // The editor toasts its own failure, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: async (body) => {
      if (!slug) throw new Error("useSaveCommunityGiving needs a slug");
      return source.saveCommunityGiving(slug, body);
    },
    onSuccess: (saved) => {
      if (!slug) return;
      // Demo kept the saved section in the session store already, and the
      // demo snapshot reads it back.
      if (!source.capabilities.isServerKept) return;
      queryClient.setQueriesData<CommunityGivingDTO>(
        { queryKey: communityKeysFor(source.scope).givingAnyLanguage(slug) },
        saved,
      );
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}
