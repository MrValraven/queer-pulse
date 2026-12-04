import { useEffect, useMemo } from "react";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { logError } from "../../../shared/observability/logger";
import { useTeamRole } from "../../admin/adminRole";
import {
  STAFF_ROLE_IDS,
  isStaffRoleId,
  type StaffRoleId,
} from "../../admin/staffRoles.registry";

/**
 * Splits the grants listed on `/auth/me` into the ids this build knows and the
 * ids it does not. An unknown id means the backend registry gained a role this
 * frontend build predates; the caller reports it by name.
 */
export function splitStaffRoleGrants(
  grantedStaffRoles: readonly string[] | null | undefined,
): { knownStaffRoleIds: StaffRoleId[]; unknownStaffRoleIds: string[] } {
  const knownStaffRoleIds: StaffRoleId[] = [];
  const unknownStaffRoleIds: string[] = [];
  for (const grantedStaffRole of grantedStaffRoles ?? []) {
    if (isStaffRoleId(grantedStaffRole)) {
      knownStaffRoleIds.push(grantedStaffRole);
    } else {
      unknownStaffRoleIds.push(grantedStaffRole);
    }
  }
  return { knownStaffRoleIds, unknownStaffRoleIds };
}

/** Distinct sets of unknown ids already reported in this page load. */
const reportedUnknownStaffRoleIdSets = new Set<string>();

/**
 * Reports staff role ids on `/auth/me` that this build has no entry for, once
 * per distinct set. The message names the cause: the frontend build predates
 * the backend staff roles registry. It goes through the shared logger, so it
 * reaches error monitoring in production and the console in development. The
 * member sees nothing.
 */
export function reportUnknownStaffRoleIds(
  unknownStaffRoleIds: readonly string[],
): void {
  if (unknownStaffRoleIds.length === 0) return;
  const setKey = [...unknownStaffRoleIds].sort().join(",");
  if (reportedUnknownStaffRoleIdSets.has(setKey)) return;
  reportedUnknownStaffRoleIdSets.add(setKey);
  logError(
    new Error(
      `Unknown staff role ids on /auth/me: ${unknownStaffRoleIds.join(", ")}. This frontend build predates the backend staff roles registry; redeploy the frontend.`,
    ),
    { unknownStaffRoleIds: [...unknownStaffRoleIds] },
  );
}

/**
 * Which staff roles a member holds, for an account tier and its own grants.
 * Admins hold every one (the backend's `StaffRolesGuard` superset rule);
 * everyone else holds the grants listed on `/auth/me` that this build knows.
 * Unknown ids are left out here; `useMyStaffRoles` reports them by name.
 */
export function staffRolesHeld({
  role,
  grantedStaffRoles,
}: {
  role: string | null | undefined;
  grantedStaffRoles: readonly string[] | null | undefined;
}): StaffRoleId[] {
  if (role === "admin") return [...STAFF_ROLE_IDS];
  return splitStaffRoleGrants(grantedStaffRoles).knownStaffRoleIds;
}

/**
 * The current member's staff-role grants. Live mode reads the account's own
 * role and the real grants off `useAuth()` (sourced from `/auth/me`). The demo
 * answers for the role switcher's simulated role with the demo account's own
 * grants (none): a simulated admin holds every staff role, as a live admin
 * does, and a simulated moderator or member holds none. So the demo shows
 * exactly the grant-opened surfaces the simulated role would see live.
 *
 * Live grants this build does not know are reported once per distinct set
 * (`reportUnknownStaffRoleIds`); the demo's fixture grants never report.
 */
export function useMyStaffRoles(): StaffRoleId[] {
  const { staffRoles } = useAuth();
  const { demoMode } = useDemoMode();
  useEffect(() => {
    if (demoMode) return;
    reportUnknownStaffRoleIds(
      splitStaffRoleGrants(staffRoles).unknownStaffRoleIds,
    );
  }, [demoMode, staffRoles]);
  // `useTeamRole` answers the simulated role in the demo and the account's
  // own role live (a signed-out visitor counts as a member).
  const { role } = useTeamRole();
  return useMemo(
    () => staffRolesHeld({ role, grantedStaffRoles: staffRoles }),
    [role, staffRoles],
  );
}

/** Whether the current member holds a given staff role (see `useMyStaffRoles`). */
export function useHasStaffRole(role: StaffRoleId): boolean {
  return useMyStaffRoles().includes(role);
}
