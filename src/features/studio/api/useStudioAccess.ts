import { useGrantedArea } from "../../../shared/grantedArea/useGrantedArea";
import { useGrantedAreaMeQuery } from "../../../shared/grantedArea/useGrantedAreaMeQuery";
import { useGrantedAreaRequestState } from "../../../shared/grantedArea/useGrantedAreaRequestState";
import type { StudioFailureReason } from "../studioReason";
import type { StudioArtistRefView } from "./studio.adapters";
import { studioGrantedArea } from "./studioGrantedArea";
import { studioLoadStateOf, type StudioLoadState } from "./studioLoadState";

export type StudioAccessStatus = "pending" | "granted" | "denied";

export interface StudioAccess {
  status: StudioAccessStatus;
  hasAccess: boolean;
  isPending: boolean;
  /** GET /studio/me failed for a reason that says nothing about the grant
   *  (offline, unreachable, a timeout, a rate limit, our server). The status
   *  still reads "denied" and hasAccess false; this only tells a failed read
   *  apart from a real denial, so device memory survives one. A forbidden,
   *  not-found or restricted answer is a real denial and reads false. It
   *  stays true through a Retry, until the read lands. */
  isReadFailed: boolean;
  /** Why the read failed (offline, timeout, our server), so the access error
   *  names the cause. null unless `isReadFailed`. */
  reason: StudioFailureReason | null;
  /** Studio artist personas the member owns or co-owns. Empty without a grant. */
  uploadablePersonas: StudioArtistRefView[];
}

/**
 * Whether the signed-in member may use Studio (GET /studio/me). The route
 * gate, the nav, the player and the persona sections all read this one
 * query. Demo grants everyone with the demo persona and never asks. A failed
 * read still reads as no grant everywhere, flagged `isReadFailed` with its
 * `reason`, so the router shows the access error with Retry and never the
 * teaser. In demo, `?studioAccess=off` (`studioDemoAccessSwitch.ts`) reports
 * no grant until `?studioAccess=on`. The shared rules live in
 * `useGrantedArea`; Studio's answers live in `studioGrantedArea.ts`.
 */
export function useStudioAccess(): StudioAccess {
  return useGrantedArea(studioGrantedArea);
}

/** DES-84, live: the open counter windows GET /studio/me reports, or null
 *  while the server does not send the field (and always in demo). */
export function useStudioCounterWindowsOpenLive(): number | null {
  const { query, demoMode } = useGrantedAreaMeQuery(studioGrantedArea);
  if (demoMode) return null;
  return query.data?.counterWindowsOpen ?? null;
}

/** The access read as a Studio load state, for the access error panel: its
 *  reason line and its Retry, which keeps the panel up while it runs. */
export function useStudioAccessLoadState(): StudioLoadState {
  const { query } = useGrantedAreaMeQuery(studioGrantedArea);
  return studioLoadStateOf(query, query.data !== undefined);
}

/** Landing v2: where the member stands on the "waiting for Studio" list. */
export interface StudioAccessRequestState {
  /** False until GET /studio/me answered (and in demo with access on). */
  isKnown: boolean;
  hasPendingRequest: boolean;
  wantsToRelease: boolean;
}

/**
 * Whether the member is on the Studio access list, read from the same
 * GET /studio/me query as `useStudioAccess` (no second fetch). Demo with
 * access off reads the in-memory request (`studioDemoAccessRequest.ts`); demo
 * with access on reads no request.
 */
export function useStudioAccessRequestState(): StudioAccessRequestState {
  return useGrantedAreaRequestState(studioGrantedArea);
}
