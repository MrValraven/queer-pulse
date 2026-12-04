import { createDemoRequestStore } from "../../../shared/grantedArea/createDemoRequestStore";

/** Demo only: with `?studioAccess=off` the Studio page offers "Request Studio
 *  access". The demo has no server, so the request lives in this module. It
 *  resets on a reload, the way a demo session does. */
export interface DemoStudioAccessRequest {
  hasPendingRequest: boolean;
  wantsToRelease: boolean;
}

const NO_REQUEST: DemoStudioAccessRequest = {
  hasPendingRequest: false,
  wantsToRelease: false,
};

const store = createDemoRequestStore<DemoStudioAccessRequest>(NO_REQUEST);

/** The same object until the request changes, so it is a stable snapshot for
 *  `useSyncExternalStore`. */
export function readDemoStudioAccessRequest(): DemoStudioAccessRequest {
  return store.read();
}

export function subscribeDemoStudioAccessRequest(
  listener: () => void,
): () => void {
  return store.subscribe(listener);
}

/** A request puts the member on the list; null cancels it. */
export function setDemoStudioAccessRequest(
  next: { wantsToRelease: boolean } | null,
): void {
  store.set(
    next
      ? { hasPendingRequest: true, wantsToRelease: next.wantsToRelease }
      : NO_REQUEST,
  );
}

export function resetDemoStudioAccessRequestForTests(): void {
  store.resetForTests();
}
