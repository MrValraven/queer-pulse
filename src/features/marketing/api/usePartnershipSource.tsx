import { createFeatureSourceSeam } from "../../../shared/api/featureSourceSeam";
import type { PartnershipSource } from "./partnershipSource";
import { createDemoPartnershipSource } from "./partnershipSource.demo";
import { createHttpPartnershipSource } from "./partnershipSource.http";

/** The partnership adapters read nothing from the tree. */
function usePartnershipSourceEnv(): undefined {
  return undefined;
}

const partnershipSeam = createFeatureSourceSeam<PartnershipSource, undefined>({
  useEnv: usePartnershipSourceEnv,
  createHttpSource: createHttpPartnershipSource,
  createDemoSource: createDemoPartnershipSource,
});

/** Injects one partnership adapter for everything below it (tests). */
export const PartnershipSourceProvider = partnershipSeam.SourceProvider;

/**
 * Partnerships' data seam: the one place that reads the demo flag for
 * partner, partner application and partnership tier data. Query keys put
 * `isDemoScope(source.scope)` in the mode slot they always held.
 */
export const usePartnershipSource = partnershipSeam.useSource;
