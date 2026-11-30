import { Navigate, useSearchParams } from "react-router-dom";
import { routes } from "../../../app/routeMap";
import { isCinemaNotFound } from "../api/cinemaQueryKeys";
import { useCinemaTitleById } from "../api/useCinemaFilm";
import { cinemaFilmWatchPath } from "../cinemaPaths";
import { WatchShell } from "../CinemaWatchShell";
import { CinemaQueryState } from "./CinemaQueryState";
import {
  WatchStagePlaceholder,
  WatchUnavailableNotice,
} from "./LiveCinemaWatchPage";

/** The API answers 400 for an id that is not a UUID, so such a link never calls it. */
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The legacy `/cinema/watch?title=<id>`. Resolves the id to the film's slug
 * (GET /cinema/titles/:id) and replaces the entry with the slug watch page,
 * so Back skips the hop. No `title` lands on browse; an id the member can no
 * longer see reads as "This film isn't available".
 */
export function LiveCinemaWatchRedirectPage() {
  const [searchParams] = useSearchParams();
  const titleId = searchParams.get("title")?.trim() || null;
  const isTitleIdValid = titleId !== null && UUID_PATTERN.test(titleId);
  const query = useCinemaTitleById(isTitleIdValid ? titleId : null);

  if (!titleId) return <Navigate to={routes.cinemaBrowse} replace />;
  if (!isTitleIdValid) return <WatchUnavailableNotice />;
  if (query.isError && isCinemaNotFound(query.error)) {
    return <WatchUnavailableNotice />;
  }
  return (
    <WatchShell>
      <CinemaQueryState
        query={query}
        skeleton={<WatchStagePlaceholder />}
        errorTitleKey="cinema:live.watch.errorTitle"
      >
        {(card) => <Navigate to={cinemaFilmWatchPath(card.slug)} replace />}
      </CinemaQueryState>
    </WatchShell>
  );
}
