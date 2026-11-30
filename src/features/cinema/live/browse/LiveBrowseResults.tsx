import { useMemo } from "react";
import type {
  InfiniteData,
  UseInfiniteQueryResult,
} from "@tanstack/react-query";
import { FiFilm } from "react-icons/fi";
import {
  EmptyState,
  FadeIn,
  LoadMoreFooter,
} from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { toFilmCardView } from "../../api/cinema.adapters";
import type { CinemaTitleCard, Paginated } from "../../api/cinema.types";
import type { CinemaBrowseQuery } from "../../api/cinemaBrowseQuery";
import { CinemaBrowseGridSkeleton } from "../../CinemaBrowseSkeleton";
import styles from "../../CinemaBrowsePage.module.css";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { CinemaQueryState } from "../CinemaQueryState";
import { LiveFilmCard } from "../LiveFilmCard";
import { activeBrowseChips } from "./browseUrlState";

const SKELETON_CARD_COUNT = 6;

type TitlePages = InfiniteData<Paginated<CinemaTitleCard>>;

interface LiveBrowseResultsProps {
  query: CinemaBrowseQuery;
  titles: UseInfiniteQueryResult<TitlePages>;
  onClear: () => void;
}

/** Every loaded page in order, a title that shifted onto a later page kept once. */
function titlesOfPages(pages: TitlePages): CinemaTitleCard[] {
  const titlesById = new Map<string, CinemaTitleCard>();
  for (const page of pages.pages) {
    for (const title of page.items) {
      if (!titlesById.has(title.id)) titlesById.set(title.id, title);
    }
  }
  return [...titlesById.values()];
}

/**
 * The browse results: the first read's skeleton and named failure, the empty
 * states, the film grid and the Load more footer. A failed next page keeps
 * every loaded film on screen and says why in the footer.
 */
export function LiveBrowseResults({
  query,
  titles,
  onClear,
}: LiveBrowseResultsProps) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo(() => ({ t, language, fmt }), [t, language, fmt]);
  const hasActiveFilters = activeBrowseChips(query).length > 0;

  const nextPageCopy = cinemaErrorMessageKeyOf(titles.error);

  return (
    <CinemaQueryState
      query={{
        data: titles.data,
        error: titles.error,
        isPending: titles.isPending,
        // A failed next page is the footer's to report, not the whole page's.
        isError: titles.isError && !titles.isFetchNextPageError,
        isRefetching: titles.isRefetching,
        refetch: titles.refetch,
      }}
      skeleton={<CinemaBrowseGridSkeleton count={SKELETON_CARD_COUNT} />}
      errorTitleKey="cinema:live.browse.errorTitle"
    >
      {(pages) => {
        const visibleTitles = titlesOfPages(pages);
        if (visibleTitles.length === 0) {
          return hasActiveFilters ? (
            <EmptyState
              icon={<FiFilm />}
              title={t("cinema:browse.empty.title")}
              description={t("cinema:browse.empty.description")}
              action={{
                label: t("cinema:browse.empty.clearCta"),
                onClick: onClear,
              }}
            />
          ) : (
            <EmptyState
              icon={<FiFilm />}
              title={t("cinema:live.browse.emptyCatalogue.title")}
              description={t("cinema:live.browse.emptyCatalogue.body")}
            />
          );
        }
        return (
          <>
            <div
              className={styles.grid}
              aria-busy={titles.isPlaceholderData || undefined}
            >
              {visibleTitles.map((title) => (
                <FadeIn key={title.id}>
                  <LiveFilmCard view={toFilmCardView(title, labels)} />
                </FadeIn>
              ))}
            </div>
            {titles.hasNextPage && (
              <LoadMoreFooter
                isFetchingNextPage={titles.isFetchingNextPage}
                isFetchNextPageError={titles.isFetchNextPageError}
                errorMessage={t(nextPageCopy.key, nextPageCopy.values)}
                onLoadMore={() => void titles.fetchNextPage()}
                label={t("cinema:live.browse.loadMore")}
                loadingLabel={t("cinema:live.browse.loadingMore")}
              />
            )}
          </>
        );
      }}
    </CinemaQueryState>
  );
}
