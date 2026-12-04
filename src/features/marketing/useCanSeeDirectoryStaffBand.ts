import { useCanOpenRoute } from "../../app/authGate";
import { routes } from "../../app/routeMap";
import { useStaffCapabilities } from "../admin/staffCapabilities/useStaffCapabilities";

/**
 * Whether the viewer sees the directory staff band: the listing queue or the
 * safe-space console opens to them (user decision D8, 2026-12-04). Any
 * moderator, an admin and a `directory_moderator` grant holder pass. The
 * detail page reads it too, so the plum ground and the "View as visitor"
 * offer match the band. The demo answers through the role switcher, because
 * the gate reads the simulated role.
 */
export function useCanSeeDirectoryStaffBand(): boolean {
  const { role } = useStaffCapabilities();
  const canOpenRoute = useCanOpenRoute(role);
  return (
    canOpenRoute(routes.adminListings) || canOpenRoute(routes.adminSafeSpaces)
  );
}
