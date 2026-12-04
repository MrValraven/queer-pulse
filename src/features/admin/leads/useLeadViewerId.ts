import { useStaffViewerId } from "../staffWorkspace/useStaffViewerId";
import { useLeadWorkspace } from "./api/useLeadWorkspace";

/**
 * The signed-in staff member's user id, so an assignee row can read "You"
 * when its id matches. Demo answers the demo viewer's staff id; live answers
 * the session user's id, or null while signed out. The scope is the one the
 * leads workspace answers from.
 */
export function useLeadViewerId(): string | null {
  return useStaffViewerId(useLeadWorkspace().source.scope);
}
