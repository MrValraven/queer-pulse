import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { ApiError } from "../../../shared/api/client";
import type {
  QuizshowImportSource,
  QuizshowQuizResponse,
} from "../../../shared/contracts/quizshow";
import type { QuizshowScope, QuizshowSessionScope } from "../quizshowScope";
import { quizResponseOfTemplate } from "../templates/quizshowTemplateResponse";
import { quizshowKeysFor } from "./quizshowKeys";
import type { QuizshowSource } from "./quizshowSource";
import { useQuizshowSource } from "./useQuizshowSource";

const LIVE_PANEL_REFETCH_MS = 15_000;
const MAX_RETRIES = 2;

/** A refusal about access or absence will not change on a retry. */
export function shouldRetryQuizshowRead(
  failureCount: number,
  error: unknown,
): boolean {
  if (
    error instanceof ApiError &&
    (error.status === 403 || error.status === 404)
  ) {
    return false;
  }
  return failureCount < MAX_RETRIES;
}

/** A scope whose slug or id has not resolved yet holds its reads back. */
export function hasQuizshowScopeId(scope: QuizshowScope): boolean {
  switch (scope.kind) {
    case "event":
      return scope.eventSlug !== "";
    case "game":
      return scope.gameId !== "";
    case "template":
      return scope.templateId !== "";
    default: {
      const unknownScope: never = scope;
      throw new Error(`Unknown quizshow scope: ${String(unknownScope)}`);
    }
  }
}

/** A template reads through the staff detail, adapted into the builder's response. */
async function fetchTemplateQuiz(
  templateId: string,
  source: QuizshowSource,
): Promise<QuizshowQuizResponse> {
  const detail = await source.readTemplate(templateId);
  return quizResponseOfTemplate(detail);
}

async function fetchQuizFor(
  scope: QuizshowScope,
  source: QuizshowSource,
): Promise<QuizshowQuizResponse> {
  if (scope.kind === "event") {
    return source.readEventQuiz(scope.eventSlug);
  }
  if (scope.kind === "template") {
    return fetchTemplateQuiz(scope.templateId, source);
  }
  return source.readGame(scope.gameId);
}

async function fetchImportSourcesFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
): Promise<{ items: QuizshowImportSource[] }> {
  if (scope.kind === "event") {
    return source.readEventImportSources(scope.eventSlug);
  }
  return source.readGameImportSources(scope.gameId);
}

export function useQuizshowQuiz(
  scope: QuizshowScope,
  options: {
    isEnabled: boolean;
    /** Live only: poll this often while no session is open, so a screen notices a new lobby. Off when left out. */
    noSessionRefetchMs?: number;
  },
): UseQueryResult<QuizshowQuizResponse> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const { isServerKept } = source.capabilities;
  const { noSessionRefetchMs } = options;
  return useQuery<QuizshowQuizResponse>({
    queryKey: keys.quizFor(scope),
    enabled: options.isEnabled && hasQuizshowScopeId(scope),
    retry: shouldRetryQuizshowRead,
    // Live only: the live panel's player count moves while a session is open.
    refetchInterval: (query) => {
      if (!isServerKept) return false;
      if (query.state.data?.liveSession) return LIVE_PANEL_REFETCH_MS;
      return noSessionRefetchMs ?? false;
    },
    queryFn: async () => fetchQuizFor(scope, source),
  });
}

/** An event row of the import list, with the fields an event row reads. */
export type QuizshowEventImportSource = QuizshowImportSource & {
  kind: "event";
  eventSlug: string;
  startAt: string;
};

/** Event rows only for now: game rows join the list with the game picker. */
export function isEventImportSource(
  source: QuizshowImportSource,
): source is QuizshowEventImportSource {
  return (
    source.kind === "event" &&
    source.eventSlug !== null &&
    source.startAt !== null
  );
}

export function useQuizshowImportSources(
  scope: QuizshowSessionScope,
  options: { isEnabled: boolean },
): UseQueryResult<{ items: QuizshowImportSource[] }> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<{ items: QuizshowImportSource[] }>({
    queryKey: keys.importSourcesFor(scope),
    enabled: options.isEnabled && hasQuizshowScopeId(scope),
    retry: shouldRetryQuizshowRead,
    queryFn: async () => fetchImportSourcesFor(scope, source),
  });
}
