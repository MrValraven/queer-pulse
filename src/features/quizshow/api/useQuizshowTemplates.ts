import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  QuizshowTemplateCard,
  QuizshowTemplateDetail,
  QuizshowTemplatePreview,
  QuizshowTemplateRow,
} from "../../../shared/contracts/quizshow";
import { quizResponseOfTemplate } from "../templates/quizshowTemplateResponse";
import { quizshowKeysFor, type QuizshowKeys } from "./quizshowKeys";
import { shouldRetryQuizshowRead } from "./useQuizshowQuiz";
import { useQuizshowSource } from "./useQuizshowSource";

// Every write below owns its error copy in the component that calls it.
const SILENT_ERROR_META = { silentError: true } as const;

type QuizshowTemplateList<Item> = { items: Item[] };

/** The staff rows and the host cards both refetch after a template changes. */
export async function refreshTemplateLists(
  queryClient: QueryClient,
  keys: QuizshowKeys,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: keys.templateRows(),
    }),
    queryClient.invalidateQueries({
      queryKey: keys.templateCards(),
    }),
  ]);
}

/** The builder reads a template from this key, so a staff write fills it at once. */
function cacheTemplateDetail(
  queryClient: QueryClient,
  detail: QuizshowTemplateDetail,
  keys: QuizshowKeys,
): void {
  queryClient.setQueryData(
    keys.template(detail.id),
    quizResponseOfTemplate(detail),
  );
}

/** Publish and unpublish move the row's status at once, before the list refetches. */
function patchTemplateRow(
  queryClient: QueryClient,
  detail: QuizshowTemplateDetail,
  keys: QuizshowKeys,
): void {
  queryClient.setQueryData<QuizshowTemplateList<QuizshowTemplateRow>>(
    keys.templateRows(),
    (previous) =>
      previous && {
        ...previous,
        items: previous.items.map((row) =>
          row.id === detail.id
            ? { ...row, status: detail.status, publishedAt: detail.publishedAt }
            : row,
        ),
      },
  );
}

/** A new template opens in the builder, so only the staff list needs a refetch. */
async function refreshAfterNewTemplate(
  queryClient: QueryClient,
  detail: QuizshowTemplateDetail,
  keys: QuizshowKeys,
): Promise<void> {
  cacheTemplateDetail(queryClient, detail, keys);
  await queryClient.invalidateQueries({
    queryKey: keys.templateRows(),
  });
}

/** Publish and unpublish: fill the builder, patch the row, then refetch both lists. */
async function refreshAfterStatusChange(
  queryClient: QueryClient,
  detail: QuizshowTemplateDetail,
  keys: QuizshowKeys,
): Promise<void> {
  cacheTemplateDetail(queryClient, detail, keys);
  patchTemplateRow(queryClient, detail, keys);
  await refreshTemplateLists(queryClient, keys);
}

/** The published cards a host picks from. */
export function useQuizshowTemplateCards(options: {
  isEnabled: boolean;
}): UseQueryResult<QuizshowTemplateList<QuizshowTemplateCard>> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<QuizshowTemplateList<QuizshowTemplateCard>>({
    queryKey: keys.templateCards(),
    enabled: options.isEnabled,
    retry: shouldRetryQuizshowRead,
    queryFn: async () => source.readTemplateCards(),
  });
}

/** Item 23: a published template's card and round prompts, read before the
 *  host imports it. A null id holds the read back. */
export function useQuizshowTemplatePreview(
  templateId: string | null,
): UseQueryResult<QuizshowTemplatePreview> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<QuizshowTemplatePreview>({
    queryKey: keys.templatePreview(templateId ?? ""),
    enabled: templateId !== null && templateId !== "",
    retry: shouldRetryQuizshowRead,
    queryFn: async ({ signal }) => {
      if (templateId === null) {
        throw new Error("A template preview needs a template id");
      }
      return source.readTemplatePreview(templateId, signal);
    },
  });
}

/** Every template for staff, drafts first. */
export function useQuizshowTemplateRows(): UseQueryResult<
  QuizshowTemplateList<QuizshowTemplateRow>
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  return useQuery<QuizshowTemplateList<QuizshowTemplateRow>>({
    queryKey: keys.templateRows(),
    retry: shouldRetryQuizshowRead,
    queryFn: async () => source.readTemplateRows(),
  });
}

export function useCreateQuizshowTemplate(): UseMutationResult<
  QuizshowTemplateDetail,
  unknown,
  void
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowTemplateDetail, unknown, void>({
    meta: SILENT_ERROR_META,
    mutationFn: async () => source.createTemplate(),
    onSuccess: async (detail) => {
      await refreshAfterNewTemplate(queryClient, detail, keys);
    },
  });
}

export function useDuplicateQuizshowTemplate(): UseMutationResult<
  QuizshowTemplateDetail,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowTemplateDetail, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (templateId) => source.duplicateTemplate(templateId),
    onSuccess: async (detail) => {
      await refreshAfterNewTemplate(queryClient, detail, keys);
    },
  });
}

export function usePublishQuizshowTemplate(): UseMutationResult<
  QuizshowTemplateDetail,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowTemplateDetail, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (templateId) => source.publishTemplate(templateId),
    onSuccess: async (detail) => {
      await refreshAfterStatusChange(queryClient, detail, keys);
    },
  });
}

export function useUnpublishQuizshowTemplate(): UseMutationResult<
  QuizshowTemplateDetail,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<QuizshowTemplateDetail, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (templateId) => source.unpublishTemplate(templateId),
    onSuccess: async (detail) => {
      await refreshAfterStatusChange(queryClient, detail, keys);
    },
  });
}

export function useDeleteQuizshowTemplate(): UseMutationResult<
  void,
  unknown,
  string
> {
  const source = useQuizshowSource();
  const keys = quizshowKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<void, unknown, string>({
    meta: SILENT_ERROR_META,
    mutationFn: async (templateId) => source.deleteTemplate(templateId),
    onSuccess: async (_response, templateId) => {
      queryClient.setQueryData<QuizshowTemplateList<QuizshowTemplateRow>>(
        keys.templateRows(),
        (previous) =>
          previous && {
            ...previous,
            items: previous.items.filter((row) => row.id !== templateId),
          },
      );
      queryClient.removeQueries({
        queryKey: keys.template(templateId),
      });
      await refreshTemplateLists(queryClient, keys);
    },
  });
}
