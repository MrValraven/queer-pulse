import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { isDemoScope } from "../../../shared/api/sourceScope";
import { castRoadmapVote, removeRoadmapVote } from "./roadmap.api";
import { useRoadmapSource } from "./useRoadmapSource";

// ── Roadmap vote + idea-submission mutations (public) ───────────────────────
// Dual-mode: demo mode never touches the network (the page tracks its own
// local optimistic "voted" state, exactly as before this feature existed);
// live mode calls the real backend and lets react-query own the cache. The
// vote list and the idea submit go through the roadmap source; the vote
// itself still reads the demo flag, which its callers branch on.

/**
 * Ids of items/ideas the signed-in member has already voted for. Demo mode
 * has no persisted voting (each page load starts fresh, matching today's
 * local-only behavior), so it resolves an empty set without a network call.
 */
export function useMyRoadmapVotes(): Set<string> {
  return useMyRoadmapVotesQuery().votedIds;
}

export interface MyRoadmapVotesResult {
  votedIds: Set<string>;
  isLoading: boolean;
  /** True when the read failed (DES-22). A failed read leaves every card
   *  looking unvoted, so a caller that cares must be able to tell that apart
   *  from "you have voted for nothing yet". */
  isError: boolean;
  /** Re-run the failed read. */
  refetch: () => void;
}

/**
 * The same read as `useMyRoadmapVotes`, with the query state attached
 * (DES-22). `useMyRoadmapVotes` stays the Set-returning convenience for the
 * vote buttons, which fail quietly: a missing vote list only costs a member a
 * refused duplicate vote, never a wrong page of content.
 */
export function useMyRoadmapVotesQuery(): MyRoadmapVotesResult {
  const source = useRoadmapSource();
  const { loggedIn, checking } = useAuth();
  const query = useQuery({
    queryKey: ["roadmap-my-votes", isDemoScope(source.scope)],
    queryFn: () => source.readMyVotes(),
    // A members-only route: a visitor's read would only 401.
    enabled:
      !source.capabilities.isVoteListMemberOnly || (loggedIn && !checking),
  });
  return {
    votedIds: new Set(query.data ?? []),
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

type RoadmapVoteVariables = {
  targetType: "item" | "idea";
  targetId: string;
};

export function useRoadmapVote() {
  const { demoMode } = useDemoMode();
  const { loggedIn, checking } = useAuth();
  const queryClient = useQueryClient();
  // Returned promise is awaited by react-query before the per-call
  // onSuccess runs, so a caller clearing its optimistic state there sees the
  // refetched server data already in place.
  const refreshRoadmapVotes = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["roadmap", false] }),
      queryClient.invalidateQueries({ queryKey: ["roadmap-my-votes", false] }),
    ]);
  const castMutation = useMutation({
    mutationFn: ({ targetType, targetId }: RoadmapVoteVariables) =>
      castRoadmapVote(targetType, targetId),
    onSuccess: refreshRoadmapVotes,
  });
  const unvoteMutation = useMutation({
    mutationFn: ({ targetType, targetId }: RoadmapVoteVariables) =>
      removeRoadmapVote(targetType, targetId),
    onSuccess: refreshRoadmapVotes,
  });
  return {
    demoMode,
    /** A signed-out visitor's vote opens a sign-in prompt and sends no request. */
    isSignInRequired: !demoMode && !checking && !loggedIn,
    vote: castMutation.mutate,
    /** Takes the member's vote back (DELETE /roadmap/vote/:type/:id). */
    unvote: unvoteMutation.mutate,
    pending: castMutation.isPending || unvoteMutation.isPending,
  };
}

export function useSubmitRoadmapIdea() {
  const source = useRoadmapSource();
  const mutation = useMutation({
    // SubmitIdea shows its own success/error toast, so silence the global
    // duplicate error toast.
    meta: { silentError: true },
    mutationFn: (text: string) => source.submitIdea(text),
  });
  return { submit: mutation.mutate, pending: mutation.isPending };
}
