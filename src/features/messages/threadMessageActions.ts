// src/features/messages/threadMessageActions.ts
import type { Conversation } from "./data";

type ThreadStanding = Pick<
  Conversation,
  "isGroup" | "hasLeft" | "isMailboxReadOnly"
>;

/** ENG-762: the member left this group or was removed from it (a dissolved
 *  group stamps the same flag). The thread stays readable, and every write
 *  that broadcasts or bookmarks is refused with `GROUP_MEMBERSHIP_ENDED`. */
export function hasLeftGroupThread(active: ThreadStanding): boolean {
  return !!active.isGroup && !!active.hasLeft;
}

/** Whether the reaction controls belong on this thread's messages: the
 *  hover bar's React button, the overlay's reaction row, double tap to love
 *  and the chips' toggle. Off for a group the member left (ENG-762) and for
 *  a mailbox whose persona moderation removed (ENG-763: the reaction
 *  endpoint answers `IDENTITY_REMOVED` there), the same standing that already
 *  hides Pin and Edit through the server's `canPin` and `canEdit`. */
export function canReactInThread(active: ThreadStanding): boolean {
  return !hasLeftGroupThread(active) && !active.isMailboxReadOnly;
}

/** Whether the action menu offers Star or Unstar on a message with a server
 *  id. A member who left the group may still remove a star they hold (the
 *  unstar endpoint stays open to them), and cannot add a new one. */
export function canStarInThread(
  active: ThreadStanding,
  isStarred: boolean,
): boolean {
  return isStarred || !hasLeftGroupThread(active);
}
