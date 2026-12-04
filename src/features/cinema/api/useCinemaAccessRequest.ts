import type { UseMutationResult } from "@tanstack/react-query";
import {
  useCancelGrantedAreaRequest,
  useRequestGrantedArea,
} from "../../../shared/grantedArea/useGrantedAreaRequest";
import type { CinemaAccessRequestState } from "./cinema.types";
import { cinemaGrantedArea } from "./cinemaGrantedArea";

/** Puts the member on the list. A 409 `cinema_access_request_exists` reads
 *  the request back from GET /cinema/me; a 409
 *  `cinema_access_already_granted` reads every access query again, so the
 *  routes open into the hub. */
export function useRequestCinemaAccess(): UseMutationResult<
  CinemaAccessRequestState,
  unknown,
  void
> {
  return useRequestGrantedArea(cinemaGrantedArea);
}

/** Takes the member off the list. The server answers 204 whether or not a
 *  request exists, so a repeat cancel needs no special case. */
export function useCancelCinemaAccessRequest(): UseMutationResult<
  void,
  unknown,
  void
> {
  return useCancelGrantedAreaRequest(cinemaGrantedArea);
}
