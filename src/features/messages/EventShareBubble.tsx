// src/features/messages/EventShareBubble.tsx
import type { ReactNode } from "react";
import type { ChatPlaceLinkInfo } from "./linkify";
import type { MessageLinkCardState } from "./api/useMessageLinkCard";
import { MessageLinkCard } from "./MessageLinkCard";
import { MessageMeta, type MetaStatus } from "./MessageSendStatus";
import { AttachmentCaption } from "./AttachmentCaption";
import { InboundSafetyCaution } from "./InboundSafetyCaution";
import type { ChatMessage } from "./data";
import styles from "./MessagesPage.module.css";
// Shared with PlaceShareBubble on purpose: both cards use one group layout.
import groupStyles from "./PlaceShareBubble.module.css";

/**
 * The bubble for a message whose link settled as a QueerPulse event
 * (`TextBubble`'s event early return, MessageBubbleBody.tsx): the event card,
 * or the neutral card for an event the reader can't open, stands on its own
 * with the note in a caption bubble directly under it. The same layout as
 * `PlaceShareBubble`, so a shared place and a shared event read alike.
 *
 * A link-only share renders the card alone, with the text kept hidden for
 * the bubble's label. Meta sits on its own line below, and the inbound
 * safety caution follows it, both exactly as the place share renders them.
 * It owns no state: `TextBubble` resolves the card and the caption link and
 * hands both down.
 */
export function EventShareBubble({
  message,
  isSent,
  metaStatus,
  contentLabelId,
  forwardedNode,
  replyQuoteNode,
  linkCard,
  eventLink,
  shouldRenderText,
  showInboundSafetyCaution,
}: {
  message: ChatMessage;
  isSent: boolean;
  metaStatus: MetaStatus;
  contentLabelId: string;
  forwardedNode: ReactNode;
  replyQuoteNode: ReactNode;
  linkCard: MessageLinkCardState;
  /** The caption's swap for the event URL (`resolveChatEventLink`). */
  eventLink: ChatPlaceLinkInfo;
  /** Whether the sender wrote anything beyond the bare event link: a
   *  link-only share renders no caption bubble at all. */
  shouldRenderText: boolean;
  showInboundSafetyCaution: boolean;
}) {
  return (
    <>
      {forwardedNode}
      {replyQuoteNode}
      <div className={`${styles.attachmentGroup} ${groupStyles.group}`}>
        <MessageLinkCard url={eventLink.url} state={linkCard} isSent={isSent} />
        {shouldRenderText ? (
          <AttachmentCaption
            caption={message.text}
            isSent={isSent}
            id={contentLabelId}
            placeLink={eventLink}
          />
        ) : (
          // A link-only share still needs content for the bubble's label to
          // read, as in `PlaceShareBubble`.
          <span id={contentLabelId} hidden>
            {message.text}
          </span>
        )}
      </div>
      <MessageMeta
        time={message.time}
        isSent={isSent}
        metaStatus={metaStatus}
        floating={false}
      />
      {showInboundSafetyCaution && <InboundSafetyCaution />}
    </>
  );
}
