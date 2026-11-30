import { apiDelete, apiGet, apiPost } from "../../../shared/api/client";
import type { CinemaAccessRequestState, CinemaMe } from "./cinema.types";

// The member's own place at Cinema: the access read, and the "waiting for
// Cinema" list. A member without a grant asks once; asking again answers 409
// `cinema_access_request_exists`, and a member who already holds a grant gets
// 409 `cinema_access_already_granted`.

export const getCinemaMe = () => apiGet<CinemaMe>("/cinema/me");

export const createCinemaAccessRequest = () =>
  apiPost<CinemaAccessRequestState>("/cinema/access-requests");

export const cancelCinemaAccessRequest = () =>
  apiDelete<void>("/cinema/access-requests/me");
