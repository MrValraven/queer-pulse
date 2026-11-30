import { useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useAuth } from "../../../app/providers/authContext";
import { ApiError } from "../../../shared/api/client";
import type { CinemaMe } from "./cinema.types";
import { getCinemaMe } from "./cinemaAccess.api";
import { cinemaAccessKeys } from "./cinemaAccess.keys";
import {
  readDemoCinemaAccessRequest,
  subscribeDemoCinemaAccessRequest,
} from "./cinemaDemoAccessRequest";
import { isDemoCinemaAccessOff } from "./cinemaDemoAccessSwitch";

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

const PENDING: CinemaAccess = {
  status: "pending",
  hasAccess: false,
  isPending: true,
  isReadFailed: false,
  readError: null,
  canManage: false,
};
const DENIED: CinemaAccess = {
  status: "denied",
  hasAccess: false,
  isPending: false,
  isReadFailed: false,
  readError: null,
  canManage: false,
};
const DEMO_ACCESS: CinemaAccess = {
  status: "granted",
  hasAccess: true,
  isPending: false,
  isReadFailed: false,
  readError: null,
  canManage: true,
};

/** Answers that mean "no grant here": the teaser, never the access error. */
const DENIAL_STATUSES: ReadonlySet<number> = new Set([401, 403, 404]);

function isDenialError(error: unknown): boolean {
  return error instanceof ApiError && DENIAL_STATUSES.has(error.status);
}

/** A failed read: a plain denial for 401/403/404, else the same denial
 *  flagged as a failure so the router shows the access error with Retry. */
function readFailedOf(error: unknown): CinemaAccess {
  if (isDenialError(error)) return DENIED;
  return { ...DENIED, isReadFailed: true, readError: error };
}

function accessOf(me: CinemaMe): CinemaAccess {
  return me.hasAccess
    ? {
        status: "granted",
        hasAccess: true,
        isPending: false,
        isReadFailed: false,
        readError: null,
        canManage: me.canManage,
      }
    : DENIED;
}

/** The one GET /cinema/me read every caller shares (same key, one fetch).
 *  Copies `useStudioMeQuery`. */
function useCinemaMeQuery() {
  const { demoMode } = useDemoMode();
  const { loggedIn, checking, user } = useAuth();
  const userId = user?.id ?? null;
  const query = useQuery({
    queryKey: cinemaAccessKeys.me(demoMode, userId),
    enabled: !demoMode && loggedIn && !checking,
    queryFn: (): Promise<CinemaMe> => getCinemaMe(),
    staleTime: 60_000,
    // A failed read shows the Cinema-framed access error, so no toast.
    meta: { silentError: true },
  });
  return { query, demoMode, loggedIn, checking };
}

/**
 * Whether the signed-in member may use Cinema (GET /cinema/me). The route
 * gate, the nav, the teaser and the admin entry all read this one query.
 * Copies `useStudioAccess`. Demo grants everyone (with `canManage`) and never
 * asks. A failed read that says nothing about the grant reads as no grant
 * everywhere, flagged `isReadFailed` with its `readError`, so the router shows
 * the access error with Retry and never the teaser. In demo,
 * `?cinemaAccess=off` (`cinemaDemoAccessSwitch.ts`) reports no grant until
 * `?cinemaAccess=on`.
 */
export function useCinemaAccess(): CinemaAccess {
  const { query, demoMode, loggedIn, checking } = useCinemaMeQuery();
  // A Retry resets the query to pending and its error to null. The last
  // settled error is held (adjusted during render) so the access error keeps
  // its panel, its cause and its focus until the read lands.
  const [settledError, setSettledError] = useState<unknown>(null);
  const liveError = query.isError ? query.error : null;
  if (liveError !== null && liveError !== settledError) {
    setSettledError(liveError);
  }
  // `?cinemaAccess=off` (demo only) shows every surface as a member without a
  // grant sees it, the Cinema teaser included.
  if (demoMode) return isDemoCinemaAccessOff() ? DENIED : DEMO_ACCESS;
  if (checking) return PENDING;
  if (!loggedIn) return DENIED;
  if (query.data) return accessOf(query.data);
  const hasFailedBefore = query.errorUpdateCount > 0;
  if (hasFailedBefore) return readFailedOf(liveError ?? settledError);
  return PENDING;
}

/** Where the member stands on the "waiting for Cinema" list. */
export interface CinemaAccessRequestView {
  /** False until GET /cinema/me answered (and in demo with access on). */
  isKnown: boolean;
  hasPendingRequest: boolean;
}

const REQUEST_UNKNOWN: CinemaAccessRequestView = {
  isKnown: false,
  hasPendingRequest: false,
};
const REQUEST_NONE: CinemaAccessRequestView = {
  isKnown: true,
  hasPendingRequest: false,
};

/**
 * Whether the member is on the Cinema access list, read from the same
 * GET /cinema/me query as `useCinemaAccess` (no second fetch). Copies
 * `useStudioAccessRequestState`. Demo with access off reads the in-memory
 * request (`cinemaDemoAccessRequest.ts`); demo with access on reads no
 * request.
 */
export function useCinemaAccessRequestState(): CinemaAccessRequestView {
  const { query, demoMode } = useCinemaMeQuery();
  const demoRequest = useSyncExternalStore(
    subscribeDemoCinemaAccessRequest,
    readDemoCinemaAccessRequest,
  );
  if (demoMode) {
    return isDemoCinemaAccessOff()
      ? { isKnown: true, hasPendingRequest: demoRequest.hasPendingRequest }
      : REQUEST_NONE;
  }
  if (!query.data) return REQUEST_UNKNOWN;
  return { isKnown: true, hasPendingRequest: query.data.hasPendingRequest };
}

/** Retry for the access error page: reads GET /cinema/me again. `isRetrying`
 *  is true while that read runs, so the page keeps its panel up. */
export function useCinemaAccessRetry(): {
  retry: () => void;
  isRetrying: boolean;
} {
  const { query } = useCinemaMeQuery();
  return {
    retry: () => {
      void query.refetch();
    },
    isRetrying: query.isFetching,
  };
}
