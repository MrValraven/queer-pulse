import type { QuizshowTimePong } from "../../../shared/contracts/quizshow";
import type {
  RealtimeClock,
  RealtimeClockHost,
  RealtimeClockLink,
} from "../../../shared/realtime/authenticatedSocket.types";
import {
  QUIZSHOW_CLOCK_PING_COUNT,
  QUIZSHOW_CLOCK_PING_GAP_MS,
  QUIZSHOW_CLOCK_RESYNC_MS,
  QUIZSHOW_CLOCK_SAMPLES_KEPT,
} from "../quizshow.constants";
import {
  estimateClockOffset,
  serverNow,
  type QuizshowClockSample,
} from "./quizshowClock";

function isTimePong(value: unknown): value is QuizshowTimePong {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.clientSentAt === "number" &&
    typeof candidate.serverReceivedAt === "number" &&
    typeof candidate.serverSentAt === "number"
  );
}

/**
 * The Pulse Live clock adapter: keeps the clock offset fresh with
 * `time:ping` rounds from every attach (contract 6.3) and answers the
 * gateway's `time:probe`. Every new offset goes to `onClockOffset`, then
 * may bring the scheduled reauth forward. Acked emits go out untimed.
 */
export function createQuizshowPingClock(input: {
  onClockOffset: (offsetMs: number) => void;
}): (host: RealtimeClockHost) => RealtimeClock {
  return (host) => {
    let clockResyncTimer: ReturnType<typeof setTimeout> | null = null;
    let clockPingTimers: ReturnType<typeof setTimeout>[] = [];
    let clockSamples: QuizshowClockSample[] = [];
    /** The latest offset sent to `onClockOffset`; 0 until the first pong. */
    let clockOffsetMs = 0;
    let hasClockOffset = false;
    /** Whether an offset already existed when this clock round started; such a round waits for its samples. */
    let hasRoundBaseline = false;

    const clearClockTimers = (): void => {
      for (const pingTimer of clockPingTimers) clearTimeout(pingTimer);
      clockPingTimers = [];
      if (clockResyncTimer !== null) clearTimeout(clockResyncTimer);
      clockResyncTimer = null;
    };

    /** Five pings, QUIZSHOW_CLOCK_PING_GAP_MS apart, then a new round every QUIZSHOW_CLOCK_RESYNC_MS. */
    const startClockRound = (link: RealtimeClockLink): void => {
      clearClockTimers();
      clockSamples = [];
      hasRoundBaseline = hasClockOffset;
      for (
        let pingIndex = 0;
        pingIndex < QUIZSHOW_CLOCK_PING_COUNT;
        pingIndex += 1
      ) {
        const pingTimer = setTimeout(() => {
          if (!link.isLive()) return;
          link.emit("time:ping", { clientSentAt: host.now() });
        }, pingIndex * QUIZSHOW_CLOCK_PING_GAP_MS);
        clockPingTimers.push(pingTimer);
      }
      clockResyncTimer = setTimeout(() => {
        clockResyncTimer = null;
        if (link.isLive()) startClockRound(link);
      }, QUIZSHOW_CLOCK_RESYNC_MS);
    };

    /**
     * The first round reports every pong. Every later round keeps the
     * previous offset until it holds QUIZSHOW_CLOCK_SAMPLES_KEPT samples, so one
     * slow pong after a resync or a reconnect never moves the countdowns.
     * The link drops pongs from a stale socket or a disposed client.
     */
    const handlePong = (pong: unknown): void => {
      if (host.isDisposed() || !isTimePong(pong)) return;
      clockSamples.push({
        clientSentAt: pong.clientSentAt,
        serverReceivedAt: pong.serverReceivedAt,
        serverSentAt: pong.serverSentAt,
        clientReceivedAt: host.now(),
      });
      if (
        hasRoundBaseline &&
        clockSamples.length < QUIZSHOW_CLOCK_SAMPLES_KEPT
      ) {
        return;
      }
      clockOffsetMs = estimateClockOffset(clockSamples);
      hasClockOffset = true;
      input.onClockOffset(clockOffsetMs);
      host.onOffsetChanged();
    };

    return {
      register: (link) => {
        link.onFrame("time:pong", (pong) => handlePong(pong));
        // The gateway measures round trips itself (contract 6.3): answer at once;
        // the probe never reaches the store.
        link.onServerRequest("time:probe", (_probe, ack) => {
          ack?.({});
        });
      },
      onConnect: () => undefined,
      onAttached: (link) => startClockRound(link),
      stop: clearClockTimers,
      serverNowAt: (clientNow) => serverNow(clientNow, clockOffsetMs),
      ackTiming: null,
    };
  };
}
