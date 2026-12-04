import type { QuizshowClientAction } from "./quizshowClientStore";
import type {
  QuizshowAckFor,
  QuizshowClientFrameName,
  QuizshowClientPayload,
} from "./quizshowFrames";

/** A frame's ack, or the transport's own fault: no ack came back in time. */
export type QuizshowSendResult<Name extends QuizshowClientFrameName> =
  QuizshowAckFor<Name> | { ok: false; code: "transport_timeout" };

/** What a send resolves to when the frame never got an ack. */
export const QUIZSHOW_TRANSPORT_TIMEOUT = {
  ok: false,
  code: "transport_timeout",
} as const;

/** The hook's side of a transport: where frames land and what it reads back. */
export interface QuizshowTransportListeners {
  /** Every frame and status change for this page's role. */
  onAction: (action: QuizshowClientAction) => void;
  /** The big screen's frames, for the remote's preview; null when unused. */
  onScreenAction: ((action: QuizshowClientAction) => void) | null;
  /** The server clock offset, whenever the transport measures one. */
  onClockOffset: (offsetMs: number) => void;
  /** The store cursor's phase id, read by the wake resync (contract 6.6). */
  currentPhaseId: () => string | null;
}

/**
 * One way to reach a Pulse Live session: the live `/quizshow` socket or the
 * in-browser demo engine, behind the same three calls.
 */
export interface QuizshowTransport {
  readonly kind: "live" | "demo";
  /**
   * Opens the connection and starts delivering to `listeners`. Runs once per
   * effect run; the function it returns is its only teardown.
   */
  start(listeners: QuizshowTransportListeners): () => void;
  /**
   * Sends one client frame. Never rejects for a transport fault: a frame with
   * no ack resolves to `transport_timeout`.
   */
  send<Name extends QuizshowClientFrameName>(
    name: Name,
    payload: QuizshowClientPayload<Name>,
  ): Promise<QuizshowSendResult<Name>>;
  /** Demo: plays the session again from the start. Live: does nothing. */
  restart(): void;
}
