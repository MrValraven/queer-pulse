export interface DemoRequestStore<Snapshot> {
  /** The same object until the request changes, so it is a stable snapshot
   *  for `useSyncExternalStore`. */
  read: () => Snapshot;
  subscribe: (listener: () => void) => () => void;
  /** Replaces the snapshot and tells every listener. */
  set: (next: Snapshot) => void;
  /** Back to `noRequest`, with no listeners left. */
  resetForTests: () => void;
}

/**
 * Demo only: the demo has no server, so an area's access request lives in
 * memory. It resets on a reload, the way a demo session does.
 */
export function createDemoRequestStore<Snapshot>(
  noRequest: Snapshot,
): DemoRequestStore<Snapshot> {
  let current = noRequest;
  const listeners = new Set<() => void>();
  return Object.freeze({
    read: () => current,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set: (next: Snapshot) => {
      current = next;
      for (const listener of listeners) listener();
    },
    resetForTests: () => {
      current = noRequest;
      listeners.clear();
    },
  });
}
