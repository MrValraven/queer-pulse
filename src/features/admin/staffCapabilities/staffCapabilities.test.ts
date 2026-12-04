import { describe, expect, it } from "vitest";
import type { TeamRole } from "../adminRole";
import {
  STAFF_CAPABILITIES,
  staffCapabilitiesFor,
  type StaffCapabilities,
} from "./staffCapabilities";

/**
 * The pin: each screen's live answer before the Staff capabilities module,
 * written out by hand from the rule the screen used, so the module's table
 * is checked against an independent copy. The comment on each row names the
 * site and its old live expression (`role` was `useAuth().role`).
 */
const ADMIN_ONLY = { member: false, moderator: false, admin: true };
const MODERATOR_OR_ADMIN = { member: false, moderator: true, admin: true };

const LIVE_ANSWERS_BY_CAPABILITY: Record<
  keyof StaffCapabilities,
  Record<TeamRole, boolean>
> = {
  // ListingRowEditButton, ListingClaimRow: `demoMode || role === "admin"`.
  canEditPlatformListing: ADMIN_ONLY,
  // ListingPreviewDrawer: `demoMode || role === "admin"`.
  canDelegateListing: ADMIN_ONLY,
  // EditSuggestionRows: `useTeamRole().role === "admin"`.
  canOverrideEditSuggestion: ADMIN_ONLY,
  // AdminListingsPage views: `isDemoMode || role === "admin"`.
  seesAdminListingViews: ADMIN_ONLY,
  // AdminEarlyAccessRosterSection: `demoMode || role === "admin"`.
  canGrantEarlyAccess: ADMIN_ONLY,
  // AdminPlatformLogPage: `demoMode || role === "admin"`.
  seesMemberLogEntries: ADMIN_ONLY,
  // GuideStatusCard: `role === "admin"`.
  canPublishGuide: ADMIN_ONLY,
  // useCinemaAdminViewer isAdmin: `demoMode || role === "admin"`.
  canDeleteFilm: ADMIN_ONLY,
  // VjLiveStopDialog: `useTeamRole().role === "admin"`.
  canStopEveryVjShow: ADMIN_ONLY,
  // Was useAdminSidebarNav's admin check (`demoMode || role === "admin"`),
  // before the rail followed the route gate (R3-18).
  seesAdminOnlyRail: ADMIN_ONLY,
  // useAdminNavBadges hasAdminOverviewAccess: `demoMode || role === "admin"`.
  readsAdminOverview: ADMIN_ONLY,
  // routes.tsx Pulse Live staff home: `role === "admin"`.
  opensAdminHome: ADMIN_ONLY,
  // ThreadTopbar canSetOfficial, useComposeIdentity canPostAsOfficial:
  // `role === "admin"`.
  canUseOfficialByline: ADMIN_ONLY,
  // AccountMenuControls isMaintainer: `demoMode || role === "admin"`.
  seesMaintainerControls: ADMIN_ONLY,
  // Was useAdminSidebarNav's full-console check (`demoMode || admin ||
  // moderator`), before the rail followed the route gate (R3-18).
  seesFullConsole: MODERATOR_OR_ADMIN,
  // useAdminNavBadges hasModeratorQueueAccess: overview access or moderator.
  readsModeratorQueues: MODERATOR_OR_ADMIN,
  // AdminSafeSpacesPage canReadFlags: `demoMode || admin || moderator`.
  canReadSafeSpaceFlags: MODERATOR_OR_ADMIN,
  // ReportsTab isPlatformModerator: `role === "moderator" || "admin"`.
  canOpenPlatformReportQueue: MODERATOR_OR_ADMIN,
  // useStudioAdminViewer hasStaffTier: `demoMode || admin || moderator`.
  seesStudioStaffTabs: MODERATOR_OR_ADMIN,
  // useIsStudioStaff: `demoMode || moderator || admin`.
  canReviewStudioReports: MODERATOR_OR_ADMIN,
  // useCinemaAdminViewer isModeratorTier: `demoMode || moderator || admin`.
  seesCinemaModeratorTabs: MODERATOR_OR_ADMIN,
};

const ROLES: readonly TeamRole[] = ["member", "moderator", "admin"];

function liveAnswersFor(role: TeamRole): StaffCapabilities {
  const answers = {} as StaffCapabilities;
  for (const [capability, byRole] of Object.entries(
    LIVE_ANSWERS_BY_CAPABILITY,
  )) {
    answers[capability as keyof StaffCapabilities] = byRole[role];
  }
  return answers;
}

describe("staffCapabilitiesFor", () => {
  it("pins a capability for every row in the table", () => {
    expect(Object.keys(LIVE_ANSWERS_BY_CAPABILITY).sort()).toEqual(
      Object.keys(STAFF_CAPABILITIES).sort(),
    );
  });

  it.each(ROLES)("answers live exactly as the screens did for %s", (role) => {
    expect(staffCapabilitiesFor({ role, isRoleSimulated: false })).toEqual(
      liveAnswersFor(role),
    );
  });

  it("treats a signed-out viewer as a member", () => {
    expect(
      staffCapabilitiesFor({ role: null, isRoleSimulated: false }),
    ).toEqual(liveAnswersFor("member"));
  });

  it.each(ROLES)(
    "follows the simulated role in the demo for %s, keeping the controls on",
    (role) => {
      expect(staffCapabilitiesFor({ role, isRoleSimulated: true })).toEqual({
        ...liveAnswersFor(role),
        seesMaintainerControls: true,
      });
    },
  );

  it("hands each caller its own answers", () => {
    const firstAnswers = staffCapabilitiesFor({
      role: "admin",
      isRoleSimulated: false,
    });
    firstAnswers.canDeleteFilm = false;
    expect(
      staffCapabilitiesFor({ role: "admin", isRoleSimulated: false })
        .canDeleteFilm,
    ).toBe(true);
  });
});
