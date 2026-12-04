import type { Socket } from "socket.io-client";
import { readLastRefreshSettlement, refreshSession } from "../api/client";
import { API_BASE_URL } from "../api/config";
import { logWarn } from "../observability/logger";
import type {
  AuthenticatedSocket,
  AuthenticatedSocketProfile,
  AuthenticatedSocketStatus,
  AuthenticatedSocketWiring,
  RealtimeAckTiming,
  RealtimeAttachAck,
  RealtimeClock,
  RealtimeClockLink,
  RealtimeExceptionFrame,
  RealtimeIoFactory,
  RealtimeLogEvent,
  RealtimeLogLine,
  RealtimeMemberCredential,
  RealtimeRequestResult,
} from "./authenticatedSocket.types";
import {
  performReauth,
  type RealtimeReauthAttempt,
  type RealtimeReauthPort,
} from "./realtimeReauth";
import { REALTIME_TIMING } from "./realtimeTiming";
import { resyncAfterWake } from "./realtimeWakeResync";
import { isSessionRejected, refreshOutcomeSince } from "./refreshVerdict";

type RealtimeAttachReply = RealtimeAttachAck | { ok: false; code: string };

type RealtimeTimer = ReturnType<typeof setTimeout>;

const loadSocketIo = (): Promise<RealtimeIoFactory> =>
  import("socket.io-client").then((module) => module.io);

function exceptionFrameOf(frame: unknown): RealtimeExceptionFrame | null {
  if (typeof frame !== "object" || frame === null) return null;
  const candidate = frame as Partial<RealtimeExceptionFrame>;
  return typeof candidate.code === "string"
    ? (candidate as RealtimeExceptionFrame)
    : null;
}

/**
 * Opens one Authenticated socket for the feature the profile describes. The
 * socket loads socket.io lazily on `connect()`.
 */
export function createAuthenticatedSocket<Refusal extends string>(
  profile: AuthenticatedSocketProfile<Refusal>,
  wiring: AuthenticatedSocketWiring<Refusal>,
): AuthenticatedSocket {
  return new AuthenticatedSocketConnection(profile, wiring);
}

/**
 * One socket to one namespace. Forwards the profile's server frames to
 * `onFrame`, attaches again on every (re)connect with a fresh attach payload,
 * keeps a member connection alive past the access token with
 * `session:reauth`, refreshes the session after the server drops it when the
 * credential asks for that, and resyncs on wake. Logs codes and ids only.
 */
class AuthenticatedSocketConnection<
  Refusal extends string,
> implements AuthenticatedSocket {
  private readonly profile: AuthenticatedSocketProfile<Refusal>;
  private readonly wiring: AuthenticatedSocketWiring<Refusal>;
  private readonly now: () => number;
  private readonly clock: RealtimeClock;
  private socket: Socket | null = null;
  private isLoading = false;
  private isDisposed = false;
  private isRefused = false;
  private hasEnded = false;
  /** True from a successful attach until the next disconnect; the send gate and the wake ping wait for it. */
  private isAttached = false;
  private reconnectAttempt = 0;
  private reconnectTimer: RealtimeTimer | null = null;
  private reauthTimer: RealtimeTimer | null = null;
  /** The socket the pending reauth timer belongs to. */
  private reauthSocket: Socket | null = null;
  /** Server epoch ms the pending scheduled reauth works back from; null for a retry. */
  private reauthExpiresAt: number | null = null;
  /** Client time the pending reauth timer fires at. */
  private reauthFiresAt: number | null = null;
  /** Server epoch ms the connection expires at, from the attach or the latest reauth ack. */
  private connectionExpiresAt: number | null = null;
  /** Set while an ending keeps the socket open for `holdMs`. */
  private holdTimer: RealtimeTimer | null = null;
  private isWakePingInFlight = false;
  private hasWakeListeners = false;
  /** The latest `exception` code since the last attach, for the retry context. */
  private lastTransportCode: string | null = null;

  constructor(
    profile: AuthenticatedSocketProfile<Refusal>,
    wiring: AuthenticatedSocketWiring<Refusal>,
  ) {
    this.profile = profile;
    this.wiring = wiring;
    this.now = wiring.now ?? (() => Date.now());
    this.clock = wiring.createClock({
      now: this.now,
      isDisposed: () => this.isDisposed,
      onOffsetChanged: () => this.bringReauthForward(),
    });
  }

  connect(): void {
    if (this.isDisposed || this.isLoading || this.socket !== null) return;
    this.isLoading = true;
    if (this.profile.wake !== null) this.addWakeListeners();
    this.setStatus({ status: "connecting" });
    const loadIo = this.wiring.loadIo ?? loadSocketIo;
    void loadIo().then(
      (io) => {
        this.isLoading = false;
        if (this.isDisposed) return;
        this.openSocket(io);
      },
      () => {
        this.isLoading = false;
        if (this.isDisposed) return;
        this.log({ kind: "loadFailed" });
        this.refuse(this.profile.refusals.loadFailed);
      },
    );
  }

  async request<Ack>(
    frameName: string,
    payload: unknown,
  ): Promise<RealtimeRequestResult<Ack>> {
    const socket = this.socket;
    if (!this.isSendGateOpen(socket)) return { kind: "notReady" };
    try {
      const ack = await this.emitAcked<Ack>(
        socket,
        frameName,
        payload,
        REALTIME_TIMING.ackTimeoutMs,
      );
      return { kind: "acked", ack };
    } catch {
      return { kind: "timedOut" };
    }
  }

  emit(frameName: string, payload: unknown): void {
    const socket = this.socket;
    if (!this.isSendGateOpen(socket)) return;
    socket.emit(frameName, payload);
  }

  dispose(): void {
    this.isDisposed = true;
    this.isAttached = false;
    this.removeWakeListeners();
    this.clearReauthTimer();
    this.clock.stop();
    this.clearHoldTimer();
    this.clearReconnectTimer();
    this.socket?.disconnect();
    this.socket = null;
  }

  private openSocket(io: RealtimeIoFactory): void {
    const { credential, namespace } = this.profile;
    const socket = io(`${API_BASE_URL}${namespace}`, {
      withCredentials: true,
      transports: ["websocket"],
      // A paired device's ticket rides the handshake; a member's cookie does the rest.
      ...(credential.kind === "deviceTicket"
        ? { auth: credential.handshakeAuth }
        : {}),
    });
    this.socket = socket;
    this.registerHandlers(socket);
  }

  private registerHandlers(socket: Socket): void {
    for (const frameName of this.profile.serverFrameNames) {
      socket.on(frameName, (payload: unknown) =>
        this.handleServerFrame(socket, frameName, payload),
      );
    }
    const link = this.clockLinkFor(socket);
    this.clock.register(link);
    socket.on("exception", (frame: unknown) =>
      this.handleException(socket, frame),
    );
    socket.on("connect", () => {
      if (!this.isCurrentSocket(socket)) return;
      this.clock.onConnect(link);
      void this.attach(socket, link);
    });
    // socket.io keeps its own backoff; the status shows the UI a failed connect.
    socket.on("connect_error", (error: unknown) => {
      if (!this.isCurrentSocket(socket)) return;
      this.setStatus({
        status: "reconnecting",
        retry: { kind: "connectError", error },
      });
    });
    socket.on("disconnect", (reason: string) =>
      this.handleDisconnect(socket, reason),
    );
  }

  /** Forwards the frame, then applies the ending the profile reads from it. */
  private handleServerFrame(
    socket: Socket,
    frameName: string,
    payload: unknown,
  ): void {
    if (!this.isOwnSocket(socket)) return;
    this.wiring.onFrame(frameName, payload);
    const ending = this.profile.endingOf(frameName, payload);
    if (ending === null) return;
    if (ending.kind === "close") {
      this.end(socket, false);
    } else if (ending.kind === "holdOpen") {
      this.end(socket, true, ending.holdMs);
    } else if (this.hasEnded) {
      this.closeEndedSocket(socket);
    }
  }

  private clockLinkFor(socket: Socket): RealtimeClockLink {
    return {
      isLive: () => this.isLiveSocket(socket),
      emit: (frameName, payload) => {
        socket.emit(frameName, payload);
      },
      emitAcked: <Ack>(
        frameName: string,
        payload: unknown,
        timeoutMs: number,
      ) => this.emitAcked<Ack>(socket, frameName, payload, timeoutMs),
      onFrame: (frameName, handler) => {
        socket.on(frameName, (payload: unknown) => {
          if (!this.isOwnSocket(socket)) return;
          handler(payload);
        });
      },
      // Answered whatever the client's state: the gateway measures round trips itself.
      onServerRequest: (frameName, handler) => {
        socket.on(frameName, handler);
      },
    };
  }

  /**
   * Every acked emit goes through here. Without ack timing it hands back
   * socket.io's own promise. With ack timing it reads the clock before the
   * emit and reports the ack once it arrives. Rejects when no ack comes
   * within `timeoutMs`.
   */
  private emitAcked<Ack>(
    socket: Socket,
    frameName: string,
    payload: unknown,
    timeoutMs: number,
  ): Promise<Ack> {
    const ackTiming = this.clock.ackTiming;
    if (ackTiming === null) {
      return socket
        .timeout(timeoutMs)
        .emitWithAck(frameName, payload) as Promise<Ack>;
    }
    return this.emitTimed<Ack>(
      ackTiming,
      socket,
      frameName,
      payload,
      timeoutMs,
    );
  }

  private async emitTimed<Ack>(
    ackTiming: RealtimeAckTiming,
    socket: Socket,
    frameName: string,
    payload: unknown,
    timeoutMs: number,
  ): Promise<Ack> {
    const sentAt = ackTiming.readSentAt();
    const ack = (await socket
      .timeout(timeoutMs)
      .emitWithAck(frameName, payload)) as Ack;
    ackTiming.observeAck(sentAt, ack);
    return ack;
  }

  private async attach(socket: Socket, link: RealtimeClockLink): Promise<void> {
    let ack: RealtimeAttachReply;
    try {
      ack = await this.emitAcked<RealtimeAttachReply>(
        socket,
        this.profile.attachFrameName,
        this.profile.buildAttachPayload(),
        REALTIME_TIMING.ackTimeoutMs,
      );
    } catch {
      if (!this.isLiveSocket(socket)) return;
      this.log({ kind: "attachTimedOut" });
      socket.disconnect();
      this.scheduleReconnect(socket, false);
      return;
    }
    if (!this.isLiveSocket(socket)) return;
    if (!ack.ok) {
      this.handleAttachRefused(socket, ack.code);
      return;
    }
    this.reconnectAttempt = 0;
    this.lastTransportCode = null;
    this.isAttached = true;
    // A paired device has no member session to mint a ticket from; its ticket lasts the night.
    if (this.profile.credential.kind === "memberSession") {
      this.scheduleReauthBefore(socket, ack.connectionExpiresAt);
    }
    this.clock.onAttached(link);
    this.setStatus({ status: "attached", attachAck: ack });
  }

  private handleAttachRefused(socket: Socket, code: string): void {
    this.log({ kind: "attachRefused", code });
    const verdict = this.profile.attachVerdictOf(code);
    if (verdict.kind === "reconnect") {
      // The "disconnect" handler reports `reconnecting`; the backoff reconnects with no refresh.
      socket.disconnect();
      this.scheduleReconnect(socket, false);
      return;
    }
    this.refuse(verdict.refusal);
    socket.disconnect();
  }

  /** The wait before reauth for a connection that expires at `expiresAt` on the server's clock. */
  private reauthDelayBefore(expiresAt: number): number {
    return Math.max(
      expiresAt -
        REALTIME_TIMING.reauthLeadMs -
        this.clock.serverNowAt(this.now()),
      REALTIME_TIMING.reauthMinDelayMs,
    );
  }

  private scheduleReauthBefore(socket: Socket, expiresAt: number): void {
    this.connectionExpiresAt = expiresAt;
    this.scheduleReauth(
      socket,
      this.reauthDelayBefore(expiresAt),
      "scheduled",
      expiresAt,
    );
  }

  private scheduleReauth(
    socket: Socket,
    delayMs: number,
    attempt: RealtimeReauthAttempt = "scheduled",
    expiresAt: number | null = null,
  ): void {
    if (this.reauthTimer !== null) clearTimeout(this.reauthTimer);
    const waitMs = Math.max(delayMs, 0);
    this.reauthSocket = socket;
    this.reauthExpiresAt = expiresAt;
    this.reauthFiresAt = this.now() + waitMs;
    this.reauthTimer = setTimeout(() => {
      this.reauthTimer = null;
      this.reauthSocket = null;
      this.reauthExpiresAt = null;
      this.reauthFiresAt = null;
      void this.performReauth(socket, attempt);
    }, waitMs);
  }

  /**
   * A new clock offset can bring the scheduled reauth forward: the first
   * attach may be timed before the clock had an offset. It only ever moves
   * earlier.
   */
  private bringReauthForward(): void {
    const { reauthSocket, reauthExpiresAt, reauthFiresAt } = this;
    if (
      this.reauthTimer === null ||
      reauthSocket === null ||
      reauthExpiresAt === null ||
      reauthFiresAt === null
    ) {
      return;
    }
    const delayMs = this.reauthDelayBefore(reauthExpiresAt);
    if (this.now() + delayMs < reauthFiresAt) {
      this.scheduleReauth(reauthSocket, delayMs, "scheduled", reauthExpiresAt);
    }
  }

  /** Runs the reauth a timer fired for. Only a member credential schedules one. */
  private performReauth(
    socket: Socket,
    attempt: RealtimeReauthAttempt,
  ): Promise<void> {
    const credential = this.profile.credential;
    if (credential.kind !== "memberSession") return Promise.resolve();
    return performReauth(this.reauthPortFor(socket, credential), attempt);
  }

  private reauthPortFor(
    socket: Socket,
    credential: RealtimeMemberCredential<Refusal>,
  ): RealtimeReauthPort<Refusal> {
    return {
      credential,
      isReauthSocket: () => this.isReauthSocket(socket),
      connectionExpiresAt: () => this.connectionExpiresAt,
      emitAcked: <Ack>(
        frameName: string,
        payload: unknown,
        timeoutMs: number,
      ) => this.emitAcked<Ack>(socket, frameName, payload, timeoutMs),
      scheduleReauth: (delayMs, attempt) => {
        this.scheduleReauth(socket, delayMs, attempt);
      },
      scheduleReauthBefore: (expiresAt) => {
        this.scheduleReauthBefore(socket, expiresAt);
      },
      refuseAndDisconnect: (refusal) => {
        this.refuse(refusal);
        socket.disconnect();
      },
      log: (event) => {
        this.log(event);
      },
    };
  }

  private handleException(socket: Socket, frame: unknown): void {
    if (
      this.isDisposed ||
      this.isRefused ||
      this.hasEnded ||
      socket !== this.socket
    ) {
      return;
    }
    const exception = exceptionFrameOf(frame);
    if (exception === null) return;
    this.log({ kind: "gatewayException", code: exception.code });
    this.lastTransportCode = exception.code;
    const refusal = this.profile.exceptionRefusalOf(exception);
    if (refusal === null) return;
    this.refuse(refusal);
    socket.disconnect();
  }

  private handleDisconnect(socket: Socket, reason: string): void {
    if (this.isDisposed || socket !== this.socket) return;
    this.isAttached = false;
    this.clearReauthTimer();
    this.clock.stop();
    // An exception names the cause only of the server drop that follows it.
    const isServerDrop = reason === "io server disconnect";
    const transportCode = isServerDrop ? this.lastTransportCode : null;
    this.lastTransportCode = null;
    if (this.hasEnded) {
      // The server dropped a socket an ending held open: it stays down.
      this.closeEndedSocket(socket);
      return;
    }
    if (this.isRefused) return;
    this.setStatus({
      status: "reconnecting",
      retry: { kind: "drop", transportCode },
    });
    // socket.io reconnects on its own after every other reason.
    if (!isServerDrop) return;
    const credential = this.profile.credential;
    const shouldRefreshSession =
      credential.kind === "memberSession" &&
      credential.shouldRefreshAfterServerDrop(transportCode);
    this.scheduleReconnect(socket, shouldRefreshSession);
  }

  /** Backs off, refreshes the session cookie when asked, then reconnects. */
  private scheduleReconnect(
    socket: Socket,
    shouldRefreshSession: boolean,
  ): void {
    this.clearReconnectTimer();
    const delayMs = Math.min(
      REALTIME_TIMING.reconnectMaxDelayMs,
      REALTIME_TIMING.reconnectBaseDelayMs * 2 ** this.reconnectAttempt,
    );
    this.reconnectAttempt += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (!this.isCurrentSocket(socket)) return;
      if (!shouldRefreshSession) {
        socket.connect();
        return;
      }
      void this.refreshThenConnect(socket);
    }, delayMs);
  }

  /**
   * Refreshes the session, then reconnects. Only a refresh the server
   * rejected with 401 ends refused. A CSRF 403, a network fault, a 5xx, a
   * 429 or an abandoned cross-tab lock says nothing about the session, so the
   * refresh is tried again with backoff.
   */
  private async refreshThenConnect(socket: Socket): Promise<void> {
    // The settlement records `Date.now()`, so the start is read from it too.
    const refreshStartedAt = Date.now();
    const isRefreshed = await refreshSession().catch(() => false);
    if (!this.isCurrentSocket(socket)) return;
    if (isRefreshed) {
      socket.connect();
      return;
    }
    const latestOutcome = readLastRefreshSettlement()?.outcome ?? null;
    const outcomeSince = refreshOutcomeSince(refreshStartedAt);
    const isRejected = isSessionRejected(outcomeSince);
    this.log({
      kind: "refreshFailed",
      latestOutcome,
      outcomeSince,
      isSessionRejected: isRejected,
    });
    if (isRejected) {
      this.refuse(this.profile.refusals.sessionRejected);
      return;
    }
    this.setStatus({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome: outcomeSince },
    });
    this.scheduleReconnect(socket, true);
  }

  /**
   * The session ended for this client: the reconnect and clock stop and no
   * status follows. `shouldStayOpen` keeps the socket connected until
   * `releaseHold`, `dispose`, `holdMs` or the server's own drop. The held
   * socket keeps its `session:reauth` schedule, so the access token's expiry
   * cannot drop it inside the hold; every other ending clears the reauth too.
   */
  private end(socket: Socket, shouldStayOpen: boolean, holdMs = 0): void {
    this.hasEnded = true;
    this.clock.stop();
    this.clearHoldTimer();
    this.clearReconnectTimer();
    if (!shouldStayOpen || !socket.connected) {
      this.clearReauthTimer();
      this.removeWakeListeners();
      socket.disconnect();
      return;
    }
    this.holdTimer = setTimeout(() => {
      this.holdTimer = null;
      this.closeEndedSocket(socket, true);
    }, holdMs);
  }

  /**
   * Closes a socket an ending kept open: the reauth stops, the wake listeners
   * go, and disconnecting also stops socket.io's own reconnect.
   * The hold timer passes `wasHeldOpen`, since it clears its own handle first.
   */
  private closeEndedSocket(
    socket: Socket,
    wasHeldOpen = this.holdTimer !== null,
  ): void {
    this.clearHoldTimer();
    this.clearReauthTimer();
    this.removeWakeListeners();
    if (wasHeldOpen && socket === this.socket) socket.disconnect();
  }

  private refuse(refusal: Refusal): void {
    this.isRefused = true;
    this.isAttached = false;
    this.removeWakeListeners();
    this.clearReauthTimer();
    this.clock.stop();
    this.clearReconnectTimer();
    this.setStatus({ status: "refused", refusal });
  }

  private setStatus(status: AuthenticatedSocketStatus<Refusal>): void {
    if (this.isDisposed) return;
    this.wiring.onStatus(status);
  }

  private log(event: RealtimeLogEvent): void {
    const lineOf = this.profile.logLines[event.kind] as (
      event: RealtimeLogEvent,
    ) => RealtimeLogLine | null;
    const line = lineOf(event);
    if (line === null) return;
    if (line.fields === undefined) {
      logWarn(line.message);
      return;
    }
    logWarn(line.message, line.fields);
  }

  private readonly handleVisibilityChange = (): void => {
    if (document.visibilityState === "visible") this.runWakeResync();
  };

  private readonly handleOnline = (): void => {
    this.runWakeResync();
  };

  private addWakeListeners(): void {
    if (this.hasWakeListeners || typeof window === "undefined") return;
    this.hasWakeListeners = true;
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    window.addEventListener("online", this.handleOnline);
  }

  private removeWakeListeners(): void {
    if (!this.hasWakeListeners) return;
    this.hasWakeListeners = false;
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange,
    );
    window.removeEventListener("online", this.handleOnline);
  }

  private runWakeResync(): void {
    const wake = this.profile.wake;
    if (wake === null) return;
    void resyncAfterWake(wake, {
      currentSocket: () => this.socket,
      isCurrentSocket: (socket) => this.isCurrentSocket(socket),
      isLiveSocket: (socket) => this.isLiveSocket(socket),
      hasReconnectTimer: () => this.reconnectTimer !== null,
      isAttached: () => this.isAttached,
      isPingInFlight: () => this.isWakePingInFlight,
      setPingInFlight: (isInFlight) => {
        this.isWakePingInFlight = isInFlight;
      },
      logReconnect: () => this.log({ kind: "wakeReconnects" }),
    });
  }

  private isSendGateOpen(socket: Socket | null): socket is Socket {
    return (
      socket !== null &&
      socket.connected &&
      !this.isDisposed &&
      (this.profile.sendGate === "connected" || this.isAttached)
    );
  }

  /** The client's own socket, whatever its state. */
  private isOwnSocket(socket: Socket): boolean {
    return !this.isDisposed && socket === this.socket;
  }

  private isCurrentSocket(socket: Socket): boolean {
    return this.isOwnSocket(socket) && !this.isRefused && !this.hasEnded;
  }

  private isLiveSocket(socket: Socket): boolean {
    return this.isCurrentSocket(socket) && socket.connected;
  }

  /** A live socket, or one an ending holds open: both keep their reauth. */
  private isReauthSocket(socket: Socket): boolean {
    if (this.isLiveSocket(socket)) return true;
    const isHeldOpen = this.hasEnded && this.holdTimer !== null;
    return (
      isHeldOpen &&
      !this.isDisposed &&
      !this.isRefused &&
      socket === this.socket &&
      socket.connected
    );
  }

  private clearReauthTimer(): void {
    if (this.reauthTimer !== null) clearTimeout(this.reauthTimer);
    this.reauthTimer = null;
    this.reauthSocket = null;
    this.reauthExpiresAt = null;
    this.reauthFiresAt = null;
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer !== null) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;
  }

  private clearHoldTimer(): void {
    if (this.holdTimer !== null) clearTimeout(this.holdTimer);
    this.holdTimer = null;
  }
}
