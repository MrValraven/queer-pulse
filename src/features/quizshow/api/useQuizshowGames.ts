import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  QuizshowCreateGameInput,
  QuizshowGameListResponse,
  QuizshowGameResponse,
  QuizshowGameSummary,
} from "../../../shared/contracts/quizshow";
import { quizshowKeysFor, type QuizshowKeys } from "./quizshowKeys";
import { playableRoundCount } from "../quizshowWheel";
import { shouldRetryQuizshowRead } from "./useQuizshowQuiz";
import { useQuizshowSource } from "./useQuizshowSource";

// Every write below owns its error copy in the component that calls it.
const SILENT_ERROR_META = { silentError: true } as const;

/** The My games row for a game the server just answered with. */
export function gameSummaryOf(
  response: QuizshowGameResponse,
): QuizshowGameSummary {
  const rounds = response.quiz?.rounds ?? [];
  return {
    id: response.gameId,
    title: response.quiz?.title ?? "",
    roundCount: playableRoundCount(rounds),
    questionCount: rounds.reduce(
      (total, round) => total + round.questions.length,
      0,
    ),
    isAdultsOnly: response.isAdultsOnly,
    liveSession: response.liveSession,
    hasResults: response.hasResults,
    updatedAt: response.quiz?.updatedAt ?? new Date().toISOString(),
  };
}

export function useQuizshowGames(options: {
  isEnabled: boolean;
}): UseQueryResult<QuizshowGameListResponse> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<QuizshowGameListResponse>({
    queryKey: keys.games(),
    enabled: options.isEnabled,
    retry: shouldRetryQuizshowRead,
    queryFn: async () => source.readGames(),
  });
}

/** The import source lists, event and game, every scope at once. */
const IMPORT_SOURCE_LIST_PREFIXES = [
  ["quizshow", "import-sources"],
  ["quizshow", "game-import-sources"],
] as const;

/**
 * A game was created, copied, deleted or saved, so every list of quizzes to
 * copy from is stale. Fire and forget: nothing waits on these refetches.
 */
export function refreshImportSourceLists(queryClient: QueryClient): void {
  for (const queryKey of IMPORT_SOURCE_LIST_PREFIXES) {
    void queryClient.invalidateQueries({ queryKey }).catch(() => undefined);
  }
}

/** Puts a new game at the top of My games at once, then lets the list refetch in the background. */
function prependToMyGames(
  queryClient: QueryClient,
  response: QuizshowGameResponse,
  keys: QuizshowKeys,
): void {
  const summary = gameSummaryOf(response);
  queryClient.setQueryData<QuizshowGameListResponse>(
    keys.games(),
    (previous) =>
      previous && {
        ...previous,
        games: [
          summary,
          ...previous.games.filter((game) => game.id !== summary.id),
        ],
      },
  );
  queryClient.setQueryData(keys.game(response.gameId), response);
  void queryClient
    .invalidateQueries({ queryKey: keys.games() })
    .catch(() => undefined);
  refreshImportSourceLists(queryClient);
}

export function useCreateQuizshowGame(): UseMutationResult<
  QuizshowGameResponse,
  unknown,
  QuizshowCreateGameInput
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowGameResponse, unknown, QuizshowCreateGameInput>({
    meta: SILENT_ERROR_META,
    mutationFn: async (body) => source.createGame(body),
    onSuccess: (response) => {
      prependToMyGames(queryClient, response, keys);
    },
  });
}

export function useDuplicateQuizshowGame(): UseMutationResult<
  QuizshowGameResponse,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowGameResponse, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (gameId) => source.duplicateGame(gameId),
    onSuccess: (response) => {
      prependToMyGames(queryClient, response, keys);
    },
  });
}

export function useDeleteQuizshowGame(): UseMutationResult<
  void,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<void, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (gameId) => source.deleteGame(gameId),
    onSuccess: async (_response, gameId) => {
      queryClient.setQueryData<QuizshowGameListResponse>(
        keys.games(),
        (previous) =>
          previous && {
            ...previous,
            games: previous.games.filter((game) => game.id !== gameId),
          },
      );
      queryClient.removeQueries({
        queryKey: keys.game(gameId),
      });
      queryClient.removeQueries({
        queryKey: keys.gameResults(gameId),
      });
      queryClient.removeQueries({
        queryKey: keys.gameImportSources(gameId),
      });
      refreshImportSourceLists(queryClient);
      await queryClient.invalidateQueries({
        queryKey: keys.games(),
      });
    },
  });
}
