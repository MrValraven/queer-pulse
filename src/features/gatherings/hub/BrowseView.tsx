import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { routes } from "../../../app/routeMap";
import { LoadErrorState, LoadMoreFooter } from "../../../shared/components/ui";
import { useMediaQuery, useRefineDrawer } from "../../../shared/hooks";
import { mediaMax } from "../../../shared/theme/breakpoints";
import { useFormat, type Formatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CalendarEvent } from "../data";
import { useEvents } from "../api/useEvents";
import { BrowseFilterBar } from "./BrowseFilterBar";
import { BrowseSkeleton, MonthGroup } from "./BrowseMonthGroup";
import { MonthPresence } from "./EventCellPresence";
import { HiddenCommunitiesNotice } from "./HiddenCommunitiesNotice";
import {
  EMPTY_BROWSE_FILTERS,
  hasActiveBrowseFilters,
  readBrowseFilters,
  toEventBrowseFilters,
  whenPresetWindows,
  writeBrowseFilters,
  type BrowseFilterState,
} from "./browseFilters";
import { HubEmptyState, HubLoadingLine } from "./HubEmptyState";
import { useBrowseLayout } from "./useBrowseLayout";
import styles from "./BrowseView.module.css";

/** How long the search box waits before it becomes a request. Long enough that
 *  typing a neighbourhood name is one query, short enough to feel live. */
const SEARCH_DEBOUNCE_MS = 350;

/** Placeholders while the first page loads: two full rows of the three-up
 *  ticket grid, or a screenful of agenda rows. */
const INITIAL_SKELETON_COUNT = 6;
/** Placeholders while a later page loads: one full ticket row. */
const NEXT_PAGE_SKELETON_COUNT = 3;

/** How long the Refine drawer takes to open (`OPEN_MS` in
 *  `useRefineDrawer`). The hidden-communities search is scrolled to and
 *  focused once it has, so the scroll measures the drawer at full height. */
const REFINE_DRAWER_OPEN_MS = 300;

/** How long the phone's filters sheet takes to rise. The same wait, so the
 *  communities search is scrolled to inside a settled sheet. */
const FILTERS_SHEET_OPEN_MS = 360;

/** The Browse filters move into a bottom sheet at the phone breakpoint
 *  (`--md`, 640px). */
const PHONE_QUERY = mediaMax("md");

/** A month holding fewer events than this joins the month after it, so a
 *  one-event month never leaves most of a row empty on the wide grid. */
const MIN_EVENTS_PER_GROUP = 3;

/** Whether two dates fall in the same calendar year, read in the reader's
 *  zone like the month labels themselves. */
function isSameYear(first: Date, second: Date): boolean {
  return first.getFullYear() === second.getFullYear();
}

function groupByMonth(
  events: CalendarEvent[],
  fmt: Formatters,
): [string, CalendarEvent[]][] {
  const map = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const key = fmt.date(event.date, { month: "long", year: "numeric" });
    const list = map.get(key) ?? [];
    list.push(event);
    map.set(key, list);
  }
  return [...map.entries()];
}

/**
 * Folds a month with fewer than `MIN_EVENTS_PER_GROUP` events into the month
 * after it, under one label naming both ("November and December 2026"). On
 * the three-column grid a lone event used to sit in a row of its own with
 * two empty thirds beside it. The last group never folds: there is nothing
 * after it to join, and it may continue on the next page anyway.
 */
function mergeSmallMonths(
  months: [string, CalendarEvent[]][],
  fmt: Formatters,
  t: TFunction,
): [string, CalendarEvent[]][] {
  const merged: [string, CalendarEvent[]][] = [];
  let pending: CalendarEvent[] = [];
  months.forEach(([label, monthEvents], monthIndex) => {
    const combined = [...pending, ...monthEvents];
    const isLast = monthIndex === months.length - 1;
    if (combined.length < MIN_EVENTS_PER_GROUP && !isLast) {
      pending = combined;
      return;
    }
    const firstEvent = combined[0];
    const lastEvent = combined[combined.length - 1];
    if (pending.length === 0 || !firstEvent || !lastEvent) {
      merged.push([label, monthEvents]);
    } else {
      const firstDate = firstEvent.date;
      const lastDate = lastEvent.date;
      const fromLabel = fmt.date(
        firstDate,
        isSameYear(firstDate, lastDate)
          ? { month: "long" }
          : { month: "long", year: "numeric" },
      );
      merged.push([
        t("gatherings:hub.browse.monthRange", { from: fromLabel, to: label }),
        combined,
      ]);
    }
    pending = [];
  });
  return merged;
}

/**
 * The Browse drawer's open state, owned above the filter bar so the
 * hidden-communities notice under the bar can open it as well as the Refine
 * toggle. `openHiddenCommunities` is the notice's "Manage": it opens the
 * drawer when it is shut, waits out its glide, centres the whole Communities
 * band in view (its scroll margin clears the phone's bottom tab bar, so the
 * field and the results under it stay visible), then focuses the search.
 */
function useBrowseRefineDrawer(isPhone: boolean) {
  const { reducedMotion } = useMotionPrefs();
  const refine = useRefineDrawer("qp.events.browse.refineOpen");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const communitiesSearchRef = useRef<HTMLInputElement>(null);
  const manageTimerRef = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(manageTimerRef.current), []);

  const openHiddenCommunities = () => {
    // On a phone the groups live in the filters sheet, so "Manage" raises it.
    const isDrawerOpen = isPhone ? isSheetOpen : refine.isOpen;
    if (!isDrawerOpen) {
      if (isPhone) setIsSheetOpen(true);
      else refine.toggle();
    }
    const openDelay = isPhone ? FILTERS_SHEET_OPEN_MS : REFINE_DRAWER_OPEN_MS;
    window.clearTimeout(manageTimerRef.current);
    manageTimerRef.current = window.setTimeout(
      () => {
        const searchInput = communitiesSearchRef.current;
        if (!searchInput) return;
        const communitiesBand =
          searchInput.closest<HTMLElement>("[data-hidden-communities-band]") ??
          searchInput;
        communitiesBand.scrollIntoView({
          block: "center",
          behavior: reducedMotion ? "auto" : "smooth",
        });
        searchInput.focus({ preventScroll: true });
      },
      isDrawerOpen || reducedMotion ? 0 : openDelay,
    );
  };

  return {
    refine,
    communitiesSearchRef,
    openHiddenCommunities,
    isSheetOpen,
    openSheet: () => setIsSheetOpen(true),
    closeSheet: () => setIsSheetOpen(false),
  };
}

/**
 * Browse tab: filters, then a month-grouped, infinitely-scrolling board of
 * ticket cards (or agenda rows under `?browseLayout=agenda`, see
 * `useBrowseLayout`).
 *
 * FILTERING HAPPENS ON THE SERVER (LOC-17). This view used to receive the
 * hub's already-loaded pages and narrow them in JavaScript, keyed partly off
 * `orgColor`, a colour the demo registry assigns and the API never sends. So a
 * search under-reported until the member had scrolled the entire feed, and the
 * chips answered a question about the mock data model. It now runs its own
 * query with the filters attached, which means the counts are honest and page
 * two is filtered too.
 *
 * It also asks for the filter options' availability counts (`facets`), so
 * every option in the drawer says how many events picking it would show.
 * That makes it its own request, apart from the hub's bare `filter=upcoming`
 * fetch, even with no filters set: a cached list without counts never
 * stands in for one that has to carry them.
 */
export function BrowseView() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const layout = useBrowseLayout();
  const isPhone = useMediaQuery(PHONE_QUERY);
  const {
    refine,
    communitiesSearchRef,
    openHiddenCommunities,
    isSheetOpen,
    openSheet,
    closeSheet,
  } = useBrowseRefineDrawer(isPhone);
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => readBrowseFilters(params), [params]);
  // Captured once so the date presets resolve against a stable "now" instead
  // of a clock read during render, which would make the query key churn.
  const now = useMemo(() => new Date(), []);
  const browse = useMemo(
    () => toEventBrowseFilters(filters, now),
    [filters, now],
  );
  // The date chips' windows the counts are taken over, against the same
  // stable "now" the chips' own filters resolve against.
  const facetWhenWindows = useMemo(() => whenPresetWindows(now), [now]);

  const {
    items,
    isLoading,
    isError,
    isFetchNextPageError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    facets,
    total,
  } = useEvents({ filter: "upcoming", browse, facetWhenWindows });
  // ENG-501: a failed first page shows the error state, so an outage does not
  // read as "nothing matches". A failed later page keeps the loaded rows.
  const hasNothingLoadedError = isError && items.length === 0;
  const sentinelRef = useLoadMoreSentinel({
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  });

  // The search box is typed into far faster than it is worth querying, so the
  // input holds its own value and the URL (and therefore the request) catches
  // up once typing pauses.
  const [searchDraft, setSearchDraft] = useState(filters.query);
  const [lastAppliedQuery, setLastAppliedQuery] = useState(filters.query);
  if (lastAppliedQuery !== filters.query) {
    // A filter change from elsewhere (a cleared board, a shared link) wins.
    setLastAppliedQuery(filters.query);
    setSearchDraft(filters.query);
  }

  const applyFilters = useCallback(
    (next: BrowseFilterState) =>
      setParams((previous) => writeBrowseFilters(previous, next), {
        replace: true,
      }),
    [setParams],
  );

  useEffect(() => {
    if (searchDraft === filters.query) return;
    const timerId = window.setTimeout(
      () => applyFilters({ ...filters, query: searchDraft }),
      SEARCH_DEBOUNCE_MS,
    );
    return () => window.clearTimeout(timerId);
  }, [searchDraft, filters, applyFilters]);

  const months = useMemo(
    () => mergeSmallMonths(groupByMonth(items, fmt), fmt, t),
    [items, fmt, t],
  );
  const clearFilters = (next: BrowseFilterState) => {
    setSearchDraft(next.query);
    applyFilters(next);
  };

  return (
    <div className={styles.body}>
      <div className="wrap">
        {/* On a phone the Browse tab right above already names this view, so
            the heading stays for screen readers only (`.heading` there). */}
        <h2 className={styles.heading}>{t("gatherings:hub.browse.heading")}</h2>

        <BrowseFilterBar
          filters={filters}
          onChange={applyFilters}
          searchDraft={searchDraft}
          onSearchDraftChange={setSearchDraft}
          refine={refine}
          communitiesSearchRef={communitiesSearchRef}
          notice={<HiddenCommunitiesNotice onManage={openHiddenCommunities} />}
          facets={facets}
          isPhone={isPhone}
          isSheetOpen={isSheetOpen}
          onOpenSheet={openSheet}
          onCloseSheet={closeSheet}
          resultCount={isLoading ? undefined : total}
        />

        {isLoading ? (
          <>
            <HubLoadingLine labelKey="gatherings:hub.loading" />
            <BrowseSkeleton layout={layout} count={INITIAL_SKELETON_COUNT} />
          </>
        ) : hasNothingLoadedError ? (
          <LoadErrorState onRetry={refetch} />
        ) : (
          <>
            {/* A month whose last event leaves (its community hidden) fades
                where it stands, and the months below glide up into its place,
                headings and cards together (see `MonthPresence`). The group
                lets every month measure when any one changes; the positioned
                box is what `popLayout` places the leaving month against. */}
            <LayoutGroup>
              <div className={styles.months}>
                <AnimatePresence initial={false} mode="popLayout">
                  {months.map(([label, monthEvents], monthIndex) => (
                    <MonthPresence key={label}>
                      <MonthGroup
                        label={label}
                        events={monthEvents}
                        layout={layout}
                        now={now}
                        isFirstMonth={monthIndex === 0}
                        // The last loaded month may continue on the next page.
                        isCountShown={
                          !(hasNextPage && monthIndex === months.length - 1)
                        }
                      />
                    </MonthPresence>
                  ))}
                </AnimatePresence>
              </div>
            </LayoutGroup>

            {items.length === 0 && (
              <BrowseEmptyState filters={filters} onClear={clearFilters} />
            )}

            {isFetchingNextPage && (
              <BrowseSkeleton
                layout={layout}
                count={NEXT_PAGE_SKELETON_COUNT}
              />
            )}

            <div ref={sentinelRef} aria-hidden className={styles.sentinel} />

            {/* ENG-501: a failed page says so here and the button retries it;
                the rows above stay. */}
            {hasNextPage && (
              <LoadMoreFooter
                className={styles.loadMore}
                isFetchingNextPage={isFetchingNextPage}
                isFetchNextPageError={isFetchNextPageError}
                onLoadMore={fetchNextPage}
                errorMessage={t("common:error.loadMore")}
                label={t("gatherings:hub.browse.loadMore")}
                loadingLabel={t("gatherings:calendar.loadingMore")}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * The sentinel under the board that pulls the next page as it nears the
 * viewport. A failed page holds the auto-scroll until the member presses
 * Retry below; re-asking on every observer rebuild would loop on an outage.
 */
function useLoadMoreSentinel({
  hasNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  fetchNextPage,
}: {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  fetchNextPage: () => unknown;
}) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // A failed page holds the auto-scroll until the member presses Retry
        // below; re-asking on every observer rebuild would loop on an outage.
        if (
          entries[0]?.isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !isFetchNextPageError
        ) {
          fetchNextPage();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);
  return sentinelRef;
}

/**
 * Three different nothings, and saying the wrong one is a lie. A search alone
 * names the words that found nothing and clears just them. With filters on,
 * the list is narrowed and widening it may help, so the button clears them
 * all. With none on, Lisbon simply has no upcoming events posted and there is
 * no filter to try.
 */
function BrowseEmptyState({
  filters,
  onClear,
}: {
  filters: BrowseFilterState;
  onClear: (next: BrowseFilterState) => void;
}) {
  const query = filters.query.trim();
  const isSearchOnly =
    query !== "" && !hasActiveBrowseFilters({ ...filters, query: "" });
  if (isSearchOnly) {
    return (
      <HubEmptyState
        titleKey="gatherings:hub.browse.noSearchMatch.title"
        titleValues={{ query }}
        bodyKey="gatherings:hub.browse.noSearchMatch.body"
        ctaLabelKey="gatherings:hub.browse.clearSearch"
        onCtaClick={() => onClear({ ...filters, query: "" })}
        compact
      />
    );
  }
  if (hasActiveBrowseFilters(filters)) {
    return (
      <HubEmptyState
        titleKey="gatherings:hub.browse.noMatch.title"
        bodyKey="gatherings:hub.browse.noMatch.body"
        ctaLabelKey="gatherings:hub.browse.clearFilters"
        onCtaClick={() => onClear(EMPTY_BROWSE_FILTERS)}
        compact
      />
    );
  }
  return (
    <HubEmptyState
      titleKey="gatherings:hub.empty.title"
      bodyKey="gatherings:hub.empty.body"
      ctaLabelKey="gatherings:hub.host.cta"
      ctaTo={routes.host}
    />
  );
}
