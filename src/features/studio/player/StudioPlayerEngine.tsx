import { useEffect, useLayoutEffect, useRef } from "react";
import { useStudioAccess } from "../api/useStudioAccess";
import type {
  StudioAudioEngineFactory,
  StudioDeckRefs,
} from "./studioAudioEngine";
import { StudioEpisodeTracker } from "./StudioEpisodeTracker";
import type { StudioPlayerEngineBridge } from "./studioPlayerEngineBridge";
import {
  STOPPED_PLAYER_CLOCK,
  useStudioPlayerPassive,
} from "./studioPlayerContext";
import { StudioPlayerShortcutsMount } from "./StudioPlayerShortcutsMount";
import { createStableActions } from "./studioStableActions";
import { StudioListeningNotice } from "./ui/StudioListeningNotice";
import { createDefaultAudioEngine } from "./studioWebAudioEngine";
import { useStudioMediaSession } from "./useStudioMediaSession";
import { useStudioPlayback } from "./useStudioPlayback";

export interface StudioPlayerEngineProps {
  bridge: StudioPlayerEngineBridge;
  deckRefs: StudioDeckRefs;
  engineFactory?: StudioAudioEngineFactory;
}

/** The episode tracker runs while a queue exists and the member has access,
 *  as the bar does. */
function StudioEpisodeTrackerGate() {
  const player = useStudioPlayerPassive();
  const { hasAccess } = useStudioAccess();
  return player.hasQueue && hasAccess ? <StudioEpisodeTracker /> : null;
}

/**
 * The player engine, loaded lazily by StudioPlayerProvider (the shell): the
 * queue, the decks' audio engine, persistence, preferences, the sleep timer,
 * the media session, the keyboard shortcuts, the episode tracker and the
 * listening notice. It renders nothing visible; its value and clock reach the
 * shell's contexts through the bridge. Once mounted it stays mounted.
 */
export function StudioPlayerEngine({
  bridge,
  deckRefs,
  engineFactory = createDefaultAudioEngine,
}: StudioPlayerEngineProps) {
  const { value, clock } = useStudioPlayback(engineFactory, deckRefs);
  useStudioMediaSession(value, clock);
  const latestValueRef = useRef(value);

  useLayoutEffect(() => {
    latestValueRef.current = value;
    bridge.publishValue(value);
  }, [bridge, value]);
  useLayoutEffect(() => {
    bridge.publishClock(clock);
  }, [bridge, clock]);
  // An engine that unmounts (a render error) hands the shell back its
  // dormant value.
  useLayoutEffect(
    () => () => {
      bridge.publishValue(null);
      bridge.publishClock(STOPPED_PLAYER_CLOCK);
    },
    [bridge],
  );

  // Declared after useStudioPlayback, so the decks' effect has created the
  // audio engine before queued calls replay: Play next and Add to queue
  // compare the engine at their start with the one after their read.
  useEffect(() => {
    bridge.registerActions(createStableActions(() => latestValueRef.current));
    return () => bridge.unregisterActions();
  }, [bridge]);

  return (
    <>
      <StudioPlayerShortcutsMount />
      <StudioEpisodeTrackerGate />
      {/* Plays its own exit and keeps its live region mounted in both
          modes. */}
      <StudioListeningNotice />
    </>
  );
}
