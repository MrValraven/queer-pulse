import { routes } from "../../../app/routeMap";
import { CULTURAL_PRODUCTION_NAV_TO } from "./adminNavPaths";

/**
 * The pages the staff links of the account menu can open for a plain member:
 * the magazine editor desk (`magazine_editor` grant), the magazine writer
 * workspace (`magazine_writer` grant), VJ (`vj_operator` grant) and Cultural
 * Production (`cultural_producer` or `music_manager_producer` grant).
 *
 * `RoleLinks` (`accountMenuShared.tsx`) renders one link per entry, with the
 * icon and label of each entry in a tuple typed against this list, and
 * `useHasRoleLinks` opens the staff block when the route gate opens any entry,
 * so both read this one list and cannot drift apart.
 */
export const MEMBER_STAFF_LINK_ROUTES = [
  routes.magazineEditor,
  routes.magazineWriter,
  routes.adminVj,
  CULTURAL_PRODUCTION_NAV_TO,
] as const;

/**
 * The entries of `MEMBER_STAFF_LINK_ROUTES` an admin's account menu lists: the
 * magazine desks. VJ and Cultural Production stay on the Admin link's rail.
 */
export const ADMIN_STAFF_LINK_ROUTES: readonly string[] = [
  routes.magazineEditor,
  routes.magazineWriter,
];
