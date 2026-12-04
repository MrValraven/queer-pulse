import type { Socket } from "socket.io-client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { REALTIME_TIMING } from "../../../shared/realtime/realtimeTiming";
import type { QuizshowClientAction } from "./quizshowClientStore";
import { QUIZSHOW_SERVER_FRAME_NAMES } from "./quizshowFrames";
import {
  QuizshowSendTimeoutError,
  QuizshowSocketClient,
  type QuizshowSocketClientOptions,
} from "./quizshowSocket";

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

const START_TIME = new Date("2026-10-19T20:00:00.000Z");
const MINUTE_MS = 60_000;

type AckResponder = (name: string, payload: unknown) => Promise<unknown>;

interface AckCall {
  name: string;
  payload: unknown;
  timeoutMs: number;
}

function defaultAckResponder(name: string): Promise<unknown> {
  if (name === "quizshow:attach") {
    return Promise.resolve({
      ok: true,
      role: "player",
      connectionExpiresAt: Date.now() + 15 * MINUTE_MS,
    });
  }
  if (name === "session:reauth") {
    return Promise.resolve({
      ok: true,
      exp: Math.floor((Date.now() + 15 * MINUTE_MS) / 1000),
      serverNow: Date.now(),
    });
  }
  return Promise.resolve({ ok: true });
}

function createFakeSocket() {
  const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  const fakeSocket = {
    connected: false,
    emits: [] as Array<{ name: string; payload: unknown }>,
    ackCalls: [] as AckCall[],
    ackResponder: defaultAckResponder as AckResponder,
    on: vi.fn((name: string, handler: (...args: unknown[]) => void) => {
      handlers.set(name, [...(handlers.get(name) ?? []), handler]);
    }),
    emit: vi.fn((name: string, payload: unknown) => {
      fakeSocket.emits.push({ name, payload });
    }),
    connect: vi.fn(),
    disconnect: vi.fn(() => {
      if (!fakeSocket.connected) return;
      fakeSocket.connected = false;
      fakeSocket.trigger("disconnect", "io client disconnect");
    }),
    timeout: vi.fn((timeoutMs: number) => ({
      emitWithAck: (name: string, payload: unknown) => {
        fakeSocket.ackCalls.push({ name, payload, timeoutMs });
        return fakeSocket.ackResponder(name, payload);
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

async function flushPromises(): Promise<void> {
  for (let tick = 0; tick < 20; tick += 1) await Promise.resolve();
}

const createdClients: QuizshowSocketClient[] = [];

type SetupOverrides = Partial<
  Pick<QuizshowSocketClientOptions, "role" | "deviceTicket" | "currentPhaseId">
>;

function setup(overrides: SetupOverrides = {}) {
  const fakeSocket = createFakeSocket();
  const ioFactory = vi.fn(
    (_url: string, _options: object) => fakeSocket as unknown as Socket,
  );
  const actions: QuizshowClientAction[] = [];
  const offsets: number[] = [];
  const client = new QuizshowSocketClient({
    sessionId: "session-1",
    role: "player",
    onAction: (action) => actions.push(action),
    onClockOffset: (offsetMs) => offsets.push(offsetMs),
    loadIo: () => Promise.resolve(ioFactory),
    ...overrides,
  });
  // Disposed after each test, so no client keeps its wake listeners on the shared document.
  createdClients.push(client);
  return { fakeSocket, ioFactory, actions, offsets, client };
}

async function connectAndAttach(harness: ReturnType<typeof setup>) {
  harness.client.connect();
  await flushPromises();
  harness.fakeSocket.serverConnect();
  await flushPromises();
}

function statusesOf(actions: readonly QuizshowClientAction[]) {
  return actions.flatMap((action) =>
    action.event === "local:status" ? [action.payload] : [],
  );
}

function pingsOf(fakeSocket: ReturnType<typeof createFakeSocket>) {
  return fakeSocket.emits.filter((emitted) => emitted.name === "time:ping");
}

function attachCallsOf(fakeSocket: ReturnType<typeof createFakeSocket>) {
  return fakeSocket.ackCalls.filter((call) => call.name === "quizshow:attach");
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

/** The next refresh resolves false and records `outcome` as settled when it runs. */
function failNextRefreshWith(
  outcome:
    | { kind: "rejected"; status: number }
    | { kind: "networkFailed" }
    | { kind: "lockTimedOut" },
) {
  apiClientMock.refreshSession.mockImplementationOnce(() => {
    apiClientMock.readLastRefreshSettlement.mockReturnValue({
      outcome,
      settledAt: Date.now(),
    });
    return Promise.resolve(false);
  });
}

/** A server drop right after an `exception` carrying `code`. */
function dropWithCode(
  fakeSocket: ReturnType<typeof createFakeSocket>,
  code: string,
) {
  fakeSocket.trigger("exception", { status: "error", code, message: code });
  fakeSocket.serverDrop("io server disconnect");
}

afterEach(() => {
  for (const createdClient of createdClients.splice(0)) createdClient.dispose();
  vi.useRealTimers();
});

function sessionPingsOf(fakeSocket: ReturnType<typeof createFakeSocket>) {
  return fakeSocket.ackCalls.filter((call) => call.name === "session:ping");
}

describe("QuizshowSocketClient connection", () => {
  it("attaches with the session and role on connect, and again after a reconnect", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    expect(attachCallsOf(harness.fakeSocket)).toEqual([
      {
        name: "quizshow:attach",
        payload: { sessionId: "session-1", as: "player" },
        timeoutMs: REALTIME_TIMING.ackTimeoutMs,
      },
    ]);

    harness.fakeSocket.serverDrop("transport close");
    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "reconnecting",
      refusalCode: null,
      retryCause: null,
    });
    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(attachCallsOf(harness.fakeSocket)).toHaveLength(2);
    expect(attachCallsOf(harness.fakeSocket)[1]?.payload).toEqual({
      sessionId: "session-1",
      as: "player",
    });
  });

  it("refuses for good when the attach ack says the player was removed", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponder = () =>
      Promise.resolve({
        ok: false,
        code: "quizshow_player_removed",
        message: "removed",
      });
    await connectAndAttach(harness);

    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "refused",
      refusalCode: "quizshow_player_removed",
      retryCause: null,
    });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);
    expect(vi.getTimerCount()).toBe(0);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(statusesOf(harness.actions).at(-1)?.status).toBe("refused");
  });

  it("refreshes and reconnects after an UNAUTHORIZED handshake", async () => {
    const harness = setup();
    harness.client.connect();
    await flushPromises();

    harness.fakeSocket.connected = true;
    harness.fakeSocket.trigger("exception", {
      status: "error",
      code: "UNAUTHORIZED",
      message: "Unauthorized",
    });
    harness.fakeSocket.serverDrop("io server disconnect");
    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "reconnecting",
      refusalCode: null,
      retryCause: "UNAUTHORIZED",
    });

    await vi.advanceTimersByTimeAsync(2_000);
    await flushPromises();
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);

    harness.fakeSocket.serverConnect();
    await flushPromises();
    expect(attachCallsOf(harness.fakeSocket)).toHaveLength(1);
    expect(
      statusesOf(harness.actions).some(
        (statusPayload) => statusPayload.status === "refused",
      ),
    ).toBe(false);
  });

  it("ends refused when the server rejects the refresh", async () => {
    const harness = setup();
    failNextRefreshWith({ kind: "rejected", status: 401 });
    harness.client.connect();
    await flushPromises();

    harness.fakeSocket.connected = true;
    harness.fakeSocket.trigger("exception", {
      status: "error",
      code: "UNAUTHORIZED",
      message: "Unauthorized",
    });
    harness.fakeSocket.serverDrop("io server disconnect");
    await vi.advanceTimersByTimeAsync(2_000);
    await flushPromises();

    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "refused",
      refusalCode: "UNAUTHORIZED",
      retryCause: null,
    });
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);
    expect(vi.getTimerCount()).toBe(0);
    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
  });

  it("shows a failed connect as reconnecting", async () => {
    const harness = setup();
    harness.client.connect();
    await flushPromises();

    harness.fakeSocket.trigger("connect_error", new Error("offline"));

    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "reconnecting",
      refusalCode: null,
      retryCause: null,
    });
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
  });
});

describe("QuizshowSocketClient refresh outcomes", () => {
  async function dropForRefresh(harness: ReturnType<typeof setup>) {
    await connectAndAttach(harness);
    dropWithCode(harness.fakeSocket, "UNAUTHORIZED");
  }

  // F15: only a 401 from /auth/refresh says the session is gone. A 403 there
  // is the CSRF guard refusing a headerless retry, so the client keeps
  // reconnecting and tries the refresh again after the doubled backoff. F50:
  // the banner names a failed session check, so it never reads as signed out.
  it("keeps reconnecting and retries the refresh when it is rejected with a CSRF 403", async () => {
    const harness = setup();
    failNextRefreshWith({ kind: "rejected", status: 403 });
    await dropForRefresh(harness);
    await vi.advanceTimersByTimeAsync(2_000);
    await flushPromises();

    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "reconnecting",
      refusalCode: null,
      retryCause: "sessionCheckFailed",
    });

    await vi.advanceTimersByTimeAsync(4_000);
    await flushPromises();

    expect(apiClientMock.refreshSession).toHaveBeenCalledTimes(2);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
    expect(
      statusesOf(harness.actions).some(
        (statusPayload) => statusPayload.status === "refused",
      ),
    ).toBe(false);
  });

  it("ends refused when the refresh is rejected with 401", async () => {
    const harness = setup();
    failNextRefreshWith({ kind: "rejected", status: 401 });
    await dropForRefresh(harness);
    await vi.advanceTimersByTimeAsync(2_000);
    await flushPromises();

    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "refused",
      refusalCode: "UNAUTHORIZED",
      retryCause: null,
    });
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });
});

describe("QuizshowSocketClient clock", () => {
  it("measures the clock again every minute", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    await vi.advanceTimersByTimeAsync(800);
    expect(pingsOf(harness.fakeSocket)).toHaveLength(5);
    await vi.advanceTimersByTimeAsync(MINUTE_MS - 801);
    expect(pingsOf(harness.fakeSocket)).toHaveLength(5);
    await vi.advanceTimersByTimeAsync(1 + 800);
    expect(pingsOf(harness.fakeSocket)).toHaveLength(10);
    await vi.advanceTimersByTimeAsync(MINUTE_MS);
    expect(pingsOf(harness.fakeSocket)).toHaveLength(15);
  });
});

describe("QuizshowSocketClient reauth", () => {
  function reauthCallsOf(fakeSocket: ReturnType<typeof createFakeSocket>) {
    return fakeSocket.ackCalls.filter((call) => call.name === "session:reauth");
  }

  it("times the reauth on the server's clock once the first pong gives the offset", async () => {
    const serverAheadMs = 2 * MINUTE_MS;
    const harness = setup();
    harness.fakeSocket.ackResponder = (name) => {
      if (name === "quizshow:attach") {
        return Promise.resolve({
          ok: true,
          role: "player",
          connectionExpiresAt: Date.now() + serverAheadMs + 15 * MINUTE_MS,
        });
      }
      if (name === "session:reauth") {
        return Promise.resolve({
          ok: true,
          exp: Math.floor((Date.now() + serverAheadMs + 15 * MINUTE_MS) / 1000),
          serverNow: Date.now() + serverAheadMs,
        });
      }
      return defaultAckResponder(name);
    };
    await connectAndAttach(harness);
    await vi.advanceTimersByTimeAsync(0);
    const ping = pingsOf(harness.fakeSocket).at(-1)?.payload as {
      clientSentAt: number;
    };
    harness.fakeSocket.trigger("time:pong", {
      clientSentAt: ping.clientSentAt,
      serverReceivedAt: ping.clientSentAt + serverAheadMs,
      serverSentAt: ping.clientSentAt + serverAheadMs,
    });
    expect(harness.offsets).toEqual([serverAheadMs]);

    // Expiry 17 minutes out on the server, which runs 2 minutes ahead: reauth at 14 minutes, 1 before.
    await vi.advanceTimersByTimeAsync(14 * MINUTE_MS - 1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    await flushPromises();
    expect(reauthCallsOf(harness.fakeSocket)).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(14 * MINUTE_MS - 1);
    expect(reauthCallsOf(harness.fakeSocket)).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    await flushPromises();
    expect(reauthCallsOf(harness.fakeSocket)).toHaveLength(2);
  });
});

describe("QuizshowSocketClient frames and sends", () => {
  it("rejects a send that times out or goes out while disconnected", async () => {
    const harness = setup();
    await expect(
      harness.client.send("settings:avatar", { isAvatarShown: true }),
    ).rejects.toBeInstanceOf(QuizshowSendTimeoutError);

    await connectAndAttach(harness);
    harness.fakeSocket.ackResponder = (name) =>
      name === "settings:avatar"
        ? Promise.reject(new Error("operation has timed out"))
        : defaultAckResponder(name);
    await expect(
      harness.client.send("settings:avatar", { isAvatarShown: true }),
    ).rejects.toBeInstanceOf(QuizshowSendTimeoutError);
    expect(harness.fakeSocket.ackCalls.at(-1)?.timeoutMs).toBe(
      REALTIME_TIMING.ackTimeoutMs,
    );

    harness.fakeSocket.ackResponder = defaultAckResponder;
    await expect(
      harness.client.send("host:end", { phaseId: "5" }),
    ).resolves.toEqual({
      ok: true,
    });
  });

  it("passes every server frame through as an action and logs no payload", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    // The exception goes first: session:end in the frame list ends the
    // session, and the client ignores exceptions after that.
    harness.fakeSocket.trigger("exception", {
      status: "error",
      code: "BAD_REQUEST",
      message: "Secret Screen Name is too long",
    });
    for (const eventName of QUIZSHOW_SERVER_FRAME_NAMES) {
      harness.fakeSocket.trigger(eventName, {
        marker: `secret-${eventName}`,
        screenName: "Secret Screen Name",
      });
    }

    const frames = harness.actions.filter(
      (action) => action.event !== "local:status",
    );
    expect(frames).toEqual(
      QUIZSHOW_SERVER_FRAME_NAMES.map((eventName) => ({
        event: eventName,
        payload: {
          marker: `secret-${eventName}`,
          screenName: "Secret Screen Name",
        },
      })),
    );
    expect(loggerMock.logWarn).toHaveBeenCalledWith(
      "quizshow: gateway exception",
      { code: "BAD_REQUEST" },
    );
    const logged = JSON.stringify(loggerMock.logWarn.mock.calls);
    expect(logged).not.toContain("Secret Screen Name");
    expect(logged).not.toContain("secret-");
  });
});

describe("QuizshowSocketClient time probe", () => {
  it("acks a time:probe at once and keeps it out of the store", async () => {
    const harness = setup();
    await connectAndAttach(harness);
    const actionCount = harness.actions.length;
    const ack = vi.fn();

    harness.fakeSocket.trigger("time:probe", { sentAt: Date.now() }, ack);

    expect(ack).toHaveBeenCalledTimes(1);
    expect(ack).toHaveBeenCalledWith({});
    expect(harness.actions).toHaveLength(actionCount);
  });
});

describe("QuizshowSocketClient wake resync", () => {
  it("forces a reconnect when the ping's phase differs from the store's", async () => {
    const harness = setup({ currentPhaseId: () => "phase-1" });
    await connectAndAttach(harness);
    harness.fakeSocket.ackResponder = (name) =>
      name === "session:ping"
        ? Promise.resolve({ ok: true, serverNow: Date.now(), phaseId: "p-2" })
        : defaultAckResponder(name);

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(sessionPingsOf(harness.fakeSocket)).toHaveLength(1);
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).toHaveBeenCalledTimes(1);
  });
});

describe("QuizshowSocketClient device tickets", () => {
  it("refuses with the ticket expired code when the TV's ticket expires", async () => {
    const harness = setup({ role: "screen", deviceTicket: "device-ticket-1" });
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("exception", {
      status: "error",
      code: "TOKEN_EXPIRED",
      message: "Token expired",
    });

    expect(statusesOf(harness.actions).at(-1)).toEqual({
      status: "refused",
      refusalCode: "quizshow_device_ticket_expired",
      retryCause: null,
    });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });
});

describe("QuizshowSocketClient session end", () => {
  it("stops for good after an abandoned session ends", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("session:end", { status: "abandoned" });
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    harness.fakeSocket.serverDrop("transport close");
    harness.fakeSocket.serverConnect();
    await flushPromises();

    expect(attachCallsOf(harness.fakeSocket)).toHaveLength(1);
    expect(
      statusesOf(harness.actions).some(
        (statusPayload) =>
          statusPayload.status === "refused" ||
          statusPayload.status === "reconnecting",
      ),
    ).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stays down after the server drops a kept socket", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("session:end", { status: "finished" });
    harness.fakeSocket.serverDrop("io server disconnect");
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);

    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(apiClientMock.refreshSession).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps a held socket down after a transport close", async () => {
    const harness = setup();
    await connectAndAttach(harness);

    harness.fakeSocket.trigger("session:end", { status: "finished" });
    harness.fakeSocket.serverDrop("transport close");
    harness.fakeSocket.serverConnect();
    await vi.advanceTimersByTimeAsync(5 * MINUTE_MS);
    await flushPromises();

    // The disconnect stops socket.io's own reconnect.
    expect(harness.fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
    expect(attachCallsOf(harness.fakeSocket)).toHaveLength(1);
    expect(apiClientMock.mintSocketTicket).not.toHaveBeenCalled();
    expect(
      statusesOf(harness.actions).some(
        (statusPayload) => statusPayload.status === "reconnecting",
      ),
    ).toBe(false);
  });
});

describe("QuizshowSocketClient wake resync skips", () => {
  it("sends no wake ping after a refusal", async () => {
    const harness = setup();
    harness.fakeSocket.ackResponder = () =>
      Promise.resolve({
        ok: false,
        code: "quizshow_player_removed",
        message: "removed",
      });
    await connectAndAttach(harness);

    window.dispatchEvent(new Event("online"));
    await flushPromises();

    expect(sessionPingsOf(harness.fakeSocket)).toHaveLength(0);
    expect(harness.fakeSocket.connect).not.toHaveBeenCalled();
  });
});
