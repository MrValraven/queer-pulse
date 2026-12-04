import { useMemo } from "react";
import {
  createFeatureSourceSeam,
  useQueryClientIfProvided,
} from "../../../shared/api/featureSourceSeam";
import type { CinemaSource, CinemaSourceEnv } from "./cinemaSource";
import { createDemoCinemaSource } from "./cinemaSource.demo";
import { createHttpCinemaSource } from "./cinemaSource.http";

function useCinemaSourceEnv(): CinemaSourceEnv {
  const queryClient = useQueryClientIfProvided();
  return useMemo(() => ({ queryClient }), [queryClient]);
}

const cinemaSeam = createFeatureSourceSeam<CinemaSource, CinemaSourceEnv>({
  useEnv: useCinemaSourceEnv,
  createHttpSource: createHttpCinemaSource,
  createDemoSource: createDemoCinemaSource,
});

/** Injects one Cinema adapter for everything below it (tests). */
export const CinemaSourceProvider = cinemaSeam.SourceProvider;

/**
 * Cinema's data seam: the one place that reads the demo flag for Cinema
 * data and the showcase choice. Pair it with `cinemaKeysFor(source.scope)`.
 */
export const useCinemaSource = cinemaSeam.useSource;
