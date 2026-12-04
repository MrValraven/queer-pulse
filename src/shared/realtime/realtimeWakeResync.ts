import type { Socket } from "socket.io-client";
import type { RealtimeWakeCheck } from "./authenticatedSocket.types";

/**
 * What the wake resync reads from and writes to the connection. The
 * connection owns every piece of state; the resync only goes through here.
 */
export interface RealtimeWakePort {
  currentSocket: () => Socket | null;
  /** The client's own socket while the client is open (no refusal, ending or dispose). */
  isCurrentSocket: (socket: Socket) => boolean;
  /** Current and connected. */
  isLiveSocket: (socket: Socket) => boolean;
  hasReconnectTimer: () => boolean;
  isAttached: () => boolean;
  isPingInFlight: () => boolean;
  setPingInFlight: (isInFlight: boolean) => void;
  logReconnect: () => void;
}

/**
 * Resync on wake: a woken or back-online device checks it is still in step
 * with the profile's acked ping. A timeout, or an ack the profile reads as
 * out of step, reconnects, and the reattach replays the state. A device that
 * is down connects at once, unless a reconnect is already scheduled (that
 * path may refresh the session first). Skipped until the socket is attached,
 * and after a refusal or an ending. The ping goes out on the raw socket,
 * outside the clock's ack timing.
 */
export async function resyncAfterWake(
  wake: RealtimeWakeCheck,
  port: RealtimeWakePort,
): Promise<void> {
  const socket = port.currentSocket();
  if (socket === null || !port.isCurrentSocket(socket)) return;
  if (!socket.connected) {
    if (!port.hasReconnectTimer()) socket.connect();
    return;
  }
  // Before the attach ack the attach itself replays the state.
  if (!port.isAttached() || port.isPingInFlight()) return;
  port.setPingInFlight(true);
  let isInStep: boolean;
  try {
    const ack: unknown = await socket
      .timeout(wake.timeoutMs)
      .emitWithAck(wake.pingFrameName, {});
    isInStep = wake.isInStep(ack);
  } catch {
    isInStep = false;
  } finally {
    port.setPingInFlight(false);
  }
  if (isInStep || !port.isLiveSocket(socket)) return;
  port.logReconnect();
  socket.disconnect();
  socket.connect();
}
