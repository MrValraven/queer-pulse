import {
  VJ_SERVER_FRAME_NAMES,
  type VjAttachPayload,
  type VjAttachSuccess,
  type VjExceptionFrame,
  type VjServerFrameName,
  type VjSocketErrorCode,
} from "../../../shared/contracts/vj";
import type {
  AuthenticatedSocketProfile,
  AuthenticatedSocketStatus,
  RealtimeAttachVerdict,
  RealtimeExceptionFrame,
  RealtimeLogLines,
} from "../../../shared/realtime/authenticatedSocket.types";
import type { VjConnectionRefusal, VjConnectionState } from "./vjTransport";

type VjForwardedFrameName = Exclude<VjServerFrameName, "exception">;

const FORWARDED_FRAME_NAMES: readonly VjForwardedFrameName[] =
  VJ_SERVER_FRAME_NAMES.filter(
    (frameName): frameName is VjForwardedFrameName => frameName !== "exception",
  );

/** Attach refusals that mean "try again later": drop, back off, reconnect. */
const RETRYABLE_ATTACH_CODES: readonly VjSocketErrorCode[] = [
  "vj_rate_limited",
  "vj_server_error",
];

/**
 * The refusal an `exception` frame ends this client with, or null for the
 * codes that wait for the server's drop.
 */
function exceptionRefusalOf(
  frame: Partial<VjExceptionFrame>,
): VjConnectionRefusal | null {
  if (frame.code === "FORBIDDEN") return "not_admin";
  if (frame.code === "SESSION_REVOKED") return "session_revoked";
  if (frame.code === "PLATFORM_LOCKED") return "platform_locked";
  const isReplaced = frame.domainCode === "vj_screen_replaced";
  if (frame.code === "BAD_REQUEST" && isReplaced) return "screen_replaced";
  const isStopped = frame.domainCode === "vj_stopped";
  if (frame.code === "BAD_REQUEST" && isStopped) return "stopped";
  return null;
}

function attachRefusalOf(code: VjSocketErrorCode): VjConnectionRefusal {
  if (code === "vj_not_admin") return "not_admin";
  // A cached page that predates the server's contract (C 7.1): only a reload helps.
  if (code === "vj_client_outdated") return "client_outdated";
  return "server_error";
}

function attachVerdictOf(
  code: string,
): RealtimeAttachVerdict<VjConnectionRefusal> {
  const attachCode = code as VjSocketErrorCode;
  if (RETRYABLE_ATTACH_CODES.includes(attachCode)) return { kind: "reconnect" };
  return { kind: "refuse", refusal: attachRefusalOf(attachCode) };
}

/** The VJ log lines, word for word as the `/vj` client logged them. */
const VJ_LOG_LINES: RealtimeLogLines = {
  loadFailed: () => ({ message: "vj: socket client failed to load" }),
  attachTimedOut: () => ({
    message: "vj: attach ack timed out",
    fields: { frame: "vj:attach" },
  }),
  attachRefused: (event) => ({
    message: "vj: attach refused",
    fields: { code: event.code },
  }),
  ticketMintFailed: () => ({ message: "vj: socket ticket mint failed" }),
  reauthTimedOut: () => ({
    message: "vj: session reauth ack timed out",
    fields: { frame: "session:reauth" },
  }),
  reauthRefused: (event) => ({
    message: "vj: session reauth refused",
    fields: { code: event.code },
  }),
  gatewayException: (event) => ({
    message: "vj: gateway exception",
    fields: { code: event.code },
  }),
  wakeReconnects: () => null,
  refreshFailed: (event) => ({
    message: "vj: session refresh failed",
    fields: { code: event.latestOutcome?.kind ?? null },
  }),
};

/**
 * The `/vj` profile: forwards the stage, role, screens and library frames,
 * attaches with a fresh `buildAttachPayload()` on every (re)connect, keeps
 * the member session alive with `session:reauth` and refreshes it after
 * every server drop. Sends wait for the attach ack. Logs codes and frame
 * names only.
 */
export function createVjSocketProfile(input: {
  buildAttachPayload: () => VjAttachPayload;
}): AuthenticatedSocketProfile<VjConnectionRefusal> {
  return {
    namespace: "/vj",
    serverFrameNames: FORWARDED_FRAME_NAMES,
    attachFrameName: "vj:attach",
    buildAttachPayload: input.buildAttachPayload,
    attachVerdictOf,
    credential: {
      kind: "memberSession",
      shouldRefreshAfterServerDrop: () => true,
      // VjReauthAck answers with transport codes, outside VjSocketErrorCode (C 7.2).
      // Every other refusal is followed by the server's drop, which the reconnect path handles.
      reauthRefusalOf: (code) => (code === "FORBIDDEN" ? "not_admin" : null),
      shouldStopWhenExpiryCannotMove: false,
    },
    exceptionRefusalOf: (frame: RealtimeExceptionFrame) =>
      exceptionRefusalOf(frame as Partial<VjExceptionFrame>),
    endingOf: () => null,
    sendGate: "attached",
    wake: null,
    refusals: { loadFailed: "server_error", sessionRejected: "unauthorized" },
    logLines: VJ_LOG_LINES,
  };
}

/** The module's status as the VJ connection state the stage and remote read. */
export function vjConnectionOf(
  status: AuthenticatedSocketStatus<VjConnectionRefusal>,
): VjConnectionState {
  switch (status.status) {
    case "connecting":
    case "reconnecting":
      return { status: status.status, refusal: null, attach: null };
    case "attached": {
      const { ok: _ok, serverNow: _serverNow, ...attach } = status.attachAck;
      return {
        status: "attached",
        refusal: null,
        attach: attach as unknown as VjAttachSuccess,
      };
    }
    case "refused":
      return { status: "refused", refusal: status.refusal, attach: null };
  }
}
