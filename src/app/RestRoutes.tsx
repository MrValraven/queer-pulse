import { Route, Routes } from "react-router-dom";
import { useDemoMode } from "./providers/DemoModeProvider";
import { NotFoundPage } from "./notFoundRoute";

// Route tables for every feature outside the big prefix sections (Studio,
// Admin, Cinema and Film, Magazine) and outside the eager outer table
// (homepage, culture, legacy redirects, aliases).
import { feedRoutes } from "../features/feed/routes";
import { memberRoutes } from "../features/members/routes";
import { subprofileRoutes } from "../features/subprofiles/routes";
import { cardRoutes } from "../features/cards/routes";
import { connectRoutes } from "../features/connect/routes";
import { myEventsRoutes } from "../features/myevents/routes";
import { communityRoutes } from "../features/community/routes";
import { messagesRoutes } from "../features/messages/routes";
import { notificationsRoutes } from "../features/notifications/routes";
import { communitiesRoutes } from "../features/communities/routes";
import { gatheringRoutes } from "../features/gatherings/routes";
import { quizshowRoutes } from "../features/quizshow/routes";
import { goTogetherRoutes } from "../features/goTogether/routes";
import { topicRoutes } from "../features/topics/routes";
import { marketingRoutes } from "../features/marketing/routes";
import { governanceRoutes } from "../features/governance/routes";
import { resourceRoutes } from "../features/resources/routes";
import { safetyRoutes } from "../features/safety/routes";
import { authRoutes } from "../features/auth/routes";
import { onboardingRoutes } from "../features/onboarding/routes";
import { economyRoutes } from "../features/economy/routes";
import { forumRoutes } from "../features/forum/routes";
import { settingsRoutes } from "../features/settings/routes";
import { systemRoutes } from "../features/system/routes";
import { simulationRoutes } from "../features/simulations/routes";
import { modPanelRoutes } from "../features/admin/routes.mod";

/**
 * Every route table that has no section of its own. It lives in its own chunk
 * so the ~31 tables and their preload bookkeeping stay out of the entry chunk;
 * the composition root loads it lazily under `path="*"`. Outer static routes
 * and the section splats outrank that `*`, so only the remaining paths reach
 * this tree. A plain `<Routes>` is enough: the outer pinned location flows
 * through LocationContext, and the parent `*` has pathnameBase "/", so the
 * tables' absolute paths match unchanged.
 */
export function RestRoutes() {
  const { demoMode } = useDemoMode();

  return (
    <Routes>
      {feedRoutes()}
      {memberRoutes()}
      {subprofileRoutes()}
      {cardRoutes()}
      {connectRoutes()}
      {myEventsRoutes()}
      {communityRoutes()}
      {messagesRoutes()}
      {notificationsRoutes()}
      {communitiesRoutes()}
      {gatheringRoutes(demoMode)}
      {quizshowRoutes()}
      {goTogetherRoutes()}
      {topicRoutes()}
      {marketingRoutes()}
      {governanceRoutes()}
      {resourceRoutes()}
      {safetyRoutes()}
      {authRoutes()}
      {onboardingRoutes()}
      {economyRoutes()}
      {forumRoutes()}
      {settingsRoutes()}
      {systemRoutes()}
      {simulationRoutes()}
      {modPanelRoutes()}

      {/* Genuinely unknown paths fall through to the 404 page. */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
