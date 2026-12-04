import { createFeatureSourceSeam } from "../../../shared/api/featureSourceSeam";
import type { VjSource } from "./vjSource";
import { createDemoVjSource } from "./vjSource.demo";
import { createHttpVjSource } from "./vjSource.http";

/** The VJ adapters read nothing from the tree. */
function useVjSourceEnv(): undefined {
  return undefined;
}

const vjSeam = createFeatureSourceSeam<VjSource, undefined>({
  useEnv: useVjSourceEnv,
  createHttpSource: createHttpVjSource,
  createDemoSource: createDemoVjSource,
});

/** Injects one VJ adapter for everything below it (tests). */
export const VjSourceProvider = vjSeam.SourceProvider;

/**
 * The VJ library's data seam: the one place that reads the demo flag for the
 * packs, clips, events, scenes, set lists and live connections. Pair it with
 * `vjKeysFor(source.scope)`.
 */
export const useVjSource = vjSeam.useSource;
