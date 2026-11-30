/**
 * What the post-sign-in loader's design receives from the RoomLoader shell,
 * which owns the lifecycle (mount, enter, the step timer, the session-check
 * hold, exit, unmount), plus the timing both sides share.
 */
export interface RoomLoaderDesignProps {
  /** How many steps have finished: 0 on mount, `stepLabels.length` once all are done. */
  step: number;
  /** The translated step lines, in order. */
  stepLabels: readonly string[];
  /**
   * False until the design has painted its hidden starting state, true while
   * on screen, and false again during the exit.
   */
  isShown: boolean;
  /** True from the moment the loader starts leaving until it unmounts ({@link ROOM_LOADER_EXIT_MS}). */
  isExiting: boolean;
}

/** How long the exit lasts; the design must finish its exit animation inside this. */
export const ROOM_LOADER_EXIT_MS = 700;
/** How long each step stays active before it is marked done. */
export const ROOM_LOADER_STEP_MS = 750;
/** The hold after the last step before the loader leaves. */
export const ROOM_LOADER_FINISH_HOLD_MS = 600;
