import { useEffect, useRef } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { Button, IconButton } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { AdminRowActions, adminRowActionClasses } from "../ui";
import type {
  MarketingMessageDTO,
  MarketingMessageLanguage,
} from "../api/marketingMessages.api";
import { MarketingMessageLanguagePanel } from "./MarketingMessageLanguagePanel";
import styles from "./AdminMarketingMessages.module.css";

const KEY = "admin:marketingMessages.card";

type MoveDirection = "up" | "down";

export interface MarketingMessageCardProps {
  message: MarketingMessageDTO;
  isFirst: boolean;
  isLast: boolean;
  /** Reordering a filtered subset would send a mismatched id set, so the
   *  move buttons are off while a search is active. */
  isReorderLocked: boolean;
  /** A move is saving. The buttons stay focusable (`aria-disabled`) and the
   *  page ignores presses until it lands. */
  isReorderPending: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onAddLanguage: (language: MarketingMessageLanguage) => void;
  onDelete: () => void;
}

/**
 * Brings focus back after a move. The card's DOM node can be moved when the
 * list reorders, which drops focus; once the new position lands the pressed
 * button gets it back, or its sibling when the card reached the end the
 * pressed button points past.
 */
function useMoveFocusReturn(
  position: number,
  isFirst: boolean,
  isLast: boolean,
  isReorderPending: boolean,
) {
  const moveUpRef = useRef<HTMLButtonElement>(null);
  const moveDownRef = useRef<HTMLButtonElement>(null);
  const pressedRef = useRef<MoveDirection | null>(null);

  useEffect(() => {
    const pressed = pressedRef.current;
    if (!pressed) return;
    pressedRef.current = null;
    const pressedButton = pressed === "up" ? moveUpRef : moveDownRef;
    const otherButton = pressed === "up" ? moveDownRef : moveUpRef;
    const isAtPressedEnd = pressed === "up" ? isFirst : isLast;
    (isAtPressedEnd ? otherButton : pressedButton).current?.focus();
    // Runs only when the position changes, so a refused move keeps its press.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position]);

  // Declared after the position effect so, when a move lands and the pending
  // flag drops in the same commit, focus returns first. A move that failed or
  // landed without moving this card leaves no press behind for a later swap.
  useEffect(() => {
    if (!isReorderPending) pressedRef.current = null;
  }, [isReorderPending]);

  return {
    moveUpRef,
    moveDownRef,
    notePress: (direction: MoveDirection) => {
      // A press while a move is saving is ignored by the page, so it must not
      // be remembered either.
      if (isReorderPending) return;
      pressedRef.current = direction;
    },
  };
}

/**
 * One saved message: its title, the optional "where to use it" note, the
 * language tabs with the text and Copy button, and the Move up / Move down,
 * Edit and Delete row actions.
 */
export function MarketingMessageCard({
  message,
  isFirst,
  isLast,
  isReorderLocked,
  isReorderPending,
  onMoveUp,
  onMoveDown,
  onEdit,
  onAddLanguage,
  onDelete,
}: MarketingMessageCardProps) {
  const { t } = useTranslation();
  const titleId = `marketing-message-${message.id}-title`;
  const { moveUpRef, moveDownRef, notePress } = useMoveFocusReturn(
    message.position,
    isFirst,
    isLast,
    isReorderPending,
  );

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <header className={styles.cardHead}>
        <div className={styles.cardHeadText}>
          <h2 id={titleId} className={styles.cardTitle}>
            {message.title}
          </h2>
          {message.usageNote && (
            <p className={styles.cardNote}>{message.usageNote}</p>
          )}
        </div>
        <AdminRowActions>
          <IconButton
            ref={moveUpRef}
            size="sm"
            onClick={() => {
              notePress("up");
              onMoveUp();
            }}
            disabled={isFirst || isReorderLocked}
            aria-disabled={isReorderPending || undefined}
            aria-label={t(`${KEY}.moveUpAria`, { title: message.title })}
            tooltip={t(`${KEY}.moveUp`)}
          >
            <FiChevronUp aria-hidden />
          </IconButton>
          <IconButton
            ref={moveDownRef}
            size="sm"
            onClick={() => {
              notePress("down");
              onMoveDown();
            }}
            disabled={isLast || isReorderLocked}
            aria-disabled={isReorderPending || undefined}
            aria-label={t(`${KEY}.moveDownAria`, { title: message.title })}
            tooltip={t(`${KEY}.moveDown`)}
          >
            <FiChevronDown aria-hidden />
          </IconButton>
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            aria-label={t(`${KEY}.editAria`, { title: message.title })}
          >
            {t("admin:common.edit")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={adminRowActionClasses.danger}
            onClick={onDelete}
            aria-label={t(`${KEY}.deleteAria`, { title: message.title })}
          >
            {t("admin:common.delete")}
          </Button>
        </AdminRowActions>
      </header>

      <MarketingMessageLanguagePanel
        message={message}
        onAddLanguage={onAddLanguage}
      />
    </article>
  );
}
