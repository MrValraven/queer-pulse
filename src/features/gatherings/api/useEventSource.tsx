/* eslint-disable react-refresh/only-export-components --
   The seam hook and the provider tests use to inject an adapter read one
   private context, so they live together in this one module. */
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { scopeOf } from "../../../shared/api/sourceScope";
import type { TFunction } from "../../../shared/i18n/types";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { EventSource, EventSourceEnv } from "./eventSource";
import { createDemoEventSource } from "./eventSource.demo";
import { createHttpEventSource } from "./eventSource.http";

const EventSourceContext = createContext<EventSource | null>(null);

/**
 * Stands in for `t` when no I18nProvider is mounted (a hook spec rendered
 * bare). Only the live adapter's mapping translates, so a demo read or write
 * never reaches it; a live read without the provider fails here with the
 * same message `useTranslation` gives.
 */
const translateWithoutProvider: TFunction = () => {
  throw new Error("useTranslation must be used within an I18nProvider");
};

let detachedQueryClient: QueryClient | null = null;

/**
 * A component that reads only `capabilities` (a button that hides itself in
 * demo, for example) may render with no QueryClientProvider in a spec. Every
 * hook that queries needs the provider anyway, so the stand-in is a detached
 * client that no query ever reads. `useQueryClient` reads its context before
 * it throws, so the hook order stays the same on every render.
 */
function useQueryClientIfProvided(): QueryClient {
  try {
    return useQueryClient();
  } catch {
    detachedQueryClient ??= new QueryClient();
    return detachedQueryClient;
  }
}

/**
 * The seam runs in every events hook, and demo never translates, so a
 * missing I18nProvider only matters to a live mapping. `useTranslation`
 * reads its context before it throws, so the hook order is the same on
 * every render whichever branch runs.
 */
function useTranslateFunctionIfProvided(): TFunction {
  try {
    return useTranslation().t;
  } catch {
    return translateWithoutProvider;
  }
}

/**
 * The demo flag, or null with no DemoModeProvider mounted. A spec that
 * injects an adapter through `EventSourceProvider` needs no flag, so only a
 * seam that builds its own adapter insists on the provider. `useDemoMode`
 * reads its context before it throws, so the hook order stays the same.
 */
function useDemoModeIfProvided(): boolean | null {
  try {
    return useDemoMode().demoMode;
  } catch {
    return null;
  }
}

/** Hands every events hook below it this adapter. For tests. */
export function EventSourceProvider({
  source,
  children,
}: {
  source: EventSource;
  children: ReactNode;
}) {
  return (
    <EventSourceContext.Provider value={source}>
      {children}
    </EventSourceContext.Provider>
  );
}

/**
 * The events feature's data seam: the one place that reads the demo flag for
 * event data. It builds the adapter env from hooks and picks the demo or the
 * live adapter once per scope and env. An `EventSourceProvider` above wins.
 */
export function useEventSource(): EventSource {
  const injectedSource = useContext(EventSourceContext);
  const providedDemoMode = useDemoModeIfProvided();
  const t = useTranslateFunctionIfProvided();
  const queryClient = useQueryClientIfProvided();
  const scope = scopeOf(providedDemoMode ?? false);
  const env = useMemo<EventSourceEnv>(
    () => ({ t, queryClient }),
    [t, queryClient],
  );
  const chosenSource = useMemo(
    () =>
      scope === "demo"
        ? createDemoEventSource(env)
        : createHttpEventSource(env),
    [scope, env],
  );
  if (injectedSource) return injectedSource;
  if (providedDemoMode === null) {
    throw new Error("useDemoMode must be used within DemoModeProvider");
  }
  return chosenSource;
}
