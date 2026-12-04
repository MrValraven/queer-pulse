import { createDemoRequestStore } from "../../../shared/grantedArea/createDemoRequestStore";

/** Demo only: with `?cinemaAccess=off` the Cinema page offers "Request Cinema
 *  access". The demo has no server, so the request lives in this module. It
 *  resets on a reload, the way a demo session does. */
export interface DemoCinemaAccessRequest {
  hasPendingRequest: boolean;
}

const NO_REQUEST: DemoCinemaAccessRequest = { hasPendingRequest: false };
const PENDING_REQUEST: DemoCinemaAccessRequest = { hasPendingRequest: true };

const store = createDemoRequestStore<DemoCinemaAccessRequest>(NO_REQUEST);

/** The same object until the request changes, so it is a stable snapshot for
 *  `useSyncExternalStore`. */
export function readDemoCinemaAccessRequest(): DemoCinemaAccessRequest {
  return store.read();
}

export function subscribeDemoCinemaAccessRequest(
  listener: () => void,
): () => void {
  return store.subscribe(listener);
}

/** True puts the member on the list; false cancels the request. */
export function setDemoCinemaAccessRequest(hasPendingRequest: boolean): void {
  store.set(hasPendingRequest ? PENDING_REQUEST : NO_REQUEST);
}

export function resetDemoCinemaAccessRequestForTests(): void {
  store.resetForTests();
}
