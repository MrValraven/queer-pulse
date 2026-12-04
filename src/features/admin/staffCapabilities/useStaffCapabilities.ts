import { useMemo } from "react";
import { useTeamRole, type TeamRoleValue } from "../adminRole";
import {
  staffCapabilitiesFor,
  type StaffCapabilities,
} from "./staffCapabilities";

/** Every capability, plus the role they answer for and the demo switcher. */
export type StaffViewer = StaffCapabilities & TeamRoleValue;

/**
 * What this viewer may see and do on staff screens, by name.
 *
 * Live mode answers from the account's own role, the one the route gate and
 * the backend `RolesGuard` enforce. The demo answers from the role switcher's
 * simulated role, so every staff screen in the demo agrees with the switcher.
 * Screens read their capability here and never the demo flag.
 *
 * `role`, `setRole` and `canSwitch` are the switcher's own: the switcher and
 * the account menus read them to label and change the simulated role.
 */
export function useStaffCapabilities(): StaffViewer {
  const { role, setRole, canSwitch } = useTeamRole();
  return useMemo(
    () => ({
      ...staffCapabilitiesFor({ role, isRoleSimulated: canSwitch }),
      role,
      setRole,
      canSwitch,
    }),
    [role, setRole, canSwitch],
  );
}
