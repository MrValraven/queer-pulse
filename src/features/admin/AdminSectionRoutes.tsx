import { routes } from "../../app/routeMap";
import { SectionRoutes } from "../../app/SectionRoutes";
import { adminRoutes } from "./routes";

/**
 * The `/admin/*` section, loaded lazily by the composition root. The
 * `/mod/:slug` route lives in `routes.mod.tsx` because it sits outside the
 * `/admin` prefix.
 */
export function AdminSectionRoutes() {
  return <SectionRoutes prefix={routes.admin}>{adminRoutes()}</SectionRoutes>;
}
