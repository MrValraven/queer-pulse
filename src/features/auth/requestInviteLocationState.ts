/**
 * Router state the request page reads on arrival. The homepage's inline start
 * passes the applicant's name here, in history state only, so it never shows
 * up in a URL, a referrer or a server log.
 */
export interface RequestInviteLocationState {
  requestInviteName?: string;
}

/** The name carried in router state, trimmed; "" when absent or not text. */
export function readRequestInviteName(state: unknown): string {
  if (typeof state !== "object" || state === null) return "";
  const { requestInviteName } = state as RequestInviteLocationState;
  return typeof requestInviteName === "string" ? requestInviteName.trim() : "";
}
