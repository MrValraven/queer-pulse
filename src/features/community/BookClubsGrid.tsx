import { FiAlertCircle, FiBookOpen } from "react-icons/fi";
import {
  Collapse,
  EmptyState,
  FadeIn,
  LoadMoreFooter,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { Group } from "./readingGroups.data";
import { ReadingGroupCard } from "./ReadingGroupCard";
import { ReadingGroupCardSkeleton } from "./ReadingGroupCardSkeleton";
import styles from "./ReadingGroupsPage.module.css";

export interface BookClubsGridProps {
  groups: Group[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  /** A filter is narrowing the list, so an empty grid offers to clear it. */
  isFiltered: boolean;
  onClearFilters: () => void;
  /** Live paging. Demo has one page, so it passes `false` for both flags. */
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onLoadMore: () => void;
  /** The cause line for a load that failed, the first page or a next one. */
  errorMessage: string;
  /** Where a demo card's "Request to join" goes (see `ReadingGroupCard`). */
  messagesPath?: string;
  waitlist: Record<string, number>;
  onWaitlist: (group: Group) => void;
  isWaitlistEnabled: boolean;
}

/**
 * The directory grid: skeletons on the first load, the cause and a retry
 * when it fails, an empty state that tells "no clubs yet" apart from "no
 * clubs match", then the cards and the footer that loads the next page.
 */
export function BookClubsGrid({
  groups,
  isLoading,
  isError,
  onRetry,
  isFiltered,
  onClearFilters,
  hasNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  onLoadMore,
  errorMessage,
  messagesPath,
  waitlist,
  onWaitlist,
  isWaitlistEnabled,
}: BookClubsGridProps) {
  const { t } = useTranslation();
  const isReady = !isLoading && !isError;

  return (
    <>
      <div className={styles.grid}>
        {isLoading &&
          Array.from({ length: 4 }).map((_, index) => (
            <ReadingGroupCardSkeleton key={index} />
          ))}
        {!isLoading && isError && (
          <EmptyState
            className={styles.empty}
            icon={<FiAlertCircle />}
            title={t("community:readingGroups.liveError.title")}
            description={errorMessage}
            action={{
              label: t("community:readingGroups.liveError.retryCta"),
              onClick: onRetry,
            }}
          />
        )}
        {isReady &&
          groups.length === 0 &&
          (isFiltered ? (
            <EmptyState
              className={styles.empty}
              icon={<FiBookOpen />}
              title={t("community:readingGroups.empty.title")}
              description={t("community:readingGroups.empty.description")}
              action={{
                label: t("community:readingGroups.empty.clearFiltersCta"),
                onClick: onClearFilters,
              }}
            />
          ) : (
            <EmptyState
              className={styles.empty}
              icon={<FiBookOpen />}
              title={t("community:readingGroups.liveEmpty.title")}
              description={t("community:readingGroups.liveEmpty.description")}
            />
          ))}
        {isReady &&
          groups.map((group, index) => (
            <FadeIn key={group.id} delay={Math.min(index, 8) * 60}>
              <ReadingGroupCard
                group={group}
                messagesPath={messagesPath}
                onWaitlist={() => onWaitlist(group)}
                waitlistPosition={waitlist[group.id]}
                isWaitlistEnabled={isWaitlistEnabled}
              />
            </FadeIn>
          ))}
      </div>
      <Collapse isOpen={isReady && (hasNextPage || isFetchNextPageError)}>
        <LoadMoreFooter
          className={styles.loadMore}
          isFetchingNextPage={isFetchingNextPage}
          isFetchNextPageError={isFetchNextPageError}
          onLoadMore={onLoadMore}
          label={t("community:readingGroups.loadMore")}
          loadingLabel={t("community:readingGroups.loadingMore")}
          errorMessage={errorMessage}
        />
      </Collapse>
    </>
  );
}
