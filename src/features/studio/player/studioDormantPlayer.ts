import {
  DEFAULT_STUDIO_PLAYBACK,
  type StudioPlaybackPreferencesDTO,
} from "../api/studio.types";
import type {
  StudioPlaybackSettings,
  StudioPlayerActions,
  StudioPlayerValue,
} from "./studioPlayerContext";
import { readPlayerPreferences } from "./studioPlayerPreferences";

/**
 * What the player shell serves before the lazy engine has mounted: an empty
 * queue, idle, the device preferences and the member's server settings as the
 * query cache already holds them (the defaults until the first read lands), so
 * a member who hides explicit tracks never sees them shown for a moment. Kept
 * free of engine imports, since it lives in the entry chunk.
 */
export function createDormantPlayerValue(
  actions: StudioPlayerActions,
  cachedPlaybackRow: StudioPlaybackPreferencesDTO | undefined,
): StudioPlayerValue {
  const playbackRow = cachedPlaybackRow ?? DEFAULT_STUDIO_PLAYBACK;
  // The same reading as the engine's useStudioPlayerPreferences.
  const playbackSettings: StudioPlaybackSettings = {
    autoplayNext: playbackRow.autoplayNext,
    hideExplicit: playbackRow.hideExplicit,
    askBeforeWarnings: playbackRow.askBeforeWarnings !== false,
  };
  return {
    ...actions,
    status: "idle",
    queue: {
      source: null,
      current: null,
      userItems: [],
      upcomingSourceItems: [],
      isShuffled: false,
      repeat: "off",
    },
    hasQueue: false,
    currentItem: null,
    hasPrevious: false,
    hasNext: false,
    pendingWarning: null,
    isCurrentRelease: () => false,
    isCurrentTrack: () => false,
    preferences: {
      ...readPlayerPreferences(),
      crossfadeSeconds: playbackRow.crossfadeSeconds,
    },
    playbackSettings,
    radio: null,
    isPlainMode: false,
    sleepTimer: null,
    remote: { isAvailable: false, isConnected: false },
    currentWaveform: null,
    currentChapters: null,
    currentSyncedLyrics: null,
  };
}

export interface StudioQueueingActionDependencies {
  /** Synchronous gesture work (decks primed, audio context opened). */
  primeGesture: () => void;
  /** Asks the shell to mount the engine; a no-op once it is on its way. */
  requestEngine: () => void;
  enqueue: <Result>(
    run: (actions: StudioPlayerActions) => Result | Promise<Result>,
    fallback: Result,
  ) => Promise<Result>;
}

/**
 * The actions a dormant player serves. Each one asks for the engine, then
 * waits in the bridge's queue and replays on the engine's own actions once
 * they register. The actions that can start playback (the ones whose engine
 * version unlocks audio) first run the gesture-critical prime inside the
 * member's click, before anything else; the rest open no audio context.
 * Async actions hand back the replayed promise; when the engine never loads
 * they settle as no-ops (Play next and Add to queue resolve false).
 */
export function createQueueingActions(
  dependencies: StudioQueueingActionDependencies,
): StudioPlayerActions {
  const { primeGesture, requestEngine, enqueue } = dependencies;
  const replay = (run: (actions: StudioPlayerActions) => void) => {
    requestEngine();
    void enqueue(run, undefined).catch(() => undefined);
  };
  const replayStarting = (run: (actions: StudioPlayerActions) => void) => {
    primeGesture();
    replay(run);
  };
  const replayStartingAsync = <Result>(
    run: (actions: StudioPlayerActions) => Promise<Result>,
    fallback: Result,
  ) => {
    primeGesture();
    requestEngine();
    return enqueue(run, fallback);
  };
  return {
    playRelease: (releaseId, startTrackId, startAtSeconds) =>
      replayStartingAsync(
        (actions) =>
          actions.playRelease(releaseId, startTrackId, startAtSeconds),
        undefined,
      ),
    playReleases: (releaseIds) =>
      replayStartingAsync(
        (actions) => actions.playReleases(releaseIds),
        undefined,
      ),
    playTracks: (items, startTrackId, source, startAtSeconds) =>
      replayStartingAsync(
        (actions) =>
          actions.playTracks(items, startTrackId, source, startAtSeconds),
        undefined,
      ),
    togglePlay: () => replayStarting((actions) => actions.togglePlay()),
    next: () => replayStarting((actions) => actions.next()),
    previous: () => replayStarting((actions) => actions.previous()),
    seek: (seconds) => replay((actions) => actions.seek(seconds)),
    retry: () => replayStarting((actions) => actions.retry()),
    stop: () => replay((actions) => actions.stop()),
    playWarnedTrack: () =>
      replayStarting((actions) => actions.playWarnedTrack()),
    // Skip loads the next playable item, so the engine unlocks there too.
    skipWarnedTrack: () =>
      replayStarting((actions) => actions.skipWarnedTrack()),
    playNext: (trackId) =>
      replayStartingAsync((actions) => actions.playNext(trackId), false),
    addToQueue: (trackId) =>
      replayStartingAsync((actions) => actions.addToQueue(trackId), false),
    moveUserItem: (fromIndex, toIndex) =>
      replay((actions) => actions.moveUserItem(fromIndex, toIndex)),
    moveUpcomingSourceItem: (fromIndex, toIndex) =>
      replay((actions) => actions.moveUpcomingSourceItem(fromIndex, toIndex)),
    removeEntry: (queueEntryId) =>
      replay((actions) => actions.removeEntry(queueEntryId)),
    // An empty queue has no removed entry to put back.
    restoreQueueEntry: () => false,
    clearUserQueue: () => replay((actions) => actions.clearUserQueue()),
    playEntry: (queueEntryId) =>
      replayStarting((actions) => actions.playEntry(queueEntryId)),
    toggleShuffle: () => replay((actions) => actions.toggleShuffle()),
    cycleRepeat: () => replay((actions) => actions.cycleRepeat()),
    setVolume: (volume) => replay((actions) => actions.setVolume(volume)),
    toggleMute: () => replay((actions) => actions.toggleMute()),
    setCrossfadeSeconds: (seconds) =>
      replay((actions) => actions.setCrossfadeSeconds(seconds)),
    setLoudnessEven: (isEven) =>
      replay((actions) => actions.setLoudnessEven(isEven)),
    startSleepTimer: (option) =>
      replay((actions) => actions.startSleepTimer(option)),
    cancelSleepTimer: () => replay((actions) => actions.cancelSleepTimer()),
    promptRemotePlayback: () =>
      replay((actions) => actions.promptRemotePlayback()),
  };
}
