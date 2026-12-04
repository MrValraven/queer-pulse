import { beforeEach, describe, expect, it, vi } from "vitest";
import type { VjTransportOptions } from "./vjTransport";

const harness = vi.hoisted(() => ({
  hasDemoModuleLoaded: false,
  demoConnectCount: 0,
  demoDisposeCount: 0,
  socketConnectCount: 0,
  constructFailuresLeft: 0,
}));

vi.mock("../demo/vjDemoTransport", () => {
  harness.hasDemoModuleLoaded = true;
  class FakeDemoTransport {
    constructor() {
      if (harness.constructFailuresLeft > 0) {
        harness.constructFailuresLeft -= 1;
        throw new Error("no BroadcastChannel");
      }
    }
    connect() {
      harness.demoConnectCount += 1;
    }
    send() {
      return Promise.resolve({});
    }
    sendScreenStatus() {}
    dispose() {
      harness.demoDisposeCount += 1;
    }
  }
  return { VjDemoTransport: FakeDemoTransport };
});
vi.mock("./vjSocket", () => ({
  VjSocketClient: class FakeSocketClient {
    connect() {
      harness.socketConnectCount += 1;
    }
    send() {
      return Promise.resolve({});
    }
    sendScreenStatus() {}
    dispose() {}
  },
}));

const TRANSPORT_OPTIONS: VjTransportOptions = {
  role: "remote",
  buildAttachPayload: () => ({ role: "remote" }) as never,
  onFrame: () => undefined,
  onConnection: () => undefined,
};

async function loadFactory() {
  vi.resetModules();
  return (await import("./createVjTransport")).createVjTransport;
}

/**
 * Lets the dynamic import of the demo module settle, then the transport's
 * `.then` after it. The mock factory runs once per file, so the
 * `hasDemoModuleLoaded` flag cannot say a later test's import is done.
 */
async function settleDemoImport() {
  await vi.dynamicImportSettled();
  await Promise.resolve();
}

describe("createVjTransport", () => {
  beforeEach(() => {
    harness.hasDemoModuleLoaded = false;
    harness.demoConnectCount = 0;
    harness.demoDisposeCount = 0;
    harness.socketConnectCount = 0;
    harness.constructFailuresLeft = 0;
  });

  it("never loads the demo transport module in live mode", async () => {
    const createVjTransport = await loadFactory();
    const transport = createVjTransport({
      ...TRANSPORT_OPTIONS,
      isDemoMode: false,
    });
    transport.connect();
    await Promise.resolve();

    expect(harness.socketConnectCount).toBe(1);
    expect(harness.hasDemoModuleLoaded).toBe(false);
  });

  it("loads the demo transport on connect and attaches it in demo mode", async () => {
    const createVjTransport = await loadFactory();
    const transport = createVjTransport({
      ...TRANSPORT_OPTIONS,
      isDemoMode: true,
    });
    expect(harness.hasDemoModuleLoaded).toBe(false);

    transport.connect();
    await settleDemoImport();

    expect(harness.hasDemoModuleLoaded).toBe(true);
    expect(harness.demoConnectCount).toBe(1);
    expect(harness.socketConnectCount).toBe(0);
  });

  it("rejects a send as disconnected before the demo module is in, and disposes it after", async () => {
    const createVjTransport = await loadFactory();
    // The send error class from the module graph `loadFactory` just reset.
    const { VjSendError } = await import("./vjTransport");
    const transport = createVjTransport({
      ...TRANSPORT_OPTIONS,
      isDemoMode: true,
    });

    await expect(transport.send("clock:sync", {})).rejects.toBeInstanceOf(
      VjSendError,
    );

    transport.connect();
    await settleDemoImport();
    transport.dispose();

    expect(harness.demoDisposeCount).toBe(1);
  });

  it("refuses with server_error when the demo transport throws on start, and a later connect retries", async () => {
    harness.constructFailuresLeft = 1;
    const onConnection = vi.fn();
    const createVjTransport = await loadFactory();
    const transport = createVjTransport({
      ...TRANSPORT_OPTIONS,
      onConnection,
      isDemoMode: true,
    });

    transport.connect();
    await vi.waitFor(() => {
      expect(onConnection).toHaveBeenCalledWith({
        status: "refused",
        refusal: "server_error",
        attach: null,
      });
    });
    expect(harness.demoConnectCount).toBe(0);

    transport.connect();
    await vi.waitFor(() => {
      expect(harness.demoConnectCount).toBe(1);
    });
    expect(onConnection).toHaveBeenCalledTimes(1);
  });

  it("does not attach when it is disposed before the demo module finishes loading", async () => {
    const createVjTransport = await loadFactory();
    const transport = createVjTransport({
      ...TRANSPORT_OPTIONS,
      isDemoMode: true,
    });

    transport.connect();
    transport.dispose();
    await settleDemoImport();

    expect(harness.demoConnectCount).toBe(0);
  });
});
