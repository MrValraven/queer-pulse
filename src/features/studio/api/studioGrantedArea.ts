import { ApiError } from "../../../shared/api/client";
import { defineGrantedArea } from "../../../shared/grantedArea/defineGrantedArea";
import { studioReasonOf, type StudioFailureReason } from "../studioReason";
import { getStudioMe, studioErrorCodeOf } from "./studio.api";
import { toMeView, type StudioMeView } from "./studio.adapters";
import {
  cancelStudioAccessRequest,
  createStudioAccessRequest,
} from "./studioAccessRequest.api";
import {
  readDemoStudioAccessRequest,
  setDemoStudioAccessRequest,
  subscribeDemoStudioAccessRequest,
  type DemoStudioAccessRequest,
} from "./studioDemoAccessRequest";
import { isDemoStudioAccessOff } from "./studioDemoAccessSwitch";
import { DEMO_STUDIO_ME } from "./studioDemoMe.data";
import type { StudioAccessRequestStateDTO } from "./studioLanding.types";
import { studioKeys } from "./studioQueryKeys";
import type { StudioAccess, StudioAccessRequestState } from "./useStudioAccess";

// Studio as a granted area. Every feature module here is reached through a
// lambda at call time, so a test that mocks one of them sees its mock.

/** The access read plus the fields the adapter does not carry yet. */
export type StudioMeRead = StudioMeView & {
  /** DES-84: claims on the member's tracks they can still counter. null
   *  until the server sends `counterWindowsOpen` (a backend follow-up). */
  counterWindowsOpen: number | null;
  /** Landing v2: a Studio access request is waiting. */
  hasPendingRequest: boolean;
  /** Landing v2: the waiting request asked to release music. */
  wantsToRelease: boolean;
};

function counterWindowsOpenOf(dto: unknown): number | null {
  const value =
    typeof dto === "object" && dto !== null && "counterWindowsOpen" in dto
      ? dto.counterWindowsOpen
      : null;
  return typeof value === "number" && value >= 0 ? value : null;
}

/** Anything but `true` reads false, the way a server that predates the field
 *  reads. */
function flagOf(dto: unknown, field: string): boolean {
  return (
    typeof dto === "object" &&
    dto !== null &&
    field in dto &&
    (dto as Record<string, unknown>)[field] === true
  );
}

async function readStudioMe(): Promise<StudioMeRead> {
  const dto = await getStudioMe();
  const hasPendingRequest = flagOf(dto, "hasPendingRequest");
  return {
    ...toMeView(dto),
    counterWindowsOpen: counterWindowsOpenOf(dto),
    hasPendingRequest,
    wantsToRelease: hasPendingRequest && flagOf(dto, "wantsToRelease"),
  };
}

const PENDING: StudioAccess = {
  status: "pending",
  hasAccess: false,
  isPending: true,
  isReadFailed: false,
  reason: null,
  uploadablePersonas: [],
};
const DENIED: StudioAccess = {
  status: "denied",
  hasAccess: false,
  isPending: false,
  isReadFailed: false,
  reason: null,
  uploadablePersonas: [],
};
const DEMO_VIEW = toMeView(DEMO_STUDIO_ME);
const DEMO_ACCESS: StudioAccess = {
  status: "granted",
  hasAccess: true,
  isPending: false,
  isReadFailed: false,
  reason: null,
  uploadablePersonas: DEMO_VIEW.uploadablePersonas,
};

/** How the area reads a failed me read: a Studio reason, or `gone` for a 410.
 *  `studioReasonOf` reads a 410 as "notFound" like a 404, so the area keeps
 *  it apart: a 404 is a denial, a 410 is a read failure (as in Cinema). */
type StudioAreaFailure = StudioFailureReason | "gone";

const GONE_STATUS = 410;

function studioAreaFailureOf(error: unknown): StudioAreaFailure {
  if (error instanceof ApiError && error.status === GONE_STATUS) return "gone";
  return studioReasonOf(error);
}

/** Answers that mean "no grant here", which show the teaser. A 410 (`gone`)
 *  is left out, so it shows the access error with Retry. */
const DENIAL_REASONS: ReadonlySet<StudioAreaFailure> = new Set([
  "forbidden",
  "notFound",
  "restricted",
]);

/** The reason the access error names. A 410 reads "notFound", whose line says
 *  the thing is no longer available. */
function readFailureReasonOf(failure: StudioAreaFailure): StudioFailureReason {
  return failure === "gone" ? "notFound" : failure;
}

function accessOf(view: StudioMeView): StudioAccess {
  return view.hasAccess
    ? {
        status: "granted",
        hasAccess: true,
        isPending: false,
        isReadFailed: false,
        reason: null,
        uploadablePersonas: view.uploadablePersonas,
      }
    : DENIED;
}

const REQUEST_UNKNOWN: StudioAccessRequestState = {
  isKnown: false,
  hasPendingRequest: false,
  wantsToRelease: false,
};
const REQUEST_NONE: StudioAccessRequestState = {
  ...REQUEST_UNKNOWN,
  isKnown: true,
};

const NO_REQUEST_PATCH: Partial<StudioMeRead> = {
  hasPendingRequest: false,
  wantsToRelease: false,
};

/** GET /studio/me as a granted area, with the "waiting for Studio" list. */
export const studioGrantedArea = defineGrantedArea<
  StudioMeRead,
  StudioAccess,
  StudioAreaFailure,
  StudioAccessRequestState,
  { wantsToRelease: boolean },
  StudioAccessRequestStateDTO,
  DemoStudioAccessRequest
>({
  keys: { meAll: studioKeys.meAll, me: studioKeys.me },
  readMe: () => readStudioMe(),
  views: {
    pending: PENDING,
    denied: DENIED,
    demo: DEMO_ACCESS,
    granted: accessOf,
    readFailed: (failure) => ({
      ...DENIED,
      isReadFailed: true,
      reason: readFailureReasonOf(failure),
    }),
  },
  failure: {
    of: (error) => studioAreaFailureOf(error),
    initial: "unknown",
    isDenial: (failure) => DENIAL_REASONS.has(failure),
  },
  demo: {
    isAccessOff: () => isDemoStudioAccessOff(),
    subscribe: (listener) => subscribeDemoStudioAccessRequest(listener),
    readRequest: () => readDemoStudioAccessRequest(),
    saveRequest: ({ wantsToRelease }) =>
      setDemoStudioAccessRequest({ wantsToRelease }),
    clearRequest: () => setDemoStudioAccessRequest(null),
    answer: ({ wantsToRelease }) => ({
      hasPendingRequest: true,
      wantsToRelease,
      requestedAt: new Date().toISOString(),
    }),
  },
  request: {
    create: ({ wantsToRelease }) =>
      createStudioAccessRequest({ wantsToRelease }),
    cancel: () => cancelStudioAccessRequest(),
    errorCodeOf: (error) => studioErrorCodeOf(error),
    existsCode: "studio_access_request_exists",
    alreadyGrantedCode: "studio_access_already_granted",
    patchOnRequest: (answer) => ({
      hasPendingRequest: true,
      wantsToRelease: answer.wantsToRelease,
    }),
    patchOnCancel: NO_REQUEST_PATCH,
    unknownState: REQUEST_UNKNOWN,
    noneState: REQUEST_NONE,
    stateOf: (read) => ({
      isKnown: true,
      hasPendingRequest: read.hasPendingRequest,
      wantsToRelease: read.wantsToRelease,
    }),
    stateOfDemo: (snapshot) => ({ isKnown: true, ...snapshot }),
  },
});
