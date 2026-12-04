import {
  createContext,
  useContext,
  useMemo,
  type Context,
  type ReactNode,
} from "react";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { scopeOf, type SourceScope } from "../../../shared/api/sourceScope";
import { staffReadStaleTimeMs } from "./staffReadPolicy";

/** What every staff workspace port carries besides its own methods. */
export interface StaffWorkspaceSourceBase {
  /** Which adapter answers: cache identity for the workspace's query keys. */
  readonly scope: SourceScope;
  readonly capabilities: {
    /**
     * The records live on a server: a read goes stale after
     * `STAFF_LIVE_STALE_MS`, and a write that may have raced another tab
     * reads again. Demo answers false: the demo store changes only through
     * demo writes, so its reads never go stale and nothing reads again.
     */
    readonly isServerKept: boolean;
  };
}

/** What a staff workspace hook reads through: the chosen adapter, the query
 *  keys of its scope, and the stale time of a read the store answers. */
export interface StaffWorkspace<Source extends StaffWorkspaceSourceBase, Keys> {
  readonly source: Source;
  readonly keys: Keys;
  /** The stale time of a read the workspace store answers: 30 seconds when
   *  the records are server kept, and endless in demo. A hook with its own
   *  policy (a poll, a fixed 30 seconds in both modes) keeps it. */
  readonly storeStaleTimeMs: number;
}

/** Where a provider injects a workspace adapter, kept apart from the seam so
 *  a narrow seam (one that builds only a few port parts) can honour the same
 *  injected adapter without importing the full adapter set. */
export interface StaffWorkspaceContext<Source> {
  /** The injected adapter, or null when no provider is above. */
  SourceContext: Context<Source | null>;
  /** Injects one adapter for everything below it. */
  StaffWorkspaceProvider: (props: {
    source: Source;
    children: ReactNode;
  }) => ReactNode;
}

/** Builds the injection context of one staff workspace. */
export function createStaffWorkspaceContext<
  Source,
>(): StaffWorkspaceContext<Source> {
  const SourceContext = createContext<Source | null>(null);

  function StaffWorkspaceProvider({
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

  return { SourceContext, StaffWorkspaceProvider };
}

export interface StaffWorkspaceSeamConfig<
  Source extends StaffWorkspaceSourceBase,
  Keys,
> {
  createHttpSource: () => Source;
  createDemoSource: () => Source;
  keysFor: (scope: SourceScope) => Keys;
  /** A context made with `createStaffWorkspaceContext`, when a narrow seam
   *  shares it. Omitted: the seam makes its own. */
  context?: StaffWorkspaceContext<Source>;
}

export interface StaffWorkspaceSeam<
  Source extends StaffWorkspaceSourceBase,
  Keys,
> {
  /** Injects one adapter for everything below it. Tests use it to hand the
   *  workspace hooks a stub typed against the port. */
  StaffWorkspaceProvider: (props: {
    source: Source;
    children: ReactNode;
  }) => ReactNode;
  /** The workspace's data seam: the one place that reads the demo flag for
   *  it. It builds the demo or the live adapter once per scope. A provider
   *  above it wins, and the keys and stale time follow the source it
   *  answers. */
  useStaffWorkspace: () => StaffWorkspace<Source, Keys>;
}

/**
 * Builds one staff workspace seam (ADR 0002): a context, the provider tests
 * inject an adapter with, and the hook every read and write of the
 * workspace goes through. Call it once per workspace at module level.
 */
export function createStaffWorkspaceSeam<
  Source extends StaffWorkspaceSourceBase,
  Keys,
>(
  config: StaffWorkspaceSeamConfig<Source, Keys>,
): StaffWorkspaceSeam<Source, Keys> {
  const { SourceContext, StaffWorkspaceProvider } =
    config.context ?? createStaffWorkspaceContext<Source>();

  function useStaffWorkspace(): StaffWorkspace<Source, Keys> {
    const injectedSource = useContext(SourceContext);
    // Read on every render, so a missing DemoModeProvider still throws as
    // the per-hook reads did, and specs that mock `useDemoMode` keep working.
    const { demoMode } = useDemoMode();
    const scope = scopeOf(demoMode);
    const builtSource = useMemo(
      () =>
        scope === "demo"
          ? config.createDemoSource()
          : config.createHttpSource(),
      [scope],
    );
    const source = injectedSource ?? builtSource;
    return useMemo(
      () => ({
        source,
        keys: config.keysFor(source.scope),
        storeStaleTimeMs: staffReadStaleTimeMs(
          source.capabilities.isServerKept,
        ),
      }),
      [source],
    );
  }

  return { StaffWorkspaceProvider, useStaffWorkspace };
}
