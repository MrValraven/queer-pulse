import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from "vitest";
import type { RefreshOutcome } from "../../../shared/api/client";
import {
  QUIZSHOW_LIMITS,
  type QuizshowAttachRole,
  type QuizshowReauthAck,
} from "../../../shared/contracts/quizshow";
import type {
  AuthenticatedSocketProfile,
  RealtimeClockHost,
  RealtimeClockLink,
  RealtimeMemberCredential,
  RealtimeRetryContext,
  RealtimeWakeCheck,
} from "../../../shared/realtime/authenticatedSocket.types";
import {
  QUIZSHOW_CLOCK_PING_COUNT,
  QUIZSHOW_CLOCK_PING_GAP_MS,
  QUIZSHOW_CLOCK_RESYNC_MS,
  QUIZSHOW_CLOCK_SAMPLES_KEPT,
} from "../quizshow.constants";
import type { QuizshowRetryCause } from "./quizshowClientStore";
import {
  QUIZSHOW_SERVER_FRAME_NAMES,
  type QuizshowAckFor,
  type QuizshowPingAck,
} from "./quizshowFrames";
import { createQuizshowPingClock } from "./quizshowPingClock";
import {
  createQuizshowSocketProfile,
  quizshowStatusActionOf,
  type QuizshowRefusalCode,
} from "./quizshowSocketProfile";

const START_TIME = new Date("2026-10-19T20:00:00.000Z");
const SESSION_ID = "8d3c1b2a-5e4f-4a60-9b71-a2b3c4d5e6f7";
const DEVICE_TICKET = "device-ticket-1";
const HELPER_TICKET = "helper-ticket-1";

type QuizshowProfile = AuthenticatedSocketProfile<QuizshowRefusalCode>;

function profileFor(
  role: QuizshowAttachRole,
  deviceTicket: string | null,
  currentPhaseId?: () => string | null,
): QuizshowProfile {
  return createQuizshowSocketProfile({
    sessionId: SESSION_ID,
    role,
    deviceTicket,
    ...(currentPhaseId !== undefined ? { currentPhaseId } : {}),
  });
}

const memberProfile = (): QuizshowProfile => profileFor("player", null);
const pairedTvProfile = (): QuizshowProfile =>
  profileFor("screen", DEVICE_TICKET);
const helperProfile = (): QuizshowProfile => profileFor("host", HELPER_TICKET);

function memberCredentialOf(
  profile: QuizshowProfile,
): RealtimeMemberCredential<QuizshowRefusalCode> {
  const credential = profile.credential;
  if (credential.kind !== "memberSession") {
    throw new Error("this profile must carry a member session credential");
  }
  return credential;
}

function wakeOf(profile: QuizshowProfile): RealtimeWakeCheck {
  if (profile.wake === null) {
    throw new Error("the quizshow profile must carry a wake check");
  }
  return profile.wake;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(START_TIME);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("Pulse Live profile shape", () => {
  it("names the /quizshow namespace, the attach frame and every server frame", () => {
    const profile = memberProfile();
    expect(profile.namespace).toBe("/quizshow");
    expect(profile.attachFrameName).toBe("quizshow:attach");
    expect(profile.serverFrameNames).toBe(QUIZSHOW_SERVER_FRAME_NAMES);
  });

  it("sends once connected and refuses a failed load and a rejected session", () => {
    const profile = memberProfile();
    expect(profile.sendGate).toBe("connected");
    expect(profile.refusals).toEqual({
      loadFailed: "SERVER_ERROR",
      sessionRejected: "UNAUTHORIZED",
    });
  });

  it.each(["quizshow_session_not_found", "RATE_LIMITED", "SERVER_ERROR"])(
    "refuses every failed attach with its code (%s)",
    (code) => {
      expect(memberProfile().attachVerdictOf(code)).toEqual({
        kind: "refuse",
        refusal: code,
      });
    },
  );
});

describe("Pulse Live credentials and attach payloads", () => {
  it("attaches a member with the session and role alone", () => {
    const profile = memberProfile();
    expect(profile.credential.kind).toBe("memberSession");
    expect(profile.buildAttachPayload()).toStrictEqual({
      sessionId: SESSION_ID,
      as: "player",
    });
  });

  it("carries a paired TV's ticket in the handshake and keeps it off the attach", () => {
    const profile = pairedTvProfile();
    expect(profile.credential).toStrictEqual({
      kind: "deviceTicket",
      handshakeAuth: { deviceTicket: DEVICE_TICKET },
    });
    expect(profile.buildAttachPayload()).toStrictEqual({
      sessionId: SESSION_ID,
      as: "screen",
    });
  });

  it("carries a helper's ticket in the attach and keeps the member session", () => {
    const profile = helperProfile();
    expect(profile.credential.kind).toBe("memberSession");
    expect(profile.buildAttachPayload()).toStrictEqual({
      sessionId: SESSION_ID,
      as: "host",
      deviceTicket: HELPER_TICKET,
    });
  });

  it("treats a screen without a ticket and a host without a ticket as members", () => {
    const unpairedScreen = profileFor("screen", null);
    const ticketlessHost = profileFor("host", null);
    expect(unpairedScreen.credential.kind).toBe("memberSession");
    expect(unpairedScreen.buildAttachPayload()).toStrictEqual({
      sessionId: SESSION_ID,
      as: "screen",
    });
    expect(ticketlessHost.buildAttachPayload()).toStrictEqual({
      sessionId: SESSION_ID,
      as: "host",
    });
  });

  it("builds a fresh payload on every call", () => {
    const profile = memberProfile();
    expect(profile.buildAttachPayload()).not.toBe(profile.buildAttachPayload());
  });
});

describe("Pulse Live member credential", () => {
  it.each<[string, () => QuizshowProfile]>([
    ["a member", memberProfile],
    ["a helper", helperProfile],
  ])("refreshes %s only after a lapsed cookie", (_label, createProfile) => {
    const credential = memberCredentialOf(createProfile());
    expect(credential.shouldRefreshAfterServerDrop("UNAUTHORIZED")).toBe(true);
    expect(credential.shouldRefreshAfterServerDrop("TOKEN_EXPIRED")).toBe(true);
    expect(credential.shouldRefreshAfterServerDrop(null)).toBe(false);
    expect(credential.shouldRefreshAfterServerDrop("SERVER_ERROR")).toBe(false);
    expect(credential.shouldRefreshAfterServerDrop("RATE_LIMITED")).toBe(false);
    expect(credential.shouldRefreshAfterServerDrop("FORBIDDEN")).toBe(false);
  });

  it.each(["FORBIDDEN", "RATE_LIMITED", "UNAUTHORIZED", "SERVER_ERROR"])(
    "waits for the server's drop after a %s reauth refusal",
    (code) => {
      const credential = memberCredentialOf(memberProfile());
      expect(credential.reauthRefusalOf(code)).toBeNull();
    },
  );

  it("stops the reauth once the expiry cannot move", () => {
    expect(
      memberCredentialOf(helperProfile()).shouldStopWhenExpiryCannotMove,
    ).toBe(true);
    expect(
      memberCredentialOf(memberProfile()).shouldStopWhenExpiryCannotMove,
    ).toBe(true);
  });
});

describe("Pulse Live exception refusals", () => {
  it.each(["SESSION_REVOKED", "FORBIDDEN", "NOT_FOUND", "PLATFORM_LOCKED"])(
    "refuses a member with %s",
    (code) => {
      expect(memberProfile().exceptionRefusalOf({ code })).toBe(code);
      expect(pairedTvProfile().exceptionRefusalOf({ code })).toBe(code);
    },
  );

  it.each([
    "BAD_REQUEST",
    "UNAUTHORIZED",
    "TOKEN_EXPIRED",
    "RATE_LIMITED",
    "SOMETHING_NEW",
  ])("waits for the drop on %s for a member and a helper", (code) => {
    expect(memberProfile().exceptionRefusalOf({ code })).toBeNull();
    expect(helperProfile().exceptionRefusalOf({ code })).toBeNull();
  });

  it.each(["TOKEN_EXPIRED", "UNAUTHORIZED"])(
    "refuses a paired TV with quizshow_device_ticket_expired on %s",
    (code) => {
      expect(pairedTvProfile().exceptionRefusalOf({ code })).toBe(
        "quizshow_device_ticket_expired",
      );
    },
  );

  it("waits for the drop on BAD_REQUEST for a paired TV", () => {
    expect(
      pairedTvProfile().exceptionRefusalOf({ code: "BAD_REQUEST" }),
    ).toBeNull();
  });
});

describe("Pulse Live endings", () => {
  const FINISHED = { status: "finished" };
  const ABANDONED = { status: "abandoned" };

  it("holds a finished member or helper socket open for the rematch window", () => {
    const holdOpen = {
      kind: "holdOpen",
      holdMs: QUIZSHOW_LIMITS.rematchWindowMs,
    };
    expect(memberProfile().endingOf("session:end", FINISHED)).toEqual(holdOpen);
    expect(helperProfile().endingOf("session:end", FINISHED)).toEqual(holdOpen);
  });

  it("closes a finished paired TV, an abandoned session and an end with no status", () => {
    expect(pairedTvProfile().endingOf("session:end", FINISHED)).toEqual({
      kind: "close",
    });
    expect(memberProfile().endingOf("session:end", ABANDONED)).toEqual({
      kind: "close",
    });
    expect(memberProfile().endingOf("session:end", null)).toEqual({
      kind: "close",
    });
  });

  const CLOSING_FRAME_NAMES = ["player:removed", "device:unpaired"];

  it.each(CLOSING_FRAME_NAMES)("closes on %s", (frameName) => {
    const close = { kind: "close" };
    expect(memberProfile().endingOf(frameName, {})).toEqual(close);
    expect(pairedTvProfile().endingOf(frameName, {})).toEqual(close);
  });

  it("releases the hold on session:rematch", () => {
    expect(memberProfile().endingOf("session:rematch", {})).toEqual({
      kind: "releaseHold",
    });
  });

  it.each(["session:state", "phase:change", "scores", "time:pong"])(
    "ends nothing on %s",
    (frameName) => {
      expect(memberProfile().endingOf(frameName, FINISHED)).toBeNull();
    },
  );
});

describe("Pulse Live wake check", () => {
  it("pings with session:ping within the session ping timeout", () => {
    const wake = wakeOf(memberProfile());
    expect(wake.pingFrameName).toBe("session:ping");
    expect(wake.timeoutMs).toBe(QUIZSHOW_LIMITS.sessionPingTimeoutMs);
  });

  it("is in step when the ack is ok and names the store's phase", () => {
    const wake = wakeOf(profileFor("player", null, () => "phase-2"));
    expect(wake.isInStep({ ok: true, serverNow: 1, phaseId: "phase-2" })).toBe(
      true,
    );
    expect(wake.isInStep({ ok: true, serverNow: 1, phaseId: "phase-1" })).toBe(
      false,
    );
    expect(wake.isInStep({ ok: false, code: "SERVER_ERROR" })).toBe(false);
  });

  it("compares a null store phase with the ack's phase", () => {
    const wake = wakeOf(profileFor("player", null, () => null));
    expect(wake.isInStep({ ok: true, serverNow: 1, phaseId: null })).toBe(true);
    expect(wake.isInStep({ ok: true, serverNow: 1, phaseId: "phase-1" })).toBe(
      false,
    );
  });

  it("is in step on any ok ack when the store gives no phase reader", () => {
    const wake = wakeOf(memberProfile());
    expect(wake.isInStep({ ok: true, serverNow: 1, phaseId: "phase-9" })).toBe(
      true,
    );
    expect(wake.isInStep({ ok: false, code: "NOT_FOUND" })).toBe(false);
  });

  it("types the ping ack as the gateway sends it, with no failure arm", () => {
    expectTypeOf<QuizshowPingAck>().toEqualTypeOf<{
      ok: true;
      serverNow: number;
      phaseId: string | null;
    }>();
    // @ts-expect-error The gateway never acks a failure for session:ping.
    const failureAck: QuizshowPingAck = { ok: false, code: "SERVER_ERROR" };
    expect(failureAck.ok).toBe(false);
  });

  it("types every reauth ack arm with the server clock", () => {
    expectTypeOf<
      QuizshowAckFor<"session:reauth">
    >().toEqualTypeOf<QuizshowReauthAck>();
    expectTypeOf<
      Extract<QuizshowAckFor<"session:reauth">, { ok: true }>
    >().toHaveProperty("serverNow");
    expectTypeOf<
      Extract<QuizshowAckFor<"session:reauth">, { ok: false }>
    >().toHaveProperty("serverNow");
    const transportRefusal: QuizshowAckFor<"session:reauth"> = {
      ok: false,
      code: "RATE_LIMITED",
      serverNow: 1,
    };
    // @ts-expect-error A domain refusal without the server clock is not a reauth ack the gateway sends.
    const unstampedRefusal: QuizshowAckFor<"session:reauth"> = {
      ok: false,
      code: "quizshow_wrong_role",
      message: "This action belongs to another role of the live game.",
    };
    expect(transportRefusal.serverNow).toBe(1);
    expect(unstampedRefusal.ok).toBe(false);
  });

  it("reads the store's phase on every ack", () => {
    let currentPhaseId: string | null = "phase-1";
    const wake = wakeOf(profileFor("player", null, () => currentPhaseId));
    const ack = { ok: true, serverNow: 1, phaseId: "phase-2" };
    expect(wake.isInStep(ack)).toBe(false);
    currentPhaseId = "phase-2";
    expect(wake.isInStep(ack)).toBe(true);
  });
});

describe("Pulse Live log lines", () => {
  const logLines = memberProfile().logLines;

  it("logs the lifecycle failures word for word", () => {
    expect(logLines.loadFailed({ kind: "loadFailed" })).toStrictEqual({
      message: "quizshow: socket client failed to load",
    });
    expect(logLines.attachTimedOut({ kind: "attachTimedOut" })).toStrictEqual({
      message: "quizshow: attach ack timed out",
      fields: { sessionId: SESSION_ID },
    });
    expect(
      logLines.attachRefused({ kind: "attachRefused", code: "FORBIDDEN" }),
    ).toStrictEqual({
      message: "quizshow: attach refused",
      fields: { sessionId: SESSION_ID, code: "FORBIDDEN" },
    });
    expect(
      logLines.ticketMintFailed({ kind: "ticketMintFailed" }),
    ).toStrictEqual({ message: "quizshow: socket ticket mint failed" });
  });

  it("logs the reauth, gateway and wake lines word for word", () => {
    expect(logLines.reauthTimedOut({ kind: "reauthTimedOut" })).toStrictEqual({
      message: "quizshow: session:reauth ack timed out",
    });
    expect(
      logLines.reauthRefused({ kind: "reauthRefused", code: "FORBIDDEN" }),
    ).toStrictEqual({
      message: "quizshow: session:reauth refused",
      fields: { code: "FORBIDDEN" },
    });
    expect(
      logLines.reauthRefused({ kind: "reauthRefused", code: "RATE_LIMITED" }),
    ).toBeNull();
    expect(
      logLines.gatewayException({
        kind: "gatewayException",
        code: "NOT_FOUND",
      }),
    ).toStrictEqual({
      message: "quizshow: gateway exception",
      fields: { code: "NOT_FOUND" },
    });
    expect(logLines.wakeReconnects({ kind: "wakeReconnects" })).toStrictEqual({
      message: "quizshow: wake resync reconnects",
      fields: { sessionId: SESSION_ID },
    });
  });

  it("logs nothing for a refresh that rejected the session", () => {
    expect(
      logLines.refreshFailed({
        kind: "refreshFailed",
        latestOutcome: { kind: "rejected", status: 401 },
        outcomeSince: { kind: "rejected", status: 401 },
        isSessionRejected: true,
      }),
    ).toBeNull();
  });

  const REJECTED_503: RefreshOutcome = { kind: "rejected", status: 503 };
  const NETWORK_FAILED: RefreshOutcome = { kind: "networkFailed" };

  it.each<[string, RefreshOutcome | null, RefreshOutcome | null, string]>([
    ["a 503 since the start", REJECTED_503, REJECTED_503, "rejected"],
    ["a network fault since the start", null, NETWORK_FAILED, "networkFailed"],
    ["only an old settlement", NETWORK_FAILED, null, "unknown"],
  ])(
    "logs a retried refresh with the outcome since it started (%s)",
    (_label, latestOutcome, outcomeSince, outcome) => {
      expect(
        logLines.refreshFailed({
          kind: "refreshFailed",
          latestOutcome,
          outcomeSince,
          isSessionRejected: false,
        }),
      ).toStrictEqual({
        message: "quizshow: session refresh failed, retrying",
        fields: { outcome },
      });
    },
  );
});

function retryCauseOf(
  retry: RealtimeRetryContext,
): QuizshowRetryCause | null | undefined {
  const action = quizshowStatusActionOf({ status: "reconnecting", retry });
  if (action?.event !== "local:status") {
    throw new Error("a reconnecting status must map to a local:status action");
  }
  expect(action.payload.status).toBe("reconnecting");
  expect(action.payload.refusalCode).toBeNull();
  return action.payload.retryCause;
}

describe("quizshowStatusActionOf", () => {
  it("sends nothing on attach, since the attach replays session:state", () => {
    expect(
      quizshowStatusActionOf({
        status: "attached",
        attachAck: { ok: true, connectionExpiresAt: START_TIME.getTime() },
      }),
    ).toBeNull();
  });

  it("maps connecting and refused with no retry cause", () => {
    expect(quizshowStatusActionOf({ status: "connecting" })).toEqual({
      event: "local:status",
      payload: { status: "connecting", refusalCode: null, retryCause: null },
    });
    expect(
      quizshowStatusActionOf({ status: "refused", refusal: "FORBIDDEN" }),
    ).toEqual({
      event: "local:status",
      payload: {
        status: "refused",
        refusalCode: "FORBIDDEN",
        retryCause: null,
      },
    });
  });

  it.each<[string, unknown, QuizshowRetryCause | null]>([
    [
      "a code on error.data",
      { data: { code: "RATE_LIMITED" } },
      "RATE_LIMITED",
    ],
    ["a code on the error", { code: "SERVER_ERROR" }, "SERVER_ERROR"],
    [
      "codes on both, data first",
      { code: "SERVER_ERROR", data: { code: "RATE_LIMITED" } },
      "RATE_LIMITED",
    ],
    [
      "TOKEN_EXPIRED on error.data",
      { data: { code: "TOKEN_EXPIRED" } },
      "UNAUTHORIZED",
    ],
    ["an unnamed code", { data: { code: "NOT_FOUND" } }, null],
    ["no code", new Error("xhr poll error"), null],
    ["a bare string", "boom", null],
  ])("names a failed connect with %s", (_label, error, retryCause) => {
    expect(retryCauseOf({ kind: "connectError", error })).toBe(retryCause);
  });

  it.each<[string | null, QuizshowRetryCause | null]>([
    ["TOKEN_EXPIRED", "UNAUTHORIZED"],
    ["UNAUTHORIZED", "UNAUTHORIZED"],
    ["RATE_LIMITED", "RATE_LIMITED"],
    ["SERVER_ERROR", "SERVER_ERROR"],
    ["NOT_FOUND", null],
    [null, null],
  ])("names a drop with transport code %s as %s", (transportCode, cause) => {
    expect(retryCauseOf({ kind: "drop", transportCode })).toBe(cause);
  });

  it.each<[string, RefreshOutcome | null, QuizshowRetryCause]>([
    ["a 429", { kind: "rejected", status: 429 }, "RATE_LIMITED"],
    ["a 503", { kind: "rejected", status: 503 }, "SERVER_ERROR"],
    ["a 500", { kind: "rejected", status: 500 }, "SERVER_ERROR"],
    ["a CSRF 403", { kind: "rejected", status: 403 }, "sessionCheckFailed"],
    ["a 400", { kind: "rejected", status: 400 }, "sessionCheckFailed"],
    ["a network failure", { kind: "networkFailed" }, "UNAUTHORIZED"],
    ["a lock timeout", { kind: "lockTimedOut" }, "UNAUTHORIZED"],
    ["no settlement", null, "UNAUTHORIZED"],
  ])("names a refresh retry after %s", (_label, outcome, cause) => {
    expect(retryCauseOf({ kind: "refreshRetry", outcome })).toBe(cause);
  });

  it.each<[string, RealtimeRetryContext]>([
    [
      "a failed connect",
      { kind: "connectError", error: { code: "SERVER_ERROR" } },
    ],
    ["a drop", { kind: "drop", transportCode: "SERVER_ERROR" }],
    ["a drop with no code", { kind: "drop", transportCode: null }],
    [
      "a refresh retry",
      { kind: "refreshRetry", outcome: { kind: "rejected", status: 429 } },
    ],
  ])("names %s offline while the device is offline", (_label, retry) => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    expect(retryCauseOf(retry)).toBe("offline");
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

type ServerRequestHandler = Parameters<RealtimeClockLink["onServerRequest"]>[1];

function createFakeClockLink() {
  const state = { isLive: true };
  const frameHandlers = new Map<string, (payload: unknown) => void>();
  const requestHandlers = new Map<string, ServerRequestHandler>();
  const spies = {
    isLive: vi.fn<RealtimeClockLink["isLive"]>(() => state.isLive),
    emit: vi.fn<RealtimeClockLink["emit"]>(),
    emitAcked: vi.fn<RealtimeClockLink["emitAcked"]>(
      () => new Promise<never>(() => undefined),
    ),
    onFrame: vi.fn<RealtimeClockLink["onFrame"]>((frameName, handler) => {
      frameHandlers.set(frameName, handler);
    }),
    onServerRequest: vi.fn<RealtimeClockLink["onServerRequest"]>(
      (frameName, handler) => {
        requestHandlers.set(frameName, handler);
      },
    ),
  };
  // A mock of the generic emitAcked keeps no type parameter: cast it once here.
  const link: RealtimeClockLink = {
    ...spies,
    emitAcked: spies.emitAcked as unknown as RealtimeClockLink["emitAcked"],
  };
  return { state, spies, link, frameHandlers, requestHandlers };
}

function createPingClockHarness() {
  const fakeHost = createFakeClockHost();
  const fakeLink = createFakeClockLink();
  const onClockOffset = vi.fn<(offsetMs: number) => void>();
  const clock = createQuizshowPingClock({ onClockOffset })(fakeHost.host);
  clock.register(fakeLink.link);
  return { fakeHost, fakeLink, onClockOffset, clock };
}

function deliverPong(
  harness: ReturnType<typeof createPingClockHarness>,
  pong: unknown,
): void {
  const handlePong = harness.fakeLink.frameHandlers.get("time:pong");
  if (handlePong === undefined) throw new Error("time:pong is not registered");
  handlePong(pong);
}

/** A pong with no round trip whose server clock runs `offsetMs` ahead. */
function pongAhead(offsetMs: number) {
  return {
    clientSentAt: Date.now(),
    serverReceivedAt: Date.now() + offsetMs,
    serverSentAt: Date.now() + offsetMs,
  };
}

const ROUND_LENGTH_MS =
  (QUIZSHOW_CLOCK_PING_COUNT - 1) * QUIZSHOW_CLOCK_PING_GAP_MS;

describe("Pulse Live ping clock rounds", () => {
  it("registers time:pong and answers time:probe with an empty ack", () => {
    const harness = createPingClockHarness();
    expect(harness.fakeLink.spies.onFrame).toHaveBeenCalledWith(
      "time:pong",
      expect.any(Function),
    );
    const answerProbe = harness.fakeLink.requestHandlers.get("time:probe");
    const ack = vi.fn<(reply: unknown) => void>();
    answerProbe?.({ sentAt: 1 }, ack);
    expect(ack).toHaveBeenCalledWith({});
    expect(() => answerProbe?.({ sentAt: 1 })).not.toThrow();
    expect(harness.fakeLink.spies.emit).not.toHaveBeenCalled();
  });

  it("does nothing on connect and times no acks", () => {
    const harness = createPingClockHarness();
    harness.clock.onConnect(harness.fakeLink.link);
    expect(vi.getTimerCount()).toBe(0);
    expect(harness.clock.ackTiming).toBeNull();
  });

  it("sends the ping round from the attach with the host clock", async () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    expect(harness.fakeLink.spies.emit).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(0);
    expect(harness.fakeLink.spies.emit).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(ROUND_LENGTH_MS);

    expect(harness.fakeLink.spies.emit.mock.calls).toEqual(
      Array.from({ length: QUIZSHOW_CLOCK_PING_COUNT }, (_entry, pingIndex) => [
        "time:ping",
        {
          clientSentAt:
            START_TIME.getTime() + pingIndex * QUIZSHOW_CLOCK_PING_GAP_MS,
        },
      ]),
    );
  });

  it("starts a new round every resync interval while live", async () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    await vi.advanceTimersByTimeAsync(QUIZSHOW_CLOCK_RESYNC_MS - 1);
    expect(harness.fakeLink.spies.emit).toHaveBeenCalledTimes(
      QUIZSHOW_CLOCK_PING_COUNT,
    );
    await vi.advanceTimersByTimeAsync(1 + ROUND_LENGTH_MS);
    expect(harness.fakeLink.spies.emit).toHaveBeenCalledTimes(
      2 * QUIZSHOW_CLOCK_PING_COUNT,
    );
  });

  it("skips pings and the next round while the link is not live", async () => {
    const harness = createPingClockHarness();
    harness.fakeLink.state.isLive = false;
    harness.clock.onAttached(harness.fakeLink.link);
    await vi.advanceTimersByTimeAsync(QUIZSHOW_CLOCK_RESYNC_MS);

    expect(harness.fakeLink.spies.emit).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears every timer on stop and keeps the offset", async () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pongAhead(1_000));
    harness.clock.stop();

    expect(vi.getTimerCount()).toBe(0);
    expect(harness.clock.serverNowAt(10)).toBe(1_010);
    await vi.advanceTimersByTimeAsync(2 * QUIZSHOW_CLOCK_RESYNC_MS);
    expect(harness.fakeLink.spies.emit).not.toHaveBeenCalled();
  });
});

describe("Pulse Live ping clock offsets", () => {
  it("reads the server clock as the client clock before the first pong", () => {
    const harness = createPingClockHarness();
    expect(harness.clock.serverNowAt(5_000)).toBe(5_000);
  });

  it("reports every pong of the first round, then tells the host", () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pongAhead(1_000));
    deliverPong(harness, pongAhead(3_000));

    expect(harness.onClockOffset.mock.calls).toEqual([[1_000], [2_000]]);
    expect(harness.fakeHost.spies.onOffsetChanged).toHaveBeenCalledTimes(2);
    expect(harness.onClockOffset.mock.invocationCallOrder[0]).toBeLessThan(
      harness.fakeHost.spies.onOffsetChanged.mock.invocationCallOrder[0] ?? 0,
    );
    expect(harness.clock.serverNowAt(10)).toBe(2_010);
  });

  it("waits for the kept samples in a later round and keeps the old offset meanwhile", async () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pongAhead(1_000));
    await vi.advanceTimersByTimeAsync(QUIZSHOW_CLOCK_RESYNC_MS);

    for (
      let pongIndex = 1;
      pongIndex < QUIZSHOW_CLOCK_SAMPLES_KEPT;
      pongIndex += 1
    ) {
      deliverPong(harness, pongAhead(5_000));
    }
    expect(harness.onClockOffset.mock.calls).toEqual([[1_000]]);
    expect(harness.clock.serverNowAt(10)).toBe(1_010);

    deliverPong(harness, pongAhead(5_000));
    expect(harness.onClockOffset.mock.calls).toEqual([[1_000], [5_000]]);
    expect(harness.fakeHost.spies.onOffsetChanged).toHaveBeenCalledTimes(2);
  });

  it("waits for the kept samples after a reattach too", () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pongAhead(1_000));
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pongAhead(4_000));

    expect(harness.onClockOffset.mock.calls).toEqual([[1_000]]);
  });

  it.each<[string, unknown]>([
    ["null", null],
    ["a string", "pong"],
    ["a pong missing serverSentAt", { clientSentAt: 1, serverReceivedAt: 2 }],
    [
      "a pong with a string time",
      { clientSentAt: "1", serverReceivedAt: 2, serverSentAt: 3 },
    ],
  ])("ignores %s", (_label, pong) => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    deliverPong(harness, pong);

    expect(harness.onClockOffset).not.toHaveBeenCalled();
    expect(harness.fakeHost.spies.onOffsetChanged).not.toHaveBeenCalled();
    deliverPong(harness, pongAhead(1_000));
    expect(harness.onClockOffset.mock.calls).toEqual([[1_000]]);
  });

  it("ignores pongs once the host is disposed", () => {
    const harness = createPingClockHarness();
    harness.clock.onAttached(harness.fakeLink.link);
    harness.fakeHost.state.isDisposed = true;
    deliverPong(harness, pongAhead(1_000));

    expect(harness.onClockOffset).not.toHaveBeenCalled();
    expect(harness.clock.serverNowAt(10)).toBe(10);
  });
});
