import { createFeatureSourceSeam } from "../../../shared/api/featureSourceSeam";
import type { RoadmapSource } from "./roadmapSource";
import { createDemoRoadmapSource } from "./roadmapSource.demo";
import { createHttpRoadmapSource } from "./roadmapSource.http";

/** The roadmap adapters read nothing from the tree. */
function useRoadmapSourceEnv(): undefined {
  return undefined;
}

const roadmapSeam = createFeatureSourceSeam<RoadmapSource, undefined>({
  useEnv: useRoadmapSourceEnv,
  createHttpSource: createHttpRoadmapSource,
  createDemoSource: createDemoRoadmapSource,
});

/** Injects one roadmap adapter for everything below it (tests). */
export const RoadmapSourceProvider = roadmapSeam.SourceProvider;

/**
 * The roadmap's data seam: the one place that reads the demo flag for the
 * board, the member's votes and the idea submit. Query keys put
 * `isDemoScope(source.scope)` in the mode slot they always held.
 */
export const useRoadmapSource = roadmapSeam.useSource;
