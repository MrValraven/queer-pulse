import { useMemo, useState } from "react";
import type {
  InfiniteData,
  UseInfiniteQueryResult,
} from "@tanstack/react-query";
import { FiFilm } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import {
  Button,
  ChipSelect,
  FadeIn,
  LoadMoreFooter,
  SearchInput,
  SectionHead,
  Select,
  SkeletonBlock,
  type ChipOption,
} from "../../../../shared/components/ui";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";
import { useFormat } from "../../../../shared/i18n/format";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_BROWSE_SORTS,
  CINEMA_FORMATS,
  type CinemaBrowseFacets,
  type CinemaBrowseSort,
  type CinemaFormat,
  type CinemaTitleCard,
  type Paginated,
} from "../../api/cinema.types";
import { toShortCardView } from "../../api/cinemaListings.adapters";
import {
  EMPTY_BROWSE_QUERY,
  type CinemaBrowseQuery,
} from "../../api/cinemaBrowseQuery";
import {
  useCinemaFacets,
  useCinemaTitlesInfinite,
} from "../../api/useCinemaBrowse";
import { SORT_OPTIONS } from "../../cinemaBrowse.data";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { FORMAT_LABEL_KEYS, languageName } from "../../cinemaLabels";
import styles from "../../CinemaShortsPage.module.css";
import { CinemaQueryState } from "../CinemaQueryState";
import localStyles from "./LiveMadeHere.module.css";
import { LiveShortCard } from "./LiveShortCard";

const SEARCH_DEBOUNCE_MS = 300;
const SKELETON_CARD_COUNT = 8;
const MAX_STAGGER_STEPS = 7;
const STAGGER_STEP_MS = 40;
const ANY_CAPTIONS = "";

type TitlePages = InfiniteData<Paginated<CinemaTitleCard>>;

interface CatalogueFilters {
  q: string;
  formats: CinemaFormat[];
  /** One caption language, or "" for any. */
  captions: string;
  sort: CinemaBrowseSort;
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

const INITIAL_FILTERS: CatalogueFilters = {
  q: "",
  formats: [],
  captions: ANY_CAPTIONS,
  sort: EMPTY_BROWSE_QUERY.sort,
};

function hasActiveFilters(filters: CatalogueFilters): boolean {
  return (
    filters.q.trim() !== "" ||
    filters.formats.length > 0 ||
    filters.captions !== ANY_CAPTIONS
  );
}

/** Stands in for a grid of shorts while the first read is in flight. */
export function LiveShortsGridSkeleton() {
  return (
    <div className={styles.shortsGrid} aria-hidden>
      {Array.from({ length: SKELETON_CARD_COUNT }).map((_, index) => (
        <div key={index} className={localStyles.skeletonCard}>
          <SkeletonBlock className={localStyles.skeletonPoster} />
          <SkeletonBlock className={localStyles.skeletonLineShort} />
          <SkeletonBlock className={localStyles.skeletonLineTitle} />
          <SkeletonBlock className={localStyles.skeletonLineMaker} />
        </div>
      ))}
    </div>
  );
}

interface CatalogueControlsProps {
  filters: CatalogueFilters;
  facets: CinemaBrowseFacets | undefined;
  onChange: (patch: Partial<CatalogueFilters>) => void;
}

function CatalogueControls({
  filters,
  facets,
  onChange,
}: CatalogueControlsProps) {
  const { t, language } = useTranslation();

  const formatOptions: ChipOption[] = CINEMA_FORMATS.flatMap((format) => {
    const count =
      facets?.formats.find((facet) => facet.value === format)?.count ?? null;
    const isSelected = filters.formats.includes(format);
    if (facets !== undefined && count === 0 && !isSelected) return [];
    return [
      {
        value: format,
        label: t(FORMAT_LABEL_KEYS[format]),
        count: count ?? undefined,
      },
    ];
  });

  const captionOptions = [
    { value: ANY_CAPTIONS, label: t("cinema:live.madeHere.captionsAny") },
    ...(facets?.captionLanguages ?? []).map((facet) => ({
      value: facet.value,
      label: languageName(facet.value, language),
    })),
  ];

  function toggleFormat(value: string) {
    const format = CINEMA_FORMATS.find((entry) => entry === value);
    if (format === undefined) return;
    onChange({
      formats: filters.formats.includes(format)
        ? filters.formats.filter((entry) => entry !== format)
        : [...filters.formats, format],
    });
  }

  return (
    <div className={localStyles.filters}>
      <div className={localStyles.controlRow}>
        <div className={localStyles.searchField}>
          <SearchInput
            value={filters.q}
            onChange={(q) => onChange({ q })}
            ariaLabel={t("cinema:shorts.catalog.searchAriaLabel")}
            placeholder={t("cinema:live.madeHere.searchPlaceholder")}
            clearable
          />
        </div>
        <div className={styles.selWrap}>
          <label htmlFor="live-shorts-captions">
            {t("cinema:shorts.catalog.languageLabel")}
          </label>
          <Select
            id="live-shorts-captions"
            size="sm"
            className={localStyles.select}
            value={filters.captions}
            onChange={(value) => onChange({ captions: value ?? ANY_CAPTIONS })}
            options={captionOptions}
          />
        </div>
        <div className={styles.selWrap}>
          <label htmlFor="live-shorts-sort">
            {t("cinema:shorts.catalog.sortLabel")}
          </label>
          <Select
            id="live-shorts-sort"
            size="sm"
            className={localStyles.select}
            value={filters.sort}
            onChange={(value) => {
              const sort = CINEMA_BROWSE_SORTS.find((entry) => entry === value);
              if (sort !== undefined) onChange({ sort });
            }}
            options={SORT_OPTIONS.map((option) => ({
              value: option.value,
              label: t(option.labelKey),
            }))}
          />
        </div>
      </div>
      <ChipSelect
        label={t("cinema:browse.filters.groupFormat")}
        options={formatOptions}
        selected={new Set<string>(filters.formats)}
        onToggle={toggleFormat}
      />
    </div>
  );
}

interface CatalogueResultsProps {
  titles: UseInfiniteQueryResult<TitlePages>;
  isFiltered: boolean;
  onClear: () => void;
}

function CatalogueResults({
  titles,
  isFiltered,
  onClear,
}: CatalogueResultsProps) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo(() => ({ t, language, fmt }), [t, language, fmt]);
  const nextPageCopy = cinemaErrorMessageKeyOf(titles.error);

  return (
    <CinemaQueryState
      query={{
        data: titles.data,
        error: titles.error,
        isPending: titles.isPending,
        // A failed next page is reported by the footer; the grid stays put.
        isError: titles.isError && !titles.isFetchNextPageError,
        isRefetching: titles.isRefetching,
        refetch: titles.refetch,
      }}
      skeleton={<LiveShortsGridSkeleton />}
      errorTitleKey="cinema:live.madeHere.catalogErrorTitle"
    >
      {(pages) => {
        const visibleTitles = titlesOfPages(pages);
        if (visibleTitles.length === 0) {
          return (
            <div className={`${styles.emptyState} ${localStyles.empty}`}>
              <span className={styles.esMark}>
                <FiFilm aria-hidden />
              </span>
              <h3>{t("cinema:shorts.catalog.empty.title")}</h3>
              <p>{t("cinema:live.madeHere.catalogEmptyBody")}</p>
              <div className={styles.esActions}>
                {isFiltered && (
                  <Button variant="ghost" onClick={onClear}>
                    {t("cinema:shorts.catalog.empty.clearCta")}
                  </Button>
                )}
                <Button to={routes.cinemaSubmit}>
                  {t("cinema:shorts.catalog.empty.suggestCta")}
                </Button>
              </div>
            </div>
          );
        }
        return (
          <>
            <div
              className={styles.shortsGrid}
              aria-busy={titles.isPlaceholderData || undefined}
            >
              {visibleTitles.map((title, index) => (
                <FadeIn
                  key={title.id}
                  delay={Math.min(index, MAX_STAGGER_STEPS) * STAGGER_STEP_MS}
                >
                  <LiveShortCard view={toShortCardView(title, labels)} />
                </FadeIn>
              ))}
            </div>
            {titles.hasNextPage && (
              <LoadMoreFooter
                className={localStyles.loadMore}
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

/** Every short the member can see, searched, filtered and sorted here and read
 *  a page at a time from the titles endpoint with the short kind. */
export function LiveShortsCatalog() {
  const [filters, setFilters] = useState<CatalogueFilters>(INITIAL_FILTERS);
  const debouncedSearchText = useDebouncedValue(filters.q, SEARCH_DEBOUNCE_MS);
  const query: CinemaBrowseQuery = {
    ...EMPTY_BROWSE_QUERY,
    kind: "short",
    formats: filters.formats,
    captions: filters.captions === ANY_CAPTIONS ? [] : [filters.captions],
    q: debouncedSearchText,
    sort: filters.sort,
  };
  const titles = useCinemaTitlesInfinite(query);
  const facets = useCinemaFacets("short");
  const { t } = useTranslation();

  function patchFilters(patch: Partial<CatalogueFilters>) {
    setFilters((current) => ({ ...current, ...patch }));
  }

  function clearFilters() {
    setFilters((current) => ({ ...INITIAL_FILTERS, sort: current.sort }));
  }

  return (
    <div>
      <SectionHead
        className={styles.shortsSectionHead}
        title={
          <Translation
            i18nKey="cinema:shorts.catalog.title"
            components={{ em: <em /> }}
          />
        }
        subtitle={t("cinema:shorts.catalog.sub")}
      />
      <CatalogueControls
        filters={filters}
        facets={facets.data}
        onChange={patchFilters}
      />
      <CatalogueResults
        titles={titles}
        isFiltered={hasActiveFilters(filters)}
        onClear={clearFilters}
      />
    </div>
  );
}
