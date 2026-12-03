import { Route } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";

const TopicsAdminPage = lazyNamed(
  () => import("./TopicsAdminPage"),
  "TopicsAdminPage",
);
const StudioAdminPage = lazyNamed(
  () => import("./StudioAdminPage"),
  "StudioAdminPage",
);
const CinemaAdminPage = lazyNamed(
  () => import("./cinema/CinemaAdminPage"),
  "CinemaAdminPage",
);
const CinemaAdminFilmEditorPage = lazyNamed(
  () => import("./cinema/film/CinemaAdminFilmEditorPage"),
  "CinemaAdminFilmEditorPage",
);
const AdminQuizshowTemplatesPage = lazyNamed(
  () => import("./quizshowTemplates/AdminQuizshowTemplatesPage"),
  "AdminQuizshowTemplatesPage",
);
const AdminQuizshowTemplatePage = lazyNamed(
  () => import("./quizshowTemplates/AdminQuizshowTemplatePage"),
  "AdminQuizshowTemplatePage",
);
const AdminQuizBadgesPage = lazyNamed(
  () => import("./quizBadges/AdminQuizBadgesPage"),
  "AdminQuizBadgesPage",
);
const AdminQuizEventsPage = lazyNamed(
  () => import("./quizBadges/AdminQuizEventsPage"),
  "AdminQuizEventsPage",
);
const AdminQuizEventBadgesPage = lazyNamed(
  () => import("./quizBadges/AdminQuizEventBadgesPage"),
  "AdminQuizEventBadgesPage",
);
const AdminMarketingVideosPage = lazyNamed(
  () => import("./marketingVideos/AdminMarketingVideosPage"),
  "AdminMarketingVideosPage",
);
const AdminLogoConceptsPage = lazyNamed(
  () => import("./logoConcepts/AdminLogoConceptsPage"),
  "AdminLogoConceptsPage",
);
const AdminDashboardPage = lazyNamed(
  () => import("./AdminDashboardPage"),
  "AdminDashboardPage",
);
const UtilitiesHubPage = lazyNamed(
  () => import("./utilities/UtilitiesHubPage"),
  "UtilitiesHubPage",
);
const PdfToolkitPage = lazyNamed(
  () => import("./utilities/pdf/PdfToolkitPage"),
  "PdfToolkitPage",
);
const AdminFeatureUsagePage = lazyNamed(
  () => import("./AdminFeatureUsagePage"),
  "AdminFeatureUsagePage",
);
const AdminModerationPage = lazyNamed(
  () => import("./AdminModerationPage"),
  "AdminModerationPage",
);
const AdminResponseTemplatesPage = lazyNamed(
  () => import("./AdminResponseTemplatesPage"),
  "AdminResponseTemplatesPage",
);
const AdminEmailTemplatesPage = lazyNamed(
  () => import("./emailTemplates/AdminEmailTemplatesPage"),
  "AdminEmailTemplatesPage",
);
const AdminEmailTemplateEditorPage = lazyNamed(
  () => import("./emailTemplates/AdminEmailTemplateEditorPage"),
  "AdminEmailTemplateEditorPage",
);
const AdminConcernsPage = lazyNamed(
  () => import("./AdminConcernsPage"),
  "AdminConcernsPage",
);
const AdminIntakesPage = lazyNamed(
  () => import("./AdminIntakesPage"),
  "AdminIntakesPage",
);
const AdminDsarPage = lazyNamed(
  () => import("./AdminDsarPage"),
  "AdminDsarPage",
);
const AdminQueuesPage = lazyNamed(
  () => import("./AdminQueuesPage"),
  "AdminQueuesPage",
);
const AdminBanEvasionEscalationsPage = lazyNamed(
  () => import("./AdminBanEvasionEscalationsPage"),
  "AdminBanEvasionEscalationsPage",
);
const AdminLegalRequestsPage = lazyNamed(
  () => import("./AdminLegalRequestsPage"),
  "AdminLegalRequestsPage",
);
const AdminMembersPage = lazyNamed(
  () => import("./AdminMembersPage"),
  "AdminMembersPage",
);
const AdminJoinRequestsPage = lazyNamed(
  () => import("./AdminJoinRequestsPage"),
  "AdminJoinRequestsPage",
);
const AdminStaffPage = lazyNamed(
  () => import("./AdminStaffPage"),
  "AdminStaffPage",
);
const AdminEarlyAccessPage = lazyNamed(
  () => import("./earlyAccess/AdminEarlyAccessPage"),
  "AdminEarlyAccessPage",
);
const AdminBotsPage = lazyNamed(
  () => import("./AdminBotsPage"),
  "AdminBotsPage",
);
const AdminOfficialMessagesPage = lazyNamed(
  () => import("./AdminOfficialMessagesPage"),
  "AdminOfficialMessagesPage",
);
const AdminSafeSpacesPage = lazyNamed(
  () => import("./AdminSafeSpacesPage"),
  "AdminSafeSpacesPage",
);
const AdminListingsPage = lazyNamed(
  () => import("./AdminListingsPage"),
  "AdminListingsPage",
);
const AdminListingNewPage = lazyNamed(
  () => import("./AdminListingNewPage"),
  "AdminListingNewPage",
);
const AdminListingEditPage = lazyNamed(
  () => import("./AdminListingEditPage"),
  "AdminListingEditPage",
);
const AdminPersonaWallPage = lazyNamed(
  () => import("./AdminPersonaWallPage"),
  "AdminPersonaWallPage",
);
const AdminMediaPage = lazyNamed(
  () => import("./AdminMediaPage"),
  "AdminMediaPage",
);
const AdminStickerPacksPage = lazyNamed(
  () => import("./AdminStickerPacksPage"),
  "AdminStickerPacksPage",
);
const AdminInvitesPage = lazyNamed(
  () => import("./AdminInvitesPage"),
  "AdminInvitesPage",
);
const AdminChangemakersPage = lazyNamed(
  () => import("./AdminChangemakersPage"),
  "AdminChangemakersPage",
);
const AdminAmbassadorsPage = lazyNamed(
  () => import("./ambassadors/AdminAmbassadorsPage"),
  "AdminAmbassadorsPage",
);
const AdminChangemakerNominationsPage = lazyNamed(
  () => import("./AdminChangemakerNominationsPage"),
  "AdminChangemakerNominationsPage",
);
const AdminCommissionInterestsPage = lazyNamed(
  () => import("./AdminCommissionInterestsPage"),
  "AdminCommissionInterestsPage",
);
const AdminReadingGroupProposalsPage = lazyNamed(
  () => import("./AdminReadingGroupProposalsPage"),
  "AdminReadingGroupProposalsPage",
);
const AdminForumReviewPage = lazyNamed(
  () => import("./AdminForumReviewPage"),
  "AdminForumReviewPage",
);
const AdminVolunteerHoursPage = lazyNamed(
  () => import("./AdminVolunteerHoursPage"),
  "AdminVolunteerHoursPage",
);
const AdminGuideFeedbackPage = lazyNamed(
  () => import("./AdminGuideFeedbackPage"),
  "AdminGuideFeedbackPage",
);
const AdminMagazineSubmissionsPage = lazyNamed(
  () => import("./AdminMagazineSubmissionsPage"),
  "AdminMagazineSubmissionsPage",
);
const AdminWriterApplicationsPage = lazyNamed(
  () => import("./AdminWriterApplicationsPage"),
  "AdminWriterApplicationsPage",
);
const AdminCommunitiesPage = lazyNamed(
  () => import("./AdminCommunitiesPage"),
  "AdminCommunitiesPage",
);
const AdminCommunityDetailPage = lazyNamed(
  () => import("./AdminCommunityDetailPage"),
  "AdminCommunityDetailPage",
);
const AdminCommunityTagRequestsPage = lazyNamed(
  () => import("./AdminCommunityTagRequestsPage"),
  "AdminCommunityTagRequestsPage",
);
const AdminCommunitySpaceRequestsPage = lazyNamed(
  () => import("./AdminCommunitySpaceRequestsPage"),
  "AdminCommunitySpaceRequestsPage",
);
const AdminCreatorDraftsPage = lazyNamed(
  () => import("./creatorDrafts/AdminCreatorDraftsPage"),
  "AdminCreatorDraftsPage",
);
const AdminCreatorDraftPage = lazyNamed(
  () => import("./creatorDrafts/AdminCreatorDraftPage"),
  "AdminCreatorDraftPage",
);
const AdminLandingPage = lazyNamed(
  () => import("./AdminLandingPage"),
  "AdminLandingPage",
);
const AdminPressKitPage = lazyNamed(
  () => import("./AdminPressKitPage"),
  "AdminPressKitPage",
);
const AdminMarketingMessagesPage = lazyNamed(
  () => import("./marketingMessages/AdminMarketingMessagesPage"),
  "AdminMarketingMessagesPage",
);
const AdminCommunityModPage = lazyNamed(
  () => import("./AdminCommunityModPage"),
  "AdminCommunityModPage",
);
const AdminGovernancePage = lazyNamed(
  () => import("./AdminGovernancePage"),
  "AdminGovernancePage",
);
const AdminPlatformLogPage = lazyNamed(
  () => import("./platformLog/AdminPlatformLogPage"),
  "AdminPlatformLogPage",
);
const AdminRoadmapPage = lazyNamed(
  () => import("./AdminRoadmapPage"),
  "AdminRoadmapPage",
);
const AdminPartnerApplicationsPage = lazyNamed(
  () => import("./AdminPartnerApplicationsPage"),
  "AdminPartnerApplicationsPage",
);
const AdminHousingCoopsPage = lazyNamed(
  () => import("./AdminHousingCoopsPage"),
  "AdminHousingCoopsPage",
);
const AdminHousingGroupsPage = lazyNamed(
  () => import("./AdminHousingGroupsPage"),
  "AdminHousingGroupsPage",
);
const AdminHousingListingsPage = lazyNamed(
  () => import("./AdminHousingListingsPage"),
  "AdminHousingListingsPage",
);
const AdminHousingGroupListingsPage = lazyNamed(
  () => import("./AdminHousingGroupListingsPage"),
  "AdminHousingGroupListingsPage",
);
const AdminLandlordsPage = lazyNamed(
  () => import("./AdminLandlordsPage"),
  "AdminLandlordsPage",
);
const AdminVerificationsPage = lazyNamed(
  () => import("./AdminVerificationsPage"),
  "AdminVerificationsPage",
);
const AdminOrgTiersPage = lazyNamed(
  () => import("./AdminOrgTiersPage"),
  "AdminOrgTiersPage",
);
const AdminResourceListingsPage = lazyNamed(
  () => import("./AdminResourceListingsPage"),
  "AdminResourceListingsPage",
);
const AdminResourceGuidesPage = lazyNamed(
  () => import("./AdminResourceGuidesPage"),
  "AdminResourceGuidesPage",
);
const AdminGuideWorkspacePage = lazyNamed(
  () => import("./guideWorkspace/AdminGuideWorkspacePage"),
  "AdminGuideWorkspacePage",
);
const AdminGuidePreviewPage = lazyNamed(
  () => import("./guidePreview/AdminGuidePreviewPage"),
  "AdminGuidePreviewPage",
);
const AdminGlossaryPage = lazyNamed(
  () => import("./AdminGlossaryPage"),
  "AdminGlossaryPage",
);
const AdminResourceSuggestionsPage = lazyNamed(
  () => import("./AdminResourceSuggestionsPage"),
  "AdminResourceSuggestionsPage",
);
const AdminSettingsPage = lazyNamed(
  () => import("./AdminSettingsPage"),
  "AdminSettingsPage",
);
const AdminReportsPage = lazyNamed(
  () => import("./AdminReportsPage"),
  "AdminReportsPage",
);
const AdminStatusIncidentsPage = lazyNamed(
  () => import("./AdminStatusIncidentsPage"),
  "AdminStatusIncidentsPage",
);
const AdminMusicEventsPage = lazyNamed(
  () => import("./musicEvents/AdminMusicEventsPage"),
  "AdminMusicEventsPage",
);
const AdminMusicEventNewPage = lazyNamed(
  () => import("./musicEvents/AdminMusicEventNewPage"),
  "AdminMusicEventNewPage",
);
const AdminMusicEventPage = lazyNamed(
  () => import("./musicEvents/AdminMusicEventPage"),
  "AdminMusicEventPage",
);
const AdminLeadsPage = lazyNamed(
  () => import("./leads/AdminLeadsPage"),
  "AdminLeadsPage",
);
const AdminLeadPage = lazyNamed(
  () => import("./leads/AdminLeadPage"),
  "AdminLeadPage",
);
const AdminCulturalProductionPage = lazyNamed(
  () => import("./culturalProduction/AdminCulturalProductionPage"),
  "AdminCulturalProductionPage",
);
const AdminCulturalGuidePage = lazyNamed(
  () => import("./culturalProduction/AdminCulturalGuidePage"),
  "AdminCulturalGuidePage",
);
const AdminVjPage = lazyNamed(() => import("../vj/AdminVjPage"), "AdminVjPage");
const VjScreenPage = lazyNamed(
  () => import("../vj/screen/VjScreenPage"),
  "VjScreenPage",
);
const AdminVjRemotePage = lazyNamed(
  () => import("../vj/remote/AdminVjRemotePage"),
  "AdminVjRemotePage",
);

/**
 * What the public sees of QueerPulse, curated from admin: the landing page,
 * the press kit, the marketing films and the logo concepts (the "editorial"
 * group in `app/accessRules.ts`).
 */
function publicFaceRoutes() {
  return (
    <>
      <Route path={routes.adminLanding} element={<AdminLandingPage />} />
      <Route path={routes.adminPressKit} element={<AdminPressKitPage />} />
      <Route
        path={routes.adminMarketingMessages}
        element={<AdminMarketingMessagesPage />}
      />
      <Route
        path={routes.adminMarketingVideos}
        element={<AdminMarketingVideosPage />}
      />
      <Route
        path={routes.adminLogoConcepts}
        element={<AdminLogoConceptsPage />}
      />
    </>
  );
}

/** The Cinema console and the film editor. Moderators, admins and the
 *  `editorial` grant open both (the Maintainer guard). */
function cinemaAdminRoutes() {
  return (
    <>
      <Route path={routes.adminCinema} element={<CinemaAdminPage />} />
      <Route
        path={routes.adminCinemaFilm}
        element={<CinemaAdminFilmEditorPage />}
      />
    </>
  );
}

/** Pulse Live quiz templates (the list and the studio for one template), the
 *  win badge library, the events list and one event's badge setup. For
 *  moderators and admins with Pulse Live access; `AppRoutes` sends staff
 *  without that access away before these mount. */
function quizshowTemplateRoutes() {
  return (
    <>
      <Route
        path={routes.adminQuizshowTemplates}
        element={<AdminQuizshowTemplatesPage />}
      />
      <Route
        path={routes.adminQuizshowTemplate}
        element={<AdminQuizshowTemplatePage />}
      />
      <Route
        path={routes.adminQuizshowBadges}
        element={<AdminQuizBadgesPage />}
      />
      <Route
        path={routes.adminQuizshowEvents}
        element={<AdminQuizEventsPage />}
      />
      <Route
        path={routes.adminQuizshowEventBadges}
        element={<AdminQuizEventBadgesPage />}
      />
    </>
  );
}

/** The music events QueerPulse hosts: the list, the create wizard and one
 *  event's dashboard. `AdminMusicEventsController` guards them with
 *  `RolesOrStaffGuard` and `@Roles(Admin)`, so an Admin or a holder of the
 *  `music_manager_producer` grant gets in; its `grantsThatOpen` rule in
 *  `app/accessRules.ts` admits that grant for `routes.adminMusicEvents` and
 *  everything under it. The "new" route sits before `:slug` for readability;
 *  the router ranks the static segment first either way. */
function musicEventRoutes() {
  return (
    <>
      <Route
        path={routes.adminMusicEvents}
        element={<AdminMusicEventsPage />}
      />
      <Route
        path={routes.adminMusicEventNew}
        element={<AdminMusicEventNewPage />}
      />
      <Route path={routes.adminMusicEvent} element={<AdminMusicEventPage />} />
    </>
  );
}

/** The leads directory: the list and one lead's page. `AdminLeadsController`
 *  guards them with `RolesOrStaffGuard`, `@Roles(Admin)` and
 *  `@StaffRoles('music_manager_producer')`, so an Admin or a holder of that
 *  grant gets in; its `grantsThatOpen` rule in `app/accessRules.ts` admits the
 *  grant for `routes.adminLeads` and everything under it. */
function leadRoutes() {
  return (
    <>
      <Route path={routes.adminLeads} element={<AdminLeadsPage />} />
      <Route
        path={`${routes.adminLeads}/:leadId`}
        element={<AdminLeadPage />}
      />
    </>
  );
}

/** Cultural Production: the ideas, tasks and guides page and one guide's
 *  page. `AdminCulturalProductionController` guards them with
 *  `RolesOrStaffGuard`, `@Roles(Moderator, Admin)` and
 *  `@StaffRoles('cultural_producer', 'music_manager_producer')`. The rules in
 *  `app/accessRules.ts` admit moderators through their `role: "mod"` entries
 *  and either grant through their `grantsThatOpen` entry for
 *  `routes.adminCulturalProduction` and everything under it. */
function culturalProductionRoutes() {
  return (
    <>
      <Route
        path={routes.adminCulturalProduction}
        element={<AdminCulturalProductionPage />}
      />
      <Route
        path={routes.adminCulturalGuide}
        element={<AdminCulturalGuidePage />}
      />
    </>
  );
}

/** Members' unfinished creator drafts: the list and one draft's read-only
 *  preview. The backend answers these for the Admin role alone. */
function creatorDraftRoutes() {
  return (
    <>
      <Route
        path={routes.adminCreatorDrafts}
        element={<AdminCreatorDraftsPage />}
      />
      <Route
        path={routes.adminCreatorDraft}
        element={<AdminCreatorDraftPage />}
      />
    </>
  );
}

/** The rail's People section: members, the join-request queue, staff and
 *  the early-access roster. */
function peopleRoutes() {
  return (
    <>
      <Route path={routes.adminMembers} element={<AdminMembersPage />} />
      <Route
        path={routes.adminJoinRequests}
        element={<AdminJoinRequestsPage />}
      />
      <Route path={routes.adminStaff} element={<AdminStaffPage />} />
      {/* Who holds early access to each unlaunched feature. `@Roles(Moderator,
          Admin)`, so it has a `role: "mod"` rule in `app/accessRules.ts`;
          admins grant from the member drawer. */}
      <Route
        path={routes.adminEarlyAccess}
        element={<AdminEarlyAccessPage />}
      />
    </>
  );
}

/** The People Directory hero wall curation page. `@Roles(Admin)` with an
 *  empty `@StaffRoles()`: Admin only through the blanket `/admin/*` gate. */
function personaWallRoutes() {
  return (
    <Route path={routes.adminPersonaWall} element={<AdminPersonaWallPage />} />
  );
}

/** The VJ library, the projector screen and the phone remote.
 *  `AdminVjController` is `@Roles(Admin)` with `@StaffRoles('vj_operator')`,
 *  so an Admin or a holder of that grant gets in; its `grantsThatOpen` rule in
 *  `app/accessRules.ts` admits the grant for `routes.adminVj` and
 *  everything under it. The screen and the remote are chromeless: neither
 *  renders `AdminShell`. */
function vjRoutes() {
  return (
    <>
      <Route path={routes.adminVj} element={<AdminVjPage />} />
      <Route path={routes.adminVjScreen} element={<VjScreenPage />} />
      <Route path={routes.adminVjRemote} element={<AdminVjRemotePage />} />
    </>
  );
}

/** Two tools mounted together: the Directory wall curation (Admin only)
 *  and VJ (Admin or `vj_operator`). Grouped so `adminRoutes()` stays under
 *  the 200-line cap. */
function adminOnlyToolRoutes() {
  return (
    <>
      {personaWallRoutes()}
      {vjRoutes()}
    </>
  );
}

/** The communities health grid and one community's detail. The detail's
 *  `/:slug` sits beside the `/:slug/mod` route further down, which
 *  react-router ranks higher for its static `mod` segment. Grouped so
 *  `adminRoutes()` stays under the 200-line cap. */
function communityRoutes() {
  return (
    <>
      <Route
        path={routes.adminCommunities}
        element={<AdminCommunitiesPage />}
      />
      <Route
        path={`${routes.adminCommunities}/:slug`}
        element={<AdminCommunityDetailPage />}
      />
    </>
  );
}

/** The admin & moderation panels (role-gated in `app/accessRules.ts`). */
export function adminRoutes() {
  return (
    <>
      <Route path={routes.admin} element={<AdminDashboardPage />} />
      <Route
        path={routes.adminFeatureUsage}
        element={<AdminFeatureUsagePage />}
      />
      <Route path={routes.adminUtilities} element={<UtilitiesHubPage />} />
      <Route path={routes.adminUtilitiesPdf} element={<PdfToolkitPage />} />
      <Route path={routes.adminModeration} element={<AdminModerationPage />} />
      <Route
        path={routes.adminModResponseTemplates}
        element={<AdminResponseTemplatesPage />}
      />
      <Route
        path={routes.adminEmailTemplates}
        element={<AdminEmailTemplatesPage />}
      />
      <Route
        path={routes.adminEmailTemplateNew}
        element={<AdminEmailTemplateEditorPage />}
      />
      <Route
        path={`${routes.adminEmailTemplateEdit}/:id`}
        element={<AdminEmailTemplateEditorPage />}
      />
      <Route path={routes.adminConcerns} element={<AdminConcernsPage />} />
      <Route path={routes.adminIntakes} element={<AdminIntakesPage />} />
      <Route path={routes.adminDsar} element={<AdminDsarPage />} />
      <Route path={routes.adminQueues} element={<AdminQueuesPage />} />
      {/* PRD-31: the ban-evasion escalations community moderators raise from
          their own join-request queue. `@Roles(Moderator, Admin)`, so it has a
          `role: "mod"` rule in `app/accessRules.ts`. */}
      <Route
        path={routes.adminBanEvasion}
        element={<AdminBanEvasionEscalationsPage />}
      />
      {/* PRD-32: the register of legal, government and law-enforcement demands
          for member data. Admin-only, unlike every queue around it, so it is
          deliberately has no `role: "mod"` rule in `app/accessRules.ts`. */}
      <Route
        path={routes.adminLegalRequests}
        element={<AdminLegalRequestsPage />}
      />
      {peopleRoutes()}
      <Route path={routes.adminBots} element={<AdminBotsPage />} />
      {/* PRD-372: official messages. `@Roles(Admin)` alone on the backend, so
          it deliberately has no `role: "mod"` rule in `app/accessRules.ts`. */}
      <Route
        path={routes.adminOfficialMessages}
        element={<AdminOfficialMessagesPage />}
      />
      <Route path={routes.adminSafeSpaces} element={<AdminSafeSpacesPage />} />
      <Route path={routes.adminListings} element={<AdminListingsPage />} />
      <Route path={routes.adminListingNew} element={<AdminListingNewPage />} />
      <Route
        path={routes.adminListingEdit}
        element={<AdminListingEditPage />}
      />
      {adminOnlyToolRoutes()}
      <Route path={routes.adminMedia} element={<AdminMediaPage />} />
      <Route
        path={routes.adminStickerPacks}
        element={<AdminStickerPacksPage />}
      />
      <Route path={routes.adminInvites} element={<AdminInvitesPage />} />
      <Route
        path={routes.adminChangemakers}
        element={<AdminChangemakersPage />}
      />
      <Route
        path={routes.adminAmbassadors}
        element={<AdminAmbassadorsPage />}
      />
      <Route
        path={routes.adminChangemakerNominations}
        element={<AdminChangemakerNominationsPage />}
      />
      <Route
        path={routes.adminCommissionInterests}
        element={<AdminCommissionInterestsPage />}
      />
      <Route
        path={routes.adminReadingGroupProposals}
        element={<AdminReadingGroupProposalsPage />}
      />
      <Route
        path={routes.adminForumReview}
        element={<AdminForumReviewPage />}
      />
      <Route
        path={routes.adminGuideFeedback}
        element={<AdminGuideFeedbackPage />}
      />
      <Route
        path={routes.adminMagazineSubmissions}
        element={<AdminMagazineSubmissionsPage />}
      />
      <Route
        path={routes.adminWriterApplications}
        element={<AdminWriterApplicationsPage />}
      />
      {communityRoutes()}
      {/* SOC-01: the topic directory has real rows now (seeded by migration),
          so staff need somewhere to curate them. */}
      <Route path={routes.adminTopics} element={<TopicsAdminPage />} />
      <Route path={routes.adminStudio} element={<StudioAdminPage />} />
      {cinemaAdminRoutes()}
      {quizshowTemplateRoutes()}
      {musicEventRoutes()}
      {leadRoutes()}
      {culturalProductionRoutes()}
      <Route
        path={routes.adminCommunityTagRequests}
        element={<AdminCommunityTagRequestsPage />}
      />
      <Route
        path={routes.adminCommunitySpaceRequests}
        element={<AdminCommunitySpaceRequestsPage />}
      />
      {creatorDraftRoutes()}
      {publicFaceRoutes()}
      <Route
        path={routes.adminPartnerApplications}
        element={<AdminPartnerApplicationsPage />}
      />
      <Route
        path={routes.adminHousingCoops}
        element={<AdminHousingCoopsPage />}
      />
      <Route
        path={routes.adminHousingGroups}
        element={<AdminHousingGroupsPage />}
      />
      <Route
        path={routes.adminHousingListings}
        element={<AdminHousingListingsPage />}
      />
      <Route
        path={routes.adminHousingGroupListings}
        element={<AdminHousingGroupListingsPage />}
      />
      <Route path={routes.adminLandlords} element={<AdminLandlordsPage />} />
      <Route
        path={routes.adminVerifications}
        element={<AdminVerificationsPage />}
      />
      <Route path={routes.adminOrgTiers} element={<AdminOrgTiersPage />} />
      <Route
        path={routes.adminResourceGuides}
        element={<AdminResourceGuidesPage />}
      />
      {/* The guide workspace. Under the guide console's path, so the
          `${adminResourceGuides}/*` rule in `app/accessRules.ts` covers both. */}
      <Route
        path={routes.adminResourceGuideNew}
        element={<AdminGuideWorkspacePage />}
      />
      <Route
        path={`${routes.adminResourceGuideEdit}/:id`}
        element={<AdminGuideWorkspacePage />}
      />
      <Route
        path={`${routes.adminResourceGuidePreview}/:id`}
        element={<AdminGuidePreviewPage />}
      />
      {/* PRD-264. Nested under the guide console's path so the
          `${adminResourceGuides}/*` rule in `app/accessRules.ts` already covers
          it. */}
      <Route path={routes.adminGlossary} element={<AdminGlossaryPage />} />
      <Route
        path={routes.adminResourceListings}
        element={<AdminResourceListingsPage />}
      />
      <Route
        path={routes.adminResourceSuggestions}
        element={<AdminResourceSuggestionsPage />}
      />
      <Route path={routes.adminGovernance} element={<AdminGovernancePage />} />
      <Route path={routes.adminLog} element={<AdminPlatformLogPage />} />
      <Route path={routes.adminRoadmap} element={<AdminRoadmapPage />} />
      <Route path={routes.adminSettings} element={<AdminSettingsPage />} />
      <Route path={routes.adminReports} element={<AdminReportsPage />} />
      {/* SUS-05: the volunteer-hours report, filed beside Reports because it
          is the same kind of surface: figures the team can show a partner. */}
      <Route
        path={routes.adminVolunteerHours}
        element={<AdminVolunteerHoursPage />}
      />
      <Route
        path={routes.adminStatusIncidents}
        element={<AdminStatusIncidentsPage />}
      />
      <Route
        path={`${routes.adminCommunities}/:slug/mod`}
        element={<AdminCommunityModPage />}
      />
    </>
  );
}
