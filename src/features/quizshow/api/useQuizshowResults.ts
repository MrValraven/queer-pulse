import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { QuizshowResultsResponse } from "../../../shared/contracts/quizshow";
import type { QuizshowSessionScope } from "../quizshowScope";
import { quizshowKeysFor } from "./quizshowKeys";
import type { QuizshowSource } from "./quizshowSource";
import { hasQuizshowScopeId, shouldRetryQuizshowRead } from "./useQuizshowQuiz";
import { useQuizshowSource } from "./useQuizshowSource";

async function fetchResultsFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
): Promise<QuizshowResultsResponse> {
  if (scope.kind === "event") {
    return source.readEventResults(scope.eventSlug);
  }
  return source.readGameResults(scope.gameId);
}

export function useQuizshowResults(
  scope: QuizshowSessionScope,
  options: { isEnabled: boolean },
): UseQueryResult<QuizshowResultsResponse> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<QuizshowResultsResponse>({
    queryKey: keys.resultsFor(scope),
    enabled: options.isEnabled && hasQuizshowScopeId(scope),
    retry: shouldRetryQuizshowRead,
    queryFn: async () => fetchResultsFor(scope, source),
  });
}
