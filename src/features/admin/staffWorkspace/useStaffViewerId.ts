import { useAuth } from "../../../app/providers/authContext";
import type { SourceScope } from "../../../shared/api/sourceScope";
import { DEMO_STAFF_VIEWER_ID } from "./staffDemoViewer";

/**
 * The signed-in staff member's user id, so an assignee, backer or author
 * row can read "You" when its id matches. The demo scope answers the demo
 * viewer's id (the id the demo stores write); the live scope answers the
 * session user's id, or null while signed out. The caller names the scope.
 */
export function useStaffViewerId(scope: SourceScope): string | null {
  const { user } = useAuth();
  if (scope === "demo") return DEMO_STAFF_VIEWER_ID;
  return user?.id ?? null;
}
