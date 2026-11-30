import type { CinemaPlaybackSession } from "../api/cinema.types";
import type {
  CinemaPlaybackEngineKind,
  CinemaPlayerFailure,
} from "./cinemaPlayer.types";

/** A signed session counts as run out this many milliseconds before its stated expiry. */
const SESSION_EXPIRY_MARGIN_MS = 5_000;

/** `MediaError.MEDIA_ERR_NETWORK`. */
const MEDIA_ERROR_NETWORK_CODE = 2;

/** Native HLS wins wherever the browser has it; hls.js covers the rest through MSE. */
export function cinemaPlaybackEngineOf(support: {
  hasNativeHls: boolean;
  isMseSupported: boolean;
}): CinemaPlaybackEngineKind {
  if (support.hasNativeHls) return "native";
  if (support.isMseSupported) return "hlsjs";
  return "unsupported";
}

export type CinemaHlsErrorVerdict =
  CinemaPlayerFailure | "retry-network" | "retry-media" | "ignore";

/**
 * What the player does with an hls.js `ERROR` event. A 401 or 403 means the
 * signed URLs ran out; a fatal network or media error earns one recovery
 * attempt before the player names it.
 */
export function cinemaVerdictOfHlsError(
  data: {
    fatal: boolean;
    type: string;
    details: string;
    response?: { code?: number };
  },
  attempts: { network: number; media: number },
): CinemaHlsErrorVerdict {
  if (!data.fatal) return "ignore";
  const responseCode = data.response?.code;
  if (responseCode === 401 || responseCode === 403) return "expired";
  if (data.type === "networkError") {
    return attempts.network < 1 ? "retry-network" : "network";
  }
  if (data.type === "mediaError") {
    return attempts.media < 1 ? "retry-media" : "media";
  }
  return "media";
}

/** Names a native `<video>` error, reading a failure after expiry as `expired`. */
export function cinemaFailureOfMediaError(
  code: number | null,
  session: Pick<CinemaPlaybackSession, "expiresAt">,
  nowMs: number,
): CinemaPlayerFailure {
  if (isCinemaSessionExpired(session.expiresAt, nowMs)) return "expired";
  if (code === MEDIA_ERROR_NETWORK_CODE) return "network";
  return "media";
}

/** True at or after `expiresAt` minus five seconds. An unreadable expiry counts as live. */
export function isCinemaSessionExpired(
  expiresAt: string,
  nowMs: number,
): boolean {
  const expiresAtMs = Date.parse(expiresAt);
  if (Number.isNaN(expiresAtMs)) return false;
  return nowMs >= expiresAtMs - SESSION_EXPIRY_MARGIN_MS;
}
