import { useEffect, useRef } from "react";
import { clearStudioTrackReveals } from "../../forum/forumWarnings.helpers";
import { clearStudioEpisodeMemory } from "./studioEpisodeMemory";
import {
  clearStudioListeningMemory,
  resumeStudioListeningMemoryWrites,
} from "./studioListeningMemory";
import {
  clearQueueSnapshot,
  clearStudioQueueSnapshots,
} from "./studioQueueStorage";
import { clearStudioWarningConsent } from "./studioWarningGate";

export interface StudioListeningDenialSweepOptions {
  /** True until the engine has published its value (while it is dormant,
   *  still loading, or gone after a crash): from that moment the engine's own
   *  queue persistence runs these same branches. Both may run one transition
   *  at the handover; every clear here is idempotent storage removal. */
  isActive: boolean;
  memberId: string | null;
  demoMode: boolean;
  isSessionSettled: boolean;
  hasAccess: boolean;
  isAccessReadFailed: boolean;
}

/**
 * The listening-memory sweeps of useStudioQueuePersistence, run by the player
 * shell until the lazy engine has published its value (a slow engine load
 * included), so a fresh tab that settles without a grant still clears this
 * device's resume copy and recently played list (and other tabs pause).
 * Same branches, same order, same moments: a
 * switch between demo and live clears every saved queue, and a settled denial
 * clears the listening memory, plus the lost member's saved queue, episode
 * memory, warning consent and uncovered lyrics when this tab had seen that
 * member with access.
 */
export function useStudioListeningDenialSweep(
  options: StudioListeningDenialSweepOptions,
): void {
  const {
    isActive,
    memberId,
    demoMode,
    isSessionSettled,
    hasAccess,
    isAccessReadFailed,
  } = options;
  const previousDemoModeRef = useRef(demoMode);
  const allowedMemberRef = useRef<string | null>(null);

  useEffect(() => {
    if (previousDemoModeRef.current === demoMode) return;
    previousDemoModeRef.current = demoMode;
    if (isActive) clearStudioQueueSnapshots();
  }, [demoMode, isActive]);

  // The allowed member is tracked in every state, so a denial that settles
  // after an engine crash still names the member this tab had seen.
  useEffect(() => {
    if (!isSessionSettled) return;
    if (hasAccess && memberId) {
      allowedMemberRef.current = memberId;
      if (isActive) resumeStudioListeningMemoryWrites();
      return;
    }
    // Access with no member id yet is boot, never a denial; a failed access
    // read is no denial either (see useStudioQueuePersistence).
    if (hasAccess || isAccessReadFailed) return;
    const lostMember = allowedMemberRef.current;
    allowedMemberRef.current = null;
    if (!isActive) return;
    clearStudioListeningMemory();
    if (lostMember) {
      clearQueueSnapshot(lostMember);
      clearStudioEpisodeMemory();
      clearStudioWarningConsent();
      clearStudioTrackReveals();
    }
  }, [isActive, memberId, isSessionSettled, hasAccess, isAccessReadFailed]);
}
