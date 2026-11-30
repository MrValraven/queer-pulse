import {
  completePaymentLink,
  paymentLinkHost,
  paymentLinkProblem,
  type PaymentLinkProblem,
} from "./paymentDetails";

/**
 * The page on another site where guests RSVP to an event (Shotgun,
 * Eventbrite, a ticket shop). The server validates it exactly like the
 * payment link (`@IsUrl` with `https` only, `@MaxLength(500)`), so these read
 * the same rules through the payment link's own helpers.
 *
 * DISPLAY ONLY. QueerPulse never learns whether someone RSVP'd over there, so
 * nothing rendering this link may claim it does.
 *
 * Shared by the create wizard, the edit-details modal and the event page.
 */

/** The backend's `@MaxLength(500)` on `externalRsvpUrl`. */
export const MAX_EXTERNAL_RSVP_URL_LENGTH = 500;

/** The message each problem shows under the RSVP link field, in the wizard
 *  and in the edit-details modal alike. */
export const EXTERNAL_RSVP_LINK_PROBLEM_KEYS: Record<
  PaymentLinkProblem,
  string
> = {
  notHttps: "gatherings:create.v2.who.externalRsvpLinkNotHttps",
  noDomain: "gatherings:create.v2.who.externalRsvpLinkNoDomain",
  tooLong: "gatherings:create.v2.who.externalRsvpLinkTooLong",
  unparseable: "gatherings:create.v2.who.externalRsvpLinkUnparseable",
};

/** The wizard's anchor for the RSVP link input, the id a readiness row or a
 *  chapter's "Still needed" line jumps to. It sits beside `GATE_ANCHOR`'s
 *  ids and follows their `cg-gate-` naming. */
export const EXTERNAL_RSVP_LINK_ANCHOR = "cg-gate-external-rsvp-link";

/** The label of the "RSVP link" line, in the add-a-month summary. */
export const EXTERNAL_RSVP_LINK_LABEL_KEY =
  "gatherings:create.v2.who.externalRsvpLinkLabel";

/** The message shown while the switch is on and the link is still empty. */
export const EXTERNAL_RSVP_LINK_EMPTY_KEY =
  "gatherings:create.v2.who.externalRsvpLinkEmpty";

/** The link as the host most likely meant it: trimmed, with `https://` put in
 *  front of a bare domain such as `shotgun.live/events/abc`. */
export function completeExternalRsvpLink(value: string): string {
  return completePaymentLink(value);
}

/** Why the backend would refuse this RSVP link, or `null` when it would take
 *  it. Empty passes here; the switch decides whether empty is allowed. */
export function externalRsvpLinkProblem(
  value: string,
): PaymentLinkProblem | null {
  return paymentLinkProblem(value);
}

/** Whether the backend will accept this RSVP link. */
export function isValidExternalRsvpLink(value: string): boolean {
  return externalRsvpLinkProblem(value) === null;
}

/** Where the RSVP link goes, for the quiet "RSVPs on shotgun.live" lines: the
 *  hostname without a leading `www.`, or `null` when it does not parse. */
export function externalRsvpLinkHost(url: string): string | null {
  return paymentLinkHost(url);
}

/** The link as the payloads carry it: completed, and `null` when blank. */
export function externalRsvpLinkPayload(value: string): string | null {
  return completeExternalRsvpLink(value) || null;
}
