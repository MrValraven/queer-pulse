import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Button, Collapse, FadeIn } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { mediaMax } from "../../../shared/theme/breakpoints";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { calendarLegend, gatheringHasEnded, type CalendarEvent } from "../data";
import { MonthGrid, AllUpcomingEvents } from "../CalendarGrid";
import { spansDay } from "../calendarGrid.helpers";
import {
  CalendarDayPanel,
  CalendarExtras,
  CalendarSidebar,
} from "../CalendarSidebar";
import { useEventsHubView } from "./useEventsHubView";
import styles from "./CalendarView.module.css";

/** Midnight of the day a date falls on, in the reader's own zone. */
function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function monthOf(date: Date): { year: number; month: number } {
  return { year: date.getFullYear(), month: date.getMonth() };
}

/** Whether an event runs at any point inside the given month. A festival
 *  that starts on the 30th and ends on the 2nd belongs to both months. */
function runsInMonth(
  event: CalendarEvent,
  view: { year: number; month: number },
): boolean {
  const monthStart = new Date(view.year, view.month, 1).getTime();
  const nextMonthStart = new Date(view.year, view.month + 1, 1).getTime();
  const endTime = (event.endAt ?? event.date).getTime();
  return event.date.getTime() < nextMonthStart && endTime >= monthStart;
}

/** The two-dot key for the grid's colours. Above phone width it sits under
 *  the heading; on phones it sits under the grid it explains. */
function CalendarLegend() {
  const { t } = useTranslation();
  return (
    <div className={styles.legend}>
      {calendarLegend.map((item) => (
        <div key={item.labelKey} className={styles.legItem}>
          <span className={styles.legDot} style={{ background: item.color }} />
          {t(item.labelKey)}
        </div>
      ))}
    </div>
  );
}

/** Under the month's list, one button opens Browse with everything that is
 *  on: the same move as Highlights' button (switch to Browse, then go to the
 *  top, where the Browse list starts). */
function CalendarBrowseAll({ totalCount }: { totalCount: number }) {
  const { t } = useTranslation();
  const { setView } = useEventsHubView();
  const { reducedMotion } = useMotionPrefs();
  const openBrowse = () => {
    setView("browse");
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };
  return (
    <Collapse isOpen={totalCount > 0}>
      <div className={styles.browseAll}>
        <Button variant="ghost" size="lg" onClick={openBrowse}>
          {t("gatherings:hub.highlights.browseAll", { count: totalCount })}
          <FiArrowRight aria-hidden />
        </Button>
      </div>
    </Collapse>
  );
}

/**
 * The day the calendar opens on: today when something is on today (a
 * festival already running counts), otherwise the next day anything starts.
 * Null only when nothing upcoming is loaded at all.
 */
function firstDayWithEvents(
  events: CalendarEvent[],
  now: Date,
  today: Date,
): Date | null {
  const live = events.filter((event) => !gatheringHasEnded(event, now));
  if (live.some((event) => spansDay(event.date, event.endAt, today))) {
    return today;
  }
  const nextStart = live
    .filter((event) => event.date.getTime() >= today.getTime())
    .reduce<Date | null>(
      (soonest, event) =>
        soonest === null || event.date < soonest ? event.date : soonest,
      null,
    );
  return nextStart ? startOfDay(nextStart) : null;
}

interface CalendarViewProps {
  events: CalendarEvent[];
  now: Date;
  /** Every upcoming event the server knows of, for the "Browse all" button
   *  under the month's list. */
  totalCount?: number;
  /** Another page of upcoming gatherings is available server-side. */
  hasMore?: boolean;
  isLoadingMore?: boolean;
  /** The latest next page failed (ENG-501). The loaded months stay; the
   *  upcoming list's footer says so and retries that page. */
  isLoadMoreError?: boolean;
  onLoadMore?: () => void;
}

/**
 * The Calendar tab of the Events Hub. Lifted straight out of the old
 * `CalendarPage` composition (month grid + selected-day panel + upcoming
 * list + legend). Only the page-level hero chrome was dropped, since
 * `EventsHubTabs` already owns that above this view (the featured card shows
 * on Highlights alone).
 * `now` is the hub's one shared clock: it decides the opening month, the
 * ringed "today" cell, which days read as past and the "upcoming" cutoff.
 *
 * It opens on a day with something on (today, or the next day with events),
 * so the first look is an answer rather than a prompt. Up to the mobile
 * cutover the picked day sits in a sticky rail beside the grid; below it the
 * day panel sits straight under the grid, so a tap shows its events right
 * there, and the page scrolls to them (and, on phones, focus follows).
 *
 * PAGINATION (PRD-184). The grid lets a member walk forward month by month
 * forever, but the hub only ever fetched page 1 of `filter=upcoming`: twenty
 * rows, soonest first. Past twenty gatherings, next month's grid and the whole
 * "all upcoming" list read as empty, which says "nothing is on in Lisbon" when
 * the truth is "we stopped asking". So the view pulls the next page whenever
 * the month it is showing sits at or beyond the end of what has been loaded,
 * and the upcoming list offers the same thing explicitly.
 */
export function CalendarView({
  events,
  now,
  hasMore = false,
  isLoadingMore = false,
  isLoadMoreError = false,
  onLoadMore,
  totalCount = 0,
}: CalendarViewProps) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { reducedMotion } = useMotionPrefs();
  const isCompact = useMediaQuery(mediaMax("mobile"));
  const isPhone = useMediaQuery(mediaMax("md"));
  const today = useMemo(() => startOfDay(now), [now]);
  const openingDay = firstDayWithEvents(events, now, today);

  const [view, setView] = useState(() => monthOf(openingDay ?? today));
  const [selected, setSelected] = useState<Date | null>(openingDay);
  // The rows can arrive after the first render. The opening day is picked
  // once, the first time there is one, and never again after the member has
  // moved the calendar themselves.
  const [hasSettledOpeningDay, setHasSettledOpeningDay] = useState(
    openingDay !== null,
  );
  if (!hasSettledOpeningDay && openingDay !== null) {
    setHasSettledOpeningDay(true);
    setSelected(openingDay);
    setView(monthOf(openingDay));
  }

  const dayHeadingRef = useRef<HTMLHeadingElement>(null);
  const [revealRequest, setRevealRequest] = useState(0);
  useEffect(() => {
    if (revealRequest === 0 || !isCompact) return;
    const heading = dayHeadingRef.current;
    if (!heading) return;
    if (isPhone) heading.focus({ preventScroll: true });
    // Only scroll when the panel would start in the lower part of the screen;
    // a panel already in view stays put, so the grid stays under the thumb.
    if (heading.getBoundingClientRect().top > window.innerHeight * 0.6) {
      heading.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    // Runs once per tap; the media flags and motion pref are read fresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealRequest]);

  // The last instant currently loaded. A viewed month that reaches past it may
  // be genuinely empty or merely unfetched, and the two are indistinguishable
  // from here, so ask for more and let the server settle it.
  const loadedThrough = events.reduce(
    (latest, event) => Math.max(latest, event.date.getTime()),
    0,
  );
  const viewedMonthEnd = new Date(
    view.year,
    view.month + 1,
    0,
    23,
    59,
    59,
  ).getTime();
  // A failed page holds the walk until the footer's Retry succeeds (ENG-501):
  // the failure leaves `loadedThrough` where it was, so without this guard
  // the effect below would ask again on every failure, forever.
  // The month on screen reaches past the loaded rows, so its list may be
  // missing events: the list's footer offers (or retries) the next page.
  const needsMoreForMonth = hasMore && viewedMonthEnd >= loadedThrough;
  const needsMore =
    hasMore &&
    !isLoadingMore &&
    !isLoadMoreError &&
    viewedMonthEnd >= loadedThrough;
  useEffect(() => {
    if (needsMore) onLoadMore?.();
    // `onLoadMore` is a fresh closure each render; `needsMore` is the real
    // trigger and already folds in `hasMore`/`isLoadingMore`/`isLoadMoreError`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsMore]);

  // Every day a gathering RUNS on, rather than only the day it starts. A
  // three-day festival dots all three of its days, and clicking day two lists
  // it instead of claiming the day is empty.
  function eventsForDate(date: Date) {
    return events.filter((event) => spansDay(event.date, event.endAt, date));
  }

  function changeMonth(delta: number) {
    setHasSettledOpeningDay(true);
    setSelected(null);
    setView((current) => {
      let month = current.month + delta;
      let year = current.year;
      if (month < 0) {
        month = 11;
        year -= 1;
      } else if (month > 11) {
        month = 0;
        year += 1;
      }
      return { year, month };
    });
  }

  function selectDay(date: Date) {
    setHasSettledOpeningDay(true);
    setSelected(date);
    setRevealRequest((count) => count + 1);
  }

  function goToToday() {
    setView(monthOf(today));
    selectDay(today);
  }

  // The cut is the END instant. The API deliberately sends gatherings that are
  // currently running under `filter=upcoming`, and this list used to discard
  // every one of them the moment its start passed. A gathering with no stated
  // end reads exactly as it did before, since its start is its end.
  const upcoming = events
    .filter((event) => !gatheringHasEnded(event, now))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  const monthUpcoming = upcoming.filter((event) => runsInMonth(event, view));
  const monthLabel = fmt.date(new Date(view.year, view.month, 1), {
    month: "long",
  });
  const selectedEvents = selected ? eventsForDate(selected) : [];

  return (
    <section className={styles.section}>
      <div className={`wrap ${styles.wrap}`}>
        {/* On phones the month label right under it already says what this
            is, so the heading stays for screen readers only. */}
        <FadeIn as="div" className={styles.head}>
          <h2 className={styles.heading}>
            {t("gatherings:hub.calendar.heading")}
          </h2>
          {!isPhone && <CalendarLegend />}
        </FadeIn>

        <div className={styles.layout}>
          <div className={styles.mainColumn}>
            <MonthGrid
              view={view}
              today={today}
              selected={selected}
              eventsForDate={eventsForDate}
              changeMonth={changeMonth}
              goToToday={goToToday}
              onSelect={selectDay}
            />
            {isPhone && (
              <div className={styles.legendUnderGrid}>
                <CalendarLegend />
              </div>
            )}
            {isCompact && (
              <div className={styles.inlineDay}>
                <CalendarDayPanel
                  selected={selected}
                  selectedEvents={selectedEvents}
                  headingRef={dayHeadingRef}
                />
              </div>
            )}
            <AllUpcomingEvents
              loading={false}
              upcoming={monthUpcoming}
              monthLabel={monthLabel}
              isNothingUpcoming={upcoming.length === 0 && !hasMore}
              hasMore={needsMoreForMonth}
              isLoadingMore={isLoadingMore}
              isLoadMoreError={isLoadMoreError}
              onLoadMore={onLoadMore}
            />
            <CalendarBrowseAll totalCount={totalCount} />
            {isCompact && <CalendarExtras />}
          </div>

          {!isCompact && (
            <CalendarSidebar
              selected={selected}
              selectedEvents={selectedEvents}
            />
          )}
        </div>
      </div>
    </section>
  );
}
