import type { VjClockSample } from "../../../shared/contracts/vj";
import type {
  RealtimeClock,
  RealtimeClockHost,
  RealtimeClockLink,
} from "../../../shared/realtime/authenticatedSocket.types";
import { REALTIME_TIMING } from "../../../shared/realtime/realtimeTiming";
import { createVjClockSyncSchedule, vjClockSampleOf } from "./vjClockSync";

/**
 * The VJ clock adapter: times every acked emit and hands each sample whose
 * ack carries serverNow to `onClockSample`. Failed acks carry it too
 * (C 7.2), so refusals sample as well. Runs the C 7.3 `clock:sync` schedule
 * from each connect: C 7.3 allows clock:sync before attach, so the clock is
 * warm by the first stage frame. The server clock is read as the client's.
 */
export function createVjAckSamplingClock(input: {
  localNow: () => number;
  onClockSample?: (sample: VjClockSample) => void;
}): (host: RealtimeClockHost) => RealtimeClock {
  return (host) => {
    let latestLink: RealtimeClockLink | null = null;

    /** One `clock:sync`. A timeout or a failed ack is dropped quietly: the next send retries. */
    const sendSync = (): void => {
      const link = latestLink;
      if (link === null || !link.isLive()) return;
      link
        .emitAcked("clock:sync", {}, REALTIME_TIMING.ackTimeoutMs)
        .catch(() => undefined);
    };

    const schedule = createVjClockSyncSchedule(sendSync);

    return {
      register: () => undefined,
      onConnect: (link) => {
        latestLink = link;
        schedule.start();
      },
      onAttached: () => undefined,
      stop: () => schedule.stop(),
      serverNowAt: (clientNow) => clientNow,
      ackTiming: {
        readSentAt: input.localNow,
        observeAck: (sentAt, ack) => {
          const sample = vjClockSampleOf(sentAt, input.localNow(), ack);
          if (sample !== null && !host.isDisposed()) {
            input.onClockSample?.(sample);
          }
        },
      },
    };
  };
}
