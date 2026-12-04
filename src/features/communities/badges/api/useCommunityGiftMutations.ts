import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CommunitySource } from "../../api/communitySource";
import { useCommunitySource } from "../../api/useCommunitySource";
import type {
  CommunitySentGiftDTO,
  CommunityShelfGiftDTO,
  SendCommunityGiftBody,
} from "./communityBadges.api";
import {
  communityBadgeKeys,
  communityBadgeKeysFor,
  refreshLiveNameLines,
} from "./communityBadgeKeys";

/**
 * Gift writes through the communities port. Every one answers its own error
 * in the dialog that fired it, so each carries `meta.silentError`. Success
 * re-reads the badge queries of the community; a server kept write also
 * re-reads the roster, posts and loaded-more replies, which carry the gift
 * mark on a name line (an adapter that is not server kept answers the mark
 * from its store at render, so it needs no such refetch).
 */

function refreshAfterGiftWrite(
  queryClient: QueryClient,
  slug: string,
  source: CommunitySource,
): void {
  void queryClient.invalidateQueries({
    queryKey: communityBadgeKeys.all(slug),
  });
  if (!source.capabilities.isServerKept) return;
  refreshLiveNameLines(queryClient, slug);
}

/** Sends a gift. The fresh allowance in the answer goes straight into the
 *  cache, so the dialog's counter is right before the refetch lands. */
export function useSendCommunityGift(
  slug: string,
): UseMutationResult<CommunitySentGiftDTO, Error, SendCommunityGiftBody> {
  const queryClient = useQueryClient();
  const source = useCommunitySource();
  const { language } = useTranslation();
  return useMutation<CommunitySentGiftDTO, Error, SendCommunityGiftBody>({
    meta: { silentError: true },
    mutationFn: (body) => source.sendCommunityGift(slug, body),
    onSuccess: (sent) => {
      queryClient.setQueryData(
        communityBadgeKeysFor(source.scope).allowance(
          slug,
          language,
          source.badgeViewerKeyPart(slug),
        ),
        sent.allowance,
      );
      refreshAfterGiftWrite(queryClient, slug, source);
    },
  });
}

/** The recipient hides or shows one gift's mark on their name line. */
export function useSetCommunityGiftHidden(
  slug: string,
): UseMutationResult<
  CommunityShelfGiftDTO,
  Error,
  { giftId: string; isHidden: boolean }
> {
  const queryClient = useQueryClient();
  const source = useCommunitySource();
  return useMutation<
    CommunityShelfGiftDTO,
    Error,
    { giftId: string; isHidden: boolean }
  >({
    meta: { silentError: true },
    mutationFn: ({ giftId, isHidden }) =>
      source.setCommunityGiftHidden(slug, giftId, isHidden),
    onSuccess: () => refreshAfterGiftWrite(queryClient, slug, source),
  });
}

/** The sender, or an owner-level member, takes a gift back. */
export function useRemoveCommunityGift(
  slug: string,
): UseMutationResult<{ id: string }, Error, { giftId: string }> {
  const queryClient = useQueryClient();
  const source = useCommunitySource();
  return useMutation<{ id: string }, Error, { giftId: string }>({
    meta: { silentError: true },
    mutationFn: ({ giftId }) => source.removeCommunityGift(slug, giftId),
    onSuccess: () => refreshAfterGiftWrite(queryClient, slug, source),
  });
}
