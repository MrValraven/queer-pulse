import type { ReactNode } from "react";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { LazyCinemaShareCard } from "../cinema/share/LazyCinemaShareCard";
import type { CinemaLinkTarget } from "../cinema/share/cinemaLinkTarget";
import { CINEMA_SHARE_LABEL_KEY } from "../cinema/share/cinemaShareLabel";
import { AttachmentCaption } from "./AttachmentCaption";
import { InboundSafetyCaution } from "./InboundSafetyCaution";
import { MessageMeta, type MetaStatus } from "./MessageSendStatus";
import type { ChatMessage } from "./data";
import styles from "./MessagesPage.module.css";
import localStyles from "./StudioShareBubble.module.css";

/**
 * The bubble for a message whose text carries a Cinema film link
 * (`TextBubble`'s Cinema early return, MessageBubbleBody.tsx): the card stands
 * on its own, the note sits in a caption bubble under it, and the URL is
 * never shown, as `StudioShareBubble` does for a Studio link. The card
 * resolves through each reader's own Cinema reads. The width cap is the
 * Studio bubble's `.group`, which holds the same card-width rule.
 */
export function CinemaShareBubble({
  message,
  isSent,
  metaStatus,
  contentLabelId,
  forwardedNode,
  replyQuoteNode,
  target,
  url,
  caption,
  showInboundSafetyCaution,
}: {
  message: ChatMessage;
  isSent: boolean;
  metaStatus: MetaStatus;
  contentLabelId: string;
  forwardedNode: ReactNode;
  replyQuoteNode: ReactNode;
  target: CinemaLinkTarget;
  /** The link as the author wrote it; the card's plain link when it cannot
   *  load. */
  url: string;
  /** The message text without the Cinema link; empty for a link-only share. */
  caption: string;
  showInboundSafetyCaution: boolean;
}) {
  const { t } = useTranslation();
  const filmLabel = t(CINEMA_SHARE_LABEL_KEY);
  return (
    <>
      {forwardedNode}
      {replyQuoteNode}
      <div className={`${styles.attachmentGroup} ${localStyles.group}`}>
        <LazyCinemaShareCard target={target} url={url} surface="chat" />
        {/* The bubble's label always names the Cinema film, so a screen
            reader hears what is attached, then the note when there is one. */}
        <span id={contentLabelId} hidden>
          {caption ? `${filmLabel}: ${caption}` : filmLabel}
        </span>
        <AttachmentCaption
          caption={caption}
          isSent={isSent}
          id={`${contentLabelId}-note`}
        />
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
