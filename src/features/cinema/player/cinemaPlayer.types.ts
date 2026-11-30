import type { RefObject } from "react";
import type {
  CinemaContentNote,
  CinemaPlaybackSession,
} from "../api/cinema.types";

/** Why the player stopped. `expired` asks the caller for a fresh session. */
export type CinemaPlayerFailure =
  "unsupported" | "network" | "media" | "expired";

/** How this browser plays HLS: natively, through hls.js, or not at all. */
export type CinemaPlaybackEngineKind = "native" | "hlsjs" | "unsupported";

/** A caption track the player can switch to (matched against the stream). */
export interface CinemaCaptionOption {
  trackId: string;
  language: string;
  label: string;
  isClosedCaptions: boolean;
}

/**
 * Props of `CinemaPlayer` (Task 10). Defined here so member pages can import
 * the type before the component lands; `CinemaPlayer.tsx` re-exports it.
 */
export interface CinemaPlayerProps {
  /** Minted by the caller through a mutation and never cached. A session with a new hlsUrl reloads the stream. */
  session: CinemaPlaybackSession;
  /** The film's title: the video region's accessible name. */
  title: string;
  /** Listed in the gate before the first play of this mount. */
  contentNotes: readonly CinemaContentNote[];
  hasPhotosensitivityWarning: boolean;
  /** Where playback starts. Defaults to session.resumePositionSeconds. */
  startPositionSeconds?: number;
  /** Skip the gate: pass true when swapping in a fresh session after `expired`. Default false. */
  isGatePassed?: boolean;
  /** Attached to the <video>, so the caller's progress hook can read currentTime. */
  videoRef?: RefObject<HTMLVideoElement | null>;
  onResumeApplied?: (positionSeconds: number) => void;
  onTimeUpdate?: (positionSeconds: number) => void;
  onPause?: (positionSeconds: number) => void;
  onEnded?: (positionSeconds: number) => void;
  onGatePassed?: () => void;
  /** The signed session ran out. Mint a new one and render it with startPositionSeconds = positionSeconds and isGatePassed. */
  onSessionExpired: (positionSeconds: number) => void;
  /** Any other unrecoverable failure, after the player shows its own failure panel. */
  onFailure?: (failure: CinemaPlayerFailure) => void;
  /** The gate's secondary action ("Back to the film"). Hidden when absent. */
  onLeaveGate?: () => void;
  /** Demo only: paints session.posterUrl with no stream engine and no network. */
  isStill?: boolean;
}
