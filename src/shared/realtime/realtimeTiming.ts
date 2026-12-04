/**
 * The timings every Authenticated socket shares: ack timeouts, the proactive
 * `session:reauth` schedule and its retries, and the reconnect backoff. VJ
 * and Pulse Live used the same values before the module merged them; this
 * object is the only place those values live, so feature code and specs read
 * them from here.
 */
export const REALTIME_TIMING = {
  /** How long an acked frame (the attach included) waits for its ack. */
  ackTimeoutMs: 5_000,
  /** How long `session:reauth` waits for its ack. */
  reauthAckTimeoutMs: 10_000,
  /** How long before the connection expires the scheduled reauth runs. */
  reauthLeadMs: 60_000,
  /** The shortest wait before a reauth, and the wait before its last retry. */
  reauthMinDelayMs: 5_000,
  /** The wait after a `RATE_LIMITED` reauth refusal. */
  reauthRateLimitedRetryMs: 10_000,
  /** The wait after a first failed ticket mint. */
  ticketMintRetryMs: 5_000,
  /** The first reconnect wait; it doubles on every attempt until the attach. */
  reconnectBaseDelayMs: 2_000,
  /** The longest reconnect wait. */
  reconnectMaxDelayMs: 60_000,
} as const satisfies Record<string, number>;
