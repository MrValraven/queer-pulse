// src/features/messages/useMobileThreadHistoryEntry.ts
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";

type MessagesView = "list" | "thread";

/** What a Messages history entry carries in its router state. */
interface ThreadEntryState {
  /** The mobile thread entry: the open conversation layered over the list. */
  messagesThread?: boolean;
  /** The conversation open while this entry was current, so a page reached
   *  from a chat link returns to it on Back (phone and desktop alike). */
  messagesConversationId?: string;
}

/** The router's own `window.history.state` shape (react-router v7). */
interface RouterHistoryState {
  usr?: unknown;
  key?: string;
  idx?: number;
}

/** The key react-router gives an entry it has no stored key for. */
const UNKEYED_ENTRY = "default";

function readThreadEntryState(state: unknown): ThreadEntryState | null {
  if (!state || typeof state !== "object") return null;
  return state;
}

export interface RestoredThreadSelection {
  conversationId: string;
  view: MessagesView;
}

/** The selection a remount on `state` starts from: the conversation the
 *  entry remembers, opened in the thread view when the entry is the mobile
 *  thread entry. A `?c=` deep link in `search` wins over the memory, so a
 *  notification tap always opens the thread it names. */
export function restoredThreadSelection(
  state: unknown,
  search: string,
): RestoredThreadSelection {
  const entry = readThreadEntryState(state);
  const conversationId = entry?.messagesConversationId;
  const hasDeepLink = new URLSearchParams(search).has("c");
  if (typeof conversationId !== "string" || !conversationId || hasDeepLink) {
    return { conversationId: "", view: "list" };
  }
  return {
    conversationId,
    view: entry?.messagesThread === true ? "thread" : "list",
  };
}

/** Read once at mount: the controller seeds its `activeId` and `view` from
 *  it, so the very first render already shows the remembered conversation.
 *  The list never flashes on a phone, and row 1 is never default-selected
 *  and marked read on desktop. */
export function useRestoredThreadSelection(): RestoredThreadSelection {
  const location = useLocation();
  const [selection] = useState(() =>
    restoredThreadSelection(location.state as unknown, location.search),
  );
  return selection;
}

/** Writes `conversationId` into the current entry's router state in place,
 *  or drops the stored one for `null` (the open conversation was deleted and
 *  nothing else is selected, so Back must not reopen it). A router `replace`
 *  would mint a fresh `location.key` (ScrollManager and NavHistoryProvider
 *  read every one as a navigation), so this edits `history.state.usr`
 *  directly and keeps `key` and `idx`. Skipped unless the browser still sits
 *  on the entry this render describes: a navigation issued earlier in the
 *  same commit has already moved it. */
function rememberConversationInEntry(
  locationKey: string,
  conversationId: string | null,
) {
  const current = window.history.state as RouterHistoryState | null;
  if ((current?.key ?? UNKEYED_ENTRY) !== locationKey) return;
  const routerState = current?.usr ?? null;
  if (routerState !== null && typeof routerState !== "object") return;
  if (Array.isArray(routerState)) return;
  const entryState = (routerState ?? {}) as ThreadEntryState;
  const storedConversationId = entryState.messagesConversationId;
  if (storedConversationId === (conversationId ?? undefined)) return;
  const { messagesConversationId: _dropped, ...otherState } = entryState;
  window.history.replaceState(
    {
      ...current,
      usr: conversationId
        ? { ...otherState, messagesConversationId: conversationId }
        : otherState,
    },
    "",
  );
}

/** A `?c=` deep link is still in the URL. `useMessageDeepLinks` opens its
 *  thread and clears it with a replace, so the thread entry waits for that:
 *  pushed earlier, it copied the stale `?c=` and the clear then wiped its
 *  marker, dropping the phone back to the list. */
function hasPendingDeepLink(search: string): boolean {
  return new URLSearchParams(search).has("c");
}

/** On a phone the list and the open conversation share one URL: `view` is
 *  page state, so the system back (Android button, iOS edge swipe, the app's
 *  own swipe) used to skip the list and leave Messages altogether. Opening a
 *  thread now pushes a same-URL history entry marked `messagesThread`, the
 *  way WhatsApp/Telegram layer a chat over the chat list:
 *  - back pops that entry, and losing the marker drops the view to the list;
 *  - any in-app close (header chevron, deleting or leaving the thread) pops
 *    the entry too, so history never holds a stale thread step;
 *  - forward onto the entry reopens the thread;
 *  - a remount on a marked entry (Back from a page a chat link opened, or a
 *    reload) starts in the thread it remembers (`useRestoredThreadSelection`),
 *    so it stays; an older marked entry with no conversation pops once.
 *  On both layouts the entry also remembers the open conversation, so Back
 *  onto Messages reopens the one the member left. */
export function useMobileThreadHistoryEntry(
  isMobile: boolean,
  view: MessagesView,
  setView: Dispatch<SetStateAction<MessagesView>>,
  activeId: string,
) {
  const location = useLocation();
  const navigate = useNavigate();
  const isThreadEntry =
    readThreadEntryState(location.state)?.messagesThread === true;
  const wasThreadEntryRef = useRef(isThreadEntry);
  /** The thread entry this hook already popped. StrictMode replays mount
   *  effects before the pop lands, and a second `navigate(-1)` from the same
   *  entry walked past the list and out of the app. */
  const poppedEntryKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const wasThreadEntry = wasThreadEntryRef.current;
    wasThreadEntryRef.current = isThreadEntry;
    if (!isThreadEntry) poppedEntryKeyRef.current = null;
    if (!isMobile) return;

    const hasLeftThreadEntry = wasThreadEntry && !isThreadEntry;
    const hasEnteredThreadEntry = !wasThreadEntry && isThreadEntry;
    if (hasLeftThreadEntry && view === "thread") {
      setView("list");
    } else if (hasEnteredThreadEntry && view === "list") {
      setView("thread");
    } else if (
      view === "thread" &&
      !isThreadEntry &&
      !hasPendingDeepLink(location.search)
    ) {
      const threadEntryState: ThreadEntryState = {
        messagesThread: true,
        ...(activeId ? { messagesConversationId: activeId } : {}),
      };
      void navigate(
        { pathname: location.pathname, search: location.search },
        { state: threadEntryState },
      );
    } else if (
      view === "list" &&
      isThreadEntry &&
      poppedEntryKeyRef.current !== location.key
    ) {
      poppedEntryKeyRef.current = location.key;
      void navigate(-1);
    }
    // Deliberate: runs on the view/entry pair, and on the query string so a
    // push held for a `?c=` deep link lands once the link is cleared (every
    // branch is guarded, so a re-run on another param change does nothing).
    // The path, entry key and conversation are read fresh at that moment and
    // must not re-trigger the effect on their own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, view, isThreadEntry, location.search]);

  // Every entry Messages sits on remembers the open conversation, and drops
  // it once nothing is open (the last conversation was deleted). Keyed on
  // the entry too, since a router replace rewrites the state without it.
  useEffect(() => {
    rememberConversationInEntry(location.key, activeId || null);
  }, [activeId, location.key]);
}
