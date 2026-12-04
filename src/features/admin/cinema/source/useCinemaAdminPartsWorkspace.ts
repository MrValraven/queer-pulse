import { useContext, useMemo } from "react";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import {
  isDemoScope,
  scopeOf,
  type SourceScope,
} from "../../../../shared/api/sourceScope";
import {
  cinemaAdminKeysFor,
  type CinemaAdminKeys,
} from "../../api/cinemaAdmin.keys";
import type { StaffWorkspace } from "../../staffWorkspace/createStaffWorkspaceSeam";
import { staffReadStaleTimeMs } from "../../staffWorkspace/staffReadPolicy";
import type { CinemaAdminAccessPort } from "./access";
import {
  DEMO_CINEMA_ADMIN_CAPABILITIES,
  LIVE_CINEMA_ADMIN_CAPABILITIES,
  type CinemaAdminSource,
} from "./cinemaAdminSource";
import { cinemaAdminWorkspaceContext } from "./cinemaAdminWorkspaceContext";
import type { CinemaAdminTitlesPort } from "./titles";

/**
 * The Cinema console parts that screens outside the console use: the
 * moderation report panel reads a reported film and takes it down, and the
 * member drawer reads, grants and revokes a member's Cinema access. A full
 * console adapter satisfies it, so an injected one answers here too.
 */
export type CinemaAdminPartsSource = Pick<
  CinemaAdminSource,
  | "scope"
  | "capabilities"
  | "readTitle"
  | "takeDownTitle"
  | "readMemberAccess"
  | "grantMemberAccess"
  | "revokeMemberAccess"
>;

/** The films area adapter of a scope, loaded on first use. */
function loadTitlesPort(scope: SourceScope): Promise<CinemaAdminTitlesPort> {
  return isDemoScope(scope)
    ? import("./titles.demo").then((module) =>
        module.createDemoCinemaAdminTitlesPort(),
      )
    : import("./titles.http").then((module) =>
        module.createHttpCinemaAdminTitlesPort(),
      );
}

/** The access area adapter of a scope, loaded on first use. */
function loadAccessPort(scope: SourceScope): Promise<CinemaAdminAccessPort> {
  return isDemoScope(scope)
    ? import("./access.demo").then((module) =>
        module.createDemoCinemaAdminAccessPort(),
      )
    : import("./access.http").then((module) =>
        module.createHttpCinemaAdminAccessPort(),
      );
}

/**
 * The parts adapter of a scope. Each method loads its area adapter (the one
 * the full console seam builds for the same scope) on first call, so these
 * screens carry neither the live nor the demo adapter set in their chunk.
 * The demo area adapters share the console's demo stores, so a demo write
 * here is the console's write too.
 */
export function createCinemaAdminPartsSource(
  scope: SourceScope,
): CinemaAdminPartsSource {
  return {
    scope,
    capabilities: isDemoScope(scope)
      ? DEMO_CINEMA_ADMIN_CAPABILITIES
      : LIVE_CINEMA_ADMIN_CAPABILITIES,
    readTitle: async (titleId) =>
      (await loadTitlesPort(scope)).readTitle(titleId),
    takeDownTitle: async (titleId, body) =>
      (await loadTitlesPort(scope)).takeDownTitle(titleId, body),
    readMemberAccess: async (memberId) =>
      (await loadAccessPort(scope)).readMemberAccess(memberId),
    grantMemberAccess: async (memberId) =>
      (await loadAccessPort(scope)).grantMemberAccess(memberId),
    revokeMemberAccess: async (memberId) =>
      (await loadAccessPort(scope)).revokeMemberAccess(memberId),
  };
}

/**
 * The narrow Cinema console seam: `{ source, keys, storeStaleTimeMs }` like
 * `useCinemaAdminWorkspace`, with the same keys and stale time per scope, for
 * the parts in {@link CinemaAdminPartsSource}. An adapter injected through
 * `CinemaAdminWorkspaceProvider` wins, as it does on the full seam.
 */
export function useCinemaAdminPartsWorkspace(): StaffWorkspace<
  CinemaAdminPartsSource,
  CinemaAdminKeys
> {
  const injectedSource = useContext(cinemaAdminWorkspaceContext.SourceContext);
  // Read on every render, as the full seam does.
  const { demoMode } = useDemoMode();
  const scope = scopeOf(demoMode);
  const builtSource = useMemo(
    () => createCinemaAdminPartsSource(scope),
    [scope],
  );
  const source: CinemaAdminPartsSource = injectedSource ?? builtSource;
  return useMemo(
    () => ({
      source,
      keys: cinemaAdminKeysFor(source.scope),
      storeStaleTimeMs: staffReadStaleTimeMs(source.capabilities.isServerKept),
    }),
    [source],
  );
}
