import { currentUser } from "../../members/data/demoCurrentUser";

// Kept apart from every demo seed: live mode loads this file through
// `useStaffViewerId`, so it must not pull in the demo leads, ideas, tasks
// or guides.

/** The demo viewer as a staff member: the id every demo staff write is by. */
export const DEMO_STAFF_VIEWER_ID = String(currentUser.id);
