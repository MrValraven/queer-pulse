import { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FiCalendar } from "react-icons/fi";
import { PageShell } from "../../shared/components/layout";
import { EmptyState, PullToRefresh } from "../../shared/components/ui";
import { ViewFade } from "../../shared/components/ui/ViewFade";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useEvents } from "./api/useEvents";
import { eventKeys } from "./api/eventKeys";
import { pickHighlights } from "./hub/pickHighlights";
import { FeaturedEventCard } from "./hub/FeaturedEventCard";
import { FeaturedEventSkeleton } from "./hub/FeaturedEventSkeleton";
import { useEventsHubView } from "./hub/useEventsHubView";
import { HighlightsView } from "./hub/HighlightsView";
import { BrowseView } from "./hub/BrowseView";
import { CalendarView } from "./hub/CalendarView";
import styles from "./EventsHubPage.module.css";

/**
 * Canonical Events Hub content (`/events`) — merges the old Events /
 * Gatherings / Calendar pages into one utility panel of Highlights · Browse ·
 * Calendar views, with a compact "next up" featured card heading the
 * Highlights view only (Browse already leads with the same event, and the
 * calendar opens on its month). Fetches the shared
 * `useEvents({ filter: "upcoming" })` list ONCE here and threads the same
 * `items`/`now` into whichever view is active, so switching tabs never
 * re-fetches.
 *
 * The active view lives in `?view=` (see `useEventsHubView`). Its tablist is
 * NOT rendered here: it sits in the page header with the My events |
 * Discover switch, so both tab levels read as one hierarchy. This page only
 * reads the view and renders the matching panel.
 *
 * When the (live) `useEvents` fetch fails, `isError` swaps the whole board for a
 * branded error state with a "Try again" action (audit P1-14) — an outage must
 * not read as "nothing on in Lisbon". Demo mode never errors. That swap is for
 * a board with nothing loaded (ENG-501): a failed next page or background
 * refetch keeps every row on screen, and the calendar's footer retries.
 *
 * This module exports two things:
 * - `EventsDiscover` — the shell-less board (no `PageShell`/`AppShell`), for
 *   the merged `/events` page to render inside its own single shell.
 * - `EventsHubPage` — a thin `PageShell`-wrapped standalone wrapper, kept for
 *   back-compat imports; the router no longer routes to it directly.
 */
export function EventsDiscover() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { view } = useEventsHubView();
  const now = useMemo(() => new Date(), []);
  const {
    items,
    isLoading,
    isError,
    isFetchNextPageError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    total,
  } = useEvents({ filter: "upcoming" });
  const lead = useMemo(
    () => pickHighlights(items, now, { count: 1 })[0] ?? null,
    [items, now],
  );
  // ENG-501: react-query also sets `isError` when only the next page failed.
  const hasNothingLoadedError = isError && items.length === 0;

  if (hasNothingLoadedError) {
    return (
      <div className={styles.root}>
        <div className="wrap">
          <EmptyState
            icon={<FiCalendar />}
            title={t("common:error.title")}
            description={t("common:error.description")}
            action={{ label: t("common:error.retry"), onClick: refetch }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      {/* One view at a time, with no exit animation: the leaving view (and
          the Highlights hero with it) leaves the layout at once, and the new
          one fades in on opacity alone. The hero used to fold its height away
          while Browse was already mounted under it, so the Browse search bar
          painted about 150px low for a few frames and then snapped up.
          Reduced motion makes the swap instant (see `ViewFade`). */}
      <ViewFade key={view}>
        {/* The hero heads Highlights alone. It is tall, so a placeholder
            holds its place while the list loads and the view below never
            jumps. A load that finds no lead renders nothing, as before. */}
        {view === "highlights" &&
          (isLoading ? (
            <FeaturedEventSkeleton />
          ) : (
            <FeaturedEventCard lead={lead} now={now} />
          ))}
        {/* No tabIndex: every view opens with focusable controls, so per the
          APG Tab moves from the sub-tabs straight to the first of them. */}
        <div
          role="tabpanel"
          id={`events-hub-panel-${view}`}
          aria-labelledby={`events-hub-tab-${view}`}
        >
          {/* `eventKeys.listRoot` (`["events"]`) is the repo's own invalidation
            prefix for this domain — matches every `eventKeys.list(filter, mode)`
            variant, so a pull refresh refetches whichever view is active. */}
          <PullToRefresh
            onRefresh={() =>
              queryClient.invalidateQueries({ queryKey: eventKeys.listRoot })
            }
          >
            {/* Highlights is the one view that is correct on page 1 alone: it
              ranks by soonness, so the soonest 20 rows already contain
              everything that could win a slot. It grows anyway whenever the
              Calendar tab has pulled more, since all three views share this
              one query. */}
            {view === "highlights" && (
              <HighlightsView
                events={items}
                now={now}
                isLoading={isLoading}
                totalCount={total}
              />
            )}
            {/* Browse runs its own server-filtered query (LOC-17), so it takes
              no page set from here: its filters have to reach the API, not a
              slice of already-loaded rows. With no filters set it shares this
              same request. */}
            {view === "browse" && <BrowseView />}
            {/* The calendar is the one view that can ask for rows it has not
              got: the month grid pages forward indefinitely while `useEvents`
              had only ever fetched page 1, so month two of a busy season and
              "all upcoming" both read as empty (PRD-184). It now pulls more
              pages as the member walks forward. */}
            {view === "calendar" && (
              <CalendarView
                events={items}
                now={now}
                hasMore={hasNextPage}
                isLoadingMore={isFetchingNextPage}
                isLoadMoreError={isFetchNextPageError}
                onLoadMore={fetchNextPage}
                totalCount={total}
              />
            )}
          </PullToRefresh>
        </div>
      </ViewFade>
    </div>
  );
}

/** Standalone route wrapper (kept for back-compat imports). The merged
 *  `/events` page renders `EventsDiscover` directly inside its own shell. */
export function EventsHubPage() {
  return (
    <PageShell>
      <EventsDiscover />
    </PageShell>
  );
}
