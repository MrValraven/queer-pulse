import { lazyNamed } from "../../app/routeHelpers";
import { useCinemaAccess } from "./api/useCinemaAccess";

const CinemaComingSoon = lazyNamed(
  () => import("./CinemaComingSoon"),
  "CinemaComingSoon",
);
const CinemaAccessErrorPage = lazyNamed(
  () => import("./CinemaAccessErrorPage"),
  "CinemaAccessErrorPage",
);

/** Every Cinema path a member without a grant opens, and every one a
 *  signed-out visitor opens: they get the teaser. A failed access read is told
 *  apart from a real denial: it gets the access error with the cause and
 *  Retry, so a granted member in an outage never reads the teaser as a
 *  revoked grant. Copies `StudioUngrantedPage`. */
export function CinemaUngrantedPage() {
  const { isReadFailed } = useCinemaAccess();
  return isReadFailed ? <CinemaAccessErrorPage /> : <CinemaComingSoon />;
}
