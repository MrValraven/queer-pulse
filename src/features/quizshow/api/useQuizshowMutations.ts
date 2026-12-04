import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { eventKeys } from "../../gatherings/api/eventKeys";
import type {
  QuizshowGameInput,
  QuizshowImportInput,
  QuizshowJoinInput,
  QuizshowJoinResponse,
  QuizshowOpenSessionInput,
  QuizshowOpenSessionResponse,
  QuizshowQuizInput,
  QuizshowQuizResponse,
} from "../../../shared/contracts/quizshow";
import type { QuizshowScope, QuizshowSessionScope } from "../quizshowScope";
import {
  quizResponseOfTemplate,
  type QuizshowTemplateFields,
  type QuizshowTemplateQuizResponse,
} from "../templates/quizshowTemplateResponse";
import { quizshowKeysFor, type QuizshowKeys } from "./quizshowKeys";
import type { QuizshowSource } from "./quizshowSource";
import { refreshImportSourceLists } from "./useQuizshowGames";
import { useQuizshowSource } from "./useQuizshowSource";
import { refreshTemplateLists } from "./useQuizshowTemplates";

// Every write below owns its error copy in the component that calls it.
const SILENT_ERROR_META = { silentError: true } as const;

/** The builder's save body; only a game reads the 18+ switch, and only a template its card and notes. */
export type QuizshowSaveInput = QuizshowQuizInput & {
  isAdultsOnly?: boolean;
  templateFields?: QuizshowTemplateFields;
};

/** The quiz alone. An event takes its 18+ switch from its own details, and only a template has a card. */
function quizBodyOf(body: QuizshowSaveInput): QuizshowQuizInput {
  const quizBody: QuizshowSaveInput = { ...body };
  delete quizBody.isAdultsOnly;
  delete quizBody.templateFields;
  return quizBody;
}

/** A template saves its card, staff notes and quiz in one PUT. */
async function saveTemplate(
  templateId: string,
  source: QuizshowSource,
  body: QuizshowSaveInput,
): Promise<QuizshowTemplateQuizResponse> {
  const { templateFields } = body;
  if (!templateFields) {
    throw new Error("A template save needs its card and staff notes");
  }
  const templateBody = {
    card: templateFields.card,
    staffNotes: templateFields.staffNotes,
    changeNote: templateFields.changeNote,
    quiz: quizBodyOf(body),
  };
  const detail = await source.saveTemplate(templateId, templateBody);
  return quizResponseOfTemplate(detail);
}

async function saveFor(
  scope: QuizshowScope,
  source: QuizshowSource,
  body: QuizshowSaveInput,
): Promise<QuizshowQuizResponse> {
  if (scope.kind === "event") {
    const eventBody = quizBodyOf(body);
    return source.saveEventQuiz(scope.eventSlug, eventBody);
  }
  if (scope.kind === "template") {
    return saveTemplate(scope.templateId, source, body);
  }
  const gameBody: QuizshowGameInput = {
    ...quizBodyOf(body),
    isAdultsOnly: body.isAdultsOnly === true,
  };
  return source.saveGame(scope.gameId, gameBody);
}

async function importFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
  body: QuizshowImportInput,
): Promise<QuizshowQuizResponse> {
  if (scope.kind === "event") {
    return source.importEventQuiz(scope.eventSlug, body);
  }
  return source.importGame(scope.gameId, body);
}

async function openSessionFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
  body: QuizshowOpenSessionInput,
): Promise<QuizshowOpenSessionResponse> {
  if (scope.kind === "event") {
    return source.openEventSession(scope.eventSlug, body);
  }
  return source.openGameSession(scope.gameId, body);
}

/** C6.10: the open lobby takes the latest saved quiz. */
async function refreshLobbyFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
): Promise<{ isNoop: boolean }> {
  if (scope.kind === "event") {
    return source.refreshEventLobby(scope.eventSlug);
  }
  return source.refreshGameLobby(scope.gameId);
}

async function deleteResultsFor(
  scope: QuizshowSessionScope,
  source: QuizshowSource,
): Promise<void> {
  if (scope.kind === "event") {
    return source.deleteEventResults(scope.eventSlug);
  }
  return source.deleteGameResults(scope.gameId);
}

/** A game write moves its My games row (counts, lobby, results), so the list refetches;
 *  its quiz changed too, so the lists of quizzes to copy from refetch in the background. */
async function refreshMyGamesAfter(
  queryClient: QueryClient,
  scope: QuizshowScope,
  keys: QuizshowKeys,
): Promise<void> {
  if (scope.kind !== "game") return;
  refreshImportSourceLists(queryClient);
  await queryClient.invalidateQueries({
    queryKey: keys.games(),
  });
}

/** A saved template moves its staff row and, once published, its host card. */
async function refreshAfterSave(
  queryClient: QueryClient,
  scope: QuizshowScope,
  keys: QuizshowKeys,
): Promise<void> {
  if (scope.kind === "template") {
    await refreshTemplateLists(queryClient, keys);
    return;
  }
  await refreshMyGamesAfter(queryClient, scope, keys);
}

/** Opening a lobby or deleting results moves the quiz and the page that lists it. */
async function refreshAfterSessionWrite(
  queryClient: QueryClient,
  scope: QuizshowSessionScope,
  keys: QuizshowKeys,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: keys.quizFor(scope),
    }),
    scope.kind === "event"
      ? queryClient.invalidateQueries({ queryKey: eventKeys.detailRoot })
      : refreshMyGamesAfter(queryClient, scope, keys),
  ]);
}

export function useSaveQuizshowQuiz(
  scope: QuizshowScope,
): UseMutationResult<QuizshowQuizResponse, unknown, QuizshowSaveInput> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowQuizResponse, unknown, QuizshowSaveInput>({
    meta: SILENT_ERROR_META,
    mutationFn: async (body) => saveFor(scope, source, body),
    onSuccess: async (response) => {
      queryClient.setQueryData(keys.quizFor(scope), response);
      await refreshAfterSave(queryClient, scope, keys);
    },
  });
}

export function useImportQuizshowQuiz(
  scope: QuizshowSessionScope,
): UseMutationResult<QuizshowQuizResponse, unknown, QuizshowImportInput> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowQuizResponse, unknown, QuizshowImportInput>({
    meta: SILENT_ERROR_META,
    mutationFn: async (body) => importFor(scope, source, body),
    onSuccess: async (response) => {
      queryClient.setQueryData(keys.quizFor(scope), response);
      await refreshMyGamesAfter(queryClient, scope, keys);
    },
  });
}

export function useOpenQuizshowSession(
  scope: QuizshowSessionScope,
): UseMutationResult<
  QuizshowOpenSessionResponse,
  unknown,
  QuizshowOpenSessionInput
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<
    QuizshowOpenSessionResponse,
    unknown,
    QuizshowOpenSessionInput
  >({
    meta: SILENT_ERROR_META,
    mutationFn: async (body) => openSessionFor(scope, source, body),
    onSuccess: async () => {
      await refreshAfterSessionWrite(queryClient, scope, keys);
    },
  });
}

/** Item 18: loads the latest saved quiz into the open lobby. The quiz read
 *  refetches so its live session stops reading as behind the quiz, and the
 *  event detail or My games refetches for the live session's new title. */
export function useRefreshQuizshowLobby(
  scope: QuizshowSessionScope,
): UseMutationResult<{ isNoop: boolean }, unknown, void> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<{ isNoop: boolean }, unknown, void>({
    meta: SILENT_ERROR_META,
    mutationFn: async () => refreshLobbyFor(scope, source),
    onSuccess: async () => {
      await refreshAfterSessionWrite(queryClient, scope, keys);
    },
  });
}

export function useJoinQuizshow(): UseMutationResult<
  QuizshowJoinResponse,
  unknown,
  QuizshowJoinInput
> {
  const source = useQuizshowSource();
  return useMutation<QuizshowJoinResponse, unknown, QuizshowJoinInput>({
    meta: SILENT_ERROR_META,
    mutationFn: async (body) => source.join(body),
  });
}

export function useDeleteQuizshowResults(
  scope: QuizshowSessionScope,
): UseMutationResult<void, unknown, void> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<void, unknown, void>({
    meta: SILENT_ERROR_META,
    mutationFn: async () => deleteResultsFor(scope, source),
    onSuccess: async () => {
      queryClient.removeQueries({
        queryKey: keys.resultsFor(scope),
      });
      await refreshAfterSessionWrite(queryClient, scope, keys);
    },
  });
}
