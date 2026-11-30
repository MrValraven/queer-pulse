/** Demo only: with `?cinemaAccess=off` the Cinema page offers "Request Cinema
 *  access". The demo has no server, so the request lives in this module. It
 *  resets on a reload, the way a demo session does. Copies
 *  `studioDemoAccessRequest.ts`. */
export interface DemoCinemaAccessRequest {
  hasPendingRequest: boolean;
}

const NO_REQUEST: DemoCinemaAccessRequest = { hasPendingRequest: false };
const PENDING_REQUEST: DemoCinemaAccessRequest = { hasPendingRequest: true };

let current: DemoCinemaAccessRequest = NO_REQUEST;
const listeners = new Set<() => void>();

/** The same object until the request changes, so it is a stable snapshot for
 *  `useSyncExternalStore`. */
export function readDemoCinemaAccessRequest(): DemoCinemaAccessRequest {
  return current;
}

export function subscribeDemoCinemaAccessRequest(
  listener: () => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True puts the member on the list; false cancels the request. */
export function setDemoCinemaAccessRequest(hasPendingRequest: boolean): void {
  current = hasPendingRequest ? PENDING_REQUEST : NO_REQUEST;
  for (const listener of listeners) listener();
}

export function resetDemoCinemaAccessRequestForTests(): void {
  current = NO_REQUEST;
  listeners.clear();
}
