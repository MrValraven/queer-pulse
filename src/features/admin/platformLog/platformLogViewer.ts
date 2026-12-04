import { isRouteOpenToViewer } from "../../../app/authGate";
import type { TeamRole } from "../adminRole";
import type {
  PlatformLogPartyView,
  PlatformLogRowView,
} from "./api/platformLog.adapters";

export interface PlatformLogViewer {
  /** The role the viewer acts as, as `useStaffCapabilities` answers it: the
   *  account's own role live, the simulated role in the demo. */
  role: TeamRole;
  /** Additive staff-role grants held on top of the role, as
   *  `useMyStaffRoles` answers them for the rail. */
  staffRoles: readonly string[];
  /** The member the log is filtered by, if any. */
  memberId: string | null;
}

/**
 * Whether the route gate opens `route` to this viewer, so a moderator never
 * follows a subject link that bounces them back to the homepage. The one
 * source is `isRouteOpenToViewer`, the same call the admin rail makes.
 */
export function canViewerOpenRoute(
  route: string,
  viewer: PlatformLogViewer,
): boolean {
  return isRouteOpenToViewer(route, {
    role: viewer.role,
    staffRoles: viewer.staffRoles,
  });
}

function partyForViewer(
  party: PlatformLogPartyView,
  memberId: string | null,
): PlatformLogPartyView {
  // The member already filtered by gains nothing from a filter button.
  return memberId && party.userId === memberId
    ? { ...party, isFilterable: false }
    : party;
}

function subjectForViewer(
  subject: PlatformLogRowView["subject"],
  viewer: PlatformLogViewer,
): PlatformLogRowView["subject"] {
  if (!subject?.to || canViewerOpenRoute(subject.to, viewer)) return subject;
  // A bare "View" with nowhere to go says nothing, so it is dropped.
  return subject.isFallback ? null : { ...subject, to: null };
}

/** Shapes a row for who is reading it: their access and the active filter. */
export function rowForViewer(
  row: PlatformLogRowView,
  viewer: PlatformLogViewer,
): PlatformLogRowView {
  return {
    ...row,
    actor: partyForViewer(row.actor, viewer.memberId),
    target: row.target ? partyForViewer(row.target, viewer.memberId) : null,
    subject: subjectForViewer(row.subject, viewer),
  };
}
