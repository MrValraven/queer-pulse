import type { VjScreenStatusPayload } from "../../../shared/contracts/vj";
import type { VjAckFor, VjClientFrameName, VjClientPayload } from "./vjFrames";
import { VjSocketClient } from "./vjSocket";
import {
  VjSendError,
  type VjTransport,
  type VjTransportOptions,
} from "./vjTransport";

/**
 * The demo transport behind a thin wrapper, so the demo module (its stage
 * server, store and seeds) loads only when a demo mode asks for it and never
 * lands in the live chunk. `connect()` starts the load and attaches once the
 * module is in; until then the connection stays at its initial "connecting"
 * state, nothing sends (a send rejects as disconnected, as an unattached
 * transport does) and `dispose()` before the load ends cancels the connect.
 */
class VjLazyDemoTransport implements VjTransport {
  private readonly options: VjTransportOptions;
  private loadedTransport: VjTransport | null = null;
  private isLoading = false;
  private isDisposed = false;

  constructor(options: VjTransportOptions) {
    this.options = options;
  }

  connect(): void {
    if (this.isLoading || this.isDisposed) return;
    this.isLoading = true;
    import("../demo/vjDemoTransport")
      .then(({ VjDemoTransport }) => {
        if (this.isDisposed) return;
        const demoTransport = new VjDemoTransport(this.options);
        this.loadedTransport = demoTransport;
        demoTransport.connect();
      })
      .catch(() => {
        // The chunk did not load, or the demo transport could not start (no
        // BroadcastChannel, say). Drop what half started, let a later
        // connect() try again and refuse with a reason the stage can show.
        this.isLoading = false;
        const halfStarted = this.loadedTransport;
        this.loadedTransport = null;
        halfStarted?.dispose();
        if (this.isDisposed) return;
        this.options.onConnection({
          status: "refused",
          refusal: "server_error",
          attach: null,
        });
      });
  }

  send<Name extends VjClientFrameName>(
    name: Name,
    payload: VjClientPayload<Name>,
  ): Promise<VjAckFor<Name>> {
    if (this.loadedTransport === null) {
      return Promise.reject(new VjSendError(name, "disconnected"));
    }
    return this.loadedTransport.send(name, payload);
  }

  sendScreenStatus(payload: VjScreenStatusPayload): void {
    this.loadedTransport?.sendScreenStatus(payload);
  }

  dispose(): void {
    this.isDisposed = true;
    this.loadedTransport?.dispose();
    this.loadedTransport = null;
  }
}

/** One factory for both modes: the demo channel transport (loaded on demand) or the live socket. */
export function createVjTransport(
  options: VjTransportOptions & { isDemoMode: boolean },
): VjTransport {
  const { isDemoMode, ...transportOptions } = options;
  return isDemoMode
    ? new VjLazyDemoTransport(transportOptions)
    : new VjSocketClient(transportOptions);
}
