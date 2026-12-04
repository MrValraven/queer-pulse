import { useGrantedArea } from "../../../shared/grantedArea/useGrantedArea";
import { useGrantedAreaMeQuery } from "../../../shared/grantedArea/useGrantedAreaMeQuery";
import { useGrantedAreaRequestState } from "../../../shared/grantedArea/useGrantedAreaRequestState";
import { cinemaGrantedArea } from "./cinemaGrantedArea";

export type CinemaAccessStatus = "pending" | "granted" | "denied";

export interface CinemaAccess {
  status: CinemaAccessStatus;
  hasAccess: boolean;
  isPending: boolean;
  /** GET /cinema/me failed for a reason that says nothing about the grant
   *  (offline, timeout, 5xx, 429). 401, 403 and 404 read as a plain denial.
   *  It stays true through a Retry, until the read lands. */
  isReadFailed: boolean;
  /** The failed read's error, for cinemaErrorMessageKeyOf; null unless isReadFailed. */
  readError: unknown;
  /** Moderator, Admin or `editorial`: may open /admin/cinema. */
  canManage: boolean;
}

/**
 * Whether the signed-in member may use Cinema (GET /cinema/me). The route
 * gate, the nav, the teaser and the admin entry all read this one query.
 * Demo grants everyone (with `canManage`) and never asks. A failed read that
 * says nothing about the grant reads as no grant everywhere, flagged
 * `isReadFailed` with its `readError`, so the router shows the access error
 * with Retry and never the teaser. In demo, `?cinemaAccess=off`
 * (`cinemaDemoAccessSwitch.ts`) reports no grant until `?cinemaAccess=on`.
 * The shared rules live in `useGrantedArea`; Cinema's answers live in
 * `cinemaGrantedArea.ts`.
 */
export function useCinemaAccess(): CinemaAccess {
  return useGrantedArea(cinemaGrantedArea);
}

/** Where the member stands on the "waiting for Cinema" list. */
export interface CinemaAccessRequestView {
  /** False until GET /cinema/me answered (and in demo with access on). */
  isKnown: boolean;
  hasPendingRequest: boolean;
}

/**
 * Whether the member is on the Cinema access list, read from the same
 * GET /cinema/me query as `useCinemaAccess` (no second fetch). Demo with
 * access off reads the in-memory request (`cinemaDemoAccessRequest.ts`); demo
 * with access on reads no request.
 */
export function useCinemaAccessRequestState(): CinemaAccessRequestView {
  return useGrantedAreaRequestState(cinemaGrantedArea);
}

/** Retry for the access error page: reads GET /cinema/me again. `isRetrying`
 *  is true while that read runs, so the page keeps its panel up. */
export function useCinemaAccessRetry(): {
  retry: () => void;
  isRetrying: boolean;
} {
  const { query } = useGrantedAreaMeQuery(cinemaGrantedArea);
  return {
    retry: () => {
      void query.refetch();
    },
    isRetrying: query.isFetching,
  };
}
