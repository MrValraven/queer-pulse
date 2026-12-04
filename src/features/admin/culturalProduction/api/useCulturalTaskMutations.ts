import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  CreateCulturalTaskBody,
  CulturalTaskDTO,
  UpdateCulturalTaskBody,
} from "./culturalProduction.types";
import { CULTURAL_WRITE_KEY } from "./culturalProductionKeys";
import {
  CULTURAL_SILENT_META,
  dropCulturalTask,
  refreshAfterCulturalRefusal,
  saveCulturalTaskAnswer,
  type CulturalRefusalSubject,
} from "./culturalMutationCache";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

export { useIsCulturalWriteInFlight } from "./culturalMutationCache";

/** The source and the cache handlers every task write shares. In demo the
 *  store is the source, so the handlers run in both modes. */
function useTaskCache() {
  const { source, keys } = useCulturalWorkspace();
  const queryClient = useQueryClient();
  return {
    source,
    saveTask: (task: CulturalTaskDTO) =>
      saveCulturalTaskAnswer(queryClient, task, keys),
    dropTask: (taskId: string) => dropCulturalTask(queryClient, taskId),
    onRefusal: (cause: unknown, subject: CulturalRefusalSubject) =>
      refreshAfterCulturalRefusal(queryClient, cause, subject),
  };
}

/** POST tasks. A linked idea or guide that went away reads again. */
export function useCreateCulturalTask(): UseMutationResult<
  CulturalTaskDTO,
  Error,
  CreateCulturalTaskBody
> {
  const { source, saveTask, onRefusal } = useTaskCache();
  return useMutation<CulturalTaskDTO, Error, CreateCulturalTaskBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.createTask(body),
    onError: (cause, body) =>
      onRefusal(cause, { ideaId: body.ideaId, guideId: body.guideId }),
    onSuccess: (task) => saveTask(task),
  });
}

/** PATCH tasks/:id. */
export function useUpdateCulturalTask(
  taskId: string,
): UseMutationResult<CulturalTaskDTO, Error, UpdateCulturalTaskBody> {
  const { source, saveTask, onRefusal } = useTaskCache();
  return useMutation<CulturalTaskDTO, Error, UpdateCulturalTaskBody>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: (body) => source.updateTask(taskId, body),
    onError: (cause, body) =>
      onRefusal(cause, { taskId, ideaId: body.ideaId, guideId: body.guideId }),
    onSuccess: (task) => saveTask(task),
  });
}

/** DELETE tasks/:id: the detail query goes with the task. */
export function useDeleteCulturalTask(
  taskId: string,
): UseMutationResult<{ ok: true }, Error, void> {
  const { source, dropTask, onRefusal } = useTaskCache();
  return useMutation<{ ok: true }, Error, void>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: () => source.deleteTask(taskId),
    onError: (cause) => onRefusal(cause, { taskId }),
    onSuccess: () => dropTask(taskId),
  });
}

/** POST tasks/:id/assignees. */
export function useAssignCulturalTask(
  taskId: string,
): UseMutationResult<CulturalTaskDTO, Error, { userId: string }> {
  const { source, saveTask, onRefusal } = useTaskCache();
  return useMutation<CulturalTaskDTO, Error, { userId: string }>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: ({ userId }) => source.assignTask(taskId, { userId }),
    onError: (cause) => onRefusal(cause, { taskId }),
    onSuccess: (task) => saveTask(task),
  });
}

/** DELETE tasks/:id/assignees/:userId. */
export function useUnassignCulturalTask(
  taskId: string,
): UseMutationResult<CulturalTaskDTO, Error, { userId: string }> {
  const { source, saveTask, onRefusal } = useTaskCache();
  return useMutation<CulturalTaskDTO, Error, { userId: string }>({
    meta: CULTURAL_SILENT_META,
    mutationKey: CULTURAL_WRITE_KEY,
    mutationFn: ({ userId }) => source.unassignTask(taskId, userId),
    onError: (cause) => onRefusal(cause, { taskId }),
    onSuccess: (task) => saveTask(task),
  });
}
