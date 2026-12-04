import { useMemo } from "react";
import {
  createFeatureSourceSeam,
  useQueryClientIfProvided,
} from "../../../shared/api/featureSourceSeam";
import type {
  OpportunitySource,
  OpportunitySourceEnv,
} from "./opportunitySource";
import { createDemoOpportunitySource } from "./opportunitySource.demo";
import { createHttpOpportunitySource } from "./opportunitySource.http";

function useOpportunitySourceEnv(): OpportunitySourceEnv {
  const queryClient = useQueryClientIfProvided();
  return useMemo(() => ({ queryClient }), [queryClient]);
}

const opportunitySeam = createFeatureSourceSeam<
  OpportunitySource,
  OpportunitySourceEnv
>({
  useEnv: useOpportunitySourceEnv,
  createHttpSource: createHttpOpportunitySource,
  createDemoSource: createDemoOpportunitySource,
});

/** Injects one volunteering adapter for everything below it (tests). */
export const OpportunitySourceProvider = opportunitySeam.SourceProvider;

/**
 * Volunteering's data seam: the one place that reads the demo flag for
 * volunteering data. Pair it with `opportunityKeysFor(source.scope)`.
 */
export const useOpportunitySource = opportunitySeam.useSource;
