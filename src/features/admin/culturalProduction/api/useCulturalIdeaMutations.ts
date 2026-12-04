import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  CreateCulturalIdeaBody,
  CulturalIdeaDTO,
  UpdateCulturalIdeaBody,
} from "./culturalProduction.types";
import { CULTURAL_WRITE_KEY } from "./culturalProductionKeys";
import {
  CULTURAL_SILENT_META,
  dropCulturalIdea,
  refreshAfterCulturalRefusal,
  saveCulturalIdeaAnswer,
} from "./culturalMutationCache";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

export { useIsCulturalWriteInFlight } from "./culturalMutationCache";

/** The source and the cache handlers every idea write shares. In demo the
 *  store is the source, so the handlers run in both modes. */
function useIdeaCache() {
  const { source, keys } = useCulturalWorkspace();
  const queryClient = useQueryClient();
  return {
    source,
    saveIdea: (idea: CulturalIdeaDTO) =>
      saveCulturalIdeaAnswer(queryClient, idea, keys),
    dropIdea: (ideaId: string) => dropCulturalIdea(queryClient, ideaId),
    onRefusal: (cause: unknown, ideaId: string | null) =>
      refreshAfterCulturalRefusal(queryClient, cause, { ideaId }),
  };
}

/** POST ideas. */
export function useCreateCulturalIdea(): UseMutationResult<
  CulturalIdeaDTO,
  Error,
  CreateCulturalIdeaBody
> {
  const { source, saveIdea } = useIdeaCache();
  return useMutation<CulturalIdeaDTO, Error, CreateCulturalIdeaBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.createIdea(body),
    onSuccess: (idea) => saveIdea(idea),
  });
}

/** PATCH ideas/:id. */
export function useUpdateCulturalIdea(
  ideaId: string,
): UseMutationResult<CulturalIdeaDTO, Error, UpdateCulturalIdeaBody> {
  const { source, saveIdea, onRefusal } = useIdeaCache();
  return useMutation<CulturalIdeaDTO, Error, UpdateCulturalIdeaBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.updateIdea(ideaId, body),
    onError: (cause) => onRefusal(cause, ideaId),
    onSuccess: (idea) => saveIdea(idea),
  });
}

/** DELETE ideas/:id: the detail query goes with the idea. */
export function useDeleteCulturalIdea(
  ideaId: string,
): UseMutationResult<{ ok: true }, Error, void> {
  const { source, dropIdea, onRefusal } = useIdeaCache();
  return useMutation<{ ok: true }, Error, void>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: () => source.deleteIdea(ideaId),
    onError: (cause) => onRefusal(cause, ideaId),
    onSuccess: () => dropIdea(ideaId),
  });
}

/** PUT or DELETE ideas/:id/backing: `isBacking` is the state to reach. */
export function useToggleCulturalIdeaBacking(
  ideaId: string,
): UseMutationResult<CulturalIdeaDTO, Error, { isBacking: boolean }> {
  const { source, saveIdea, onRefusal } = useIdeaCache();
  return useMutation<CulturalIdeaDTO, Error, { isBacking: boolean }>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: ({ isBacking }) =>
      isBacking ? source.backIdea(ideaId) : source.unbackIdea(ideaId),
    onError: (cause) => onRefusal(cause, ideaId),
    onSuccess: (idea) => saveIdea(idea),
  });
}

/** POST ideas/:id/comments. */
export function useAddCulturalIdeaComment(
  ideaId: string,
): UseMutationResult<CulturalIdeaDTO, Error, { body: string }> {
  const { source, saveIdea, onRefusal } = useIdeaCache();
  return useMutation<CulturalIdeaDTO, Error, { body: string }>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.addIdeaComment(ideaId, body),
    onError: (cause) => onRefusal(cause, ideaId),
    onSuccess: (idea) => saveIdea(idea),
  });
}

/** DELETE ideas/:id/comments/:commentId. */
export function useDeleteCulturalIdeaComment(
  ideaId: string,
): UseMutationResult<CulturalIdeaDTO, Error, { commentId: string }> {
  const { source, saveIdea, onRefusal } = useIdeaCache();
  return useMutation<CulturalIdeaDTO, Error, { commentId: string }>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: ({ commentId }) => source.deleteIdeaComment(ideaId, commentId),
    onError: (cause) => onRefusal(cause, ideaId),
    onSuccess: (idea) => saveIdea(idea),
  });
}
