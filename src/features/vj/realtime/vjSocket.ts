import type { VjAck, VjReauthAck } from "../../../shared/contracts/vj";
import { logWarn } from "../../../shared/observability/logger";
import { createAuthenticatedSocket } from "../../../shared/realtime/authenticatedSocket";
import type {
  AuthenticatedSocket,
  RealtimeIoFactory,
} from "../../../shared/realtime/authenticatedSocket.types";
import { createVjAckSamplingClock } from "./vjAckSamplingClock";
import { vjLocalNow } from "./vjClockSync";
import type {
  VjAckFor,
  VjClientFrameName,
  VjClientPayload,
  VjScreenStatusPayload,
  VjServerFrame,
} from "./vjFrames";
import { createVjSocketProfile, vjConnectionOf } from "./vjSocketProfile";
import {
  VjSendError,
  type VjTransport,
  type VjTransportOptions,
} from "./vjTransport";

export interface VjSocketClientOptions extends VjTransportOptions {
  /** Test seam; defaults to `() => import("socket.io-client").then((module) => module.io)`. */
  loadIo?: () => Promise<RealtimeIoFactory>;
  now?: () => number;
  /** Test seam for clock samples; defaults to `vjLocalNow`. */
  localNow?: () => number;
}

/**
 * One `/vj` socket in one role (screen or remote). The shared Authenticated
 * socket module runs the lifecycle with the VJ profile: it forwards the
 * stage, role, screens and library frames to `onFrame`, attaches again on
 * every (re)connect with a fresh `buildAttachPayload()`, keeps the connection
 * alive past the access token with `session:reauth`, and refreshes the
 * session after a server drop. The VJ clock adapter times every acked emit
 * and runs the `clock:sync` schedule from each connect, handing every sample
 * to `onClockSample` (C 7.2, 7.3). Logs codes and frame names only.
 */
export class VjSocketClient implements VjTransport {
  private readonly connection: AuthenticatedSocket;

  constructor(options: VjSocketClientOptions) {
    this.connection = createAuthenticatedSocket(
      createVjSocketProfile({ buildAttachPayload: options.buildAttachPayload }),
      {
        onFrame: (frameName, payload) =>
          options.onFrame({ event: frameName, payload } as VjServerFrame),
        onStatus: (status) => options.onConnection(vjConnectionOf(status)),
        createClock: createVjAckSamplingClock({
          localNow: options.localNow ?? vjLocalNow,
          onClockSample: options.onClockSample,
        }),
        ...(options.loadIo !== undefined ? { loadIo: options.loadIo } : {}),
        ...(options.now !== undefined ? { now: options.now } : {}),
      },
    );
  }

  connect(): void {
    this.connection.connect();
  }

  async send<Name extends VjClientFrameName>(
    name: Name,
    payload: VjClientPayload<Name>,
  ): Promise<VjAckFor<Name>> {
    const result = await this.connection.request<VjAckFor<Name>>(name, payload);
    if (result.kind === "notReady") throw new VjSendError(name, "disconnected");
    if (result.kind === "timedOut") {
      logWarn("vj: frame ack timed out", { frame: name });
      throw new VjSendError(name, "timeout");
    }
    const settledAck: VjAck<object> | VjReauthAck = result.ack;
    if (!settledAck.ok) {
      logWarn("vj: frame refused", { frame: name, code: settledAck.code });
    }
    return result.ack;
  }

  sendScreenStatus(payload: VjScreenStatusPayload): void {
    this.connection.emit("screen:status", payload);
  }

  dispose(): void {
    this.connection.dispose();
  }
}
