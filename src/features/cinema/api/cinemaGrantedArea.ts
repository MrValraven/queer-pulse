import { ApiError } from "../../../shared/api/client";
import { defineGrantedArea } from "../../../shared/grantedArea/defineGrantedArea";
import { cinemaErrorCodeOf } from "../cinemaErrors.data";
import type { CinemaAccessRequestState, CinemaMe } from "./cinema.types";
import {
  cancelCinemaAccessRequest,
  createCinemaAccessRequest,
  getCinemaMe,
} from "./cinemaAccess.api";
import { cinemaAccessKeys } from "./cinemaAccess.keys";
import {
  readDemoCinemaAccessRequest,
  setDemoCinemaAccessRequest,
  subscribeDemoCinemaAccessRequest,
  type DemoCinemaAccessRequest,
} from "./cinemaDemoAccessRequest";
import { isDemoCinemaAccessOff } from "./cinemaDemoAccessSwitch";
import type { CinemaAccess, CinemaAccessRequestView } from "./useCinemaAccess";

// Cinema as a granted area. Every feature module here is reached through a
// lambda at call time, so a test that mocks one of them sees its mock.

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

/** Answers that mean "no grant here", which show the teaser.
 *  Cinema keeps the raw error, so any other status (410 included) is a read
 *  failure. */
const DENIAL_STATUSES: ReadonlySet<number> = new Set([401, 403, 404]);

function isDenialError(error: unknown): boolean {
  return error instanceof ApiError && DENIAL_STATUSES.has(error.status);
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

const REQUEST_UNKNOWN: CinemaAccessRequestView = {
  isKnown: false,
  hasPendingRequest: false,
};
const REQUEST_NONE: CinemaAccessRequestView = {
  isKnown: true,
  hasPendingRequest: false,
};

const REQUESTED_PATCH: Partial<CinemaMe> = { hasPendingRequest: true };
const NO_REQUEST_PATCH: Partial<CinemaMe> = { hasPendingRequest: false };

/** GET /cinema/me as a granted area, with the "waiting for Cinema" list. */
export const cinemaGrantedArea = defineGrantedArea<
  CinemaMe,
  CinemaAccess,
  unknown,
  CinemaAccessRequestView,
  void,
  CinemaAccessRequestState,
  DemoCinemaAccessRequest
>({
  keys: { meAll: cinemaAccessKeys.meAll, me: cinemaAccessKeys.me },
  readMe: () => getCinemaMe(),
  views: {
    pending: PENDING,
    denied: DENIED,
    demo: DEMO_ACCESS,
    granted: accessOf,
    readFailed: (error) => ({
      ...DENIED,
      isReadFailed: true,
      readError: error,
    }),
  },
  failure: {
    of: (error) => error,
    initial: null,
    isDenial: isDenialError,
  },
  demo: {
    isAccessOff: () => isDemoCinemaAccessOff(),
    subscribe: (listener) => subscribeDemoCinemaAccessRequest(listener),
    readRequest: () => readDemoCinemaAccessRequest(),
    saveRequest: () => setDemoCinemaAccessRequest(true),
    clearRequest: () => setDemoCinemaAccessRequest(false),
    answer: () => ({
      hasPendingRequest: true,
      requestedAt: new Date().toISOString(),
    }),
  },
  request: {
    create: () => createCinemaAccessRequest(),
    cancel: () => cancelCinemaAccessRequest(),
    errorCodeOf: (error) => cinemaErrorCodeOf(error),
    existsCode: "cinema_access_request_exists",
    alreadyGrantedCode: "cinema_access_already_granted",
    patchOnRequest: () => REQUESTED_PATCH,
    patchOnCancel: NO_REQUEST_PATCH,
    unknownState: REQUEST_UNKNOWN,
    noneState: REQUEST_NONE,
    stateOf: (read) => ({
      isKnown: true,
      hasPendingRequest: read.hasPendingRequest,
    }),
    stateOfDemo: (snapshot) => ({
      isKnown: true,
      hasPendingRequest: snapshot.hasPendingRequest,
    }),
  },
});
