import type { QuizshowAttachRole } from "../../../shared/contracts/quizshow";
import {
  QuizshowSendTimeoutError,
  QuizshowSocketClient,
} from "./quizshowSocket";
import type {
  QuizshowClientFrameName,
  QuizshowClientPayload,
} from "./quizshowFrames";
import {
  QUIZSHOW_TRANSPORT_TIMEOUT,
  type QuizshowSendResult,
  type QuizshowTransport,
} from "./quizshowTransport";

/**
 * The live transport: one `/quizshow` socket per start, for one session in
 * one role. A send while no socket is open, or one whose ack never came
 * back, resolves to `transport_timeout`.
 */
export function createQuizshowSocketTransport(input: {
  sessionId: string;
  role: QuizshowAttachRole;
  deviceTicket: string | null;
}): QuizshowTransport {
  const { sessionId, role, deviceTicket } = input;
  let activeClient: QuizshowSocketClient | null = null;
  return {
    kind: "live",
    start(listeners) {
      const client = new QuizshowSocketClient({
        sessionId,
        role,
        onAction: listeners.onAction,
        onClockOffset: listeners.onClockOffset,
        currentPhaseId: listeners.currentPhaseId,
        deviceTicket,
      });
      activeClient = client;
      client.connect();
      return () => {
        client.dispose();
        if (activeClient === client) activeClient = null;
      };
    },
    async send<Name extends QuizshowClientFrameName>(
      name: Name,
      payload: QuizshowClientPayload<Name>,
    ): Promise<QuizshowSendResult<Name>> {
      const client = activeClient;
      if (client === null) return QUIZSHOW_TRANSPORT_TIMEOUT;
      try {
        return await client.send(name, payload);
      } catch (error) {
        if (error instanceof QuizshowSendTimeoutError) {
          return QUIZSHOW_TRANSPORT_TIMEOUT;
        }
        throw error;
      }
    },
    restart() {
      // A live session restarts on the server only.
    },
  };
}
