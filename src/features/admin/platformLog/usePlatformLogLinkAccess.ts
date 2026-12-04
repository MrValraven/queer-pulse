import { useMyStaffRoles } from "../../auth/api/useMyStaffRoles";
import type { StaffRoleId } from "../staffRoles.registry";
import { useStaffCapabilities } from "../staffCapabilities/useStaffCapabilities";

export interface PlatformLogLinkAccess {
  /** The rail's admin tier capability (`seesAdminOnlyRail`). */
  isAdmin: boolean;
  /** The staff grants the rail lists sections from. */
  staffRoles: StaffRoleId[];
}

/**
 * What decides which subject links the platform log keeps: the same admin
 * tier capability and the same staff grants the admin rail
 * (`useAdminSidebarNav`) reads. In the demo both answer for the role
 * switcher's simulated role, so a link the rail opens is never stripped.
 */
export function usePlatformLogLinkAccess(): PlatformLogLinkAccess {
  const staffRoles = useMyStaffRoles();
  const { seesAdminOnlyRail } = useStaffCapabilities();
  return { isAdmin: seesAdminOnlyRail, staffRoles };
}
