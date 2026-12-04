import type { Socket } from "socket.io-client";
import type { RefreshOutcome } from "../api/client";

/**
 * The interface of the Authenticated socket module: one member or paired
 * device connection to one socket.io namespace of our own gateway. The
 * module owns the lifecycle (lazy socket.io load, attach, ticket mint and
 * proactive `session:reauth`, the refresh outcome matrix, reconnect backoff,
 * ack timeouts, the stale-socket guard, endings and the wake resync). A
 * feature describes itself with a profile (data and pure functions) and a
 * wiring (where frames, statuses and clock readings go).
 */

export type RealtimeIoFactory = (url: string, options: object) => Socket;

/** Why a `reconnecting` status happened; the feature turns it into its own retry cause. */
export type RealtimeRetryContext =
  /** A failed connect: socket.io's own backoff runs. */
  | { kind: "connectError"; error: unknown }
  /** A drop. `transportCode` is the latest `exception` code, only for a server drop right after it. */
  | { kind: "drop"; transportCode: string | null }
  /** A refresh that said nothing about the session; `outcome` settled since that refresh started, or null. */
  | { kind: "refreshRetry"; outcome: RefreshOutcome | null };

/**
 * Statuses in order: `connecting`, then any mix of `attached` and
 * `reconnecting`, then at most one `refused`. Nothing follows `refused`, an
 * ending or `dispose()`.
 */
export type AuthenticatedSocketStatus<Refusal extends string> =
  | { status: "connecting" }
  | { status: "reconnecting"; retry: RealtimeRetryContext }
  /** `attachAck` is the attach ack exactly as the server sent it (`ok` and `serverNow` included). */
  | { status: "attached"; attachAck: RealtimeAttachAck }
  | { status: "refused"; refusal: Refusal };

export interface RealtimeAttachAck {
  ok: true;
  /** Server epoch ms the connection expires at; the proactive reauth works back from it. */
  connectionExpiresAt: number;
  [field: string]: unknown;
}

/** What a refused attach does: drop and reconnect with backoff (no refresh), or refuse for good. */
export type RealtimeAttachVerdict<Refusal extends string> =
  { kind: "reconnect" } | { kind: "refuse"; refusal: Refusal };

/** An `exception` frame whose `code` is a string; every other field as the server sent it. */
export interface RealtimeExceptionFrame {
  code: string;
  [field: string]: unknown;
}

/**
 * What a server frame does to the connection, read after the frame went to
 * `onFrame`. `close`: the session ended, disconnect now. `holdOpen`: the
 * session ended, keep the socket (and its reauth) for `holdMs` or until
 * `releaseHold`. `releaseHold`: close a held socket; ignored before an ending.
 */
export type RealtimeEnding =
  | { kind: "close" }
  | { kind: "holdOpen"; holdMs: number }
  | { kind: "releaseHold" };

/** A signed-in member: the module mints tickets for `session:reauth` and refreshes the session after some drops. */
export interface RealtimeMemberCredential<Refusal extends string> {
  kind: "memberSession";
  /** Whether a server drop goes through a session refresh before the reconnect. */
  shouldRefreshAfterServerDrop: (transportCode: string | null) => boolean;
  /** A `session:reauth` refusal (other than `RATE_LIMITED`) that ends the client; null waits for the server's drop. */
  reauthRefusalOf: (code: string) => Refusal | null;
  /** True: a reauth ack that cannot move the expiry later schedules no further reauth (a capped helper ticket). */
  shouldStopWhenExpiryCannotMove: boolean;
}

/** A paired device: its ticket rides the handshake `auth`; no reauth runs and no drop refreshes. */
export interface RealtimeDeviceCredential {
  kind: "deviceTicket";
  handshakeAuth: Record<string, string>;
}

/** The acked ping a woken or back-online device sends to check it is still in step. */
export interface RealtimeWakeCheck {
  pingFrameName: string;
  timeoutMs: number;
  /** False reconnects, and the reattach replays the state. Read on every ack. */
  isInStep: (ack: unknown) => boolean;
}

/** Which send a frame may go out on: after the attach ack, or as soon as the socket is connected. */
export type RealtimeSendGate = "attached" | "connected";

/** One log line; `fields` absent logs the message alone. Codes and ids only, never payloads. */
export interface RealtimeLogLine {
  message: string;
  fields?: Record<string, unknown>;
}

export type RealtimeLogEvent =
  | { kind: "loadFailed" }
  | { kind: "attachTimedOut" }
  | { kind: "attachRefused"; code: string }
  | { kind: "ticketMintFailed" }
  | { kind: "reauthTimedOut" }
  | { kind: "reauthRefused"; code: string }
  | { kind: "gatewayException"; code: string }
  | { kind: "wakeReconnects" }
  | {
      kind: "refreshFailed";
      /** The latest settlement in this tab, whenever it settled. */
      latestOutcome: RefreshOutcome | null;
      /** The settlement of this refresh: settled at or after it started, else null. */
      outcomeSince: RefreshOutcome | null;
      isSessionRejected: boolean;
    };

export type RealtimeLogKind = RealtimeLogEvent["kind"];

/** Every log event a feature can see, each mapped to its line or null for none. */
export type RealtimeLogLines = {
  [Kind in RealtimeLogKind]: (
    event: Extract<RealtimeLogEvent, { kind: Kind }>,
  ) => RealtimeLogLine | null;
};

/** The refusals the module itself decides. */
export type RealtimeOwnRefusal = "loadFailed" | "sessionRejected";

export interface AuthenticatedSocketProfile<Refusal extends string> {
  /** "/vj", "/quizshow". */
  namespace: `/${string}`;
  /** Server frames forwarded to `onFrame`, in registration order. */
  serverFrameNames: readonly string[];
  attachFrameName: string;
  /** Called on every (re)connect, right before the attach goes out. */
  buildAttachPayload: () => unknown;
  /** A refused attach ack's code. */
  attachVerdictOf: (code: string) => RealtimeAttachVerdict<Refusal>;
  credential: RealtimeMemberCredential<Refusal> | RealtimeDeviceCredential;
  /** An `exception` frame that ends the client; null waits for the server's drop. */
  exceptionRefusalOf: (frame: RealtimeExceptionFrame) => Refusal | null;
  /** Read after every forwarded frame; null for frames that end nothing. */
  endingOf: (frameName: string, payload: unknown) => RealtimeEnding | null;
  sendGate: RealtimeSendGate;
  /** Null: no wake listeners. */
  wake: RealtimeWakeCheck | null;
  refusals: Record<RealtimeOwnRefusal, Refusal>;
  logLines: RealtimeLogLines;
}

/** One socket as the clock adapter sees it. Valid for the socket it was made for. */
export interface RealtimeClockLink {
  /** Connected, and the client is still open (no refusal, ending or dispose). */
  isLive: () => boolean;
  emit: (frameName: string, payload: unknown) => void;
  /** Rejects when no ack comes within `timeoutMs`. Goes through the clock's own ack timing. */
  emitAcked: <Ack>(
    frameName: string,
    payload: unknown,
    timeoutMs: number,
  ) => Promise<Ack>;
  /** Server frames for the clock; dropped once the socket is stale or the client disposed. */
  onFrame: (frameName: string, handler: (payload: unknown) => void) => void;
  /** Server requests answered at once, whatever the client's state (a gateway probe). */
  onServerRequest: (
    frameName: string,
    handler: (payload: unknown, ack?: (reply: unknown) => void) => void,
  ) => void;
}

/** What the module offers its clock adapter. */
export interface RealtimeClockHost {
  /** The client clock (the wiring's `now`). */
  now: () => number;
  isDisposed: () => boolean;
  /** A new offset: a pending scheduled reauth may move earlier (never later). */
  onOffsetChanged: () => void;
}

/** Times an acked emit: the time read before the emit, then the ack once it arrives. */
export interface RealtimeAckTiming {
  readSentAt: () => number;
  observeAck: (sentAt: number, ack: unknown) => void;
}

/**
 * The clock port. Two adapters today: VJ samples every ack and runs the
 * `clock:sync` schedule from connect; Pulse Live runs `time:ping` rounds from
 * attach. Called in this order per socket: `register` once, then `onConnect`
 * and `onAttached` on every (re)connect; `stop` on every drop, refusal,
 * ending and dispose.
 */
export interface RealtimeClock {
  register: (link: RealtimeClockLink) => void;
  onConnect: (link: RealtimeClockLink) => void;
  onAttached: (link: RealtimeClockLink) => void;
  stop: () => void;
  /** The server's clock at `clientNow`; the reauth delay reads expiry against it. */
  serverNowAt: (clientNow: number) => number;
  /** Null: acked emits go out untimed. */
  ackTiming: RealtimeAckTiming | null;
}

export interface AuthenticatedSocketWiring<Refusal extends string> {
  onFrame: (frameName: string, payload: unknown) => void;
  onStatus: (status: AuthenticatedSocketStatus<Refusal>) => void;
  createClock: (host: RealtimeClockHost) => RealtimeClock;
  /** Test seam; defaults to a lazy `import("socket.io-client")`. */
  loadIo?: () => Promise<RealtimeIoFactory>;
  /** Test seam for the client clock; defaults to `Date.now`. */
  now?: () => number;
}

export type RealtimeRequestResult<Ack> =
  | { kind: "acked"; ack: Ack }
  /** The send gate was closed: no socket, a socket that is down, or (gate `attached`) no attach ack yet. */
  | { kind: "notReady" }
  /** No ack within the module's ack timeout. */
  | { kind: "timedOut" };

export interface AuthenticatedSocket {
  /** Opens the socket once; a no-op while loading, open or disposed. */
  connect: () => void;
  /** An acked frame within the ack timeout. Never rejects. */
  request: <Ack>(
    frameName: string,
    payload: unknown,
  ) => Promise<RealtimeRequestResult<Ack>>;
  /** A frame without an ack; dropped while the send gate is closed. */
  emit: (frameName: string, payload: unknown) => void;
  /** Clears every timer and listener, disconnects, and reports nothing more. Idempotent. */
  dispose: () => void;
}
