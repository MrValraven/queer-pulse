import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { scopeOf, type SourceScope } from "./sourceScope";

/** What every member feature's source port carries besides its own methods. */
export interface FeatureSourceBase {
  /** Which adapter answers: cache identity for the feature's query keys. */
  readonly scope: SourceScope;
}

/** What a feature hands `createFeatureSourceSeam`. */
export interface FeatureSourceSeamConfig<
  Source extends FeatureSourceBase,
  Env,
> {
  /** Builds the adapter env from hooks. Runs on every render of every seam
   *  caller, so it calls the same hooks in the same order each time. */
  useEnv: () => Env;
  createHttpSource: (env: Env) => Source;
  createDemoSource: (env: Env) => Source;
}

export interface FeatureSourceSeam<Source extends FeatureSourceBase> {
  /** Injects one adapter for everything below it. Tests use it to hand the
   *  feature's hooks a stub typed against the port. */
  SourceProvider: (props: { source: Source; children: ReactNode }) => ReactNode;
  /** The feature's data seam: the one place that reads the demo flag for its
   *  data. It picks the demo or the live adapter once per scope and env. A
   *  provider above it wins. */
  useSource: () => Source;
}

let detachedQueryClient: QueryClient | null = null;

/**
 * The query client, or a detached stand-in with no QueryClientProvider
 * mounted. A component that reads only a port's `capabilities` may render
 * bare in a spec; every hook that queries needs the provider anyway, so no
 * query ever reads the stand-in. `useQueryClient` reads its context before it
 * throws, so the hook order stays the same on every render.
 */
export function useQueryClientIfProvided(): QueryClient {
  try {
    return useQueryClient();
  } catch {
    detachedQueryClient ??= new QueryClient();
    return detachedQueryClient;
  }
}

/**
 * The demo flag, or null with no DemoModeProvider mounted. A spec that
 * injects an adapter through the provider needs no flag, so only a seam that
 * builds its own adapter insists on the DemoModeProvider. `useDemoMode` reads
 * its context before it throws, so the hook order stays the same.
 */
function useDemoModeIfProvided(): boolean | null {
  try {
    return useDemoMode().demoMode;
  } catch {
    return null;
  }
}

/**
 * Builds one member feature's source seam (ADR 0002): a private context, the
 * provider tests inject an adapter with, and the hook every read and write of
 * the feature goes through. Call it once per feature at module level, in the
 * feature's `use<Feature>Source.tsx`. Without an injected adapter and without
 * a DemoModeProvider the hook throws the error `useDemoMode` throws, as the
 * per-hook reads it replaces did.
 */
export function createFeatureSourceSeam<Source extends FeatureSourceBase, Env>(
  config: FeatureSourceSeamConfig<Source, Env>,
): FeatureSourceSeam<Source> {
  const SourceContext = createContext<Source | null>(null);

  function SourceProvider({
    source,
    children,
  }: {
    source: Source;
    children: ReactNode;
  }) {
    return (
      <SourceContext.Provider value={source}>{children}</SourceContext.Provider>
    );
  }

  function useSource(): Source {
    const injectedSource = useContext(SourceContext);
    const providedDemoMode = useDemoModeIfProvided();
    const env = config.useEnv();
    const scope = scopeOf(providedDemoMode ?? false);
    const chosenSource = useMemo(
      () =>
        scope === "demo"
          ? config.createDemoSource(env)
          : config.createHttpSource(env),
      [scope, env],
    );
    if (injectedSource) return injectedSource;
    if (providedDemoMode === null) {
      throw new Error("useDemoMode must be used within DemoModeProvider");
    }
    return chosenSource;
  }

  return { SourceProvider, useSource };
}
