import type {
  QuizshowAck,
  QuizshowClientFrameMap,
  QuizshowReauthAck,
  QuizshowServerFrameMap,
  QuizshowSessionPingAck,
} from "../../../shared/contracts/quizshow";

/**
 * The Pulse Live socket frames as the realtime layer reads them. The maps,
 * the payload shapes and the server frame name list come from the generated
 * wire contract (`shared/contracts/quizshow`); this file keeps the helper
 * types built on them and re-exports what its importers read here.
 */
export {
  QUIZSHOW_SERVER_FRAME_NAMES,
  type QuizshowClientFrameMap,
  type QuizshowCorrectAnswerChange,
} from "../../../shared/contracts/quizshow";

/** Every acked client frame; `time:ping` goes out unacked through the ping clock. */
export type QuizshowClientFrameName = keyof QuizshowClientFrameMap;
export type QuizshowClientPayload<Name extends QuizshowClientFrameName> =
  QuizshowClientFrameMap[Name]["payload"];

/**
 * A frame's ack. `session:reauth` acks exactly the backend's
 * `QuizshowReauthAck`: every arm carries the server clock, and a refusal may
 * name a transport code (contract 4.4). Every other frame acks its success
 * fields or a `QuizshowAckFailure`. A generic name reads the ack through the
 * union of every frame's ack; no code builds a concrete ack for a generic
 * name without a cast.
 */
export type QuizshowAckFor<Name extends QuizshowClientFrameName> =
  Name extends "session:reauth"
    ? QuizshowReauthAck
    : QuizshowAck<QuizshowClientFrameMap[Name]["success"]>;

/**
 * The `session:ping` ack as the gateway sends it (contract 6.6): success
 * only, with the server clock and the live phase id. An unadmitted socket
 * gets no ack at all, which the wake check reads as a timeout. A plain type
 * of its own, so the generic `QuizshowAckFor` keeps assigning concrete acks.
 */
export type QuizshowPingAck = QuizshowSessionPingAck;

/** Every server frame the store reads, as `{ event, payload }`. */
export type QuizshowServerFrame = {
  [Event in keyof QuizshowServerFrameMap]: {
    event: Event;
    payload: QuizshowServerFrameMap[Event];
  };
}[keyof QuizshowServerFrameMap];
// `time:probe` (a server emit with an ack) is answered in the socket and never reaches the store.
