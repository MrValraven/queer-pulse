import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import {
  onlineManager,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { TFunction } from "../../shared/i18n/types";
import type { Conversation } from "./data";
import { buildRecipientConversation } from "./recipient";
import { saveDraft } from "./drafts";
import { findDemoConversation } from "./api/demoThreadCache";
import { getConversation } from "./api/messages.api";
import {
  conversationToView,
  type ConversationWithPreview,
} from "./api/messages.adapters";
import { isServerConversationId } from "./useMessagesController.helpers";
import {
  classifyDeepLinkReadFailure,
  type DeepLinkReadFailure,
} from "./activeThreadResolution";
import {
  MAILBOX_PARAM,
  useActiveMailbox,
  type ActiveMailbox,
} from "./mailboxes/useActiveMailbox";

interface DeepLinksDeps {
  allThreads: Conversation[];
  /** From the navigation sub-hook: opens (and marks read) an existing thread. */
  openThread: (id: string) => void;
  /** From the navigation sub-hook: opens a thread and arms a scroll-to +
   *  highlight of one of its messages (the same mechanism a cross-inbox
   *  search/starred pick uses). Falls back to a plain `openThread` when no
   *  message id is present. */
  openThreadAtMessage: (conversationId: string, messageId?: string) => void;
  /** From the thread-creation sub-hook: find-or-creates a thread for a
   *  recipient. */
  startThread: (recipient: Conversation) => void;
}

/** A thread's mailbox as read by id. `mailboxIdentityId` is undefined for a
 *  personal thread or a group. */
interface ThreadMailbox {
  mailboxIdentityId?: string;
}

/** The mailbox a thread belongs to, read by id: the demo registry, or the
 *  same `["conversation-detail", id, demoMode]` entry `useConversationDetail`
 *  fills.
 *
 *  - `null`: the thread is simply unknown (demo only, an id no seed owns; or
 *    a live id that is no server id).
 *  - A failed live read (ENG-771) answers `classifyDeepLinkReadFailure`'s
 *    cause: `"notStaff"` for 403 `IDENTITY_NOT_STAFF` (the member left the
 *    team of the thread's mailbox), `"refused"` for any other 403 or 404 (a
 *    stranger, a group they left, a deleted thread, a block, all alike), and
 *    `"transient"` for the 408 timeout, a 5xx or a network fault.
 *  - The ordinary customer case (a ?c= into a business's thread the member
 *    merely reads as a customer) answers fine, resolves as a `ThreadMailbox`,
 *    and keeps falling back to the personal mailbox as it always has.
 *
 *  The read carries `meta.silentError`: the caller words every failure in its
 *  own toast, so a 5xx or a network fault never adds the app-wide
 *  server-error toast. The meta lives on the shared entry only until the
 *  next observer fetch: `useConversationDetail` passes its own options on
 *  mount, on every render and on every fetch it starts, which replaces them,
 *  so the thread pane's own reads still report as usual.
 */
export async function resolveThreadMailbox(
  conversationId: string,
  demoMode: boolean,
  queryClient: QueryClient,
  t: TFunction,
): Promise<ThreadMailbox | DeepLinkReadFailure | null> {
  if (demoMode) {
    const conversation = findDemoConversation(conversationId);
    return conversation
      ? { mailboxIdentityId: conversation.mailboxIdentityId }
      : null;
  }
  if (!isServerConversationId(conversationId)) return null;
  try {
    const detail = await queryClient.fetchQuery<ConversationWithPreview>({
      queryKey: ["conversation-detail", conversationId, demoMode],
      queryFn: async () =>
        conversationToView(await getConversation(conversationId), t),
      meta: { silentError: true },
    });
    return { mailboxIdentityId: detail.mailboxIdentityId };
  } catch (error) {
    return classifyDeepLinkReadFailure(error);
  }
}

/** How many reads one `?c=` link gets while they fail transiently (a 408,
 *  a 5xx, no connection) before the link is dropped (ENG-771). */
export const DEEP_LINK_READ_ATTEMPTS = 3;

/** The wait before the next read of a link whose read failed transiently.
 *  A reconnect reads it again sooner. */
export const DEEP_LINK_RETRY_DELAY_MS = 5_000;

/**
 * Arms one more read of a `?c=` link after a transient failure (ENG-771):
 * on the next reconnect (react-query's `onlineManager`) or after
 * `DEEP_LINK_RETRY_DELAY_MS`, whichever comes first. Firing releases the
 * once-guard and bumps `retryRound`, which the resolve effect depends on.
 * The timer and the listener end when it fires or the hook unmounts.
 */
function useDeepLinkRetry(resolvedKeyRef: MutableRefObject<string | null>) {
  const [isRetryArmed, setIsRetryArmed] = useState(false);
  const [retryRound, setRetryRound] = useState(0);
  useEffect(() => {
    if (!isRetryArmed) return;
    let hasFired = false;
    const retry = () => {
      if (hasFired) return;
      hasFired = true;
      resolvedKeyRef.current = null;
      setIsRetryArmed(false);
      setRetryRound((round) => round + 1);
    };
    const timer = window.setTimeout(retry, DEEP_LINK_RETRY_DELAY_MS);
    const unsubscribe = onlineManager.subscribe((isOnline) => {
      if (isOnline) retry();
    });
    return () => {
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, [isRetryArmed, resolvedKeyRef]);
  const armRetry = useCallback(() => setIsRetryArmed(true), []);
  return { retryRound, armRetry };
}

/**
 * A push opens `/messages?c=<id>` with no `?as=` (the backend's deep link
 * carries no mailbox). When `c` is not in the scoped list, read the thread's
 * mailbox and switch to it, keeping `c` and `m`. A thread of a mailbox the
 * member does not staff is personal. A failed read (ENG-771) has three
 * outcomes, all leaving the active mailbox alone:
 *
 * - 403 `IDENTITY_NOT_STAFF` (a mailbox team the member left) clears the
 *   dangling `c`/`m` and shows `mailbox.lostAccess`.
 * - Any other 403 or 404 clears `c`/`m` and shows the unavailable line
 *   (`conversation.unavailableTitle`), worded the same for a block.
 * - A 408, a 5xx or a network fault shows `conversation.loadFailedTitle`
 *   once and KEEPS `c`/`m`, so the controller's hold stays and the link is
 *   read again (`useDeepLinkRetry`: on reconnect or after a short wait). The
 *   attempts are bounded: after `DEEP_LINK_READ_ATTEMPTS` transient failures
 *   `c`/`m` are cleared, so the hold always ends.
 *
 * An id nothing can resolve clears `c`/`m` too. Each `c` is resolved once
 * per active mailbox (and once per retry round); a cleared one resolves
 * afresh if a later link brings it back.
 *
 * Returns the `c` that is readable in the mailbox now active (ENG-403), so
 * the open effect below opens a thread past the loaded inbox pages without
 * waiting for a page that may never load. It stays null until any mailbox
 * switch has landed, so the switch's own reset never swallows the opened
 * thread.
 */
function useCrossMailboxDeepLink(
  allThreads: Conversation[],
  activeMailbox: ActiveMailbox,
): string | null {
  /** The last resolved `c` and the mailbox that holds it (null: the mailbox
   *  already active when it resolved, with no switch to wait for). */
  const [resolvedThread, setResolvedThread] = useState<{
    conversationId: string;
    mailboxIdentityId: string | null;
  } | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const resolvedConversationIdRef = useRef<string | null>(null);
  /** Transient failures so far for one resolve key (ENG-771). */
  const transientFailuresRef = useRef<{ key: string; count: number } | null>(
    null,
  );
  const { retryRound, armRetry } = useDeepLinkRetry(resolvedConversationIdRef);
  const conversationId = searchParams.get("c");
  const {
    scope,
    active,
    profileMailbox,
    staffedIdentityIds,
    switchMailboxKeepingThread,
  } = activeMailbox;
  const isInScopedList =
    !!conversationId &&
    allThreads.some((thread) => thread.id === conversationId);

  // The entry's router state, kept current for the async clear below: the
  // replace keeps it (the Messages history markers, a pending hand-off), so
  // dropping `c` never drops them.
  const location = useLocation();
  const latestEntryStateRef = useRef<unknown>(location.state as unknown);
  useEffect(() => {
    latestEntryStateRef.current = location.state as unknown;
  }, [location.state]);

  const clearDeepLinkParams = useCallback(() => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete("c");
        next.delete("m");
        return next;
      },
      { replace: true, state: latestEntryStateRef.current },
    );
  }, [setSearchParams]);

  // The once-guard is keyed on the active mailbox too (ENG-403): the same `c`
  // linked again after a mailbox change (a second push for a business thread
  // lands on the personal mailbox, or a seat was lost between the switch and
  // the open) resolves afresh, so its hold ends. The read is cached, and a
  // resolve in the target mailbox never switches again, so this cannot loop.
  // A transient failure (ENG-771) releases the guard only through
  // `useDeepLinkRetry`, at most `DEEP_LINK_READ_ATTEMPTS` reads per key.
  const resolveKey = `${conversationId ?? ""}@${active?.identityId ?? ""}`;
  useEffect(() => {
    if (!conversationId || !scope || isInScopedList) return;
    if (resolvedConversationIdRef.current === resolveKey) return;
    resolvedConversationIdRef.current = resolveKey;
    void resolveThreadMailbox(conversationId, demoMode, queryClient, t).then(
      (threadMailbox) => {
        if (threadMailbox === "transient") {
          const previousFailures = transientFailuresRef.current;
          const failureCount =
            previousFailures?.key === resolveKey
              ? previousFailures.count + 1
              : 1;
          transientFailuresRef.current = {
            key: resolveKey,
            count: failureCount,
          };
          if (failureCount === 1) {
            showToast(t("messages:conversation.loadFailedTitle"), "error");
          }
          if (failureCount < DEEP_LINK_READ_ATTEMPTS) {
            armRetry();
            return;
          }
          // Out of attempts: drop the link so the hold on the default
          // select ends. The member already read the line above.
          transientFailuresRef.current = null;
          resolvedConversationIdRef.current = null;
          clearDeepLinkParams();
          return;
        }
        transientFailuresRef.current = null;
        if (threadMailbox === "notStaff" || threadMailbox === "refused") {
          resolvedConversationIdRef.current = null;
          clearDeepLinkParams();
          showToast(
            t(
              threadMailbox === "notStaff"
                ? "messages:mailbox.lostAccess"
                : "messages:conversation.unavailableTitle",
            ),
            "info",
          );
          return;
        }
        if (!threadMailbox) {
          // ENG-403: an id nothing can resolve (a demo id no seed owns, or a
          // live id that is no server id) drops the link, so the
          // controller's hold on its default select always ends.
          resolvedConversationIdRef.current = null;
          clearDeepLinkParams();
          return;
        }
        const { mailboxIdentityId } = threadMailbox;
        const targetIdentityId =
          mailboxIdentityId && staffedIdentityIds.has(mailboxIdentityId)
            ? mailboxIdentityId
            : profileMailbox?.identityId;
        setResolvedThread({
          conversationId,
          mailboxIdentityId: targetIdentityId ?? null,
        });
        if (targetIdentityId && targetIdentityId !== active?.identityId) {
          switchMailboxKeepingThread(targetIdentityId);
        }
      },
    );
  }, [
    conversationId,
    resolveKey,
    retryRound,
    armRetry,
    scope,
    isInScopedList,
    demoMode,
    queryClient,
    t,
    staffedIdentityIds,
    profileMailbox,
    active,
    switchMailboxKeepingThread,
    clearDeepLinkParams,
    showToast,
  ]);

  const isResolvedInActiveMailbox =
    !!resolvedThread &&
    resolvedThread.conversationId === conversationId &&
    (resolvedThread.mailboxIdentityId === null ||
      resolvedThread.mailboxIdentityId === active?.identityId);
  return isResolvedInActiveMailbox ? conversationId : null;
}

/**
 * The three deep-link effects: "Message <member>" (`location.state.to`), the
 * notification-tap `?c=<conversationId>` param, and its optional
 * `&m=<messageId>` sibling (a mention notification's href, or any future
 * per-message deep link) that additionally scrolls to and highlights the
 * named message once the thread is open. All materialize or open a thread, so
 * they live together. Extracted from `useMessageCreation`.
 *
 * Mailboxes: "Message <member>" always lands in the personal mailbox (a
 * business never starts a conversation), and `?c=` switches to the thread's
 * own mailbox first when the active one does not hold it.
 */
export function useMessageDeepLinks({
  allThreads,
  openThread,
  openThreadAtMessage,
  startThread,
}: DeepLinksDeps): void {
  const location = useLocation();
  const navigate = useNavigate();
  const activeMailbox = useActiveMailbox();
  const readableConversationId = useCrossMailboxDeepLink(
    allThreads,
    activeMailbox,
  );
  // The hand-off waits for the mailboxes, and runs on the personal mailbox
  // only. A failed mailbox list leaves the inbox on the member's own seat,
  // so the hand-off runs then too.
  const isMailboxSettled =
    activeMailbox.scope !== null || activeMailbox.isError;
  const isOnPersonalMailbox = activeMailbox.isPersonal;
  const pendingRecipient = (
    location.state as {
      to?: { slug: string; name: string; text?: string };
    } | null
  )?.to;

  // One-shot: honor a "Message <member>" deep-link. Open the existing thread for
  // that slug, or seed+start a new one. Clear the state so back/refresh doesn't
  // re-fire. Works in both modes; live also find-or-creates via startThread.
  // An optional `text` (e.g. "invite a friend to this gathering") seeds the
  // composer's draft and sends nothing by itself, so the inviter can still
  // edit or add a note before hitting send.
  useEffect(() => {
    if (!pendingRecipient || !isMailboxSettled) return;
    if (!isOnPersonalMailbox) {
      // Switch to the personal mailbox first, carrying the hand-off along in
      // `state`; this effect runs again once the personal mailbox is active.
      const params = new URLSearchParams(location.search);
      for (const param of [MAILBOX_PARAM, "c", "m", "tab"]) {
        params.delete(param);
      }
      const search = params.toString();
      void navigate(
        { pathname: location.pathname, search: search ? `?${search}` : "" },
        { replace: true, state: location.state as unknown },
      );
      return;
    }
    const existingThread = allThreads.find(
      (thread) => thread.slug === pendingRecipient.slug,
    );
    if (existingThread) {
      // One-shot "Message <member>" deep-link; cleared via navigate replace below.
      openThread(existingThread.id);
      if (pendingRecipient.text)
        saveDraft(existingThread.id, pendingRecipient.text);
    } else {
      const recipient = buildRecipientConversation(
        pendingRecipient.slug,
        pendingRecipient.name,
      );
      startThread(recipient);
      if (pendingRecipient.text) saveDraft(recipient.id, pendingRecipient.text);
    }
    void navigate(location.pathname, { replace: true, state: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingRecipient?.slug, isMailboxSettled, isOnPersonalMailbox]);

  const [searchParams, setSearchParams] = useSearchParams();

  // Notification tap deep-link: the service worker's notificationclick opens
  // `/messages?c=<conversationId>`. Wait until the inbox actually contains
  // that conversation (it may still be loading), then open it the same way a
  // normal thread-row tap does (on mobile the thread pane is gated on
  // `view === "thread"`, so just setting `activeId` selects the conversation
  // without ever showing it), and clear the param so it can't re-fire on a
  // later manual thread switch. Coexists with the pendingRecipient effect
  // above: that one deep-links to a person (existing-or-new thread via slug),
  // this one deep-links to an existing conversation by id.
  //
  // ENG-403: a chat past the loaded inbox pages opens as soon as the by-id
  // read above places it in the active mailbox (`readableConversationId`);
  // the controller then reads it by id.
  useEffect(() => {
    const conversationId = searchParams.get("c");
    if (!conversationId) return;
    const exists = allThreads.some((thread) => thread.id === conversationId);
    if (!exists && readableConversationId !== conversationId) return;
    // One-shot notification-tap deep-link; the `c` (and optional `m`) params
    // are cleared right after. `m` is the server message id to scroll to +
    // highlight (a mention notification's href, for example) once the thread is
    // open; omitted, this behaves exactly like the plain `c`-only tap it
    // always has. Only `c` and `m` are cleared, so `?as=` (the active
    // mailbox) and every other view param stay, and so does the entry's
    // router state (the Messages history markers).
    const messageId = searchParams.get("m") ?? undefined;
    openThreadAtMessage(conversationId, messageId);
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete("c");
        next.delete("m");
        return next;
      },
      { replace: true, state: location.state as unknown },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, allThreads, readableConversationId, setSearchParams]);
}
