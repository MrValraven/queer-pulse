/* eslint-disable react-refresh/only-export-components --
   The seam hook and the provider tests use to inject an adapter read one
   private context, so they live together in this one module. */
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  useDirectoryListingsActions,
  type DirectoryListingsActions,
} from "../../../app/providers/useDirectoryListingsActions";
import { scopeOf } from "../../../shared/api/sourceScope";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { createDemoDirectorySource } from "./directorySource.demo";
import { createHttpDirectorySource } from "./directorySource.http";

const DirectorySourceContext = createContext<DirectorySource | null>(null);

const NO_SUBMITTED_LISTINGS: DirectoryListingsActions["local"] = [];

/**
 * The listings overlay, or none with no DirectoryListingsProvider mounted (a
 * detail section rendered on its own). `useDirectoryListingsActions` reads
 * its context before it throws, so the hook order stays the same.
 */
function useSubmittedListingsIfProvided(): DirectoryListingsActions["local"] {
  try {
    return useDirectoryListingsActions().local;
  } catch {
    return NO_SUBMITTED_LISTINGS;
  }
}

/** Injects one adapter for everything below it. Tests use it to hand the
 *  directory hooks a stub typed against `DirectorySource`. */
export function DirectorySourceProvider({
  source,
  children,
}: {
  source: DirectorySource;
  children: ReactNode;
}) {
  return (
    <DirectorySourceContext.Provider value={source}>
      {children}
    </DirectorySourceContext.Provider>
  );
}

/**
 * The directory's seam: the only place that reads `useDemoMode()` for
 * directory data. It gathers the adapter env from the tree and builds the
 * demo or the live adapter once per scope and env. A `DirectorySourceProvider`
 * above it wins.
 */
export function useDirectorySource(): DirectorySource {
  const injectedSource = useContext(DirectorySourceContext);
  const { demoMode } = useDemoMode();
  const { language } = useTranslation();
  const fmt = useFormat();
  const { user, loggedIn } = useAuth();
  const viewerAvatarUrl = user?.profile.avatarUrl;
  // Hook-safe: read the listings overlay here at the top level, never
  // inside an adapter call.
  const submittedListings = useSubmittedListingsIfProvided();
  const scope = scopeOf(demoMode);

  const builtSource = useMemo(() => {
    const env: DirectorySourceEnv = {
      fmt,
      language,
      viewer: { isLoggedIn: loggedIn, avatarUrl: viewerAvatarUrl },
      readSubmittedListings: () => submittedListings,
    };
    return scope === "demo"
      ? createDemoDirectorySource(env)
      : createHttpDirectorySource(env);
  }, [scope, fmt, language, loggedIn, viewerAvatarUrl, submittedListings]);

  return injectedSource ?? builtSource;
}
