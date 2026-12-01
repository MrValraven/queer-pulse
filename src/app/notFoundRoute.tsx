import { lazyNamed } from "./routeHelpers";

/**
 * The 404 page, shared by the outer route table, the catch-all rest table and
 * every section's own `*` fallback, so all of them reuse one lazy component.
 */
export const NotFoundPage = lazyNamed(
  () => import("../pages/NotFoundPage"),
  "NotFoundPage",
);
