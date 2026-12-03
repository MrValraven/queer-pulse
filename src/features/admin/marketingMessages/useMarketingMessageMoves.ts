import { useState } from "react";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { MarketingMessageDTO } from "../api/marketingMessages.api";
import { marketingMessageErrorCopy } from "../api/marketingMessageErrors";
import { useReorderMarketingMessages } from "../api/useAdminMarketingMessages";

/**
 * Move up / Move down for the message list. A move is refused while a search
 * is active (the ids on screen would be a subset) or while the previous move
 * is still saving, and it builds its order from the list on screen, which the
 * reorder answer has already replaced. Each saved move leaves a polite line
 * ("Moved Pitch deck to position 2") for screen readers; a refused one names
 * its reason in a toast.
 */
export function useMarketingMessageMoves(
  messages: MarketingMessageDTO[],
  isSearching: boolean,
) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const reorderMessages = useReorderMarketingMessages();
  const [moveAnnouncement, setMoveAnnouncement] = useState("");

  function moveMessage(messageId: string, direction: -1 | 1) {
    if (isSearching || reorderMessages.isPending) return;
    const orderedIds = messages.map((message) => message.id);
    const index = orderedIds.indexOf(messageId);
    const targetIndex = index + direction;
    if (index === -1 || targetIndex < 0 || targetIndex >= orderedIds.length) {
      return;
    }
    orderedIds.splice(index, 1);
    orderedIds.splice(targetIndex, 0, messageId);
    reorderMessages.mutate(
      { orderedIds },
      {
        onSuccess: (orderedMessages) => {
          const newIndex = orderedMessages.findIndex(
            (message) => message.id === messageId,
          );
          const moved = orderedMessages[newIndex];
          if (!moved) return;
          setMoveAnnouncement(
            t("admin:marketingMessages.card.movedAnnouncement", {
              title: moved.title,
              position: newIndex + 1,
            }),
          );
        },
        onError: (error) =>
          showToast(marketingMessageErrorCopy(error, t), "error"),
      },
    );
  }

  return {
    moveMessage,
    isReorderPending: reorderMessages.isPending,
    moveAnnouncement,
  };
}
