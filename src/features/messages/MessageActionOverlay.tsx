// src/features/messages/MessageActionOverlay.tsx
import { useRef } from "react";
import { createPortal } from "react-dom";
import { useScrollLock, usePrefersReducedMotion } from "../../shared/hooks";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { MessageReactionKey } from "../../shared/contracts/contracts";
import { MessageActionMenu, TombstoneReportMenu } from "./MessageActionMenu";
import { ReactionPicker } from "./ReactionPicker";
import { MentionText } from "../../shared/mentions/MentionText";
import { renderWithLinks } from "./linkify";
import { studioSharePreviewText } from "./studioSharePreview";
import { useActionOverlayFocusTrap } from "./useActionOverlayFocusTrap";
import { MessageActionOverlayMedia } from "./MessageActionOverlayMedia";
import { isMediaMessage } from "./messageCopy";
import { myReactionKeys } from "./reactionKeys";
import type { ChatMessage } from "./data";
import styles from "./MessagesPage.module.css";
import overlayStyles from "./MessageActionOverlay.module.css";

export interface MessageActionOverlayProps {
  /** The full message, rendered read-only in the lifted clone (DES-203):
   *  text renders as the bubble clone below; `kind:"gif"`/`"image"`/
   *  `"document"` renders as the photo/document clone `MessageActionOverlayMedia`
   *  owns instead. */
  message: ChatMessage;
  /** Right-align the lifted bubble like the real one. */
  isSent: boolean;
  /** Where the pressed bubble is, for positioning the lifted clone + menu. */
  anchorRect: DOMRect;
  /** True for a reportable tombstone (`ChatMessage.canReport` on a "deleted
   *  for everyone" message, within the server's evidence hold) — hides the
   *  reaction row, shows the tombstone placeholder as the clone preview, and
   *  renders `TombstoneReportMenu` instead of the full `MessageActionMenu` so
   *  Report is the only action offered. Defaults to false. */
  isTombstone?: boolean;
  /** Server-authoritative: own message AND within the server's edit window. */
  canEdit: boolean;
  /** Server-authoritative: own message OR staff. */
  canDelete: boolean;
  /** Server-authoritative: NOT own message. */
  canReport: boolean;
  /** May pin/unpin this message (server-authoritative AND has a server id;
   *  a demo/optimistic message with no id can't be pinned). */
  canPin: boolean;
  /** Message is currently pinned (SHARED). */
  pinned: boolean;
  /** May star/unstar this message: has a server id. A demo/optimistic
   *  message with no id hides Star, so the toggle never silently no-ops. */
  canStar: boolean;
  /** Viewer has privately starred it. */
  starred: boolean;
  /** Absent where the member may not react, which hides the reaction row. */
  onReact?: (key: MessageReactionKey) => void;
  onReply: () => void;
  onForward: () => void;
  onTogglePin: () => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onCopy: () => void;
  /** DES-203: whether Copy should be offered. False for a media message
   *  with no caption. See `MessageActionMenu`'s own doc. */
  canCopy: boolean;
  /** PRD-351 "Info": see `MessageActionMenu`'s own doc. */
  canShowInfo?: boolean;
  onInfo?: () => void;
  /** PRD-352 "Reactions": see `MessageActionMenu`'s own doc. */
  canShowReactions?: boolean;
  onReactions?: () => void;
  onDelete: () => void;
  /** "Delete for me" (PRD-227) — see `MessageActionMenu`'s own doc. */
  onDeleteForMe: () => void;
  onReport: () => void;
  onClose: () => void;
}

/**
 * WhatsApp-style full-screen overlay opened by long-press (touch) or
 * right-click (desktop) on a message bubble: a lifted read-only clone of the
 * bubble, a reaction row above it, and an action menu below (Reply / Edit /
 * Copy / Delete / Report, gated by the `can*` props). Portals to
 * `document.body` so it escapes the scrollable message list; every action is
 * wrapped to run the handler then close the overlay, so the parent owns any
 * follow-up UI (e.g. the delete confirm dialog).
 */
export function MessageActionOverlay({
  message,
  isSent,
  anchorRect,
  isTombstone = false,
  canEdit,
  canDelete,
  canReport,
  canPin,
  pinned,
  canStar,
  starred,
  onReact,
  onReply,
  onForward,
  onTogglePin,
  onToggleStar,
  onEdit,
  onCopy,
  canCopy,
  canShowInfo,
  onInfo,
  canShowReactions,
  onReactions,
  onDelete,
  onDeleteForMe,
  onReport,
  onClose,
}: MessageActionOverlayProps) {
  const { t } = useTranslation();
  const reducedMotion = usePrefersReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  useScrollLock();
  // Escape-to-close + Tab focus-trap — split into its own hook purely to
  // keep this component under the 200-line cap; see its own doc.
  useActionOverlayFocusTrap(menuRef, columnRef, onClose);

  // With the on-screen keyboard up, `window.innerHeight`/`innerWidth` still
  // report the LAYOUT viewport (unchanged by the keyboard), not what's
  // actually visible — using them here placed the sheet as if the keyboard
  // weren't covering the bottom of the screen. `visualViewport` reports the
  // true visible area cross-browser; falling back to `window.inner*` where
  // it's unavailable keeps this correct everywhere `visualViewport` isn't.
  const visibleHeight = window.visualViewport?.height ?? window.innerHeight;
  const visibleWidth = window.visualViewport?.width ?? window.innerWidth;
  // Anchor the sheet to the pressed bubble; flip above when low in the viewport.
  const openBelow = anchorRect.bottom < visibleHeight * 0.6;
  // Anchor horizontally to the bubble too, not the viewport edge: on desktop the
  // conversation panel starts ~360px in, so pinning received menus to the left
  // viewport edge left them detached from the bubble. Received aligns its start
  // edge to the bubble's left; sent aligns its end edge to the bubble's right —
  // each clamped so the column never spills off either side.
  const columnMaxWidth = Math.min(320, visibleWidth * 0.82);
  const edgeGap = 8;
  const maxInset = Math.max(edgeGap, visibleWidth - columnMaxWidth - edgeGap);
  const horizontalStyle = isSent
    ? {
        right: Math.min(
          maxInset,
          Math.max(edgeGap, visibleWidth - anchorRect.right),
        ),
      }
    : { left: Math.min(maxInset, Math.max(edgeGap, anchorRect.left)) };
  // The column anchors to the pressed bubble (`top` when it opens below,
  // `bottom` when it opens above), not to the viewport edge it grows toward —
  // so a fixed/viewport-relative max-height alone can't guarantee it fits: a
  // long quoted message plus the full 8-item action menu can still exceed the
  // actual room between the anchor and that edge. Cap it to the real
  // available space in the direction it's growing; `.overlayColumn`'s
  // `overflow-y: auto` makes anything still too tall scroll internally
  // instead of pushing later actions off-screen.
  const overlayMaxHeight = openBelow
    ? Math.max(120, visibleHeight - anchorRect.top - edgeGap)
    : Math.max(120, anchorRect.bottom - edgeGap);
  const runThenClose = (action: () => void) => () => {
    action();
    onClose();
  };

  return createPortal(
    <div
      className={styles.overlayBackdrop}
      data-reduced-motion={reducedMotion ? "true" : undefined}
      onClick={onClose}
      role="presentation"
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- onClick only stops backdrop-close propagation; the dialog is dismissed via Escape/backdrop, not this handler. */}
      <div
        ref={columnRef}
        className={[
          styles.overlayColumn,
          openBelow ? styles.overlayColumnBelow : styles.overlayColumnAbove,
          isSent ? styles.overlaySent : styles.overlayReceived,
        ].join(" ")}
        style={{
          top: openBelow ? anchorRect.top : undefined,
          bottom: openBelow ? undefined : visibleHeight - anchorRect.bottom,
          maxHeight: overlayMaxHeight,
          ...horizontalStyle,
        }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t("messages:actions.overlayLabel")}
      >
        {/* A tombstone never had a reaction to begin with. */}
        {!isTombstone && onReact && (
          <div className={styles.overlayReactions}>
            <ReactionPicker
              onPick={(key) => runThenClose(() => onReact(key))()}
              myReactionKeys={myReactionKeys(message.reactions)}
            />
          </div>
        )}

        {/* Read-only preview: `aria-hidden` (and `clonePreview`'s
            `pointer-events: none`) keep the lifted bubble/media clone out of
            reach of the Tab trap and the mouse alike, so any link or
            document card it renders can't be focused or clicked here. A
            tombstone previews its own placeholder, never the retained
            server snapshot behind `canReport` — that stays moderation-only. */}
        <div aria-hidden="true" className={overlayStyles.clonePreview}>
          {isTombstone ? (
            <div
              className={[
                styles.overlayBubble,
                isSent ? styles.sent : styles.received,
              ].join(" ")}
            >
              {t("messages:tombstone")}
            </div>
          ) : isMediaMessage(message) ? (
            <MessageActionOverlayMedia message={message} isSent={isSent} />
          ) : (
            <div
              className={[
                styles.overlayBubble,
                isSent ? styles.sent : styles.received,
              ].join(" ")}
            >
              <MentionText
                text={studioSharePreviewText(message.text, t)}
                renderText={renderWithLinks}
              />
            </div>
          )}
        </div>

        {isTombstone ? (
          <TombstoneReportMenu
            menuRef={menuRef}
            onReport={onReport}
            onClose={onClose}
          />
        ) : (
          <MessageActionMenu
            menuRef={menuRef}
            canEdit={canEdit}
            canDelete={canDelete}
            canReport={canReport}
            canPin={canPin}
            pinned={pinned}
            canStar={canStar}
            starred={starred}
            onReply={onReply}
            onForward={onForward}
            onTogglePin={onTogglePin}
            onToggleStar={onToggleStar}
            onEdit={onEdit}
            onCopy={onCopy}
            canCopy={canCopy}
            canShowInfo={canShowInfo}
            onInfo={onInfo}
            canShowReactions={canShowReactions}
            onReactions={onReactions}
            onDelete={onDelete}
            onDeleteForMe={onDeleteForMe}
            onReport={onReport}
            onClose={onClose}
          />
        )}
      </div>
    </div>,
    document.body,
  );
}
