import { AnimatePresence } from "motion/react";
import { FiMessageSquare, FiPlus, FiSearch } from "react-icons/fi";
import {
  Button,
  CollapseListItem,
  LoadErrorState,
  SkeletonLine,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { AdminEmptyState } from "../ui";
import type {
  MarketingMessageDTO,
  MarketingMessageLanguage,
} from "../api/marketingMessages.api";
import { MarketingMessageCard } from "./MarketingMessageCard";
import styles from "./AdminMarketingMessages.module.css";

const KEY = "admin:marketingMessages";

/** Skeleton cards round like the real ones. */
const SKELETON_STYLE = { borderRadius: "var(--admin-panel-radius)" };

export interface MarketingMessageListProps {
  /** Every saved message, in order. */
  messages: MarketingMessageDTO[];
  /** The messages the search lets through, in order. */
  visibleMessages: MarketingMessageDTO[];
  isLoading: boolean;
  isError: boolean;
  /** The named line for a failed load. */
  loadErrorText: string;
  isRetrying: boolean;
  onRetry: () => void;
  isSearching: boolean;
  isReorderPending: boolean;
  onAdd: () => void;
  onMove: (messageId: string, direction: -1 | 1) => void;
  onEdit: (message: MarketingMessageDTO) => void;
  onAddLanguage: (
    message: MarketingMessageDTO,
    language: MarketingMessageLanguage,
  ) => void;
  onDelete: (message: MarketingMessageDTO) => void;
}

/** The message cards, or the loading, load-error, empty and no-match states
 *  in their place. Cards grow in and fold away as they are added or deleted. */
export function MarketingMessageList({
  messages,
  visibleMessages,
  isLoading,
  isError,
  loadErrorText,
  isRetrying,
  onRetry,
  isSearching,
  isReorderPending,
  onAdd,
  onMove,
  onEdit,
  onAddLanguage,
  onDelete,
}: MarketingMessageListProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className={styles.list} aria-busy="true">
        <SkeletonLine height="11rem" style={SKELETON_STYLE} />
        <SkeletonLine height="11rem" style={SKELETON_STYLE} />
      </div>
    );
  }
  if (isError) {
    return (
      <LoadErrorState
        onRetry={onRetry}
        isRetrying={isRetrying}
        title={t(`${KEY}.loadError.title`)}
        description={loadErrorText}
      />
    );
  }
  if (messages.length === 0) {
    return (
      <AdminEmptyState
        icon={FiMessageSquare}
        title={t(`${KEY}.empty.title`)}
        body={t(`${KEY}.empty.body`)}
        action={
          <Button variant="primary" size="md" onClick={onAdd}>
            <FiPlus aria-hidden />
            {t(`${KEY}.header.add`)}
          </Button>
        }
      />
    );
  }
  if (visibleMessages.length === 0) {
    return (
      <AdminEmptyState
        icon={FiSearch}
        title={t(`${KEY}.noMatch.title`)}
        body={t(`${KEY}.noMatch.body`)}
      />
    );
  }

  return (
    <ul className={styles.list}>
      <AnimatePresence initial={false}>
        {visibleMessages.map((message) => {
          const fullIndex = messages.findIndex(
            (candidate) => candidate.id === message.id,
          );
          return (
            <CollapseListItem key={message.id}>
              <MarketingMessageCard
                message={message}
                isFirst={fullIndex === 0}
                isLast={fullIndex === messages.length - 1}
                isReorderLocked={isSearching}
                isReorderPending={isReorderPending}
                onMoveUp={() => onMove(message.id, -1)}
                onMoveDown={() => onMove(message.id, 1)}
                onEdit={() => onEdit(message)}
                onAddLanguage={(language) => onAddLanguage(message, language)}
                onDelete={() => onDelete(message)}
              />
            </CollapseListItem>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
