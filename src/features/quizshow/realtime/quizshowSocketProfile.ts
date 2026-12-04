import type { RefreshOutcome } from "../../../shared/api/client";
import {
  QUIZSHOW_LIMITS,
  type QuizshowAttachRole,
  type QuizshowErrorCode,
  type QuizshowExceptionFrame,
  type QuizshowWsTransportCode,
} from "../../../shared/contracts/quizshow";
import type {
  AuthenticatedSocketProfile,
  AuthenticatedSocketStatus,
  RealtimeDeviceCredential,
  RealtimeEnding,
  RealtimeExceptionFrame,
  RealtimeLogLines,
  RealtimeMemberCredential,
  RealtimeRetryContext,
} from "../../../shared/realtime/authenticatedSocket.types";
import type {
  QuizshowClientAction,
  QuizshowRetryCause,
} from "./quizshowClientStore";
import {
  QUIZSHOW_SERVER_FRAME_NAMES,
  type QuizshowPingAck,
} from "./quizshowFrames";

export type QuizshowRefusalCode = QuizshowErrorCode | QuizshowWsTransportCode;

/** The transport codes the connection banner names while it retries (item 42). */
const RETRY_TRANSPORT_CODES: readonly QuizshowWsTransportCode[] = [
  "UNAUTHORIZED",
  "RATE_LIMITED",
  "SERVER_ERROR",
];

/** Drop codes that say the access cookie lapsed: only these reconnect through a
 *  session refresh. Every other drop reconnects with backoff alone (contract 13). */
const REFRESH_TRANSPORT_CODES: readonly QuizshowWsTransportCode[] = [
  "UNAUTHORIZED",
  "TOKEN_EXPIRED",
];

/** A paired TV's ticket stopped verifying: refresh cannot fix a ticket, so the
 *  screen ends refused and shows the pairing code again (contract 4.4). */
const DEVICE_TICKET_FAILURE_CODES: readonly QuizshowWsTransportCode[] = [
  "TOKEN_EXPIRED",
  "UNAUTHORIZED",
];

/** Exception codes that end this client for good. `UNAUTHORIZED` (an expired
 *  access cookie at the handshake) and `TOKEN_EXPIRED` wait for the server's
 *  drop, whose reconnect path refreshes the session first; a refresh the server
 *  rejects ends refused with `UNAUTHORIZED`. The rest wait for the drop and
 *  reconnect with backoff. */
const REFUSING_EXCEPTION_CODES: readonly QuizshowWsTransportCode[] = [
  "SESSION_REVOKED",
  "FORBIDDEN",
  "NOT_FOUND",
  "PLATFORM_LOCKED",
];

function exceptionCodeOf(value: unknown): QuizshowWsTransportCode | null {
  if (typeof value !== "object" || value === null) return null;
  const code = (value as Partial<QuizshowExceptionFrame>).code;
  return typeof code === "string" ? code : null;
}

/** The code a `connect_error` carries, on the error or on its `data` (a handshake middleware refusal). */
function connectErrorCodeOf(error: unknown): QuizshowWsTransportCode | null {
  if (typeof error !== "object" || error === null) return null;
  return (
    exceptionCodeOf((error as { data?: unknown }).data) ??
    exceptionCodeOf(error)
  );
}

function isDeviceOffline(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

/** Why a retry happens, for the banner: offline first, else a named transport code, else null. */
function retryCauseOf(
  transportCode: QuizshowWsTransportCode | null,
): QuizshowRetryCause | null {
  if (isDeviceOffline()) return "offline";
  if (transportCode === null) return null;
  // An expired access token reconnects through the same refresh as UNAUTHORIZED.
  if (transportCode === "TOKEN_EXPIRED") return "UNAUTHORIZED";
  return RETRY_TRANSPORT_CODES.includes(transportCode)
    ? (transportCode as QuizshowRetryCause)
    : null;
}

/**
 * Why a refresh that said nothing about the session is tried again, for the
 * banner. Only a 401 ends the session (F15), so any other refused status (a
 * CSRF 403 today) reads as a failed session check that is retrying. A network
 * fault, an abandoned lock or no settlement is still refreshing the sign-in.
 */
function refreshRetryCauseOf(
  outcome: RefreshOutcome | null,
): QuizshowRetryCause {
  if (isDeviceOffline()) return "offline";
  if (outcome?.kind !== "rejected") return "UNAUTHORIZED";
  if (outcome.status === 429) return "RATE_LIMITED";
  if (outcome.status >= 500) return "SERVER_ERROR";
  return "sessionCheckFailed";
}

function isFinishedEnd(payload: unknown): boolean {
  if (typeof payload !== "object" || payload === null) return false;
  return (payload as { status?: unknown }).status === "finished";
}

const CLOSE_ENDING: RealtimeEnding = { kind: "close" };

/**
 * A finished session keeps a member socket in the old session's rooms for
 * `session:rematch` (contract 6.17); the rematch closes it. An abandoned
 * session, a removal, an unpairing and every end on a paired TV close it now.
 */
function endingOf(
  isDeviceSocket: boolean,
  frameName: string,
  payload: unknown,
): RealtimeEnding | null {
  if (frameName === "session:end") {
    return isFinishedEnd(payload) && !isDeviceSocket
      ? { kind: "holdOpen", holdMs: QUIZSHOW_LIMITS.rematchWindowMs }
      : CLOSE_ENDING;
  }
  if (frameName === "player:removed" || frameName === "device:unpaired") {
    return CLOSE_ENDING;
  }
  if (frameName === "session:rematch") return { kind: "releaseHold" };
  return null;
}

/**
 * A paired TV: the ticket rides the handshake `auth` and no member reauth
 * runs (a TV may be signed out). Every other socket is a member: only an
 * expired or refused access cookie refreshes after a server drop, and a
 * helper's capped ticket stops the reauth once the expiry cannot move.
 */
function credentialOf(
  isDeviceSocket: boolean,
  deviceTicket: string | null,
): RealtimeMemberCredential<QuizshowRefusalCode> | RealtimeDeviceCredential {
  if (isDeviceSocket && deviceTicket !== null) {
    return { kind: "deviceTicket", handshakeAuth: { deviceTicket } };
  }
  return {
    kind: "memberSession",
    shouldRefreshAfterServerDrop: (transportCode) =>
      transportCode !== null &&
      REFRESH_TRANSPORT_CODES.includes(
        transportCode as QuizshowWsTransportCode,
      ),
    // Every refusal is followed by the server's drop, which the reconnect path handles.
    reauthRefusalOf: () => null,
    shouldStopWhenExpiryCannotMove: true,
  };
}

function exceptionRefusalOf(
  isDeviceSocket: boolean,
  frame: RealtimeExceptionFrame,
): QuizshowRefusalCode | null {
  const code = frame.code as QuizshowWsTransportCode;
  if (isDeviceSocket && DEVICE_TICKET_FAILURE_CODES.includes(code)) {
    return "quizshow_device_ticket_expired";
  }
  return REFUSING_EXCEPTION_CODES.includes(code) ? code : null;
}

/** The Pulse Live log lines, word for word as the `/quizshow` client logged them. */
function logLinesOf(sessionId: string): RealtimeLogLines {
  return {
    loadFailed: () => ({ message: "quizshow: socket client failed to load" }),
    attachTimedOut: () => ({
      message: "quizshow: attach ack timed out",
      fields: { sessionId },
    }),
    attachRefused: (event) => ({
      message: "quizshow: attach refused",
      fields: { sessionId, code: event.code },
    }),
    ticketMintFailed: () => ({
      message: "quizshow: socket ticket mint failed",
    }),
    reauthTimedOut: () => ({
      message: "quizshow: session:reauth ack timed out",
    }),
    reauthRefused: (event) =>
      event.code === "RATE_LIMITED"
        ? null
        : {
            message: "quizshow: session:reauth refused",
            fields: { code: event.code },
          },
    gatewayException: (event) => ({
      message: "quizshow: gateway exception",
      fields: { code: event.code },
    }),
    wakeReconnects: () => ({
      message: "quizshow: wake resync reconnects",
      fields: { sessionId },
    }),
    refreshFailed: (event) =>
      event.isSessionRejected
        ? null
        : {
            message: "quizshow: session refresh failed, retrying",
            fields: { outcome: event.outcomeSince?.kind ?? "unknown" },
          },
  };
}

/**
 * The `/quizshow` profile for one session in one role: forwards every server
 * frame, attaches again on every (re)connect so the server replays
 * `session:state`, carries a paired device's ticket, ends on the closing
 * frames and resyncs on wake with `session:ping` (contract 6.5, 6.6, 6.17).
 * Sends go out once the socket is connected. Logs codes and ids only.
 */
export function createQuizshowSocketProfile(input: {
  sessionId: string;
  role: QuizshowAttachRole;
  deviceTicket: string | null;
  /** The store cursor's phase id, which the wake resync compares with the
   *  `session:ping` ack (contract 6.6). Absent: only a ping timeout forces a reconnect. */
  currentPhaseId?: () => string | null;
}): AuthenticatedSocketProfile<QuizshowRefusalCode> {
  const { sessionId, role, deviceTicket } = input;
  const isDeviceSocket = role === "screen" && deviceTicket !== null;
  return {
    namespace: "/quizshow",
    serverFrameNames: QUIZSHOW_SERVER_FRAME_NAMES,
    attachFrameName: "quizshow:attach",
    buildAttachPayload: () => ({
      sessionId,
      as: role,
      // A helper's ticket rides the attach (contract 4.4); a TV's rides the handshake.
      ...(role === "host" && deviceTicket !== null ? { deviceTicket } : {}),
    }),
    attachVerdictOf: (code) => ({
      kind: "refuse",
      refusal: code as QuizshowRefusalCode,
    }),
    credential: credentialOf(isDeviceSocket, deviceTicket),
    exceptionRefusalOf: (frame) => exceptionRefusalOf(isDeviceSocket, frame),
    endingOf: (frameName, payload) =>
      endingOf(isDeviceSocket, frameName, payload),
    sendGate: "connected",
    wake: {
      pingFrameName: "session:ping",
      timeoutMs: QUIZSHOW_LIMITS.sessionPingTimeoutMs,
      isInStep: (ack) => {
        const pingAck = ack as QuizshowPingAck;
        const expectedPhaseId = input.currentPhaseId?.();
        // The type has no failure arm; the check still guards a malformed ack.
        return (
          pingAck.ok === true &&
          (expectedPhaseId === undefined || pingAck.phaseId === expectedPhaseId)
        );
      },
    },
    refusals: { loadFailed: "SERVER_ERROR", sessionRejected: "UNAUTHORIZED" },
    logLines: logLinesOf(sessionId),
  };
}

/** Why a `reconnecting` status happened, as the banner's retry cause. */
function retryCauseOfContext(
  retry: RealtimeRetryContext,
): QuizshowRetryCause | null {
  switch (retry.kind) {
    case "connectError":
      return retryCauseOf(connectErrorCodeOf(retry.error));
    case "drop":
      return retryCauseOf(
        retry.transportCode as QuizshowWsTransportCode | null,
      );
    case "refreshRetry":
      return refreshRetryCauseOf(retry.outcome);
  }
}

/**
 * The module's status as a `local:status` action. Every status names its
 * retry cause, null outside a retry, so the store never keeps a stale one.
 * The attach replays `session:state`, so `attached` sends nothing.
 */
export function quizshowStatusActionOf(
  status: AuthenticatedSocketStatus<QuizshowRefusalCode>,
): QuizshowClientAction | null {
  switch (status.status) {
    case "attached":
      return null;
    case "connecting":
      return {
        event: "local:status",
        payload: { status: "connecting", refusalCode: null, retryCause: null },
      };
    case "refused":
      return {
        event: "local:status",
        payload: {
          status: "refused",
          refusalCode: status.refusal,
          retryCause: null,
        },
      };
    case "reconnecting":
      return {
        event: "local:status",
        payload: {
          status: "reconnecting",
          refusalCode: null,
          retryCause: retryCauseOfContext(status.retry),
        },
      };
  }
}
