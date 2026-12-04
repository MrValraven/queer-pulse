import { useStaffCapabilities } from "../admin/staffCapabilities/useStaffCapabilities";

/** Moderators and admins review Studio reports and disputes (spec 7.2).
 *  In the demo, the role the switcher simulates decides. */
export function useIsStudioStaff(): boolean {
  return useStaffCapabilities().canReviewStudioReports;
}
