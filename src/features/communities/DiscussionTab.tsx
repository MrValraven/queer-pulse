import { useMemo, useState } from "react";
import {
  FadeIn,
  EmptyState,
  LoadErrorState,
  LoadMoreFooter,
  SearchInput,
  FilterChips,
} from "../../shared/components/ui";
import { useToast } from "../../shared/components/feedback/useToast";
import { useCommunityCopy } from "./useCommunityCopy";
import { useAuth } from "../../app/providers/authContext";
import type { Thread as ThreadData } from "./communityDetails";
import type { PulsePaging } from "./api/useCommunityPosts";
import { viewerPerson } from "./communityPeople";
import { useCreatePost } from "./api/useCommunityMutations";
import { useCommunitySource } from "./api/useCommunitySource";
import { communityErrorText } from "./communityErrors";
import { threadHeadingFromBody } from "./api/communities.adapters";
import { usePostImageAttach } from "./usePostImageAttach";
import { CommunityThread } from "./CommunityThread";
import { CommunityFrozenComposerNotice } from "./CommunityFrozenComposerNotice";
import { CommunityPostComposer } from "./CommunityPostComposer";
import styles from "./CommunityHubTabs.module.css";

type Chip = "All" | "Pinned" | "Newest";

export function DiscussionTab({
  threads,
  slug,
  isMember,
  canModerate = false,
  frozen = false,
  paging,
}: {
  threads: ThreadData[];
  slug: string;
  isMember: boolean;
  /** Owner/mod — gates the pin/unpin action on each thread. */
  canModerate?: boolean;
  /** True while the community is auto-frozen — swaps the "start a thread"
   *  composer for an explanation instead of leaving it open to a 403. */
  frozen?: boolean;
  paging: PulsePaging;
}) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const { isServerKept } = useCommunitySource().capabilities;
  const { user } = useAuth();
  const createPost = useCreatePost(slug);
  const imageAttach = usePostImageAttach();
  const viewer = viewerPerson(user);
  const [searchTerm, setSearchTerm] = useState("");
  const [chip, setChip] = useState<Chip>("All");
  const [newPost, setNewPost] = useState("");
  const [extra, setExtra] = useState<ThreadData[]>([]);

  const shown = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let list = [...extra, ...threads];
    if (term)
      list = list.filter((thread) =>
        `${thread.title} ${thread.post}`.toLowerCase().includes(term),
      );
    if (chip === "Pinned") list = list.filter((thread) => thread.pinned);
    if (chip === "Newest")
      list = [...list].sort((a, b) =>
        (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
      );
    return list;
  }, [searchTerm, chip, extra, threads]);

  function post() {
    const text = newPost.trim();
    if (!text) return;
    const heading = threadHeadingFromBody(text, t);
    // Tag the optimistic entry with a temp id so an errored live POST can roll
    // back exactly this post (and nothing typed since) instead of leaving a
    // phantom thread behind.
    const optimisticId = `optimistic-${Date.now()}`;
    const optimisticThread: ThreadData = {
      id: optimisticId,
      votes: 0,
      title: heading,
      author: viewer ?? { initials: "?", name: "", tint: "plum" },
      createdAt: new Date().toISOString(),
      replyCount: 0,
      post: text,
      replies: [],
    };
    setExtra((prev) => [optimisticThread, ...prev]);
    setNewPost("");
    const stagedImageKey = imageAttach.image?.key;
    imageAttach.remove();
    if (!isServerKept) {
      showToast(t("communities:detail.discussion.startedToast"), "success");
      return;
    }
    createPost.mutate(
      { body: text, image: stagedImageKey },
      {
        // On success the refetched page carries the real post, so drop all
        // optimistic entries — and only then confirm it.
        onSuccess: () => {
          setExtra([]);
          showToast(t("communities:detail.discussion.startedToast"), "success");
        },
        // On error, remove just this optimistic post so no phantom thread lingers.
        onError: (error) => {
          setExtra((prev) =>
            prev.filter((thread) => thread.id !== optimisticId),
          );
          showToast(communityErrorText(t, error), "error");
        },
      },
    );
  }

  const chipOptions = [
    { value: "All", label: t("communities:detail.discussion.chip.all") },
    { value: "Pinned", label: t("communities:detail.discussion.chip.pinned") },
    { value: "Newest", label: t("communities:detail.discussion.chip.newest") },
  ];

  return (
    <div>
      <div className={styles.discussionToolbar}>
        <SearchInput
          className={styles.discussionSearch}
          ariaLabel={t("communities:detail.discussion.searchAria")}
          placeholder={t("communities:detail.discussion.searchPlaceholder")}
          value={searchTerm}
          onChange={setSearchTerm}
        />
        <FilterChips
          className={styles.discussionChips}
          label={t("communities:detail.discussion.filterAria")}
          options={chipOptions}
          value={chip}
          onChange={(value) => setChip(value as Chip)}
        />
      </div>

      {/* Starting a discussion is the first thing a member sees, above the
          threads it will join. */}
      {isMember &&
        (frozen ? (
          <div className={styles.discussionComposerSlot}>
            <CommunityFrozenComposerNotice />
          </div>
        ) : (
          <CommunityPostComposer
            viewer={viewer}
            avatarSize={30}
            className={styles.discussionComposer}
            textareaClassName={styles.discussionComposerField}
            actionsClassName={styles.discussionComposerActions}
            placeholder={t("communities:detail.forum.newPostPlaceholder")}
            value={newPost}
            onChange={setNewPost}
            onSubmit={post}
            submitLabel={t("communities:detail.forum.postCta")}
            submitVariant="primary"
            isSubmitDisabled={newPost.trim().length === 0}
            attach={imageAttach}
          />
        ))}

      {shown.length === 0 && paging.isError ? (
        // A failed post read must not read as "no discussions yet" (DES-22).
        <LoadErrorState onRetry={paging.refetch} />
      ) : shown.length === 0 ? (
        <EmptyState
          title={t("communities:detail.discussion.empty.title")}
          description={t(
            searchTerm.trim() && paging.hasNextPage
              ? "communities:detail.discussion.empty.searchMore"
              : "communities:detail.discussion.empty.description",
          )}
        />
      ) : (
        shown.map((thread, index) => (
          <FadeIn
            key={thread.id ?? thread.title}
            className={styles.rowFade}
            delay={Math.min(index, 8) * 55}
          >
            <CommunityThread
              data={thread}
              slug={slug}
              isMember={isMember}
              canModerate={canModerate}
              frozen={frozen}
            />
          </FadeIn>
        ))
      )}

      {/* Search only filters the discussions loaded so far — say so when there
          are more pages, so a member doesn't read a thin result as complete. */}
      {searchTerm.trim() && shown.length > 0 && paging.hasNextPage && (
        <p className={styles.searchScopeNote}>
          {t("communities:detail.discussion.searchScopeNote")}
        </p>
      )}

      {paging.hasNextPage && (
        <LoadMoreFooter
          className={styles.loadMoreRoster}
          isFetchingNextPage={paging.isFetchingNextPage}
          isFetchNextPageError={Boolean(paging.isFetchNextPageError)}
          onLoadMore={paging.fetchNextPage}
          errorMessage={t("common:error.loadMore")}
          label={t("communities:detail.discussion.loadMore")}
          loadingLabel={t("communities:common.loading")}
        />
      )}
    </div>
  );
}
