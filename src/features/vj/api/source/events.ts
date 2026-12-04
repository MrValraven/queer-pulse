import type {
  VjEventOptionListDTO,
  VjPackDTO,
  VjPackEventDTO,
} from "../../../../shared/contracts/vj";
import { getVjPackEvent, getVjUpcomingEvents, setVjPackEvent } from "../vj.api";
import { loadVjDemoStore } from "./loadVjDemo";

/** A pack's event card, the pack to event link and the events a pack may
 *  link. */
export interface VjEventsPort {
  readonly readPackEvent: (
    packId: string,
    signal?: AbortSignal,
  ) => Promise<VjPackEventDTO>;
  /** Links the pack to an event; `eventId: null` unlinks it. Answers the
   *  pack. */
  readonly setPackEvent: (
    packId: string,
    body: { eventId: string | null },
  ) => Promise<VjPackDTO>;
  readonly readUpcomingEvents: (
    signal?: AbortSignal,
  ) => Promise<VjEventOptionListDTO>;
}

/** Live: each call reaches its VJ endpoint. */
export function httpVjEvents(): VjEventsPort {
  return {
    readPackEvent: (packId, signal) => getVjPackEvent(packId, signal),
    setPackEvent: (packId, body) => setVjPackEvent(packId, body),
    readUpcomingEvents: (signal) => getVjUpcomingEvents(signal),
  };
}

/** Demo: each call answers from the demo library and its event fixtures. A
 *  refusal the store throws rejects. The signal is unused. */
export function demoVjEvents(): VjEventsPort {
  return {
    readPackEvent: async (packId) =>
      (await loadVjDemoStore()).demoGetVjPackEvent(packId),
    setPackEvent: async (packId, body) =>
      (await loadVjDemoStore()).demoSetVjPackEvent(packId, body),
    readUpcomingEvents: async () =>
      (await loadVjDemoStore()).demoGetVjUpcomingEvents(),
  };
}
