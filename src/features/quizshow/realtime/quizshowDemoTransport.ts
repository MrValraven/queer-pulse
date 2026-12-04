import type { QuizshowAttachRole } from "../../../shared/contracts/quizshow";
import type { QuizshowDemoEngine } from "../engine/useQuizshowDemoEngine";
import type {
  QuizshowClientFrameName,
  QuizshowClientPayload,
} from "./quizshowFrames";
import type {
  QuizshowSendResult,
  QuizshowTransport,
} from "./quizshowTransport";

/**
 * The demo transport over an in-browser engine the hook owns. Start seeds
 * each stream with the engine's `session:state` and then subscribes it; the
 * screen stream runs only when the listeners ask for it. The engine keeps no
 * clock offset, so `onClockOffset` never fires.
 */
export function createQuizshowDemoTransport(
  engine: QuizshowDemoEngine,
  role: QuizshowAttachRole,
): QuizshowTransport {
  return {
    kind: "demo",
    start(listeners) {
      listeners.onAction({
        event: "session:state",
        payload: engine.sessionStateFor(role),
      });
      const stopMain = engine.subscribe(listeners.onAction);
      let stopScreen: (() => void) | null = null;
      if (listeners.onScreenAction !== null) {
        listeners.onScreenAction({
          event: "session:state",
          payload: engine.sessionStateFor("screen"),
        });
        stopScreen = engine.subscribeScreen(listeners.onScreenAction);
      }
      return () => {
        stopMain();
        stopScreen?.();
      };
    },
    send<Name extends QuizshowClientFrameName>(
      name: Name,
      payload: QuizshowClientPayload<Name>,
    ): Promise<QuizshowSendResult<Name>> {
      return engine.send(name, payload);
    },
    restart() {
      engine.restart();
    },
  };
}
