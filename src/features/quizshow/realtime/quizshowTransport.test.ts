import { beforeEach, describe, expect, it, vi } from "vitest";
import type { QuizshowSessionState } from "../../../shared/contracts/quizshow";
import type { QuizshowDemoEngine } from "../engine/useQuizshowDemoEngine";
import type { QuizshowClientAction } from "./quizshowClientStore";
import { createQuizshowDemoTransport } from "./quizshowDemoTransport";
import { QuizshowSendTimeoutError } from "./quizshowSocket";
import { createQuizshowSocketTransport } from "./quizshowSocketTransport";
import {
  QUIZSHOW_TRANSPORT_TIMEOUT,
  type QuizshowTransportListeners,
} from "./quizshowTransport";

interface CapturedClientOptions {
  sessionId: string;
  role: string;
  onAction: (action: QuizshowClientAction) => void;
  onClockOffset: (offsetMs: number) => void;
  currentPhaseId?: () => string | null;
  deviceTicket?: string | null;
}

const socketMock = vi.hoisted(() => ({
  constructedOptions: [] as CapturedClientOptions[],
  connect: vi.fn(),
  send: vi.fn(),
  dispose: vi.fn(),
}));

vi.mock("./quizshowSocket", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./quizshowSocket")>();
  class FakeQuizshowSocketClient {
    constructor(options: CapturedClientOptions) {
      socketMock.constructedOptions.push(options);
    }
    connect() {
      socketMock.connect();
    }
    send(name: string, payload: unknown): unknown {
      return socketMock.send(name, payload);
    }
    dispose() {
      socketMock.dispose();
    }
  }
  return { ...actual, QuizshowSocketClient: FakeQuizshowSocketClient };
});

const SAMPLE_ACK = { ok: true } as const;

function listenersWith(
  overrides: Partial<QuizshowTransportListeners> = {},
): QuizshowTransportListeners {
  return {
    onAction: vi.fn(),
    onScreenAction: null,
    onClockOffset: vi.fn(),
    currentPhaseId: () => "7",
    ...overrides,
  };
}

function liveTransport() {
  return createQuizshowSocketTransport({
    sessionId: "session-1",
    role: "player",
    deviceTicket: "ticket-1",
  });
}

describe("createQuizshowSocketTransport", () => {
  beforeEach(() => {
    socketMock.constructedOptions.length = 0;
    socketMock.connect.mockReset();
    socketMock.send.mockReset();
    socketMock.dispose.mockReset();
  });

  it("is the live kind", () => {
    expect(liveTransport().kind).toBe("live");
  });

  it("start builds one client with the session, role, ticket and listeners, then connects", () => {
    const listeners = listenersWith();
    liveTransport().start(listeners);

    expect(socketMock.constructedOptions).toHaveLength(1);
    const [options] = socketMock.constructedOptions;
    expect(options).toEqual({
      sessionId: "session-1",
      role: "player",
      onAction: listeners.onAction,
      onClockOffset: listeners.onClockOffset,
      currentPhaseId: listeners.currentPhaseId,
      deviceTicket: "ticket-1",
    });
    expect(Object.keys(options ?? {})).toEqual([
      "sessionId",
      "role",
      "onAction",
      "onClockOffset",
      "currentPhaseId",
      "deviceTicket",
    ]);
    expect(socketMock.connect).toHaveBeenCalledTimes(1);
  });

  it("the teardown disposes the client", () => {
    const stop = liveTransport().start(listenersWith());
    expect(socketMock.dispose).not.toHaveBeenCalled();

    stop();

    expect(socketMock.dispose).toHaveBeenCalledTimes(1);
  });

  it("send before start resolves to transport_timeout without a client", async () => {
    const result = await liveTransport().send("lobby:leave", {});

    expect(result).toEqual(QUIZSHOW_TRANSPORT_TIMEOUT);
    expect(socketMock.send).not.toHaveBeenCalled();
  });

  it("send after the teardown resolves to transport_timeout", async () => {
    const transport = liveTransport();
    const stop = transport.start(listenersWith());
    stop();

    const result = await transport.send("lobby:leave", {});

    expect(result).toEqual(QUIZSHOW_TRANSPORT_TIMEOUT);
    expect(socketMock.send).not.toHaveBeenCalled();
  });

  it("send resolves to the client's ack", async () => {
    socketMock.send.mockResolvedValue(SAMPLE_ACK);
    const transport = liveTransport();
    transport.start(listenersWith());

    const result = await transport.send("lobby:leave", {});

    expect(result).toEqual(SAMPLE_ACK);
    expect(socketMock.send).toHaveBeenCalledWith("lobby:leave", {});
  });

  it("a send timeout resolves to transport_timeout", async () => {
    socketMock.send.mockRejectedValue(
      new QuizshowSendTimeoutError("lobby:leave"),
    );
    const transport = liveTransport();
    transport.start(listenersWith());

    await expect(transport.send("lobby:leave", {})).resolves.toEqual(
      QUIZSHOW_TRANSPORT_TIMEOUT,
    );
  });

  it("any other send error rejects", async () => {
    const failure = new Error("socket exploded");
    socketMock.send.mockRejectedValue(failure);
    const transport = liveTransport();
    transport.start(listenersWith());

    await expect(transport.send("lobby:leave", {})).rejects.toBe(failure);
  });

  it("restart does nothing to the client", () => {
    const transport = liveTransport();
    transport.start(listenersWith());

    transport.restart();

    expect(socketMock.constructedOptions).toHaveLength(1);
    expect(socketMock.connect).toHaveBeenCalledTimes(1);
    expect(socketMock.dispose).not.toHaveBeenCalled();
    expect(socketMock.send).not.toHaveBeenCalled();
  });
});

interface FakeDemoEngine {
  engine: QuizshowDemoEngine;
  sessionStateFor: ReturnType<typeof vi.fn>;
  subscribe: ReturnType<typeof vi.fn>;
  subscribeScreen: ReturnType<typeof vi.fn>;
  send: ReturnType<typeof vi.fn>;
  restart: ReturnType<typeof vi.fn>;
  stopMain: ReturnType<typeof vi.fn>;
  stopScreen: ReturnType<typeof vi.fn>;
}

function fakeDemoEngine(): FakeDemoEngine {
  const stopMain = vi.fn();
  const stopScreen = vi.fn();
  const sessionStateFor = vi.fn(
    (role: string) => ({ role }) as unknown as QuizshowSessionState,
  );
  const subscribe = vi.fn(() => stopMain);
  const subscribeScreen = vi.fn(() => stopScreen);
  const send = vi.fn(() => Promise.resolve(SAMPLE_ACK));
  const restart = vi.fn();
  const engine = {
    sessionStateFor,
    subscribe,
    subscribeScreen,
    send,
    restart,
  } as unknown as QuizshowDemoEngine;
  return {
    engine,
    sessionStateFor,
    subscribe,
    subscribeScreen,
    send,
    restart,
    stopMain,
    stopScreen,
  };
}

describe("createQuizshowDemoTransport", () => {
  it("is the demo kind", () => {
    const fake = fakeDemoEngine();
    expect(createQuizshowDemoTransport(fake.engine, "player").kind).toBe(
      "demo",
    );
  });

  it("start seeds session:state for the role, then subscribes onAction", () => {
    const fake = fakeDemoEngine();
    const callOrder: string[] = [];
    const onAction = vi.fn(() => callOrder.push("seed"));
    fake.subscribe.mockImplementation(() => {
      callOrder.push("subscribe");
      return fake.stopMain;
    });

    createQuizshowDemoTransport(fake.engine, "player").start(
      listenersWith({ onAction }),
    );

    expect(fake.sessionStateFor).toHaveBeenCalledWith("player");
    expect(onAction).toHaveBeenCalledWith({
      event: "session:state",
      payload: { role: "player" },
    });
    expect(fake.subscribe).toHaveBeenCalledWith(onAction);
    expect(callOrder).toEqual(["seed", "subscribe"]);
  });

  it("host listeners with onScreenAction seed and subscribe the screen stream", () => {
    const fake = fakeDemoEngine();
    const onAction = vi.fn();
    const onScreenAction = vi.fn();

    createQuizshowDemoTransport(fake.engine, "host").start(
      listenersWith({ onAction, onScreenAction }),
    );

    expect(onAction).toHaveBeenCalledWith({
      event: "session:state",
      payload: { role: "host" },
    });
    expect(fake.sessionStateFor).toHaveBeenCalledWith("screen");
    expect(onScreenAction).toHaveBeenCalledWith({
      event: "session:state",
      payload: { role: "screen" },
    });
    expect(fake.subscribeScreen).toHaveBeenCalledWith(onScreenAction);
  });

  it("a null onScreenAction leaves the screen stream alone", () => {
    const fake = fakeDemoEngine();

    createQuizshowDemoTransport(fake.engine, "host").start(listenersWith());

    expect(fake.sessionStateFor).toHaveBeenCalledTimes(1);
    expect(fake.sessionStateFor).not.toHaveBeenCalledWith("screen");
    expect(fake.subscribeScreen).not.toHaveBeenCalled();
  });

  it("the teardown unsubscribes both streams", () => {
    const fake = fakeDemoEngine();
    const stop = createQuizshowDemoTransport(fake.engine, "host").start(
      listenersWith({ onScreenAction: vi.fn() }),
    );
    expect(fake.stopMain).not.toHaveBeenCalled();
    expect(fake.stopScreen).not.toHaveBeenCalled();

    stop();

    expect(fake.stopMain).toHaveBeenCalledTimes(1);
    expect(fake.stopScreen).toHaveBeenCalledTimes(1);
  });

  it("send delegates to the engine", async () => {
    const fake = fakeDemoEngine();
    const transport = createQuizshowDemoTransport(fake.engine, "host");

    const result = await transport.send("lobby:leave", {});

    expect(fake.send).toHaveBeenCalledWith("lobby:leave", {});
    expect(result).toEqual(SAMPLE_ACK);
  });

  it("restart delegates to the engine", () => {
    const fake = fakeDemoEngine();

    createQuizshowDemoTransport(fake.engine, "host").restart();

    expect(fake.restart).toHaveBeenCalledTimes(1);
  });

  it("never reports a clock offset", () => {
    const fake = fakeDemoEngine();
    const onClockOffset = vi.fn();
    const transport = createQuizshowDemoTransport(fake.engine, "host");

    const stop = transport.start(
      listenersWith({ onClockOffset, onScreenAction: vi.fn() }),
    );
    void transport.send("lobby:leave", {});
    transport.restart();
    stop();

    expect(onClockOffset).not.toHaveBeenCalled();
  });
});
