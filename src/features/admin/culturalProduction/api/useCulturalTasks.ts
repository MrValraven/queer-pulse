import {
  keepPreviousData,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import { shouldRetryCulturalRead } from "./culturalProduction.api";
import {
  type CulturalTaskDTO,
  type CulturalTaskFilters,
  type CulturalTaskListDTO,
} from "./culturalProduction.types";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

/** The task list for one set of filters, with the todo, doing and done
 *  counts under `assignedTo`. Demo reads the demo store, which only demo
 *  writes change, so it never goes stale there. While a new set of filters
 *  loads, the previous answer stays as placeholder data
 *  (`isPlaceholderData`), so the list keeps its rows on screen and only the
 *  very first read shows the loading view. */
export function useCulturalTasks(
  filters: CulturalTaskFilters,
): UseQueryResult<CulturalTaskListDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalTaskListDTO, Error>({
    queryKey: keys.tasks(filters),
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    placeholderData: keepPreviousData,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readTasks(filters, signal),
  });
}

/** One task with its notes. A null id sends no request. A refusal that
 *  names a reason (the task is gone) answers at once; any other failure
 *  retries twice. */
export function useCulturalTask(
  taskId: string | null,
): UseQueryResult<CulturalTaskDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalTaskDTO, Error>({
    queryKey: keys.task(taskId ?? ""),
    enabled: taskId !== null,
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readTask(taskId ?? "", signal),
  });
}
