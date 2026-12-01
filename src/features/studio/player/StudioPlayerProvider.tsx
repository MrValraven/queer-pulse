import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type LazyExoticComponent,
  type ReactNode,
  type RefObject,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { ErrorBoundary } from "../../../shared/components/feedback/ErrorBoundary";
import {
  reloadForStaleChunk,
  runSpeculativeImport,
} from "../../../shared/lib/staleChunkReload";
import type { StudioPlaybackPreferencesDTO } from "../api/studio.types";
import { studioKeys } from "../api/studioQueryKeys";
import { useStudioAccess } from "../api/useStudioAccess";
import type {
  StudioAudioEngineFactory,
  StudioDeckRefs,
} from "./studioAudioEngine";
import {
  createDormantPlayerValue,
  createQueueingActions,
} from "./studioDormantPlayer";
import {
  primeStudioGesture,
  takePrimedStudioAudioContext,
} from "./studioGestureAudio";
import {
  StudioPlayerClockContext,
  StudioPlayerContext,
  StudioPlayerEngineRequestContext,
} from "./studioPlayerContext";
import type { StudioPlayerEngineProps } from "./StudioPlayerEngine";
import {
  createStudioPlayerEngineBridge,
  type StudioPlayerEngineBridge,
} from "./studioPlayerEngineBridge";
import { StudioPlayerSurfaceProvider } from "./StudioPlayerSurfaceProvider";
import { readQueueSnapshot } from "./studioQueueStorage";
import { createStableActions } from "./studioStableActions";
import { useStudioListeningDenialSweep } from "./useStudioListeningDenialSweep";

type StudioPlayerEngineComponent =
  | ComponentType<StudioPlayerEngineProps>
  | LazyExoticComponent<ComponentType<StudioPlayerEngineProps>>;

/** "user": a member's action (a stale chunk reloads the page, as a lazy
 *  route does). "background": a Studio reader or a saved queue (a failure
 *  stays silent and the player stays dormant). */
type StudioEngineRequestKind = "user" | "background";

interface StudioEngineSlot {
  Component: StudioPlayerEngineComponent;
  /** Keys the boundary, so a retry after a failure starts clean. */
  attempt: number;
  hasFailed: boolean;
}

type StudioPlayerEngineModule = typeof import("./StudioPlayerEngine");

const loadEngineModule = () => import("./StudioPlayerEngine");

/** A background load runs as a speculative import, so a stale chunk fails it
 *  quietly and never reloads the tab; a member's load stays outside it and
 *  reloads through reloadForStaleChunk below. Typed loosely on purpose: a
 *  global preload handler that starts a reload resolves the import empty. */
function importEngineModule(
  kind: StudioEngineRequestKind,
): Promise<StudioPlayerEngineModule | undefined> {
  return kind === "background"
    ? runSpeculativeImport(loadEngineModule)
    : loadEngineModule();
}

function createLazyEngine(
  kind: StudioEngineRequestKind,
): StudioPlayerEngineComponent {
  return lazy(async () => {
    try {
      const engineModule = await importEngineModule(kind);
      // Counts as a failed load, so the boundary settles it like any other.
      if (!engineModule?.StudioPlayerEngine)
        throw new Error(
          "The Studio player engine chunk resolved without its module: a stale-chunk reload is already underway.",
        );
      return { default: engineModule.StudioPlayerEngine };
    } catch (error) {
      if (kind === "user" && reloadForStaleChunk())
        // A reload is underway: stay pending so nothing renders meanwhile.
        return new Promise<never>(() => {});
      throw error;
    }
  });
}

/** A primed context the engine never adopted is closed. Never throws. */
function closeUnadoptedAudioContext(): void {
  try {
    void takePrimedStudioAudioContext()
      ?.close()
      .catch(() => undefined);
  } catch {
    // Nothing open to close.
  }
}

/**
 * Which engine is mounted, if any. Sticky once requested; a failure (a chunk
 * that will not load, or an engine that throws) settles the queued calls with
 * their fallbacks, closes a primed audio context and leaves the player
 * dormant until the next member action asks again. A member action made while
 * a background load is on its way gets one more try, with the member's
 * stale-chunk reload, when that load fails before the engine ever published.
 * An engine that crashes after it published never remounts on its own.
 */
function useStudioEngineLoader(input: {
  bridge: StudioPlayerEngineBridge;
  mountEngine: "onDemand" | "immediately";
  engineComponent: StudioPlayerEngineComponent | undefined;
}) {
  const { bridge, mountEngine, engineComponent } = input;
  const isImmediate = mountEngine === "immediately";
  const [slot, setSlot] = useState<StudioEngineSlot | null>(() =>
    isImmediate
      ? {
          Component: engineComponent ?? createLazyEngine("background"),
          attempt: 0,
          hasFailed: false,
        }
      : null,
  );
  const phaseRef = useRef<"dormant" | "requested" | "failed">(
    isImmediate ? "requested" : "dormant",
  );
  /** True while the attempt on its way may reload the page on failure. */
  const isReloadingAttemptRef = useRef(false);
  const hasMemberWaitingRef = useRef(false);
  /** True once the current attempt's engine has published its value. */
  const hasAttemptPublishedRef = useRef(false);
  const engineComponentRef = useRef(engineComponent);
  useEffect(() => {
    engineComponentRef.current = engineComponent;
  });

  useEffect(() => {
    const noteEngineArrival = () => {
      if (bridge.readValue() !== null) hasAttemptPublishedRef.current = true;
      if (bridge.readActions() === null) return;
      // The queued calls have replayed: no member waits on this attempt now.
      isReloadingAttemptRef.current = false;
      hasMemberWaitingRef.current = false;
    };
    const unsubscribeValue = bridge.subscribeValue(noteEngineArrival);
    const unsubscribeActions = bridge.subscribeActions(noteEngineArrival);
    // An engine rendered at mount published before this effect subscribed.
    noteEngineArrival();
    return () => {
      unsubscribeValue();
      unsubscribeActions();
    };
  }, [bridge]);

  const requestEngine = useCallback((kind: StudioEngineRequestKind) => {
    const phase = phaseRef.current;
    const isMemberRequest = kind === "user";
    if (phase === "requested") {
      if (isMemberRequest) hasMemberWaitingRef.current = true;
      return;
    }
    if (phase === "failed" && !isMemberRequest) return;
    phaseRef.current = "requested";
    isReloadingAttemptRef.current = isMemberRequest;
    hasMemberWaitingRef.current = isMemberRequest;
    hasAttemptPublishedRef.current = false;
    const Component = engineComponentRef.current ?? createLazyEngine(kind);
    setSlot((previous) => ({
      Component,
      attempt: (previous?.attempt ?? 0) + 1,
      hasFailed: false,
    }));
  }, []);

  const handleFailure = useCallback(() => {
    phaseRef.current = "failed";
    const shouldRetryForMember =
      !hasAttemptPublishedRef.current &&
      hasMemberWaitingRef.current &&
      !isReloadingAttemptRef.current;
    if (shouldRetryForMember) {
      // The queued calls keep waiting for the member's own attempt.
      requestEngine("user");
      return;
    }
    isReloadingAttemptRef.current = false;
    hasMemberWaitingRef.current = false;
    bridge.settleQueuedWithFallbacks();
    closeUnadoptedAudioContext();
    setSlot((previous) => previous && { ...previous, hasFailed: true });
  }, [bridge, requestEngine]);

  return { slot, requestEngine, handleFailure };
}

/** Renders nothing; reports the boundary's catch once. */
function StudioEngineFailureReporter({ onFailure }: { onFailure: () => void }) {
  useEffect(() => {
    onFailure();
  }, [onFailure]);
  return null;
}

const StudioPlayerEngineSlot = memo(function StudioPlayerEngineSlot({
  slot,
  bridge,
  deckRefs,
  engineFactory,
  onFailure,
}: {
  slot: StudioEngineSlot | null;
  bridge: StudioPlayerEngineBridge;
  deckRefs: StudioDeckRefs;
  engineFactory: StudioAudioEngineFactory | undefined;
  onFailure: () => void;
}) {
  if (!slot || slot.hasFailed) return null;
  const { Component } = slot;
  return (
    <ErrorBoundary
      key={slot.attempt}
      level="app"
      fallback={() => <StudioEngineFailureReporter onFailure={onFailure} />}
    >
      <Suspense fallback={null}>
        <Component
          bridge={bridge}
          deckRefs={deckRefs}
          engineFactory={engineFactory}
        />
      </Suspense>
    </ErrorBoundary>
  );
});

/** The two hidden decks. The engine sets crossOrigin itself, only where Web
 *  Audio runs, so plain playback keeps byte-range requests working. */
function StudioPlayerDecks({
  firstDeckRef,
  secondDeckRef,
}: {
  firstDeckRef: RefObject<HTMLAudioElement | null>;
  secondDeckRef: RefObject<HTMLAudioElement | null>;
}) {
  return (
    <div hidden>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- music with no spoken track to caption; the track page shows the lyrics as text. */}
      <audio ref={firstDeckRef} preload="auto" x-webkit-airplay="allow" />
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- the second deck of the same player. */}
      <audio ref={secondDeckRef} preload="auto" x-webkit-airplay="allow" />
    </div>
  );
}

/** The playhead, subscribed on its own so a tick re-renders only clock
 *  readers. */
function StudioPlayerClockProvider({
  bridge,
  children,
}: {
  bridge: StudioPlayerEngineBridge;
  children: ReactNode;
}) {
  const clock = useSyncExternalStore(bridge.subscribeClock, bridge.readClock);
  return (
    <StudioPlayerClockContext.Provider value={clock}>
      {children}
    </StudioPlayerClockContext.Provider>
  );
}

/** Signed in with a grant, and whether the session has settled, as the
 *  engine's queue persistence reads them. */
function useStudioPlayerSession() {
  const { demoMode } = useDemoMode();
  const { loggedIn, checking, user } = useAuth();
  const access = useStudioAccess();
  return {
    memberId: user?.id ?? null,
    demoMode,
    isSessionSettled: !checking && !access.isPending,
    hasAccess: loggedIn && access.status === "granted",
    isAccessReadFailed: access.isReadFailed,
  };
}

const NO_SUBSCRIPTION = () => () => {};
const READ_NOTHING = () => undefined;

/** The member's playback row as the query cache holds it now (Studio readers
 *  and the engine's settings query fill it), so the dormant value hides what
 *  the member hides. Reads the cache only, with no fetch and no engine
 *  import; listens only while `shouldRead` holds (the engine not published). */
function useCachedStudioPlaybackRow(
  demoMode: boolean,
  shouldRead: boolean,
): StudioPlaybackPreferencesDTO | undefined {
  const queryClient = useQueryClient();
  const subscribe = useCallback(
    (listener: () => void) => queryClient.getQueryCache().subscribe(listener),
    [queryClient],
  );
  const readRow = useCallback(
    () =>
      queryClient.getQueryData<StudioPlaybackPreferencesDTO>(
        studioKeys.playback(demoMode),
      ),
    [queryClient, demoMode],
  );
  return useSyncExternalStore(
    shouldRead ? subscribe : NO_SUBSCRIPTION,
    shouldRead ? readRow : READ_NOTHING,
  );
}

export interface StudioPlayerProviderProps {
  children: ReactNode;
  /** Tests pass a fake audio engine; the app uses the default. */
  engineFactory?: StudioAudioEngineFactory;
  /** "onDemand" (the app): the engine loads when a Studio reader mounts, a
   *  saved queue waits, or a player action runs. "immediately": at mount. */
  mountEngine?: "onDemand" | "immediately";
  /** Tests pass the statically imported StudioPlayerEngine, so the first
   *  render already runs it; the app loads it lazily. */
  engineComponent?: ComponentType<StudioPlayerEngineProps>;
}

/**
 * One player for the whole app: two <audio> decks, the queue, the play state.
 * Mounted in App's DataProviders so a track keeps playing on every page. This
 * shell stays small: the engine (queue, audio, persistence, media session,
 * shortcuts) loads on first need and serves the same contexts through the
 * bridge; until then a dormant value answers, and its actions prime the
 * decks inside the member's gesture, ask for the engine and replay on it.
 */
export function StudioPlayerProvider({
  children,
  engineFactory,
  mountEngine = "onDemand",
  engineComponent,
}: StudioPlayerProviderProps) {
  const firstDeckRef = useRef<HTMLAudioElement | null>(null);
  const secondDeckRef = useRef<HTMLAudioElement | null>(null);
  const deckRefs = useMemo<StudioDeckRefs>(
    () => [firstDeckRef, secondDeckRef],
    [],
  );
  const [bridge] = useState(createStudioPlayerEngineBridge);
  const { slot, requestEngine, handleFailure } = useStudioEngineLoader({
    bridge,
    mountEngine,
    engineComponent,
  });
  const session = useStudioPlayerSession();
  const demoModeRef = useRef(session.demoMode);
  useEffect(() => {
    demoModeRef.current = session.demoMode;
  });

  // eslint-disable-next-line react-hooks/refs -- the deck and demo refs are read only when an action runs, from a handler or an effect
  const [shellActions] = useState(() => {
    const queueingActions = createQueueingActions({
      primeGesture: () =>
        primeStudioGesture([firstDeckRef.current, secondDeckRef.current], {
          withAudioContext: !demoModeRef.current,
        }),
      requestEngine: () => requestEngine("user"),
      enqueue: bridge.enqueue,
    });
    return createStableActions(() => bridge.readActions() ?? queueingActions);
  });
  const engineValue = useSyncExternalStore(
    bridge.subscribeValue,
    bridge.readValue,
  );
  const hasEnginePublished = engineValue !== null;
  const cachedPlaybackRow = useCachedStudioPlaybackRow(
    session.demoMode,
    !hasEnginePublished,
  );
  const dormantValue = useMemo(
    () => createDormantPlayerValue(shellActions, cachedPlaybackRow),
    [shellActions, cachedPlaybackRow],
  );
  // The shell's action proxies on every value, so an action's identity holds
  // across the engine's arrival.
  const value = useMemo(
    () => (engineValue ? { ...engineValue, ...shellActions } : dormantValue),
    [engineValue, shellActions, dormantValue],
  );
  const requestEngineForReader = useCallback(
    () => requestEngine("background"),
    [requestEngine],
  );

  const isEngineOnItsWay = slot !== null && !slot.hasFailed;
  // Runs through a slow engine load too: the engine's own sweep starts fresh
  // on mount and sees nothing that settled before it.
  useStudioListeningDenialSweep({ ...session, isActive: !hasEnginePublished });
  const { memberId, isSessionSettled, hasAccess, demoMode } = session;
  useEffect(() => {
    if (isEngineOnItsWay || !isSessionSettled || !hasAccess || !memberId)
      return;
    // A saved queue (this tab's, or the resume copy) restores paused, so
    // the bar shows again after a reload.
    if (readQueueSnapshot(memberId) !== null) requestEngine("background");
  }, [
    isEngineOnItsWay,
    isSessionSettled,
    hasAccess,
    memberId,
    demoMode,
    requestEngine,
  ]);

  return (
    <StudioPlayerEngineRequestContext.Provider value={requestEngineForReader}>
      <StudioPlayerContext.Provider value={value}>
        <StudioPlayerClockProvider bridge={bridge}>
          <StudioPlayerSurfaceProvider hasQueue={value.hasQueue}>
            <StudioPlayerEngineSlot
              slot={slot}
              bridge={bridge}
              deckRefs={deckRefs}
              engineFactory={engineFactory}
              onFailure={handleFailure}
            />
            {children}
            <StudioPlayerDecks
              firstDeckRef={firstDeckRef}
              secondDeckRef={secondDeckRef}
            />
          </StudioPlayerSurfaceProvider>
        </StudioPlayerClockProvider>
      </StudioPlayerContext.Provider>
    </StudioPlayerEngineRequestContext.Provider>
  );
}
