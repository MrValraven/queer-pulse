import {
  STOPPED_PLAYER_CLOCK,
  type StudioPlayerActions,
  type StudioPlayerClock,
  type StudioPlayerValue,
} from "./studioPlayerContext";

type BridgeListener = () => void;

interface QueuedPlayerCall {
  run: (actions: StudioPlayerActions) => unknown;
  settle: (result: unknown) => void;
  fail: (error: unknown) => void;
  fallback: unknown;
}

/**
 * The small store between the always-loaded player shell and the lazy player
 * engine. The engine publishes its value and clock here (the shell reads them
 * with useSyncExternalStore and provides both contexts) and registers its
 * actions once its audio engine exists. Calls made before that wait in a
 * queue: registering replays them in order, and a failed engine load settles
 * each one with its fallback.
 */
export interface StudioPlayerEngineBridge {
  subscribeValue: (listener: BridgeListener) => () => void;
  /** null until the engine has published (and again once it unmounts). */
  readValue: () => StudioPlayerValue | null;
  subscribeClock: (listener: BridgeListener) => () => void;
  readClock: () => StudioPlayerClock;
  publishValue: (value: StudioPlayerValue | null) => void;
  publishClock: (clock: StudioPlayerClock) => void;
  /** The engine's actions; replays every queued call. */
  registerActions: (actions: StudioPlayerActions) => void;
  unregisterActions: () => void;
  readActions: () => StudioPlayerActions | null;
  /** Told after the engine registers or unregisters its actions. */
  subscribeActions: (listener: BridgeListener) => () => void;
  /** Runs `run` on the engine's actions once they register. */
  enqueue: <Result>(
    run: (actions: StudioPlayerActions) => Result | Promise<Result>,
    fallback: Result,
  ) => Promise<Result>;
  /** The engine will not load: every queued call settles with its fallback. */
  settleQueuedWithFallbacks: () => void;
}

function createListenerSet() {
  const listeners = new Set<BridgeListener>();
  return {
    subscribe: (listener: BridgeListener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    notify: () => listeners.forEach((listener) => listener()),
  };
}

export function createStudioPlayerEngineBridge(): StudioPlayerEngineBridge {
  const valueListeners = createListenerSet();
  const clockListeners = createListenerSet();
  const actionsListeners = createListenerSet();
  let publishedValue: StudioPlayerValue | null = null;
  let publishedClock: StudioPlayerClock = STOPPED_PLAYER_CLOCK;
  let registeredActions: StudioPlayerActions | null = null;
  let queuedCalls: QueuedPlayerCall[] = [];

  const flushQueuedCalls = (actions: StudioPlayerActions) => {
    const callsToRun = queuedCalls;
    queuedCalls = [];
    for (const call of callsToRun) {
      try {
        call.settle(call.run(actions));
      } catch (error) {
        call.fail(error);
      }
    }
  };

  return {
    subscribeValue: valueListeners.subscribe,
    readValue: () => publishedValue,
    subscribeClock: clockListeners.subscribe,
    readClock: () => publishedClock,
    publishValue: (value) => {
      if (value === publishedValue) return;
      publishedValue = value;
      valueListeners.notify();
    },
    publishClock: (clock) => {
      if (clock === publishedClock) return;
      publishedClock = clock;
      clockListeners.notify();
    },
    registerActions: (actions) => {
      registeredActions = actions;
      flushQueuedCalls(actions);
      actionsListeners.notify();
    },
    unregisterActions: () => {
      registeredActions = null;
      actionsListeners.notify();
    },
    readActions: () => registeredActions,
    subscribeActions: actionsListeners.subscribe,
    enqueue: <Result>(
      run: (actions: StudioPlayerActions) => Result | Promise<Result>,
      fallback: Result,
    ) =>
      new Promise<Result>((resolve, reject) => {
        queuedCalls.push({
          run,
          settle: (result) => resolve(result as Result | Promise<Result>),
          fail: reject,
          fallback,
        });
      }),
    settleQueuedWithFallbacks: () => {
      const callsToSettle = queuedCalls;
      queuedCalls = [];
      for (const call of callsToSettle) call.settle(call.fallback);
    },
  };
}
