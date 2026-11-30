import { useAuth } from "../../../../app/providers/authContext";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";

/**
 * Who is reading the Cinema console. `isModeratorTier` is true for a moderator
 * or admin (and in demo): they see the Waiting tab and the member access
 * calls. An `editorial` holder without the tier sees the five curation tabs.
 * `isAdmin` unlocks Delete film.
 */
export function useCinemaAdminViewer(): {
  isModeratorTier: boolean;
  isAdmin: boolean;
} {
  const { role } = useAuth();
  const { demoMode } = useDemoMode();
  const isAdmin = demoMode || role === "admin";
  return {
    isModeratorTier: demoMode || role === "moderator" || role === "admin",
    isAdmin,
  };
}
