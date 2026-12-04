import { useMemo } from "react";
import { isRouteOpenToViewer, type RouteViewer } from "../../../app/authGate";
import { routes } from "../../../app/routeMap";
import { useStaffCapabilities } from "../../../features/admin/staffCapabilities/useStaffCapabilities";
import { useMyStaffRoles } from "../../../features/auth/api/useMyStaffRoles";
import { useAdminNavFeatures } from "./useAdminNavFeatures";
import { visibleAdminNavSections } from "./adminNav.data";

/**
 * What the admin rail offers this viewer: the sections the route gate opens to
 * their role and grants (and their visible features), whether the Overview
 * link is among them, and the `homePath` the admin home links (the rail's
 * brand mark and the breadcrumb root) go to. The rail, the command palette and
 * the alerts popover all list from this, so the three always agree, and each
 * link they offer is one the route gate opens: the Overview link follows the
 * gate for `/admin` like every section item does.
 */
export function useAdminSidebarNav() {
  const staffRoles = useMyStaffRoles();
  // The role the viewer acts as: the account's own role live, the role
  // switcher's simulated one in the demo. It is the same role the route gate
  // and the badges read.
  const { role } = useStaffCapabilities();
  // Unlaunched features (Pulse Live) hide their items from staff who cannot
  // see the feature yet, admins included, as the backend `@Feature` guard does.
  const visibleFeatures = useAdminNavFeatures();
  const sections = useMemo(
    () => visibleAdminNavSections({ role, staffRoles, visibleFeatures }),
    [role, staffRoles, visibleFeatures],
  );
  // `/admin` is admin-only in the route gate, so a moderator or a grant holder
  // is not offered a link that would bounce them back out.
  const hasOverviewLink = useMemo(() => {
    const viewer: RouteViewer = { role, staffRoles };
    return isRouteOpenToViewer(routes.admin, viewer);
  }, [role, staffRoles]);

  // Where the admin home link (the rail's brand mark, the breadcrumb root)
  // goes. A viewer the route gate keeps off `/admin` lands on the first page
  // their rail offers, so the link never goes to a bounce.
  const homePath = useMemo(
    () =>
      hasOverviewLink
        ? routes.admin
        : (sections[0]?.items[0]?.to ?? routes.admin),
    [hasOverviewLink, sections],
  );

  return { sections, hasOverviewLink, homePath };
}
