import type { QuizshowAttachRole } from "../../../shared/contracts/quizshow";
import { createAuthenticatedSocket } from "../../../shared/realtime/authenticatedSocket";
import type {
  AuthenticatedSocket,
  RealtimeIoFactory,
} from "../../../shared/realtime/authenticatedSocket.types";
import type { QuizshowClientAction } from "./quizshowClientStore";
import type {
  QuizshowAckFor,
  QuizshowClientFrameName,
  QuizshowClientPayload,
  QuizshowServerFrame,
} from "./quizshowFrames";
import { createQuizshowPingClock } from "./quizshowPingClock";
import {
  createQuizshowSocketProfile,
  quizshowStatusActionOf,
} from "./quizshowSocketProfile";

/** A frame that went out while disconnected, or whose ack never came back in time. */
export class QuizshowSendTimeoutError extends Error {
  constructor(frameName: string) {
    super(`quizshow: ${frameName} got no ack`);
    this.name = "QuizshowSendTimeoutError";
  }
}

export interface QuizshowSocketClientOptions {
  sessionId: string;
  role: QuizshowAttachRole;
  onAction: (action: QuizshowClientAction) => void;
  onClockOffset: (offsetMs: number) => void;
  /** Test seam; defaults to `() => import("socket.io-client").then((module) => module.io)`. */
  loadIo?: () => Promise<RealtimeIoFactory>;
  now?: () => number;
  /** The store cursor's phase id, which the wake resync compares with the
   *  `session:ping` ack (contract 6.6). Absent: only a ping timeout forces a reconnect. */
  currentPhaseId?: () => string | null;
  /**
   * A paired device's ticket (contract 6.5). Role `screen`: sent in the
   * handshake `auth`, and the member reauth stays off (a TV may be signed
   * out). Role `host`: a helper's ticket, sent in the attach payload; the
   * member reauth runs as for any member.
   */
  deviceTicket?: string | null;
}

/**
 * One `/quizshow` socket for one session in one role. The shared
 * Authenticated socket module runs the lifecycle with the quizshow profile:
 * it forwards every server frame to `onAction`, attaches again on every
 * (re)connect so the server replays `session:state`, keeps the connection
 * alive past the access token with `session:reauth`, resyncs on wake with
 * `session:ping` and carries a paired device's ticket (contract 6.3, 6.5,
 * 6.6). The quizshow ping clock answers the gateway's `time:probe` and keeps
 * the clock offset fresh with `time:ping`. Logs codes and ids only.
 */
export class QuizshowSocketClient {
  private readonly connection: AuthenticatedSocket;

  constructor(options: QuizshowSocketClientOptions) {
    this.connection = createAuthenticatedSocket(
      createQuizshowSocketProfile({
        sessionId: options.sessionId,
        role: options.role,
        deviceTicket: options.deviceTicket ?? null,
        ...(options.currentPhaseId !== undefined
          ? { currentPhaseId: options.currentPhaseId }
          : {}),
      }),
      {
        onFrame: (frameName, payload) =>
          options.onAction({
            event: frameName,
            payload,
          } as QuizshowServerFrame),
        onStatus: (status) => {
          const action = quizshowStatusActionOf(status);
          if (action !== null) options.onAction(action);
        },
        createClock: createQuizshowPingClock({
          onClockOffset: options.onClockOffset,
        }),
        ...(options.loadIo !== undefined ? { loadIo: options.loadIo } : {}),
        ...(options.now !== undefined ? { now: options.now } : {}),
      },
    );
  }

  connect(): void {
    this.connection.connect();
  }

  async send<Name extends QuizshowClientFrameName>(
    name: Name,
    payload: QuizshowClientPayload<Name>,
  ): Promise<QuizshowAckFor<Name>> {
    const result = await this.connection.request<QuizshowAckFor<Name>>(
      name,
      payload,
    );
    if (result.kind !== "acked") throw new QuizshowSendTimeoutError(name);
    return result.ack;
  }

  dispose(): void {
    this.connection.dispose();
  }
}
