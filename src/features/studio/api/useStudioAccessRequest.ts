import type { UseMutationResult } from "@tanstack/react-query";
import {
  useCancelGrantedAreaRequest,
  useRequestGrantedArea,
} from "../../../shared/grantedArea/useGrantedAreaRequest";
import { studioGrantedArea } from "./studioGrantedArea";
import type { StudioAccessRequestStateDTO } from "./studioLanding.types";

/** Puts the member on the list. A 409 `studio_access_request_exists` reads
 *  the request back from GET /studio/me; a 409 `studio_access_already_granted`
 *  reads every access query again, so the page opens into Studio home. */
export function useRequestStudioAccess(): UseMutationResult<
  StudioAccessRequestStateDTO,
  unknown,
  { wantsToRelease: boolean }
> {
  return useRequestGrantedArea(studioGrantedArea);
}

/** Takes the member off the list. The server answers 204 whether or not a
 *  request exists, so a repeat cancel needs no special case. */
export function useCancelStudioAccessRequest(): UseMutationResult<
  void,
  unknown,
  void
> {
  return useCancelGrantedAreaRequest(studioGrantedArea);
}
