import { useMemo } from "react";
import { useAuth } from "../../../app/providers/authContext";
import { useTeamRole } from "../../admin/adminRole";
import {
  STAFF_ROLE_IDS,
  type StaffRoleId,
} from "../../admin/staffRoles.registry";

/**
 * Which staff roles a member holds, for an account tier and its own grants.
 * Admins hold every one (the backend's `StaffRolesGuard` superset rule);
 * everyone else holds the grants listed on `/auth/me`, narrowed to known ids.
 */
export function staffRolesHeld({
  role,
  grantedStaffRoles,
}: {
  role: string | null | undefined;
  grantedStaffRoles: readonly string[] | null | undefined;
}): StaffRoleId[] {
  if (role === "admin") return [...STAFF_ROLE_IDS];
  return (grantedStaffRoles ?? []).filter((value): value is StaffRoleId =>
    STAFF_ROLE_IDS.includes(value as StaffRoleId),
  );
}

/**
 * The current member's staff-role grants. Live mode reads the account's own
 * role and the real grants off `useAuth()` (sourced from `/auth/me`). The demo
 * answers for the role switcher's simulated role with the demo account's own
 * grants (none): a simulated admin holds every staff role, as a live admin
 * does, and a simulated moderator or member holds none. So the demo shows
 * exactly the grant-opened surfaces the simulated role would see live.
 */
export function useMyStaffRoles(): StaffRoleId[] {
  const { staffRoles } = useAuth();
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
