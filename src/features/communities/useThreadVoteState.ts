import { useState } from "react";
import { useToast } from "../../shared/components/feedback/useToast";
import { useCommunityCopy } from "./useCommunityCopy";
import { useReact, useUnreact } from "./api/useCommunityMutations";
import type { Thread as ThreadData } from "./communityDetails";
import { communityErrorText } from "./communityErrors";

/** The Heart-reaction upvote toggle on a thread's OP post. Split out of
 *  `useCommunityThreadState` as its own seam: it's the only piece of state
 *  driven by `useReact`/`useUnreact`, with no overlap with post/reply
 *  moderation or the composer. */
export function useThreadVoteState(
  slug: string,
  data: ThreadData,
  /** The adapter's `isServerKept`: without it the vote stays local. */
  isServerKept: boolean,
) {
  const { t } = useCommunityCopy();
  const { showToast } = useToast();
  const react = useReact(slug);
  const unreact = useUnreact(slug);
  const [voted, setVoted] = useState(!!data.voted);

  function toggleVote() {
    const next = !voted;
    setVoted(next);
    if (!isServerKept || !data.id) return;
    // A refused vote puts the arrow (and the count derived from it) back where
    // it was, and the toast names the cause, so the UI never keeps showing a
    // vote the server never recorded.
    const callbacks = {
      onError: (error: unknown) => {
        setVoted(!next);
        showToast(communityErrorText(t, error), "error");
      },
    };
    if (next) react.mutate({ id: data.id, key: "heart" }, callbacks);
    else unreact.mutate({ id: data.id, key: "heart" }, callbacks);
  }

  return { voted, toggleVote };
}
