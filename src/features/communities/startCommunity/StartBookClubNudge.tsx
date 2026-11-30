import { Link } from "react-router-dom";
import { routes } from "../../../app/routeMap";
import { Translation } from "../../../shared/i18n/Translation";

/** One line under the name field of the community wizard: a founder who is
 *  starting a book club gets sent to the short book club form. */
export function StartBookClubNudge() {
  return (
    <Translation
      i18nKey="communities:start.bookClubNudge"
      components={{ link: <Link to={routes.startBookClub} /> }}
    />
  );
}
