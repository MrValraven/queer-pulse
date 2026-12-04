import { useMyStaffRoles } from "../../auth/api/useMyStaffRoles";
import type { TeamRole } from "../adminRole";
import type { StaffRoleId } from "../staffRoles.registry";
import { useStaffCapabilities } from "../staffCapabilities/useStaffCapabilities";

export interface PlatformLogLinkAccess {
  /** The role the viewer acts as, the one the route gate reads. */
  role: TeamRole;
  /** The staff grants the rail lists sections from. */
  staffRoles: StaffRoleId[];
}

/**
 * What decides which subject links the platform log keeps: the same role and
 * the same staff grants the admin rail (`useAdminSidebarNav`) feeds to the
 * route gate. In the demo both answer for the role switcher's simulated role,
 * so a link the rail opens is never stripped.
 */
export function usePlatformLogLinkAccess(): PlatformLogLinkAccess {
  const staffRoles = useMyStaffRoles();
  const { role } = useStaffCapabilities();
  return { role, staffRoles };
}
