import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { shouldRetryCulturalRead } from "./culturalProduction.api";
import {
  type CulturalIdeaDTO,
  type CulturalIdeaListDTO,
} from "./culturalProduction.types";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

/** Every idea, newest first. Demo reads the demo store, which only demo
 *  writes change, so it never goes stale there. */
export function useCulturalIdeas(): UseQueryResult<CulturalIdeaListDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalIdeaListDTO, Error>({
    queryKey: keys.ideas(),
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readIdeas(signal),
  });
}

/** One idea with every backer, comment and linked task. A null id sends no
 *  request. A refusal that names a reason (the idea is gone) answers at
 *  once; any other failure retries twice. */
export function useCulturalIdea(
  ideaId: string | null,
): UseQueryResult<CulturalIdeaDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalIdeaDTO, Error>({
    queryKey: keys.idea(ideaId ?? ""),
    enabled: ideaId !== null,
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readIdea(ideaId ?? "", signal),
  });
}
