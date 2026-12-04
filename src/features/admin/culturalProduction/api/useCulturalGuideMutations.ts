import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  CreateCulturalGuideBody,
  CreateCulturalTaskBatchBody,
  CulturalGuideDTO,
  CulturalTaskBatchDTO,
  ReplaceCulturalGuideBody,
} from "./culturalProduction.types";
import { CULTURAL_WRITE_KEY } from "./culturalProductionKeys";
import {
  CULTURAL_SILENT_META,
  dropCulturalGuide,
  refreshAfterCulturalRefusal,
  refreshAfterCulturalTaskBatch,
  saveCulturalGuideAnswer,
} from "./culturalMutationCache";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

export { useIsCulturalWriteInFlight } from "./culturalMutationCache";

/** The source and the cache handlers every guide write shares. In demo the
 *  store is the source, so the handlers run in both modes. */
function useGuideCache() {
  const { source, keys } = useCulturalWorkspace();
  const queryClient = useQueryClient();
  return {
    source,
    saveGuide: (guide: CulturalGuideDTO) =>
      saveCulturalGuideAnswer(queryClient, guide, keys),
    dropGuide: (guideId: string) => dropCulturalGuide(queryClient, guideId),
    refreshAfterBatch: () => refreshAfterCulturalTaskBatch(queryClient),
    onRefusal: (cause: unknown, guideId: string) =>
      refreshAfterCulturalRefusal(queryClient, cause, { guideId }),
  };
}

/** POST guides. */
export function useCreateCulturalGuide(): UseMutationResult<
  CulturalGuideDTO,
  Error,
  CreateCulturalGuideBody
> {
  const { source, saveGuide } = useGuideCache();
  return useMutation<CulturalGuideDTO, Error, CreateCulturalGuideBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.createGuide(body),
    onSuccess: (guide) => saveGuide(guide),
  });
}

/** PUT guides/:id. A CULTURAL_GUIDE_EDIT_CONFLICT changes no cache: the
 *  editor offers "Load the latest version", which refetches the guide. */
export function useReplaceCulturalGuide(
  guideId: string,
): UseMutationResult<CulturalGuideDTO, Error, ReplaceCulturalGuideBody> {
  const { source, saveGuide, onRefusal } = useGuideCache();
  return useMutation<CulturalGuideDTO, Error, ReplaceCulturalGuideBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.replaceGuide(guideId, body),
    onError: (cause) => onRefusal(cause, guideId),
    onSuccess: (guide) => saveGuide(guide),
  });
}

/** DELETE guides/:id: the detail query goes with the guide. */
export function useDeleteCulturalGuide(
  guideId: string,
): UseMutationResult<{ ok: true }, Error, void> {
  const { source, dropGuide, onRefusal } = useGuideCache();
  return useMutation<{ ok: true }, Error, void>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: () => source.deleteGuide(guideId),
    onError: (cause) => onRefusal(cause, guideId),
    onSuccess: () => dropGuide(guideId),
  });
}

/** POST guides/:id/task-batches: one task per checklist step. */
export function useCreateCulturalTaskBatch(
  guideId: string,
): UseMutationResult<CulturalTaskBatchDTO, Error, CreateCulturalTaskBatchBody> {
  const { source, refreshAfterBatch, onRefusal } = useGuideCache();
  return useMutation<CulturalTaskBatchDTO, Error, CreateCulturalTaskBatchBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.createTaskBatch(guideId, body),
    onError: (cause) => onRefusal(cause, guideId),
    onSuccess: () => refreshAfterBatch(),
  });
}
