import type { Socket } from "socket.io-client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RefreshOutcome } from "../../../shared/api/client";
import {
  VJ_CONTRACT_VERSION,
  VJ_SERVER_FRAME_NAMES,
  type VjAttachPayload,
  type VjClockSample,
} from "../../../shared/contracts/vj";
import type {
  AuthenticatedSocketProfile,
  RealtimeClockHost,
  RealtimeClockLink,
  RealtimeExceptionFrame,
  RealtimeMemberCredential,
} from "../../../shared/realtime/authenticatedSocket.types";
import { REALTIME_TIMING } from "../../../shared/realtime/realtimeTiming";
import {
  VJ_CLOCK_SYNC_BURST_COUNT,
  VJ_CLOCK_SYNC_BURST_SPACING_MS,
  VJ_CLOCK_SYNC_INTERVAL_MS,
} from "../vj.constants";
import { createVjAckSamplingClock } from "./vjAckSamplingClock";
import { VjSocketClient } from "./vjSocket";
import { createVjSocketProfile, vjConnectionOf } from "./vjSocketProfile";
import type { VjConnectionRefusal, VjConnectionState } from "./vjTransport";

const apiClientMock = vi.hoisted(() => ({
  mintSocketTicket: vi.fn(),
  refreshSession: vi.fn(),
  readLastRefreshSettlement: vi.fn(),
}));
const loggerMock = vi.hoisted(() => ({
  logWarn: vi.fn(),
  logError: vi.fn(),
  logInfo: vi.fn(),
}));

vi.mock("../../../shared/api/client", () => apiClientMock);
vi.mock("../../../shared/api/config", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../shared/api/config")>()),
  API_BASE_URL: "https://api.example.test",
  apiAvailable: true,
}));
vi.mock("../../../shared/observability/logger", () => loggerMock);

const START_TIME = new Date("2026-11-05T21:00:00.000Z");
const MINUTE_MS = 60_000;
const REMOTE_ATTACH: VjAttachPayload = {
  role: "remote",
  contractVersion: VJ_CONTRACT_VERSION,
};
const RECONNECTING: VjConnectionState = {
  status: "reconnecting",
  refusal: null,
  attach: null,
};

/** Label, latest outcome, outcome since the refresh started, logged code. */
type RefreshLogRow = [
  string,
  RefreshOutcome | null,
  RefreshOutcome | null,
  string | null,
];

function profileOf(): AuthenticatedSocketProfile<VjConnectionRefusal> {
  return createVjSocketProfile({ buildAttachPayload: () => REMOTE_ATTACH });
}

function memberCredentialOf(
  profile: AuthenticatedSocketProfile<VjConnectionRefusal>,
): RealtimeMemberCredential<VjConnectionRefusal> {
  const credential = profile.credential;
  if (credential.kind !== "memberSession") {
    throw new Error("the VJ profile must carry a member session credential");
  }
  return credential;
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
});

afterEach(() => {
  vi.useRealTimers();
});

describe("VJ profile shape", () => {
  it("names the /vj namespace and the vj:attach frame", () => {
    const profile = profileOf();
    expect(profile.namespace).toBe("/vj");
    expect(profile.attachFrameName).toBe("vj:attach");
  });

  it("forwards every VJ server frame except exception, in contract order", () => {
    expect(profileOf().serverFrameNames).toEqual(
      VJ_SERVER_FRAME_NAMES.filter((frameName) => frameName !== "exception"),
    );
  });

  it("uses the given attach payload builder as it is", () => {
    const buildAttachPayload = (): VjAttachPayload => REMOTE_ATTACH;
    const profile = createVjSocketProfile({ buildAttachPayload });
    expect(profile.buildAttachPayload).toBe(buildAttachPayload);
  });

  it("sends only once attached, runs no wake check and ends on no frame", () => {
    const profile = profileOf();
    expect(profile.sendGate).toBe("attached");
    expect(profile.wake).toBeNull();
    for (const frameName of VJ_SERVER_FRAME_NAMES) {
      expect(profile.endingOf(frameName, {})).toBeNull();
    }
    expect(profile.endingOf("stage:state", null)).toBeNull();
  });

  it("refuses a failed load with server_error and a rejected session with unauthorized", () => {
    expect(profileOf().refusals).toEqual({
      loadFailed: "server_error",
      sessionRejected: "unauthorized",
    });
  });
});

describe("VJ attach verdicts", () => {
  it.each(["vj_rate_limited", "vj_server_error"])(
    "drops and reconnects on %s",
    (code) => {
      expect(profileOf().attachVerdictOf(code)).toEqual({ kind: "reconnect" });
    },
  );

  it.each<[string, VjConnectionRefusal]>([
    ["vj_not_admin", "not_admin"],
    ["vj_client_outdated", "client_outdated"],
    ["vj_stopped", "server_error"],
    ["UNAUTHORIZED", "server_error"],
    ["vj_code_from_the_future", "server_error"],
  ])("refuses %s with %s", (code, refusal) => {
    expect(profileOf().attachVerdictOf(code)).toEqual({
      kind: "refuse",
      refusal,
    });
  });
});

describe("VJ exception refusals", () => {
  it.each<[string, RealtimeExceptionFrame, VjConnectionRefusal | null]>([
    ["FORBIDDEN", { code: "FORBIDDEN" }, "not_admin"],
    [
      "FORBIDDEN with vj_not_admin",
      { code: "FORBIDDEN", domainCode: "vj_not_admin" },
      "not_admin",
    ],
    ["SESSION_REVOKED", { code: "SESSION_REVOKED" }, "session_revoked"],
    ["PLATFORM_LOCKED", { code: "PLATFORM_LOCKED" }, "platform_locked"],
    [
      "BAD_REQUEST with vj_screen_replaced",
      { code: "BAD_REQUEST", domainCode: "vj_screen_replaced" },
      "screen_replaced",
    ],
    [
      "BAD_REQUEST with vj_stopped",
      { code: "BAD_REQUEST", domainCode: "vj_stopped" },
      "stopped",
    ],
    ["BAD_REQUEST alone", { code: "BAD_REQUEST" }, null],
    ["UNAUTHORIZED", { code: "UNAUTHORIZED" }, null],
    ["TOKEN_EXPIRED", { code: "TOKEN_EXPIRED" }, null],
    ["an unknown code", { code: "SOMETHING_NEW" }, null],
    [
      "an unknown code with vj_stopped",
      { code: "SOMETHING_NEW", domainCode: "vj_stopped" },
      null,
    ],
  ])("%s ends with %s", (_label, frame, refusal) => {
    expect(profileOf().exceptionRefusalOf(frame)).toBe(refusal);
  });
});

describe("VJ member credential", () => {
  it("is a member session that never stops the reauth on a fixed expiry", () => {
    const credential = memberCredentialOf(profileOf());
    expect(credential.kind).toBe("memberSession");
    expect(credential.shouldStopWhenExpiryCannotMove).toBe(false);
  });

  it.each([null, "UNAUTHORIZED", "TOKEN_EXPIRED", "RATE_LIMITED", "BOGUS"])(
    "refreshes after every server drop (code %s)",
    (transportCode) => {
      const credential = memberCredentialOf(profileOf());
      expect(credential.shouldRefreshAfterServerDrop(transportCode)).toBe(true);
    },
  );

  it.each<[string, VjConnectionRefusal | null]>([
    ["FORBIDDEN", "not_admin"],
    ["RATE_LIMITED", null],
    ["UNAUTHORIZED", null],
    ["SERVER_ERROR", null],
  ])("answers a %s reauth refusal with %s", (code, refusal) => {
    const credential = memberCredentialOf(profileOf());
    expect(credential.reauthRefusalOf(code)).toBe(refusal);
  });
});

describe("VJ log lines", () => {
  const logLines = profileOf().logLines;

  it("logs the lifecycle failures word for word", () => {
    expect(logLines.loadFailed({ kind: "loadFailed" })).toStrictEqual({
      message: "vj: socket client failed to load",
    });
    expect(logLines.attachTimedOut({ kind: "attachTimedOut" })).toStrictEqual({
      message: "vj: attach ack timed out",
      fields: { frame: "vj:attach" },
    });
    expect(
      logLines.attachRefused({ kind: "attachRefused", code: "vj_not_admin" }),
    ).toStrictEqual({
      message: "vj: attach refused",
      fields: { code: "vj_not_admin" },
    });
    expect(
      logLines.ticketMintFailed({ kind: "ticketMintFailed" }),
    ).toStrictEqual({ message: "vj: socket ticket mint failed" });
  });

  it("logs the reauth and gateway lines word for word", () => {
    expect(logLines.reauthTimedOut({ kind: "reauthTimedOut" })).toStrictEqual({
      message: "vj: session reauth ack timed out",
      fields: { frame: "session:reauth" },
    });
    expect(
      logLines.reauthRefused({ kind: "reauthRefused", code: "RATE_LIMITED" }),
    ).toStrictEqual({
      message: "vj: session reauth refused",
      fields: { code: "RATE_LIMITED" },
    });
    expect(
      logLines.gatewayException({
        kind: "gatewayException",
        code: "FORBIDDEN",
      }),
    ).toStrictEqual({
      message: "vj: gateway exception",
      fields: { code: "FORBIDDEN" },
    });
  });

  it("logs nothing for a wake reconnect", () => {
    expect(logLines.wakeReconnects({ kind: "wakeReconnects" })).toBeNull();
  });

  const REJECTED_503: RefreshOutcome = { kind: "rejected", status: 503 };
  const NETWORK_FAILED: RefreshOutcome = { kind: "networkFailed" };
  const LOCK_TIMED_OUT: RefreshOutcome = { kind: "lockTimedOut" };

  it.each<RefreshLogRow>([
    ["a latest rejection", REJECTED_503, null, "rejected"],
    ["a latest network fault", NETWORK_FAILED, NETWORK_FAILED, "networkFailed"],
    ["no settlement at all", null, null, null],
    ["an old settlement only", LOCK_TIMED_OUT, null, "lockTimedOut"],
  ])(
    "logs a failed refresh with the latest outcome kind (%s)",
    (_label, latestOutcome, outcomeSince, code) => {
      expect(
        logLines.refreshFailed({
          kind: "refreshFailed",
          latestOutcome,
          outcomeSince,
          isSessionRejected: false,
        }),
      ).toStrictEqual({
        message: "vj: session refresh failed",
        fields: { code },
      });
    },
  );

  it("still logs a failed refresh that rejected the session", () => {
    expect(
      logLines.refreshFailed({
        kind: "refreshFailed",
        latestOutcome: { kind: "rejected", status: 401 },
        outcomeSince: { kind: "rejected", status: 401 },
        isSessionRejected: true,
      }),
    ).toStrictEqual({
      message: "vj: session refresh failed",
      fields: { code: "rejected" },
    });
  });
});

describe("vjConnectionOf", () => {
  it("maps connecting and reconnecting with no refusal and no attach", () => {
    expect(vjConnectionOf({ status: "connecting" })).toEqual({
      status: "connecting",
      refusal: null,
      attach: null,
    });
    expect(
      vjConnectionOf({
        status: "reconnecting",
        retry: { kind: "drop", transportCode: "UNAUTHORIZED" },
      }),
    ).toEqual(RECONNECTING);
  });

  it("strips ok and serverNow from the attach ack and keeps every other field", () => {
    const connectionExpiresAt = START_TIME.getTime() + 15 * MINUTE_MS;
    const connection = vjConnectionOf({
      status: "attached",
      attachAck: {
        ok: true,
        serverNow: START_TIME.getTime() + 1_500,
        role: "screen",
        connectionExpiresAt,
        stageEpoch: "epoch-1",
        isRestored: true,
        isLead: false,
        screenNumber: 2,
        fieldFromTheFuture: "kept",
      },
    });
    expect(connection).toStrictEqual({
      status: "attached",
      refusal: null,
      attach: {
        role: "screen",
        connectionExpiresAt,
        stageEpoch: "epoch-1",
        isRestored: true,
        isLead: false,
        screenNumber: 2,
        fieldFromTheFuture: "kept",
      },
    });
  });

  it("maps a refusal with its code and no attach", () => {
    expect(vjConnectionOf({ status: "refused", refusal: "stopped" })).toEqual({
      status: "refused",
      refusal: "stopped",
      attach: null,
    });
  });
});

function createFakeClockHost() {
  const state = { isDisposed: false };
  const spies = {
    now: vi.fn<RealtimeClockHost["now"]>(() => Date.now()),
    isDisposed: vi.fn<RealtimeClockHost["isDisposed"]>(() => state.isDisposed),
    onOffsetChanged: vi.fn<RealtimeClockHost["onOffsetChanged"]>(),
  };
  const host: RealtimeClockHost = spies;
  return { state, spies, host };
}

function createFakeClockLink() {
  const state = { isLive: true };
  const spies = {
    isLive: vi.fn<RealtimeClockLink["isLive"]>(() => state.isLive),
    emit: vi.fn<RealtimeClockLink["emit"]>(),
    emitAcked: vi.fn<RealtimeClockLink["emitAcked"]>(
      () => new Promise<never>(() => undefined),
    ),
    onFrame: vi.fn<RealtimeClockLink["onFrame"]>(),
    onServerRequest: vi.fn<RealtimeClockLink["onServerRequest"]>(),
  };
  // A mock of the generic emitAcked keeps no type parameter: cast it once here.
  const link: RealtimeClockLink = {
    ...spies,
    emitAcked: spies.emitAcked as unknown as RealtimeClockLink["emitAcked"],
  };
  return { state, spies, link };
}

function createVjClockHarness() {
  const fakeHost = createFakeClockHost();
  const fakeLink = createFakeClockLink();
  const localNow = vi.fn<() => number>(() => Date.now() + 7);
  const onClockSample = vi.fn<(sample: VjClockSample) => void>();
  const clock = createVjAckSamplingClock({ localNow, onClockSample })(
    fakeHost.host,
  );
  return { fakeHost, fakeLink, localNow, onClockSample, clock };
}

describe("VJ ack sampling clock schedule", () => {
  it("starts the clock:sync burst on connect, then syncs on the interval", async () => {
    const { fakeLink, clock } = createVjClockHarness();
    clock.onConnect(fakeLink.link);

    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(1);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledWith(
      "clock:sync",
      {},
      REALTIME_TIMING.ackTimeoutMs,
    );
    await vi.advanceTimersByTimeAsync(VJ_CLOCK_SYNC_BURST_SPACING_MS - 1);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(
      (VJ_CLOCK_SYNC_BURST_COUNT - 2) * VJ_CLOCK_SYNC_BURST_SPACING_MS,
    );
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(
      VJ_CLOCK_SYNC_BURST_COUNT,
    );
    await vi.advanceTimersByTimeAsync(VJ_CLOCK_SYNC_INTERVAL_MS - 1);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(
      VJ_CLOCK_SYNC_BURST_COUNT,
    );
    await vi.advanceTimersByTimeAsync(1);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(
      VJ_CLOCK_SYNC_BURST_COUNT + 1,
    );
    for (const call of fakeLink.spies.emitAcked.mock.calls) {
      expect(call).toEqual(["clock:sync", {}, REALTIME_TIMING.ackTimeoutMs]);
    }
  });

  it("registers nothing and does nothing on attach", () => {
    const { fakeLink, clock } = createVjClockHarness();
    clock.register(fakeLink.link);
    clock.onAttached(fakeLink.link);
    expect(fakeLink.spies.onFrame).not.toHaveBeenCalled();
    expect(fakeLink.spies.onServerRequest).not.toHaveBeenCalled();
    expect(fakeLink.spies.emit).not.toHaveBeenCalled();
    expect(fakeLink.spies.emitAcked).not.toHaveBeenCalled();
  });

  it("sends no clock:sync while the link is not live, and the next send retries", async () => {
    const { fakeLink, clock } = createVjClockHarness();
    fakeLink.state.isLive = false;
    clock.onConnect(fakeLink.link);
    await vi.advanceTimersByTimeAsync(
      VJ_CLOCK_SYNC_BURST_COUNT * VJ_CLOCK_SYNC_BURST_SPACING_MS,
    );
    expect(fakeLink.spies.emitAcked).not.toHaveBeenCalled();

    fakeLink.state.isLive = true;
    await vi.advanceTimersByTimeAsync(VJ_CLOCK_SYNC_INTERVAL_MS);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(1);
  });

  it("stops the schedule on stop", async () => {
    const { fakeLink, clock } = createVjClockHarness();
    clock.onConnect(fakeLink.link);
    clock.stop();

    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(2 * VJ_CLOCK_SYNC_INTERVAL_MS);
    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(1);
  });

  it("swallows a rejected clock:sync and keeps the schedule", async () => {
    const { fakeLink, clock } = createVjClockHarness();
    fakeLink.spies.emitAcked.mockImplementation(() =>
      Promise.reject(new Error("clock:sync ack timed out")),
    );
    clock.onConnect(fakeLink.link);
    await vi.advanceTimersByTimeAsync(VJ_CLOCK_SYNC_BURST_SPACING_MS);

    expect(fakeLink.spies.emitAcked).toHaveBeenCalledTimes(2);
  });

  it("reads the server clock as the client clock", () => {
    const { clock } = createVjClockHarness();
    expect(clock.serverNowAt(123_456)).toBe(123_456);
  });
});

describe("VJ ack sampling clock timing", () => {
  it("reads the send time from the local clock", () => {
    const { clock, localNow } = createVjClockHarness();
    expect(clock.ackTiming?.readSentAt()).toBe(START_TIME.getTime() + 7);
    expect(localNow).toHaveBeenCalledTimes(1);
  });

  it("reports a sample for an ack that carries serverNow, a failed ack included", () => {
    const { clock, onClockSample } = createVjClockHarness();
    const sentAt = START_TIME.getTime() - 40;
    clock.ackTiming?.observeAck(sentAt, {
      ok: true,
      serverNow: START_TIME.getTime() + 1_500,
    });
    clock.ackTiming?.observeAck(sentAt, {
      ok: false,
      code: "vj_stale_revision",
      serverNow: START_TIME.getTime() + 1_600,
    });

    expect(onClockSample.mock.calls).toEqual([
      [
        {
          sentAt,
          receivedAt: START_TIME.getTime() + 7,
          serverNow: START_TIME.getTime() + 1_500,
        },
      ],
      [
        {
          sentAt,
          receivedAt: START_TIME.getTime() + 7,
          serverNow: START_TIME.getTime() + 1_600,
        },
      ],
    ]);
  });

  it.each<[string, unknown]>([
    ["no serverNow", { ok: true }],
    ["a string serverNow", { ok: true, serverNow: "soon" }],
    ["an infinite serverNow", { ok: true, serverNow: Infinity }],
    ["no ack object", null],
  ])("reports no sample for an ack with %s", (_label, ack) => {
    const { clock, onClockSample } = createVjClockHarness();
    clock.ackTiming?.observeAck(START_TIME.getTime(), ack);
    expect(onClockSample).not.toHaveBeenCalled();
  });

  it("reports no sample once the host is disposed", () => {
    const { fakeHost, clock, onClockSample } = createVjClockHarness();
    fakeHost.state.isDisposed = true;
    clock.ackTiming?.observeAck(START_TIME.getTime(), {
      ok: true,
      serverNow: START_TIME.getTime() + 1_500,
    });
    expect(onClockSample).not.toHaveBeenCalled();
  });
});

function attachAckOf(): Record<string, unknown> {
  return {
    ok: true,
    serverNow: Date.now() + 1_500,
    role: "remote",
    connectionExpiresAt: Date.now() + 15 * MINUTE_MS,
    stageEpoch: "epoch-1",
    isRestored: false,
    isLead: null,
    screenNumber: null,
  };
}

function createFakeSocket() {
  const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  const fakeSocket = {
    connected: false,
    on: vi.fn((name: string, handler: (...args: unknown[]) => void) => {
      handlers.set(name, [...(handlers.get(name) ?? []), handler]);
    }),
    emit: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn(() => {
      if (!fakeSocket.connected) return;
      fakeSocket.connected = false;
      fakeSocket.trigger("disconnect", "io client disconnect");
    }),
    timeout: vi.fn((_timeoutMs: number) => ({
      emitWithAck: (name: string) =>
        Promise.resolve(
          name === "vj:attach"
            ? attachAckOf()
            : { ok: true, serverNow: Date.now() + 1_500 },
        ),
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

async function flushPromises(): Promise<void> {
  for (let tick = 0; tick < 20; tick += 1) await Promise.resolve();
}

/** An attached remote whose server just dropped it: the refresh runs after the first backoff. */
async function attachThenServerDrop() {
  const fakeSocket = createFakeSocket();
  const connections: VjConnectionState[] = [];
  const client = new VjSocketClient({
    role: "remote",
    buildAttachPayload: () => REMOTE_ATTACH,
    onFrame: () => undefined,
    onConnection: (connection) => connections.push(connection),
    loadIo: () => Promise.resolve(() => fakeSocket as unknown as Socket),
  });
  client.connect();
  await flushPromises();
  fakeSocket.serverConnect();
  await flushPromises();
  expect(connections.at(-1)?.status).toBe("attached");
  fakeSocket.serverDrop("io server disconnect");
  await vi.advanceTimersByTimeAsync(REALTIME_TIMING.reconnectBaseDelayMs);
  await flushPromises();
  return { fakeSocket, connections, client };
}

/** The next refresh fails, and `outcome` settles while it runs. */
function failNextRefreshWith(outcome: RefreshOutcome) {
  apiClientMock.refreshSession.mockImplementationOnce(() => {
    apiClientMock.readLastRefreshSettlement.mockReturnValue({
      outcome,
      settledAt: Date.now(),
    });
    return Promise.resolve(false);
  });
}

async function expectRetryAfterDoubledBackoff(
  harness: Awaited<ReturnType<typeof attachThenServerDrop>>,
) {
  expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
  expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  expect(harness.connections.at(-1)).toEqual(RECONNECTING);

  await vi.advanceTimersByTimeAsync(
    2 * REALTIME_TIMING.reconnectBaseDelayMs - 1,
  );
  expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  await flushPromises();

  expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
  expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  expect(
    harness.connections.some((connection) => connection.status === "refused"),
  ).toBe(false);
}

describe("VJ refresh outcomes (shared policy)", () => {
  it("refuses unauthorized when a 401 rejection settles during the refresh", async () => {
    failNextRefreshWith({ kind: "rejected", status: 401 });
    const harness = await attachThenServerDrop();

    expect(harness.connections.at(-1)).toEqual({
      status: "refused",
      refusal: "unauthorized",
      attach: null,
    });
    expect(loggerMock.logWarn).toHaveBeenCalledWith(
      "vj: session refresh failed",
      { code: "rejected" },
    );
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });

  // F15: only a 401 from /auth/refresh says the session is gone. A CSRF 403,
  // a 5xx or a 429 says nothing about the session, so the remote reconnects.
  it.each([403, 503, 500, 429])(
    "keeps reconnecting and retries after the doubled backoff when a %s rejection settles during the refresh",
    async (status) => {
      failNextRefreshWith({ kind: "rejected", status });
      const harness = await attachThenServerDrop();

      expect(loggerMock.logWarn).toHaveBeenCalledWith(
        "vj: session refresh failed",
        { code: "rejected" },
      );
      await expectRetryAfterDoubledBackoff(harness);
    },
  );

  const SILENT_OUTCOMES: RefreshOutcome[] = [
    { kind: "networkFailed" },
    { kind: "lockTimedOut" },
  ];

  it.each(SILENT_OUTCOMES)(
    "retries after the doubled backoff on $kind",
    async (outcome) => {
      failNextRefreshWith(outcome);
      const harness = await attachThenServerDrop();
      await expectRetryAfterDoubledBackoff(harness);
    },
  );

  it("retries after the doubled backoff when a false refresh settles nothing", async () => {
    apiClientMock.refreshSession.mockResolvedValueOnce(false);
    const harness = await attachThenServerDrop();

    expect(loggerMock.logWarn).toHaveBeenCalledWith(
      "vj: session refresh failed",
      { code: null },
    );
    await expectRetryAfterDoubledBackoff(harness);
  });

  it("retries after the doubled backoff when the 401 settled before the refresh started", async () => {
    apiClientMock.readLastRefreshSettlement.mockReturnValue({
      outcome: { kind: "rejected", status: 401 },
      settledAt: START_TIME.getTime() - 1,
    });
    apiClientMock.refreshSession.mockResolvedValueOnce(false);
    const harness = await attachThenServerDrop();

    await expectRetryAfterDoubledBackoff(harness);
  });
});
