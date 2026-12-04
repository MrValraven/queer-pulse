import type { SourceScope } from "../../../../shared/api/sourceScope";
import type { CinemaAdminAccessPort } from "./access";
import type { CinemaAdminCurationPort } from "./curation";
import type { CinemaAdminQueuesPort } from "./queues";
import type { CinemaAdminTitlePartsPort } from "./titleParts";
import type { CinemaAdminTitlesPort } from "./titles";

/**
 * What the adapter behind the Cinema staff console can do, named after the
 * behaviour each flag switches.
 */
export interface CinemaAdminSourceCapabilities {
  /**
   * The console's records live on a server: a store read goes stale after
   * 30 seconds, and a write follows up by reading what it touched again
   * (a failed reorder refetches the collections, a grant invalidates the
   * member's access and the request list). Without it the demo store is the
   * only record: reads never go stale, and a write patches the other cached
   * reads itself, since a refetch would resolve the store and undo nothing.
   */
  readonly isServerKept: boolean;
  /**
   * The preview and screener dialogs stream the film through Mux. Without it
   * the player paints the still, since a demo playback id names no stream.
   */
  readonly hasStreamingPlayback: boolean;
}

/** What the live adapter can do: the records are on the server and the
 *  player streams through Mux. */
export const LIVE_CINEMA_ADMIN_CAPABILITIES: CinemaAdminSourceCapabilities = {
  isServerKept: true,
  hasStreamingPlayback: true,
};

/** What the demo adapter can do: the demo store is the only record and a
 *  demo playback id names no stream. */
export const DEMO_CINEMA_ADMIN_CAPABILITIES: CinemaAdminSourceCapabilities = {
  isServerKept: false,
  hasStreamingPlayback: false,
};

/**
 * The Cinema staff console's one data port (ADR 0002).
 * `useCinemaAdminWorkspace` picks the adapter once; every console hook reads
 * through it and never asks which one it got. One area file per part of the
 * console under `source/`.
 */
export type CinemaAdminSource = {
  readonly scope: SourceScope;
  readonly capabilities: CinemaAdminSourceCapabilities;
} & CinemaAdminTitlesPort &
  CinemaAdminTitlePartsPort &
  CinemaAdminCurationPort &
  CinemaAdminQueuesPort &
  CinemaAdminAccessPort;
