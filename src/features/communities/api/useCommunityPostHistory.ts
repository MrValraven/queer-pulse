import { memberRefDisplayName } from "../../../shared/api/refs";
import type { TFunction } from "../../../shared/i18n/types";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { PostRevisionEntry } from "../../forum/EditHistoryModal";
import type {
  CommunityPostHistoryEntry,
  CommunityPostHistoryResponse,
  CommunityReplyHistoryEntry,
  CommunityReplyHistoryResponse,
} from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

function authorName(
  entry: { author: CommunityPostHistoryEntry["author"] },
  t: TFunction,
): string {
  return memberRefDisplayName(entry.author, t);
}

// Community posts/replies have no title, so `previousTitle` is always null.
function postEntryToRevision(
  entry: CommunityPostHistoryEntry,
  t: TFunction,
): PostRevisionEntry {
  return {
    id: entry.id,
    authorName: authorName(entry, t),
    createdAt: entry.createdAt,
    previousBody: entry.previousBody,
    previousTitle: null,
  };
}

function replyEntryToRevision(
  entry: CommunityReplyHistoryEntry,
  t: TFunction,
): PostRevisionEntry {
  return {
    id: entry.id,
    authorName: authorName(entry, t),
    createdAt: entry.createdAt,
    previousBody: entry.previousText,
    previousTitle: null,
  };
}

// Read through the communities port (`source/posts.ts`). Demo has no
// server-side revision store, so its snapshot answers an empty timeline. Live
// fetches lazily (gated by `enabled`: only when the modal opens).
export function useCommunityPostHistory(
  slug: string,
  postId: string | undefined,
  enabled: boolean,
): { revisions: PostRevisionEntry[]; isLoading: boolean } {
  const { t } = useTranslation();
  const source = useCommunitySource();
  const isRequested = enabled && !!postId;
  const read = useCommunityRead<CommunityPostHistoryResponse>({
    queryKey: communityKeysFor(source.scope).postHistory(slug, postId),
    snapshot: source.postHistorySnapshot(slug, postId),
    read: () => source.readPostHistory(slug, postId as string),
    enabled: isRequested,
  });
  return {
    revisions: (read.data?.revisions ?? []).map((entry) =>
      postEntryToRevision(entry, t),
    ),
    isLoading: isRequested && read.isLoading,
  };
}

export function useCommunityReplyHistory(
  slug: string,
  postId: string | undefined,
  replyId: string | undefined,
  enabled: boolean,
): { revisions: PostRevisionEntry[]; isLoading: boolean } {
  const { t } = useTranslation();
  const source = useCommunitySource();
  const isRequested = enabled && !!postId && !!replyId;
  const read = useCommunityRead<CommunityReplyHistoryResponse>({
    queryKey: communityKeysFor(source.scope).replyHistory(
      slug,
      postId,
      replyId,
    ),
    snapshot: source.replyHistorySnapshot(slug, postId, replyId),
    read: () =>
      source.readReplyHistory(slug, postId as string, replyId as string),
    enabled: isRequested,
  });
  return {
    revisions: (read.data?.revisions ?? []).map((entry) =>
      replyEntryToRevision(entry, t),
    ),
    isLoading: isRequested && read.isLoading,
  };
}
