/**
 * VJ wire contract, hand-kept frontend part. Every other VJ contract name
 * comes from the files under `generated/vj/`, which the backend writes with
 * `pnpm run contracts:emit`; the barrel `vj.ts` re-exports both. The names
 * here have no emitted backend source, apart from `isVjSpeed` and
 * `isVjRenderMode`, which are re-exported from the generated
 * `vj-field-checks.ts` so the barrel keeps offering them:
 * - `writeVjBeatPositionAt`: a frontend frame loop helper that writes into a
 *   reused object so each animation frame allocates nothing; the backend only
 *   needs `vjBeatPositionAt`.
 * - `VJ_CLIENT_UPLOAD_CODES` and `VjClientUploadCode`: raised by the browser
 *   while it checks or previews an upload; the server never sends them.
 * - `VjClientFrameNameConst`: the old frontend name for the backend's
 *   `VjClientFrameName` (every client frame name), kept so importers keep
 *   working while `vjFrames.ts` keeps its own acked-only `VjClientFrameName`.
 */

import { VJ_BEATS_PER_BAR, vjBeatMs } from "./generated/vj/vj.contract";
import type {
  VjBeatPosition,
  VjClientFrameName,
  VjTempo,
} from "./generated/vj/vj.contract";

export { isVjRenderMode, isVjSpeed } from "./generated/vj/vj-field-checks";

/** Half a millisecond: boundaries are rounded to whole ms, so a time within
 *  this of a fractional boundary counts as on it. Same value as the private
 *  constant behind the generated `vjBeatPositionAt`. */
const VJ_BOUNDARY_TOLERANCE_MS = 0.5;

/** vjBeatPositionAt written into `out` (and answered), so a frame loop
 *  reuses one object and allocates nothing. */
export function writeVjBeatPositionAt(
  out: VjBeatPosition,
  tempo: VjTempo,
  serverTime: number,
): VjBeatPosition {
  const beatMs = vjBeatMs(tempo.bpm);
  const msSinceDownbeat = serverTime - tempo.downbeatAt;
  const beatIndex = Math.floor(
    (msSinceDownbeat + VJ_BOUNDARY_TOLERANCE_MS) / beatMs,
  );
  out.beatIndex = beatIndex;
  out.barIndex = Math.floor(beatIndex / VJ_BEATS_PER_BAR);
  out.beatInBar =
    ((beatIndex % VJ_BEATS_PER_BAR) + VJ_BEATS_PER_BAR) % VJ_BEATS_PER_BAR;
  out.phase = Math.max(0, msSinceDownbeat / beatMs - beatIndex);
  return out;
}

/** Raised by the frontend only (never sent by the server). */
export const VJ_CLIENT_UPLOAD_CODES = [
  "VJ_UPLOAD_HEVC",
  "VJ_UPLOAD_UNPLAYABLE",
  "VJ_UPLOAD_GIF_DAMAGED",
  "VJ_UPLOAD_THUMBNAIL_FAILED",
  "VJ_PREVIEW_UNSUPPORTED",
  "VJ_PREVIEW_FAILED",
] as const;
export type VjClientUploadCode = (typeof VJ_CLIENT_UPLOAD_CODES)[number];

/** Every client frame name, acked or not (the backend's `VjClientFrameName`). */
export type VjClientFrameNameConst = VjClientFrameName;
