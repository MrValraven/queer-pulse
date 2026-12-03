/* eslint-disable react-refresh/only-export-components --
   The seam hook and the provider tests use to inject an adapter read one
   private context, so they live together in this one module. */
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import { scopeOf } from "../../../../shared/api/sourceScope";
import type { OwnerListingsSource } from "./ownerListingsSource";
import { createDemoOwnerListingsSource } from "./ownerListingsSource.demo";
import { createHttpOwnerListingsSource } from "./ownerListingsSource.http";

const OwnerListingsSourceContext = createContext<OwnerListingsSource | null>(
  null,
);

/** Injects one adapter for everything below it. Tests use it to hand the
 *  owner's listings hooks a stub typed against `OwnerListingsSource`. */
export function OwnerListingsSourceProvider({
  source,
  children,
}: {
  source: OwnerListingsSource;
  children: ReactNode;
}) {
  return (
    <OwnerListingsSourceContext.Provider value={source}>
      {children}
    </OwnerListingsSourceContext.Provider>
  );
}

/**
 * The member's own listings seam: the one place that reads the demo flag for
 * them. It builds the demo or the live adapter once per scope. An
 * `OwnerListingsSourceProvider` above it wins.
 */
export function useOwnerListingsSource(): OwnerListingsSource {
  const injectedSource = useContext(OwnerListingsSourceContext);
  const { demoMode } = useDemoMode();
  const scope = scopeOf(demoMode);
  const builtSource = useMemo(
    () =>
      scope === "demo"
        ? createDemoOwnerListingsSource()
        : createHttpOwnerListingsSource(),
    [scope],
  );
  return injectedSource ?? builtSource;
}
