import { Navigate, Route } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";
import { CommunityKindProvider } from "../communities/CommunityKindProvider";
import { ReadingGroupsRedirect } from "./ReadingGroupsRedirect";

const DatingPage = lazyNamed(() => import("./DatingPage"), "DatingPage");
const ReadingGroupsPage = lazyNamed(
  () => import("./ReadingGroupsPage"),
  "ReadingGroupsPage",
);
const StartBookClubPage = lazyNamed(
  () => import("./startBookClub/StartBookClubPage"),
  "StartBookClubPage",
);
const FamilyPage = lazyNamed(() => import("./FamilyPage"), "FamilyPage");
const CaregiversPage = lazyNamed(
  () => import("./CaregiversPage"),
  "CaregiversPage",
);
const ChangemakersPage = lazyNamed(
  () => import("./ChangemakersPage"),
  "ChangemakersPage",
);
const ChangemakerStoryPage = lazyNamed(
  () => import("./ChangemakerStoryPage"),
  "ChangemakerStoryPage",
);
const ComingOutPage = lazyNamed(
  () => import("./ComingOutPage"),
  "ComingOutPage",
);

/** Community pathways: dating, the book club directory (the old
 *  `/reading-groups` link redirects to it), family/caregivers,
 *  changemaker stories, and the coming-out guide. The creatives showcase was
 *  retired — its old URL 404s; make a creative subprofile instead. */
export function communityRoutes() {
  return (
    <>
      <Route path={routes.dating} element={<DatingPage />} />
      <Route path={routes.readingGroups} element={<ReadingGroupsRedirect />} />
      <Route
        path={routes.bookClubs}
        element={
          <CommunityKindProvider kind="book_club">
            <ReadingGroupsPage />
          </CommunityKindProvider>
        }
      />
      <Route
        path={routes.startBookClub}
        element={
          <CommunityKindProvider kind="book_club">
            <StartBookClubPage />
          </CommunityKindProvider>
        }
      />
      <Route path={routes.family} element={<FamilyPage />} />
      <Route path={routes.caregivers} element={<CaregiversPage />} />
      <Route path={routes.changemakers} element={<ChangemakersPage />} />
      <Route path="/changemaker/:slug" element={<ChangemakerStoryPage />} />
      <Route path={routes.comingOut} element={<ComingOutPage />} />
      <Route
        path={routes.parents}
        element={<Navigate to={routes.family} replace />}
      />
    </>
  );
}
