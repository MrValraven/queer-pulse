import type {
  VjLiveDTO,
  VjLiveStoppedDTO,
} from "../../../../shared/contracts/vj";
import { getVjLive, stopVjLive, stopVjLiveConnection } from "../vj.api";
import { loadVjDemoLive } from "./loadVjDemo";

/** The screens and remotes connected right now, and stopping them. */
export interface VjLivePort {
  readonly readLive: (signal?: AbortSignal) => Promise<VjLiveDTO>;
  /** Stops every screen and remote in scope and drops every stage in scope. */
  readonly stopLive: () => Promise<VjLiveStoppedDTO>;
  /** Stops one screen or remote by its connection id. */
  readonly stopLiveConnection: (
    connectionId: string,
  ) => Promise<VjLiveStoppedDTO>;
}

/** Live: each call reaches its VJ endpoint. */
export function httpVjLive(): VjLivePort {
  return {
    readLive: (signal) => getVjLive(signal),
    stopLive: () => stopVjLive(),
    stopLiveConnection: (connectionId) => stopVjLiveConnection(connectionId),
  };
}

/** Demo: each call asks the demo server over the demo channel, and reads
 *  nothing connected while no demo screen or remote is open. The demo calls
 *  keep their default channel, so the signal is unused. */
export function demoVjLive(): VjLivePort {
  return {
    readLive: async () => (await loadVjDemoLive()).demoGetVjLive(),
    stopLive: async () => (await loadVjDemoLive()).demoStopVjLive(),
    stopLiveConnection: async (connectionId) =>
      (await loadVjDemoLive()).demoStopVjLiveConnection(connectionId),
  };
}
