import { Navigate, useLocation } from "react-router-dom";
import { routes } from "../../app/routeMap";

/** The old `/reading-groups` link, sent to the book club directory with its
 *  query and hash kept so a shared filter or anchor still lands. */
export function ReadingGroupsRedirect() {
  const location = useLocation();
  return (
    <Navigate
      to={{
        pathname: routes.bookClubs,
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  );
}
