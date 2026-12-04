import { useSyncExternalStore } from "react";
import type { GrantedArea, GrantedAreaReadBase } from "./grantedArea.types";
import { useGrantedAreaMeQuery } from "./useGrantedAreaMeQuery";

/**
 * Where the member stands on the area's "waiting for access" list, read from
 * the same me query as `useGrantedArea` (no second fetch). Demo with access
 * off reads the area's in-memory demo request; demo with access on reads no
 * request. Live reads stay unknown until the me read answered.
 */
export function useGrantedAreaRequestState<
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
): RequestState {
  const { query, demoMode } = useGrantedAreaMeQuery(area);
  const demoRequest = useSyncExternalStore(
    area.demo.subscribe,
    area.demo.readRequest,
  );
  if (demoMode) {
    return area.demo.isAccessOff()
      ? area.request.stateOfDemo(demoRequest)
      : area.request.noneState;
  }
  if (!query.data) return area.request.unknownState;
  return area.request.stateOf(query.data);
}
