import { useMemo } from "react";
import { useStaffCapabilities } from "../../../features/admin/staffCapabilities/useStaffCapabilities";
import { useMyStaffRoles } from "../../../features/auth/api/useMyStaffRoles";
import { useAdminNavFeatures } from "./useAdminNavFeatures";
import { visibleAdminNavSections } from "./adminNav.data";

/**
 * What the admin rail offers this viewer: the sections their role, grants and
 * visible features open, and whether they see the full console (the Overview
 * link included). The rail, the command palette and the alerts popover all
 * list from this, so the three always agree.
 */
export function useAdminSidebarNav() {
  const staffRoles = useMyStaffRoles();
  // A grant holder who is neither admin nor moderator sees only the sections
  // their grants open (OPS-03), so `seesFullConsole` is the moderator tier and
  // up. A moderator sees the full rail minus the entries whose backend is
  // `@Roles(Admin)` alone (PRD-32's legal register), so the rail never offers a
  // link the route gate then bounces: `seesAdminOnlyRail` is the admin tier.
  // In the demo both follow the role switcher.
  const { seesFullConsole, seesAdminOnlyRail } = useStaffCapabilities();
  // Unlaunched features (Pulse Live) hide their items from staff who cannot
  // see the feature yet, admins included, as the backend `@Feature` guard does.
  const visibleFeatures = useAdminNavFeatures();
  const sections = useMemo(
    () =>
      visibleAdminNavSections({
        isFullConsole: seesFullConsole,
        isAdmin: seesAdminOnlyRail,
        staffRoles,
        visibleFeatures,
      }),
    [seesFullConsole, seesAdminOnlyRail, staffRoles, visibleFeatures],
  );

  return { sections, isFullConsole: seesFullConsole };
}
