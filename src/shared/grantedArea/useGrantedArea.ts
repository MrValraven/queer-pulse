import { useState } from "react";
import type { GrantedArea, GrantedAreaReadBase } from "./grantedArea.types";
import { useGrantedAreaMeQuery } from "./useGrantedAreaMeQuery";

/**
 * Whether the signed-in member may use the area, as the area's view. The
 * route gate, the nav and every section read this one query.
 *
 * Demo grants everyone and never asks; the demo switch (`?<area>Access=off`)
 * shows every surface as a member without a grant sees it, the teaser
 * included. While the session check runs the view is pending; a signed-out
 * visitor is denied without a request.
 *
 * A failed read goes through the area's failure classifier. A denial shows
 * the teaser. Any other failure still reads as no grant everywhere, flagged
 * by `views.readFailed`, so the router shows the access error with Retry.
 * A Retry resets the query to pending and its error to null, so the last
 * settled failure is held (adjusted during render): the access error keeps
 * its panel, its cause and its focus until the read lands.
 */
export function useGrantedArea<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
>(
  area: GrantedArea<
    Read,
    View,
    Failure,
    RequestState,
    Variables,
    Answer,
    DemoRequest
  >,
): View {
  const { query, demoMode, loggedIn, checking } = useGrantedAreaMeQuery(area);
  const [settledFailure, setSettledFailure] = useState<Failure>(
    () => area.failure.initial,
  );
  const liveFailure = query.isError ? area.failure.of(query.error) : null;
  if (liveFailure !== null && liveFailure !== settledFailure) {
    setSettledFailure(liveFailure);
  }
  if (demoMode) {
    return area.demo.isAccessOff() ? area.views.denied : area.views.demo;
  }
  if (checking) return area.views.pending;
  if (!loggedIn) return area.views.denied;
  if (query.data) return area.views.granted(query.data);
  const hasFailedBefore = query.errorUpdateCount > 0;
  if (hasFailedBefore) {
    const failure = liveFailure ?? settledFailure;
    return area.failure.isDenial(failure)
      ? area.views.denied
      : area.views.readFailed(failure);
  }
  return area.views.pending;
}
