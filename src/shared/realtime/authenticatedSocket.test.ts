import type { Socket } from "socket.io-client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type {
  mintSocketTicket,
  readLastRefreshSettlement,
  RefreshOutcome,
  refreshSession,
} from "../api/client";
import { API_BASE_URL } from "../api/config";
import type { logError, logInfo, logWarn } from "../observability/logger";
import { createAuthenticatedSocket } from "./authenticatedSocket";
import type {
  AuthenticatedSocket,
  AuthenticatedSocketProfile,
  AuthenticatedSocketStatus,
  AuthenticatedSocketWiring,
  RealtimeAckTiming,
  RealtimeAttachAck,
  RealtimeAttachVerdict,
  RealtimeClock,
  RealtimeClockHost,
  RealtimeClockLink,
  RealtimeDeviceCredential,
  RealtimeEnding,
  RealtimeExceptionFrame,
  RealtimeIoFactory,
  RealtimeLogLines,
  RealtimeMemberCredential,
  RealtimeWakeCheck,
} from "./authenticatedSocket.types";

const apiClientMock = vi.hoisted(() => ({
  mintSocketTicket: vi.fn<typeof mintSocketTicket>(),
  refreshSession: vi.fn<typeof refreshSession>(),
  readLastRefreshSettlement: vi.fn<typeof readLastRefreshSettlement>(),
}));
const loggerMock = vi.hoisted(() => ({
  logWarn: vi.fn<typeof logWarn>(),
  logError: vi.fn<typeof logError>(),
  logInfo: vi.fn<typeof logInfo>(),
}));

vi.mock("../api/client", () => apiClientMock);
vi.mock("../api/config", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../api/config")>()),
  API_BASE_URL: "https://api.example.test",
  apiAvailable: true,
}));
vi.mock("../observability/logger", () => loggerMock);

const START_TIME = new Date("2026-12-03T20:00:00.000Z");
const SECOND_MS = 1_000;
const MINUTE_MS = 60_000;
const ACK_TIMEOUT_MS = 5_000;
const REAUTH_ACK_TIMEOUT_MS = 10_000;
const REAUTH_LEAD_MS = 60_000;
const REAUTH_MIN_DELAY_MS = 5_000;
const REAUTH_RATE_LIMITED_RETRY_MS = 10_000;
const TICKET_MINT_RETRY_MS = 5_000;
const RECONNECT_BASE_DELAY_MS = 2_000;
const CONNECTION_LIFETIME_MS = 15 * MINUTE_MS;
/** The first scheduled reauth fires this long after an attach at the start time. */
const FIRST_REAUTH_MS = CONNECTION_LIFETIME_MS - REAUTH_LEAD_MS;
const HOLD_MS = 20 * MINUTE_MS;
const WAKE_TIMEOUT_MS = 3_000;
const NAMESPACE = "/test";
const ATTACH_FRAME = "test:attach";
const REAUTH_FRAME = "session:reauth";
const REQUEST_FRAME = "test:request";
const PING_FRAME = "test:ping";
const STATE_FRAME = "test:state";
const END_FRAME = "test:end";
const HOLD_FRAME = "test:hold";
const RELEASE_FRAME = "test:release";

type TestRefusal =
  | "load_failed"
  | "session_rejected"
  | "attach_refused"
  | "exception_refused"
  | "reauth_refused";

type TestProfile = AuthenticatedSocketProfile<TestRefusal>;
type TestStatus = AuthenticatedSocketStatus<TestRefusal>;

interface AckCall {
  frameName: string;
  payload: unknown;
  timeoutMs: number;
}

type AckResponse = () => Promise<unknown>;

function attachAckNow(): RealtimeAttachAck {
  return {
    ok: true,
    connectionExpiresAt: Date.now() + CONNECTION_LIFETIME_MS,
    serverNow: Date.now(),
    role: "player",
  };
}

function reauthAckExpiringAt(expiresAtMs: number) {
  return { ok: true, exp: Math.floor(expiresAtMs / SECOND_MS) };
}

function defaultAckFor(frameName: string): Promise<unknown> {
  if (frameName === ATTACH_FRAME) return Promise.resolve(attachAckNow());
  if (frameName === REAUTH_FRAME) {
    return Promise.resolve(
      reauthAckExpiringAt(Date.now() + CONNECTION_LIFETIME_MS),
    );
  }
  if (frameName === PING_FRAME) {
    return Promise.resolve({ ok: true, isInStep: true });
  }
  return Promise.resolve({ ok: true, echo: frameName });
}

const rejectAsTimedOut: AckResponse = () =>
  Promise.reject(new Error("operation has timed out"));
const neverAck: AckResponse = () => new Promise<unknown>(() => undefined);

function createFakeSocket(timeline: string[]) {
  const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  const fakeSocket = {
    connected: false,
    emits: [] as Array<{ frameName: string; payload: unknown }>,
    ackCalls: [] as AckCall[],
    ackResponses: new Map<string, AckResponse>(),
    on: vi.fn((name: string, handler: (...args: unknown[]) => void) => {
      timeline.push(`on:${name}`);
      handlers.set(name, [...(handlers.get(name) ?? []), handler]);
    }),
    emit: vi.fn((frameName: string, payload: unknown) => {
      fakeSocket.emits.push({ frameName, payload });
    }),
    connect: vi.fn(),
    disconnect: vi.fn(() => {
      if (!fakeSocket.connected) return;
      fakeSocket.connected = false;
      fakeSocket.trigger("disconnect", "io client disconnect");
    }),
    timeout: vi.fn((timeoutMs: number) => ({
      emitWithAck: (frameName: string, payload: unknown) => {
        timeline.push(`ack:${frameName}`);
        fakeSocket.ackCalls.push({ frameName, payload, timeoutMs });
        const respond = fakeSocket.ackResponses.get(frameName);
        return respond ? respond() : defaultAckFor(frameName);
      },
    })),
    trigger(name: string, ...args: unknown[]) {
      for (const handler of handlers.get(name) ?? []) handler(...args);
    },
    serverConnect() {
      fakeSocket.connected = true;
      fakeSocket.trigger("connect");
    },
    serverDrop(reason: string) {
      fakeSocket.connected = false;
      fakeSocket.trigger("disconnect", reason);
    },
  };
  return fakeSocket;
}

type FakeSocket = ReturnType<typeof createFakeSocket>;

function createFakeClock(timeline: string[], hasAckTiming: boolean) {
  const state = { offsetMs: 0, host: null as RealtimeClockHost | null };
  const spies = {
    register: vi.fn<RealtimeClock["register"]>(() => {
      timeline.push("register");
    }),
    onConnect: vi.fn<RealtimeClock["onConnect"]>(() => {
      timeline.push("onConnect");
    }),
    onAttached: vi.fn<RealtimeClock["onAttached"]>(() => {
      timeline.push("onAttached");
    }),
    stop: vi.fn<RealtimeClock["stop"]>(() => {
      timeline.push("stop");
    }),
    serverNowAt: vi.fn<RealtimeClock["serverNowAt"]>(
      (clientNow) => clientNow + state.offsetMs,
    ),
    readSentAt: vi.fn<RealtimeAckTiming["readSentAt"]>(() => {
      timeline.push("readSentAt");
      return Date.now();
    }),
    observeAck: vi.fn<RealtimeAckTiming["observeAck"]>(() => {
      timeline.push("observeAck");
    }),
  };
  const clock: RealtimeClock = {
    register: spies.register,
    onConnect: spies.onConnect,
    onAttached: spies.onAttached,
    stop: spies.stop,
    serverNowAt: spies.serverNowAt,
    ackTiming: hasAckTiming
      ? { readSentAt: spies.readSentAt, observeAck: spies.observeAck }
      : null,
  };
  const createClock = vi.fn<
    AuthenticatedSocketWiring<TestRefusal>["createClock"]
  >((host) => {
    state.host = host;
    return clock;
  });
  return { state, clock, createClock, ...spies };
}

const TEST_LOG_LINES: RealtimeLogLines = {
  loadFailed: () => ({ message: "loadFailed" }),
  attachTimedOut: () => ({ message: "attachTimedOut" }),
  attachRefused: (event) => ({
    message: "attachRefused",
    fields: { code: event.code },
  }),
  ticketMintFailed: () => ({ message: "ticketMintFailed" }),
  reauthTimedOut: () => ({ message: "reauthTimedOut" }),
  reauthRefused: (event) => ({
    message: "reauthRefused",
    fields: { code: event.code },
  }),
  gatewayException: (event) => ({
    message: "gatewayException",
    fields: { code: event.code },
  }),
  wakeReconnects: () => ({ message: "wakeReconnects" }),
  refreshFailed: (event) => ({
    message: "refreshFailed",
    fields: {
      latestOutcome: event.latestOutcome,
      outcomeSince: event.outcomeSince,
      isSessionRejected: event.isSessionRejected,
    },
  }),
};

const DEVICE_CREDENTIAL: RealtimeDeviceCredential = {
  kind: "deviceTicket",
  handshakeAuth: { ticket: "device-ticket-1" },
};

function memberCredential(
  overrides: Partial<RealtimeMemberCredential<TestRefusal>> = {},
): RealtimeMemberCredential<TestRefusal> {
  return {
    kind: "memberSession",
    shouldRefreshAfterServerDrop: (transportCode: string | null) =>
      transportCode === "TOKEN_EXPIRED",
    reauthRefusalOf: (code: string) =>
      code === "FORBIDDEN" ? "reauth_refused" : null,
    shouldStopWhenExpiryCannotMove: false,
    ...overrides,
  };
}

function attachVerdictOfTestCode(
  code: string,
): RealtimeAttachVerdict<TestRefusal> {
  return code === "RETRY_LATER"
    ? { kind: "reconnect" }
    : { kind: "refuse", refusal: "attach_refused" };
}

function exceptionRefusalSpy() {
  return vi.fn<TestProfile["exceptionRefusalOf"]>(
    (frame: RealtimeExceptionFrame) =>
      frame.code === "FATAL" ? "exception_refused" : null,
  );
}

function endingOfTestFrame(frameName: string): RealtimeEnding | null {
  if (frameName === END_FRAME) return { kind: "close" };
  if (frameName === HOLD_FRAME) return { kind: "holdOpen", holdMs: HOLD_MS };
  if (frameName === RELEASE_FRAME) return { kind: "releaseHold" };
  return null;
}

function isInStepAck(ack: unknown): boolean {
  return (
    typeof ack === "object" &&
    ack !== null &&
    (ack as { isInStep?: unknown }).isInStep === true
  );
}

function wakeCheck(): RealtimeWakeCheck {
  return {
    pingFrameName: PING_FRAME,
    timeoutMs: WAKE_TIMEOUT_MS,
    isInStep: isInStepAck,
  };
}

function createTestProfile(overrides: Partial<TestProfile> = {}): TestProfile {
  return {
    namespace: NAMESPACE,
    serverFrameNames: [STATE_FRAME, END_FRAME, HOLD_FRAME, RELEASE_FRAME],
    attachFrameName: ATTACH_FRAME,
    buildAttachPayload: () => ({ room: "room-1" }),
    attachVerdictOf: attachVerdictOfTestCode,
    credential: memberCredential(),
    exceptionRefusalOf: exceptionRefusalSpy(),
    endingOf: endingOfTestFrame,
    sendGate: "attached",
    wake: null,
    refusals: {
      loadFailed: "load_failed",
      sessionRejected: "session_rejected",
    },
    logLines: TEST_LOG_LINES,
    ...overrides,
  };
}

interface SetupOptions {
  profile?: Partial<TestProfile>;
  hasAckTiming?: boolean;
  loadIo?: () => Promise<RealtimeIoFactory>;
}

const createdClients: AuthenticatedSocket[] = [];

function setup(options: SetupOptions = {}) {
  const timeline: string[] = [];
  const fakeSocket = createFakeSocket(timeline);
  const ioFactory = vi.fn<RealtimeIoFactory>(
    () => fakeSocket as unknown as Socket,
  );
  const fakeClock = createFakeClock(timeline, options.hasAckTiming ?? false);
  const profile = createTestProfile(options.profile);
  const statuses: TestStatus[] = [];
  const frames: Array<{ frameName: string; payload: unknown }> = [];
  const loadIo = vi.fn<() => Promise<RealtimeIoFactory>>(
    options.loadIo ?? (() => Promise.resolve(ioFactory)),
  );
  const client = createAuthenticatedSocket(profile, {
    onFrame: (frameName, payload) => {
      frames.push({ frameName, payload });
    },
    onStatus: (status) => {
      timeline.push(`status:${status.status}`);
      statuses.push(status);
    },
    createClock: fakeClock.createClock,
    loadIo,
  });
  // Disposed after each test, so no client keeps listeners on the shared document.
  createdClients.push(client);
  return {
    client,
    fakeSocket,
    ioFactory,
    fakeClock,
    profile,
    statuses,
    frames,
    loadIo,
    timeline,
  };
}

type Harness = ReturnType<typeof setup>;

async function flushPromises(): Promise<void> {
  for (let tick = 0; tick < 20; tick += 1) await Promise.resolve();
}

async function advance(milliseconds: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(milliseconds);
  await flushPromises();
}

async function connectAndAttach(harness: Harness): Promise<void> {
  harness.client.connect();
  await flushPromises();
  harness.fakeSocket.serverConnect();
  await flushPromises();
}

function ackCallsNamed(fakeSocket: FakeSocket, frameName: string) {
  return fakeSocket.ackCalls.filter((call) => call.frameName === frameName);
}

function warnedMessages(): string[] {
  return loggerMock.logWarn.mock.calls.map(([message]) => message);
}

function timelineOf(harness: Harness, entries: readonly string[]) {
  return harness.timeline.filter((entry) => entries.includes(entry));
}

function clockHostOf(harness: Harness): RealtimeClockHost {
  const host = harness.fakeClock.state.host;
  if (host === null) throw new Error("createClock was never called");
  return host;
}

function createDeferred<Value>() {
  let resolvePromise: (value: Value) => void = () => undefined;
  const promise = new Promise<Value>((resolve) => {
    resolvePromise = resolve;
  });
  return { promise, resolve: (value: Value) => resolvePromise(value) };
}

/** A server drop right after an `exception` carrying `code`. */
function dropWithCode(fakeSocket: FakeSocket, code: string) {
  fakeSocket.trigger("exception", { status: "error", code, message: code });
  fakeSocket.serverDrop("io server disconnect");
}

/** The next refresh resolves false and records `outcome` as settled when it runs. */
function failNextRefreshWith(outcome: RefreshOutcome) {
  apiClientMock.refreshSession.mockImplementationOnce(() => {
    apiClientMock.readLastRefreshSettlement.mockReturnValue({
      outcome,
      settledAt: Date.now(),
    });
    return Promise.resolve(false);
  });
}

/** Getter and listener spies a test installs; undone after each test. */
const spyRestorers: Array<() => void> = [];

function setPageVisibility(visibility: DocumentVisibilityState) {
  const spy = vi
    .spyOn(document, "visibilityState", "get")
    .mockReturnValue(visibility);
  spyRestorers.push(() => spy.mockRestore());
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(START_TIME);
  apiClientMock.mintSocketTicket.mockReset();
  apiClientMock.mintSocketTicket.mockResolvedValue({
    ticket: "ticket-1",
    ttlMs: 30_000,
  });
  apiClientMock.refreshSession.mockReset();
  apiClientMock.refreshSession.mockResolvedValue(true);
  apiClientMock.readLastRefreshSettlement.mockReset();
  apiClientMock.readLastRefreshSettlement.mockReturnValue(null);
  loggerMock.logWarn.mockReset();
  loggerMock.logError.mockReset();
  loggerMock.logInfo.mockReset();
});

afterEach(() => {
  for (const createdClient of createdClients.splice(0)) createdClient.dispose();
  for (const restore of spyRestorers.splice(0)) restore();
  vi.useRealTimers();
});

describe("authenticated socket connect and attach", () => {
  it("loads socket.io lazily and only once", async () => {
    const harness = setup();
    expect(harness.loadIo).not.toHaveBeenCalled();

    harness.client.connect();
    harness.client.connect();
    await flushPromises();
    harness.client.connect();
    await flushPromises();

    expect(harness.loadIo).toHaveBeenCalledTimes(1);
    expect(harness.ioFactory).toHaveBeenCalledTimes(1);
  });

  it("opens the namespace with credentials over websocket and no auth for a member", async () => {
    const harness = setup();
    harness.client.connect();
    await flushPromises();

    expect(harness.ioFactory).toHaveBeenCalledWith(
      `${API_BASE_URL}${NAMESPACE}`,
      { withCredentials: true, transports: ["websocket"] },
    );
    expect(harness.ioFactory.mock.calls[0]?.[1]).not.toHaveProperty("auth");
  });

  it("sends a device credential's ticket in the handshake auth", async () => {
    const harness = setup({ profile: { credential: DEVICE_CREDENTIAL } });
    harness.client.connect();
    await flushPromises();

    expect(harness.ioFactory).toHaveBeenCalledWith(
      `${API_BASE_URL}${NAMESPACE}`,
      {
        withCredentials: true,
        transports: ["websocket"],
        auth: { ticket: "device-ticket-1" },
      },
    );
  });

  it("reports connecting, then attached with the whole attach ack", async () => {
    const harness = setup();
    const attachAck = { ...attachAckNow(), stageEpoch: "epoch-1" };
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () =>
      Promise.resolve(attachAck),
    );
    harness.client.connect();
    await flushPromises();
    expect(harness.statuses).toEqual([{ status: "connecting" }]);

    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(harness.statuses).toEqual([
      { status: "connecting" },
      { status: "attached", attachAck },
    ]);
    expect(ackCallsNamed(harness.fakeSocket, ATTACH_FRAME)).toEqual([
      {
        frameName: ATTACH_FRAME,
        payload: { room: "room-1" },
        timeoutMs: ACK_TIMEOUT_MS,
      },
    ]);
  });

  it("builds the attach payload again on every reconnect", async () => {
    let attachCount = 0;
    const buildAttachPayload = vi.fn(() => {
      attachCount += 1;
      return { attachCount };
    });
    const harness = setup({ profile: { buildAttachPayload } });
    await connectAndAttach(harness);

    harness.fakeSocket.serverDrop("transport close");
    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(buildAttachPayload).toHaveBeenCalledTimes(2);
    expect(
      ackCallsNamed(harness.fakeSocket, ATTACH_FRAME).map(
        (call) => call.payload,
      ),
    ).toEqual([{ attachCount: 1 }, { attachCount: 2 }]);
  });

  it("forwards each server frame with its name and payload", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger(STATE_FRAME, { revision: 3 });

    expect(harness.frames).toEqual([
      { frameName: STATE_FRAME, payload: { revision: 3 } },
    ]);
  });

  it("reports a failed connect as reconnecting with its error", async () => {
    const harness = setup();
    const error = new Error("websocket error");
    harness.client.connect();
    await flushPromises();

    harness.fakeSocket.trigger("connect_error", error);

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "connectError", error },
    });
  });

  it("refuses with the load failure refusal when socket.io fails to load", async () => {
    const harness = setup({
      loadIo: () => Promise.reject(new Error("chunk failed")),
    });
    harness.client.connect();
    await flushPromises();

    expect(harness.statuses).toEqual([
      { status: "connecting" },
      { status: "refused", refusal: "load_failed" },
    ]);
    expect(loggerMock.logWarn.mock.calls).toEqual([["loadFailed"]]);
    expect(harness.ioFactory).not.toHaveBeenCalled();
  });
});

describe("authenticated socket reauth ladder", () => {
  it("reauthenticates a minute before the connection expires", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await advance(1);

    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toEqual([
      {
        frameName: REAUTH_FRAME,
        payload: { ticket: "ticket-1" },
        timeoutMs: REAUTH_ACK_TIMEOUT_MS,
      },
    ]);
  });

  it("waits at least the minimum delay when the connection expires sooner", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () =>
      Promise.resolve({
        ...attachAckNow(),
        connectionExpiresAt: Date.now() + 30 * SECOND_MS,
      }),
    );
    await connectAndAttach(harness);

    await advance(REAUTH_MIN_DELAY_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
  });

  it("retries a failed mint after five seconds, once more after the minimum delay, then stops", async () => {
    const harness = setup();
    apiClientMock.mintSocketTicket.mockRejectedValue(new Error("offline"));
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
    await advance(TICKET_MINT_RETRY_MS - 1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(2);
    await advance(REAUTH_MIN_DELAY_MS - 1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(2);
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(3);
    await advance(10 * MINUTE_MS);

    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(3);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(0);
    expect(
      warnedMessages().filter((message) => message === "ticketMintFailed"),
    ).toHaveLength(3);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("tries one last reauth after the minimum delay when the reauth ack times out", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, rejectAsTimedOut);
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(REAUTH_MIN_DELAY_MS - 1);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(1);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(2);
    await advance(10 * MINUTE_MS);

    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(2);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(2);
    expect(
      warnedMessages().filter((message) => message === "reauthTimedOut"),
    ).toHaveLength(2);
  });

  it("retries a rate limited reauth after ten seconds", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve({ ok: false, code: "RATE_LIMITED" }),
    );
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(REAUTH_RATE_LIMITED_RETRY_MS - 1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
    await advance(1);

    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(2);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(2);
    expect(loggerMock.logWarn).toHaveBeenCalledWith("reauthRefused", {
      code: "RATE_LIMITED",
    });
    expect(harness.statuses.at(-1)?.status).toBe("attached");
  });

  it("refuses and disconnects on a reauth refusal the credential maps", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve({ ok: false, code: "FORBIDDEN" }),
    );
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "refused",
      refusal: "reauth_refused",
    });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
  });

  it("waits for the server's drop on a reauth refusal the credential leaves open", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve({ ok: false, code: "SESSION_GONE" }),
    );
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);

    expect(loggerMock.logWarn).toHaveBeenCalledWith("reauthRefused", {
      code: "SESSION_GONE",
    });
    expect(harness.statuses.at(-1)?.status).toBe("attached");
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("never mints a ticket for a device credential", async () => {
    const harness = setup({ profile: { credential: DEVICE_CREDENTIAL } });
    await connectAndAttach(harness);
    expect(vi.getTimerCount()).toBe(0);

    await advance(30 * MINUTE_MS);

    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(0);
  });
});

describe("authenticated socket reauth expiry and server clock", () => {
  it("schedules the next reauth a minute before the expiry the ack returns", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve(reauthAckExpiringAt(Date.now() + 20 * MINUTE_MS)),
    );
    await connectAndAttach(harness);
    await advance(FIRST_REAUTH_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);

    await advance(19 * MINUTE_MS - 1);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(1);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(2);
  });

  it("stops when the expiry cannot move later and the credential says so", async () => {
    const harness = setup({
      profile: {
        credential: memberCredential({ shouldStopWhenExpiryCannotMove: true }),
      },
    });
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve(
        reauthAckExpiringAt(START_TIME.getTime() + CONNECTION_LIFETIME_MS),
      ),
    );
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);
    await advance(30 * MINUTE_MS);

    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps reauthenticating at the minimum delay when the credential allows a fixed expiry", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(REAUTH_FRAME, () =>
      Promise.resolve(
        reauthAckExpiringAt(START_TIME.getTime() + CONNECTION_LIFETIME_MS),
      ),
    );
    await connectAndAttach(harness);

    await advance(FIRST_REAUTH_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(REAUTH_MIN_DELAY_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(2);
  });

  it("reads the expiry against the clock's server time", async () => {
    const harness = setup();
    harness.fakeClock.state.offsetMs = 2 * MINUTE_MS;
    await connectAndAttach(harness);
    expect(harness.fakeClock.serverNowAt).toHaveBeenCalledWith(
      START_TIME.getTime(),
    );

    await advance(12 * MINUTE_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
  });

  it("brings a pending reauth earlier when the offset changes", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    await advance(MINUTE_MS);

    harness.fakeClock.state.offsetMs = 3 * MINUTE_MS;
    clockHostOf(harness).onOffsetChanged();

    await advance(10 * MINUTE_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
  });

  it("never moves a pending reauth later when the offset changes", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    await advance(MINUTE_MS);

    harness.fakeClock.state.offsetMs = -3 * MINUTE_MS;
    clockHostOf(harness).onOffsetChanged();

    await advance(FIRST_REAUTH_MS - MINUTE_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await advance(1);
    expect(apiClientMock.mintSocketTicket).toHaveBeenCalledTimes(1);
  });
});

describe("authenticated socket refresh outcomes", () => {
  it("reconnects without a refresh when the credential declines the drop's code", async () => {
    const shouldRefreshAfterServerDrop = vi.fn(
      (transportCode: string | null) => transportCode === "TOKEN_EXPIRED",
    );
    const harness = setup({
      profile: {
        credential: memberCredential({ shouldRefreshAfterServerDrop }),
      },
    });
    await connectAndAttach(harness);

    dropWithCode(harness.fakeSocket, "SERVER_ERROR");
    expect(shouldRefreshAfterServerDrop).toHaveBeenLastCalledWith(
      "SERVER_ERROR",
    );
    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "drop", transportCode: "SERVER_ERROR" },
    });
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("refreshes after the backoff delay and connects when the refresh succeeds", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS - 1);
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    await advance(1);

    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("records an exception's code only for the server drop right after it", async () => {
    const shouldRefreshAfterServerDrop = vi.fn(
      (transportCode: string | null) => transportCode === "TOKEN_EXPIRED",
    );
    const harness = setup({
      profile: {
        credential: memberCredential({ shouldRefreshAfterServerDrop }),
      },
    });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: "TOKEN_EXPIRED" });
    harness.fakeSocket.serverDrop("transport close");
    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "drop", transportCode: null },
    });
    harness.fakeSocket.serverConnect();
    await flushPromises();
    harness.fakeSocket.serverDrop("io server disconnect");

    expect(shouldRefreshAfterServerDrop.mock.calls).toEqual([[null]]);
    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "drop", transportCode: null },
    });
  });

  it("refuses for good when the refresh is rejected with 401 since it started", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    failNextRefreshWith({ kind: "rejected", status: 401 });

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "refused",
      refusal: "session_rejected",
    });
    expect(vi.getTimerCount()).toBe(0);
    await advance(10 * MINUTE_MS);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  // F15: the backend refuses a dead session on /auth/refresh with 401 alone.
  // A 403 there is the CSRF guard refusing a headerless retry, which says
  // nothing about the session, so the socket keeps reconnecting.
  it("keeps reconnecting after a CSRF 403 from the refresh and reconnects once a refresh succeeds", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const csrfOutcome: RefreshOutcome = { kind: "rejected", status: 403 };
    failNextRefreshWith(csrfOutcome);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome: csrfOutcome },
    });
    expect(harness.statuses).not.toContainEqual(
      expect.objectContaining({ status: "refused" }),
    );

    await advance(2 * RECONNECT_BASE_DELAY_MS);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it.each<[string, RefreshOutcome]>([
    ["a CSRF 403", { kind: "rejected", status: 403 }],
    ["a 5xx", { kind: "rejected", status: 503 }],
    ["a 429", { kind: "rejected", status: 429 }],
    ["a network failure", { kind: "networkFailed" }],
    ["an abandoned lock wait", { kind: "lockTimedOut" }],
  ])("retries with backoff after %s", async (_label, outcome) => {
    const harness = setup();
    await connectAndAttach(harness);
    failNextRefreshWith(outcome);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);
    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome },
    });
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();

    await advance(2 * RECONNECT_BASE_DELAY_MS - 1);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    await advance(1);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("retries when no refresh has settled", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    apiClientMock.refreshSession.mockResolvedValueOnce(false);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome: null },
    });
    await advance(2 * RECONNECT_BASE_DELAY_MS);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
  });

  it("reads a 401 settled before the refresh started as no answer", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const staleOutcome: RefreshOutcome = { kind: "rejected", status: 401 };
    apiClientMock.readLastRefreshSettlement.mockReturnValue({
      outcome: staleOutcome,
      settledAt: Date.now() - MINUTE_MS,
    });
    apiClientMock.refreshSession.mockResolvedValueOnce(false);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome: null },
    });
    expect(loggerMock.logWarn).toHaveBeenCalledWith("refreshFailed", {
      latestOutcome: staleOutcome,
      outcomeSince: null,
      isSessionRejected: false,
    });
  });

  it("logs the latest outcome, the outcome since the refresh and the verdict", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const rejectedOutcome: RefreshOutcome = { kind: "rejected", status: 401 };
    failNextRefreshWith(rejectedOutcome);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(loggerMock.logWarn).toHaveBeenCalledWith("refreshFailed", {
      latestOutcome: rejectedOutcome,
      outcomeSince: rejectedOutcome,
      isSessionRejected: true,
    });
  });

  it("counts a refresh that rejects as a failed refresh", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    apiClientMock.refreshSession.mockRejectedValueOnce(new Error("boom"));

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "refreshRetry", outcome: null },
    });
    await advance(2 * RECONNECT_BASE_DELAY_MS);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("never refreshes for a device credential", async () => {
    const harness = setup({ profile: { credential: DEVICE_CREDENTIAL } });
    await connectAndAttach(harness);

    dropWithCode(harness.fakeSocket, "TOKEN_EXPIRED");
    await advance(RECONNECT_BASE_DELAY_MS);

    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });
});

describe("authenticated socket reconnect backoff", () => {
  it("doubles the delay from two seconds up to a minute", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const expectedDelays = [
      2_000, 4_000, 8_000, 16_000, 32_000, 60_000, 60_000,
    ];

    for (const [index, delayMs] of expectedDelays.entries()) {
      harness.fakeSocket.serverDrop("io server disconnect");
      await advance(delayMs - 1);
      expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(index);
      await advance(1);
      expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(index + 1);
    }
  });

  it("starts again from two seconds after an attach", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    harness.fakeSocket.serverDrop("io server disconnect");
    await advance(RECONNECT_BASE_DELAY_MS);
    harness.fakeSocket.serverDrop("io server disconnect");
    await advance(2 * RECONNECT_BASE_DELAY_MS);
    harness.fakeSocket.serverConnect();
    await flushPromises();
    expect(harness.statuses.at(-1)?.status).toBe("attached");

    harness.fakeSocket.serverDrop("io server disconnect");
    await advance(RECONNECT_BASE_DELAY_MS - 1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(2);
    await advance(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(3);
  });

  it("leaves a drop for any other reason to socket.io's own reconnect", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.serverDrop("transport close");

    expect(harness.statuses.at(-1)).toEqual({
      status: "reconnecting",
      retry: { kind: "drop", transportCode: null },
    });
    expect(vi.getTimerCount()).toBe(0);
    await advance(5 * MINUTE_MS);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
  });
});

describe("authenticated socket ack timeouts and send gates", () => {
  it("drops and reconnects without a refresh when the attach ack times out", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, rejectAsTimedOut);
    await connectAndAttach(harness);

    expect(ackCallsNamed(harness.fakeSocket, ATTACH_FRAME)[0]?.timeoutMs).toBe(
      ACK_TIMEOUT_MS,
    );
    expect(loggerMock.logWarn).toHaveBeenCalledWith("attachTimedOut");
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.statuses.map((status) => status.status)).not.toContain(
      "attached",
    );
    await advance(RECONNECT_BASE_DELAY_MS);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
  });

  it("answers notReady before the attach ack with the attached gate", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, neverAck);
    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "notReady",
    });

    await connectAndAttach(harness);

    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "notReady",
    });
    expect(ackCallsNamed(harness.fakeSocket, REQUEST_FRAME)).toHaveLength(0);
  });

  it("sends as soon as the socket connects with the connected gate", async () => {
    const harness = setup({ profile: { sendGate: "connected" } });
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, neverAck);
    harness.client.connect();
    await flushPromises();
    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "notReady",
    });

    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "acked",
      ack: { ok: true, echo: REQUEST_FRAME },
    });
  });

  it("answers acked with the server's ack after the attach", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    const result = await harness.client.request(REQUEST_FRAME, { value: 1 });

    expect(result).toEqual({
      kind: "acked",
      ack: { ok: true, echo: REQUEST_FRAME },
    });
    expect(ackCallsNamed(harness.fakeSocket, REQUEST_FRAME)).toEqual([
      {
        frameName: REQUEST_FRAME,
        payload: { value: 1 },
        timeoutMs: ACK_TIMEOUT_MS,
      },
    ]);
  });

  it("answers timedOut when no ack comes within five seconds", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    harness.fakeSocket.ackResponses.set(REQUEST_FRAME, rejectAsTimedOut);

    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "timedOut",
    });
    expect(ackCallsNamed(harness.fakeSocket, REQUEST_FRAME)[0]?.timeoutMs).toBe(
      ACK_TIMEOUT_MS,
    );
  });

  it("drops an emit while the send gate is closed and sends it once open", async () => {
    const harness = setup();
    harness.client.emit("test:cursor", { position: 1 });
    harness.client.connect();
    await flushPromises();
    harness.client.emit("test:cursor", { position: 2 });
    expect(harness.fakeSocket.emits).toEqual([]);

    harness.fakeSocket.serverConnect();
    await flushPromises();
    harness.client.emit("test:cursor", { position: 3 });

    expect(harness.fakeSocket.emits).toEqual([
      { frameName: "test:cursor", payload: { position: 3 } },
    ]);
  });

  it("times every acked emit through the clock's ack timing", async () => {
    const harness = setup({ hasAckTiming: true });
    await connectAndAttach(harness);
    await harness.client.request(REQUEST_FRAME, {});
    await advance(FIRST_REAUTH_MS);

    expect(
      timelineOf(harness, [
        "readSentAt",
        `ack:${ATTACH_FRAME}`,
        `ack:${REQUEST_FRAME}`,
        `ack:${REAUTH_FRAME}`,
        "observeAck",
      ]),
    ).toEqual([
      "readSentAt",
      `ack:${ATTACH_FRAME}`,
      "observeAck",
      "readSentAt",
      `ack:${REQUEST_FRAME}`,
      "observeAck",
      "readSentAt",
      `ack:${REAUTH_FRAME}`,
      "observeAck",
    ]);
    expect(harness.fakeClock.observeAck.mock.calls[1]).toEqual([
      START_TIME.getTime(),
      { ok: true, echo: REQUEST_FRAME },
    ]);
  });

  it("sends acked emits untimed when the clock has no ack timing", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    await harness.client.request(REQUEST_FRAME, {});

    expect(harness.fakeClock.readSentAt).not.toHaveBeenCalled();
    expect(harness.fakeClock.observeAck).not.toHaveBeenCalled();
  });
});

describe("authenticated socket attach verdicts and exceptions", () => {
  it("drops and backs off without a refresh on a reconnect verdict", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () =>
      Promise.resolve({ ok: false, code: "RETRY_LATER" }),
    );
    await connectAndAttach(harness);

    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.statuses.at(-1)?.status).toBe("reconnecting");
    await advance(RECONNECT_BASE_DELAY_MS - 1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    await advance(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
  });

  it("refuses and disconnects on a refuse verdict", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () =>
      Promise.resolve({ ok: false, code: "BANNED" }),
    );
    await connectAndAttach(harness);

    expect(harness.statuses).toEqual([
      { status: "connecting" },
      { status: "refused", refusal: "attach_refused" },
    ]);
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    await advance(5 * MINUTE_MS);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it("ignores an exception without a string code", async () => {
    const exceptionRefusalOf = exceptionRefusalSpy();
    const harness = setup({ profile: { exceptionRefusalOf } });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: 42 });
    harness.fakeSocket.trigger("exception", null);
    harness.fakeSocket.trigger("exception", "FATAL");

    expect(exceptionRefusalOf).not.toHaveBeenCalled();
    expect(loggerMock.logWarn).not.toHaveBeenCalled();
    expect(harness.statuses.at(-1)?.status).toBe("attached");
  });

  it("logs an exception and waits for the server's drop when no refusal applies", async () => {
    const exceptionRefusalOf = exceptionRefusalSpy();
    const harness = setup({ profile: { exceptionRefusalOf } });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", {
      code: "SLOW_DOWN",
      message: "slow down",
    });

    expect(exceptionRefusalOf).toHaveBeenCalledWith({
      code: "SLOW_DOWN",
      message: "slow down",
    });
    expect(loggerMock.logWarn).toHaveBeenCalledWith("gatewayException", {
      code: "SLOW_DOWN",
    });
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(harness.statuses.at(-1)?.status).toBe("attached");
  });

  it("refuses and disconnects on an exception the profile maps to a refusal", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: "FATAL" });

    expect(harness.statuses.at(-1)).toEqual({
      status: "refused",
      refusal: "exception_refused",
    });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
  });

  it("ignores exceptions after a refusal", async () => {
    const exceptionRefusalOf = exceptionRefusalSpy();
    const harness = setup({ profile: { exceptionRefusalOf } });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: "FATAL" });
    harness.fakeSocket.trigger("exception", { code: "FATAL" });

    expect(exceptionRefusalOf).toHaveBeenCalledTimes(1);
    expect(
      harness.statuses.filter((status) => status.status === "refused"),
    ).toHaveLength(1);
  });

  it("ignores exceptions after an ending", async () => {
    const exceptionRefusalOf = exceptionRefusalSpy();
    const harness = setup({ profile: { exceptionRefusalOf } });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger(END_FRAME, {});
    harness.fakeSocket.trigger("exception", { code: "FATAL" });

    expect(exceptionRefusalOf).not.toHaveBeenCalled();
    expect(loggerMock.logWarn).not.toHaveBeenCalled();
    expect(harness.statuses.at(-1)?.status).toBe("attached");
  });

  it("ignores exceptions after dispose", async () => {
    const exceptionRefusalOf = exceptionRefusalSpy();
    const harness = setup({ profile: { exceptionRefusalOf } });
    await connectAndAttach(harness);

    harness.client.dispose();
    harness.fakeSocket.trigger("exception", { code: "FATAL" });

    expect(exceptionRefusalOf).not.toHaveBeenCalled();
    expect(loggerMock.logWarn).not.toHaveBeenCalled();
  });
});

describe("authenticated socket stale socket guard and dispose", () => {
  it("forwards no frames after dispose", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.client.dispose();
    harness.fakeSocket.trigger(STATE_FRAME, { revision: 4 });

    expect(harness.frames).toEqual([]);
  });

  it("reports no statuses after dispose", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const reportedCount = harness.statuses.length;

    harness.client.dispose();
    harness.fakeSocket.trigger("connect_error", new Error("late"));
    harness.fakeSocket.serverDrop("io server disconnect");
    harness.fakeSocket.serverConnect();
    await advance(5 * MINUTE_MS);

    expect(harness.statuses).toHaveLength(reportedCount);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it("clears every timer, stops the clock and disconnects on dispose", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    expect(vi.getTimerCount()).toBe(1);

    harness.client.dispose();

    expect(vi.getTimerCount()).toBe(0);
    expect(harness.fakeClock.stop).toHaveBeenCalled();
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
  });

  it("clears a pending reconnect and a hold on dispose", async () => {
    const reconnecting = setup();
    await connectAndAttach(reconnecting);
    reconnecting.fakeSocket.serverDrop("io server disconnect");
    const holding = setup();
    await connectAndAttach(holding);
    holding.fakeSocket.trigger(HOLD_FRAME, {});
    expect(vi.getTimerCount()).toBe(3);

    reconnecting.client.dispose();
    holding.client.dispose();

    expect(vi.getTimerCount()).toBe(0);
    await advance(5 * MINUTE_MS);
    expect(reconnecting.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it("does nothing on a connect after dispose", async () => {
    const harness = setup();
    harness.client.dispose();

    harness.client.connect();
    await flushPromises();

    expect(harness.loadIo).not.toHaveBeenCalled();
    expect(harness.statuses).toEqual([]);
  });

  it("opens no socket when the load resolves after dispose", async () => {
    const harness = setup();
    harness.client.connect();
    harness.client.dispose();
    await flushPromises();

    expect(harness.ioFactory).not.toHaveBeenCalled();
    expect(harness.statuses).toEqual([{ status: "connecting" }]);
  });
});

describe("authenticated socket endings", () => {
  it("disconnects and stops the reauth on a closing frame, with no status", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const reportedCount = harness.statuses.length;

    harness.fakeSocket.trigger(END_FRAME, { reason: "finished" });

    expect(harness.frames).toEqual([
      { frameName: END_FRAME, payload: { reason: "finished" } },
    ]);
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    await advance(30 * MINUTE_MS);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(harness.statuses).toHaveLength(reportedCount);
  });

  it("keeps a held socket and its reauth until the hold passes", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const reportedCount = harness.statuses.length;

    harness.fakeSocket.trigger(HOLD_FRAME, {});
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(2);
    await advance(FIRST_REAUTH_MS);
    expect(ackCallsNamed(harness.fakeSocket, REAUTH_FRAME)).toHaveLength(1);
    await advance(HOLD_MS - FIRST_REAUTH_MS - 1);
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    await advance(1);

    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    expect(harness.statuses).toHaveLength(reportedCount);
  });

  it("closes a held socket on a release frame", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    harness.fakeSocket.trigger(HOLD_FRAME, {});

    harness.fakeSocket.trigger(RELEASE_FRAME, { nextRoom: "room-2" });

    expect(harness.frames.at(-1)).toEqual({
      frameName: RELEASE_FRAME,
      payload: { nextRoom: "room-2" },
    });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("ignores a release frame before an ending", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger(RELEASE_FRAME, {});

    expect(harness.frames).toHaveLength(1);
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(1);
  });

  it("keeps a held socket down after the server drops it", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const reportedCount = harness.statuses.length;
    harness.fakeSocket.trigger(HOLD_FRAME, {});

    harness.fakeSocket.serverDrop("io server disconnect");
    await advance(5 * MINUTE_MS);

    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
    expect(harness.statuses).toHaveLength(reportedCount);
  });

  it("still answers requests on a held socket with the connected gate", async () => {
    const harness = setup({ profile: { sendGate: "connected" } });
    await connectAndAttach(harness);
    harness.fakeSocket.trigger(HOLD_FRAME, {});

    expect(await harness.client.request(REQUEST_FRAME, {})).toEqual({
      kind: "acked",
      ack: { ok: true, echo: REQUEST_FRAME },
    });
  });
});

describe("authenticated socket wake resync", () => {
  function wakeHarness() {
    return setup({ profile: { wake: wakeCheck() } });
  }

  function pingCallsOf(harness: Harness) {
    return ackCallsNamed(harness.fakeSocket, PING_FRAME);
  }

  it("adds its wake listeners on connect and removes the same ones on dispose", async () => {
    const documentAddSpy = vi.spyOn(document, "addEventListener");
    const documentRemoveSpy = vi.spyOn(document, "removeEventListener");
    const windowAddSpy = vi.spyOn(window, "addEventListener");
    const windowRemoveSpy = vi.spyOn(window, "removeEventListener");
    spyRestorers.push(() => {
      documentAddSpy.mockRestore();
      documentRemoveSpy.mockRestore();
      windowAddSpy.mockRestore();
      windowRemoveSpy.mockRestore();
    });
    const harness = wakeHarness();
    expect(documentAddSpy).not.toHaveBeenCalledWith(
      "visibilitychange",
      expect.any(Function),
    );

    await connectAndAttach(harness);
    const visibilityHandler = documentAddSpy.mock.calls.find(
      ([eventName]) => eventName === "visibilitychange",
    )?.[1];
    const onlineHandler = windowAddSpy.mock.calls.find(
      ([eventName]) => eventName === "online",
    )?.[1];
    expect(visibilityHandler).toBeTypeOf("function");
    expect(onlineHandler).toBeTypeOf("function");
    harness.client.dispose();

    expect(documentRemoveSpy).toHaveBeenCalledWith(
      "visibilitychange",
      visibilityHandler,
    );
    expect(windowRemoveSpy).toHaveBeenCalledWith("online", onlineHandler);
  });

  it("adds no wake listeners without a wake check", async () => {
    const windowAddSpy = vi.spyOn(window, "addEventListener");
    spyRestorers.push(() => windowAddSpy.mockRestore());
    const harness = setup();

    await connectAndAttach(harness);

    expect(windowAddSpy).not.toHaveBeenCalledWith(
      "online",
      expect.any(Function),
    );
  });

  it("pings an attached socket when the page turns visible and stays when in step", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    setPageVisibility("visible");

    document.dispatchEvent(new Event("visibilitychange"));
    await flushPromises();

    expect(pingCallsOf(harness)).toEqual([
      { frameName: PING_FRAME, payload: {}, timeoutMs: WAKE_TIMEOUT_MS },
    ]);
    expect(harness.fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it("sends no ping while the page is hidden", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    setPageVisibility("hidden");

    document.dispatchEvent(new Event("visibilitychange"));
    await flushPromises();

    expect(pingCallsOf(harness)).toHaveLength(0);
  });

  it("reconnects when the ping says the client is out of step", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    harness.fakeSocket.ackResponses.set(PING_FRAME, () =>
      Promise.resolve({ ok: true, isInStep: false }),
    );

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
    expect(loggerMock.logWarn).toHaveBeenCalledWith("wakeReconnects");
  });

  it("reconnects when the ping times out", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    harness.fakeSocket.ackResponses.set(PING_FRAME, rejectAsTimedOut);

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("connects at once when it wakes down with no reconnect pending", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    harness.fakeSocket.serverDrop("transport close");

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(pingCallsOf(harness)).toHaveLength(0);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("waits for a pending reconnect when it wakes down", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    harness.fakeSocket.serverDrop("io server disconnect");

    window.dispatchEvent(new Event("online"));
    await flushPromises();
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();

    await advance(RECONNECT_BASE_DELAY_MS);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });

  it("sends no ping before the attach ack", async () => {
    const harness = wakeHarness();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, neverAck);
    await connectAndAttach(harness);

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(pingCallsOf(harness)).toHaveLength(0);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it("sends no ping after a refusal", async () => {
    const harness = wakeHarness();
    await connectAndAttach(harness);
    harness.fakeSocket.trigger("exception", { code: "FATAL" });

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(pingCallsOf(harness)).toHaveLength(0);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  it.each([END_FRAME, HOLD_FRAME])(
    "sends no ping after the ending frame %s",
    async (endingFrame) => {
      const harness = wakeHarness();
      await connectAndAttach(harness);
      harness.fakeSocket.trigger(endingFrame, {});

      window.dispatchEvent(new Event("online"));
      await flushPromises();

      expect(pingCallsOf(harness)).toHaveLength(0);
      expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    },
  );
});

describe("authenticated socket clock port order", () => {
  it("creates one clock whose host reads the client clock and disposal", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const host = clockHostOf(harness);

    expect(harness.fakeClock.createClock).toHaveBeenCalledTimes(1);
    expect(host.now()).toBe(START_TIME.getTime());
    expect(host.isDisposed()).toBe(false);
    harness.client.dispose();
    expect(host.isDisposed()).toBe(true);
  });

  it("registers once per socket before the connect handler", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    harness.fakeSocket.serverDrop("transport close");
    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(harness.fakeClock.register).toHaveBeenCalledTimes(1);
    expect(harness.timeline.indexOf("register")).toBeLessThan(
      harness.timeline.indexOf("on:connect"),
    );
    const registeredLink = harness.fakeClock.register.mock.calls[0]?.[0];
    expect(harness.fakeClock.onConnect).toHaveBeenLastCalledWith(
      registeredLink,
    );
    expect(harness.fakeClock.onAttached).toHaveBeenLastCalledWith(
      registeredLink,
    );
  });

  it("calls onConnect before the attach goes out and onAttached after its ack", async () => {
    const harness = setup();
    const attachAck = createDeferred<unknown>();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () => attachAck.promise);
    await connectAndAttach(harness);
    expect(harness.fakeClock.onConnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeClock.onAttached).not.toHaveBeenCalled();

    attachAck.resolve(attachAckNow());
    await flushPromises();

    expect(
      timelineOf(harness, [
        "onConnect",
        `ack:${ATTACH_FRAME}`,
        "onAttached",
        "status:attached",
      ]),
    ).toEqual([
      "onConnect",
      `ack:${ATTACH_FRAME}`,
      "onAttached",
      "status:attached",
    ]);
  });

  it("hands the clock a link that is live only while the socket is connected", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const link: RealtimeClockLink | undefined =
      harness.fakeClock.register.mock.calls[0]?.[0];
    expect(link?.isLive()).toBe(true);

    harness.fakeSocket.serverDrop("transport close");

    expect(link?.isLive()).toBe(false);
  });

  it.each<[string, (harness: Harness) => void]>([
    ["a drop", (harness) => harness.fakeSocket.serverDrop("transport close")],
    [
      "a refusal",
      (harness) => harness.fakeSocket.trigger("exception", { code: "FATAL" }),
    ],
    ["an ending", (harness) => harness.fakeSocket.trigger(END_FRAME, {})],
    ["dispose", (harness) => harness.client.dispose()],
  ])("stops the clock on %s", async (_label, endConnection) => {
    const harness = setup();
    await connectAndAttach(harness);
    expect(harness.fakeClock.stop).not.toHaveBeenCalled();

    endConnection(harness);

    expect(harness.fakeClock.stop).toHaveBeenCalled();
  });
});

describe("authenticated socket logging", () => {
  it("logs a line without fields with its message as the only argument", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, rejectAsTimedOut);

    await connectAndAttach(harness);

    expect(loggerMock.logWarn.mock.calls).toEqual([["attachTimedOut"]]);
    expect(loggerMock.logWarn.mock.calls[0]).toHaveLength(1);
  });

  it("logs a line with fields as its message and its fields", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponses.set(ATTACH_FRAME, () =>
      Promise.resolve({ ok: false, code: "RETRY_LATER" }),
    );

    await connectAndAttach(harness);

    expect(loggerMock.logWarn).toHaveBeenCalledWith("attachRefused", {
      code: "RETRY_LATER",
    });
  });

  it("hands each line its event", async () => {
    const gatewayException = vi.fn<RealtimeLogLines["gatewayException"]>(
      () => null,
    );
    const harness = setup({
      profile: { logLines: { ...TEST_LOG_LINES, gatewayException } },
    });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: "SLOW_DOWN" });

    expect(gatewayException).toHaveBeenCalledWith({
      kind: "gatewayException",
      code: "SLOW_DOWN",
    });
  });

  it("logs nothing for a null line", async () => {
    const harness = setup({
      profile: {
        logLines: { ...TEST_LOG_LINES, gatewayException: () => null },
      },
    });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", { code: "SLOW_DOWN" });

    expect(loggerMock.logWarn).not.toHaveBeenCalled();
  });
});
