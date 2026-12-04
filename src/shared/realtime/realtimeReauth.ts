import { mintSocketTicket } from "../api/client";
import type {
  RealtimeLogEvent,
  RealtimeMemberCredential,
} from "./authenticatedSocket.types";
import { REALTIME_TIMING } from "./realtimeTiming";

/**
 * Which reauth a timer runs: the one scheduled before the connection expires,
 * the retry after a first failed ticket mint, or the one more try after a
 * reauth ack timeout or a second failed mint. After the last retry the
 * server's drop and the reconnect path take over.
 */
export type RealtimeReauthAttempt = "scheduled" | "mintRetry" | "lastRetry";

type RealtimeReauthReply =
  { ok: true; exp: number } | { ok: false; code: string };

/**
 * One socket's reauth as the connection offers it. The connection owns the
 * reauth timer and every other piece of state; a reauth only goes through
 * here.
 */
export interface RealtimeReauthPort<Refusal extends string> {
  credential: RealtimeMemberCredential<Refusal>;
  /** A live socket, or one an ending holds open: both keep their reauth. */
  isReauthSocket: () => boolean;
  connectionExpiresAt: () => number | null;
  emitAcked: <Ack>(
    frameName: string,
    payload: unknown,
    timeoutMs: number,
  ) => Promise<Ack>;
  scheduleReauth: (delayMs: number, attempt?: RealtimeReauthAttempt) => void;
  scheduleReauthBefore: (expiresAt: number) => void;
  /** Refuses the client, then disconnects the socket. */
  refuseAndDisconnect: (refusal: Refusal) => void;
  log: (event: RealtimeLogEvent) => void;
}

/** Mints a ticket and sends `session:reauth`, as the chat client's proactive reauth does. */
export async function performReauth<Refusal extends string>(
  port: RealtimeReauthPort<Refusal>,
  attempt: RealtimeReauthAttempt,
): Promise<void> {
  if (!port.isReauthSocket()) return;
  let ticket: string;
  try {
    ticket = (await mintSocketTicket()).ticket;
  } catch {
    if (!port.isReauthSocket()) return;
    port.log({ kind: "ticketMintFailed" });
    if (attempt === "scheduled") {
      port.scheduleReauth(REALTIME_TIMING.ticketMintRetryMs, "mintRetry");
    } else if (attempt === "mintRetry") {
      port.scheduleReauth(REALTIME_TIMING.reauthMinDelayMs, "lastRetry");
    }
    return;
  }
  if (!port.isReauthSocket()) return;
  let ack: RealtimeReauthReply;
  try {
    ack = await port.emitAcked<RealtimeReauthReply>(
      "session:reauth",
      { ticket },
      REALTIME_TIMING.reauthAckTimeoutMs,
    );
  } catch {
    if (!port.isReauthSocket()) return;
    port.log({ kind: "reauthTimedOut" });
    if (attempt !== "lastRetry") {
      port.scheduleReauth(REALTIME_TIMING.reauthMinDelayMs, "lastRetry");
    }
    return;
  }
  if (!port.isReauthSocket()) return;
  handleReauthAck(port, ack);
}

function handleReauthAck<Refusal extends string>(
  port: RealtimeReauthPort<Refusal>,
  ack: RealtimeReauthReply,
): void {
  const { credential } = port;
  if (ack.ok) {
    const nextExpiresAt = ack.exp * 1000;
    const connectionExpiresAt = port.connectionExpiresAt();
    // A capped ticket (a Pulse Live helper's): a reauth that cannot move the
    // expiry later would only fire again at once, so the server's drop at
    // the ceiling and the reconnect path take over.
    const isExpiryCapped =
      connectionExpiresAt !== null && nextExpiresAt <= connectionExpiresAt;
    if (credential.shouldStopWhenExpiryCannotMove && isExpiryCapped) return;
    port.scheduleReauthBefore(nextExpiresAt);
    return;
  }
  // The reauth bucket answers with transport codes, outside the feature's own error codes.
  const failureCode = ack.code;
  port.log({ kind: "reauthRefused", code: failureCode });
  if (failureCode === "RATE_LIMITED") {
    port.scheduleReauth(REALTIME_TIMING.reauthRateLimitedRetryMs);
    return;
  }
  const refusal = credential.reauthRefusalOf(failureCode);
  // Every other refusal is followed by the server's drop, which the reconnect path handles.
  if (refusal === null) return;
  port.refuseAndDisconnect(refusal);
}
