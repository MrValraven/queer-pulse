import { useStaffViewerId } from "../staffWorkspace/useStaffViewerId";
import { useCulturalWorkspace } from "./api/useCulturalWorkspace";

/**
 * The signed-in staff member's user id, so an assignee, backer or author
 * row can read "You" when its id matches. Demo answers the demo viewer's
 * id (the id the demo store writes); live answers the session user's id,
 * or null while signed out. The scope is the one the Cultural Production
 * workspace answers from.
 */
export function useCulturalViewerId(): string | null {
  return useStaffViewerId(useCulturalWorkspace().source.scope);
}
