import {
  causeErrorKey,
  type CauseErrorOverrides,
} from "../../shared/api/causeErrorKey";
import type { TFunction } from "../../shared/i18n/types";
import { causeMessage } from "./gatheringActionErrors";

/**
 * Why sending or accepting a co-host invite failed, named by the backend's
 * machine `code` (`queerpulse-backend/src/events/cohost-invite-errors.ts`).
 *
 * A member who cannot be invited for a reason the inviter must not learn (a
 * block, a suspended or deactivated account) answers exactly like an unknown
 * member, and a block found on accept answers like a missing invite. Both
 * read the shared not-found line, so this map holds no line for them.
 */
const COHOST_INVITE_OVERRIDES: CauseErrorOverrides = {
  cohost_invite_event_cancelled: "gatherings:cohostInviteError.eventCancelled",
  cohost_invite_event_taken_down: "gatherings:cohostInviteError.eventTakenDown",
  cohost_invite_event_ended: "gatherings:cohostInviteError.eventEnded",
  cohost_invite_invitee_is_host: "gatherings:cohostInviteError.inviteeIsHost",
  cohost_invite_already_cohost: "gatherings:cohostInviteError.alreadyCohost",
  cohost_invite_already_pending: "gatherings:cohostInviteError.alreadyPending",
};

/** The reader's-language line for a refused co-host invite send or accept. */
export function cohostInviteErrorMessage(error: unknown, t: TFunction): string {
  return causeMessage(t, causeErrorKey(error, COHOST_INVITE_OVERRIDES));
}
