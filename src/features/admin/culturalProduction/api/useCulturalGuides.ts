import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { shouldRetryCulturalRead } from "./culturalProduction.api";
import {
  type CulturalGuideDTO,
  type CulturalGuideListDTO,
} from "./culturalProduction.types";
import { useCulturalWorkspace } from "./useCulturalWorkspace";

/** Every guide in both languages. Demo reads the demo store, which only
 *  demo writes change, so it never goes stale there. */
export function useCulturalGuides(): UseQueryResult<
  CulturalGuideListDTO,
  Error
> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalGuideListDTO, Error>({
    queryKey: keys.guides(),
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readGuides(signal),
  });
}

/** One guide with its sections, steps and revision. A null id sends no
 *  request. A refusal that names a reason (the guide is gone) answers at
 *  once; any other failure retries twice. */
export function useCulturalGuide(
  guideId: string | null,
): UseQueryResult<CulturalGuideDTO, Error> {
  const { source, keys, storeStaleTimeMs } = useCulturalWorkspace();
  return useQuery<CulturalGuideDTO, Error>({
    queryKey: keys.guide(guideId ?? ""),
    enabled: guideId !== null,
    staleTime: storeStaleTimeMs,
    retry: shouldRetryCulturalRead,
    meta: { silentError: true },
    queryFn: ({ signal }) => source.readGuide(guideId ?? "", signal),
  });
}
