import { useCanOpenRoute } from "../../../app/authGate";
import type { TeamRole } from "../../../features/admin/adminRole";
import { MEMBER_STAFF_LINK_ROUTES } from "./roleLinkRoutes";

/**
 * Whether the account surfaces render the `RoleLinks` block at all (see
 * `accountMenuShared.tsx`). Every moderator and admin gets it. A plain member
 * gets it while the route gate opens any page in `MEMBER_STAFF_LINK_ROUTES` to
 * them: the magazine editor (`magazine_editor` grant), the magazine writer
 * (`magazine_writer` grant), VJ (`vj_operator` grant) or Cultural Production
 * (`cultural_producer` or `music_manager_producer` grant). A member who is
 * staff on one of those grants has a way in, and every other member keeps the
 * menu without the staff divider.
 */
export function useHasRoleLinks(role: TeamRole): boolean {
  const canOpenRoute = useCanOpenRoute(role);
  return (
    role !== "member" ||
    MEMBER_STAFF_LINK_ROUTES.some((href) => canOpenRoute(href))
  );
}
