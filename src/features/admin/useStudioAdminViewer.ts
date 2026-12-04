import { useStaffCapabilities } from "./staffCapabilities/useStaffCapabilities";

/**
 * Who is reading the Studio console. `hasStaffTier` is true for a moderator or
 * admin (in the demo, the role the switcher simulates), read from the
 * `seesStudioStaffTabs` capability; a holder of the `music_manager_producer` grant without the tier
 * gets false and sees only the curation tabs.
 */
export function useStudioAdminViewer(): { hasStaffTier: boolean } {
  const { seesStudioStaffTabs } = useStaffCapabilities();
  return { hasStaffTier: seesStudioStaffTabs };
}
