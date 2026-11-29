import { useNavigate } from "react-router-dom";
import { FiCalendar } from "react-icons/fi";
import {
  EmptyState,
  FadeIn,
  LoadMoreFooter,
  SkeletonLine,
} from "../../shared/components/ui";
import {
  CalendarDot,
  MonthCalendar,
  type CalendarDotTone,
} from "../../shared/components/calendar";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { orgColors, type CalendarEvent } from "./data";
import { sameDay } from "./calendarGrid.helpers";
import { gatheringWhen } from "./gatheringSchedule";
import { HUB_TIME_OPTIONS } from "./hub/eventTime";
import { EventDateStamp } from "./hub/EventDateStamp";
import styles from "./CalendarGrid.module.css";

// From the desktop cutover up a day cell is wide enough to name what is on:
// this many one-line chips, then a "+N more" line for the rest.
const MAX_DAY_CHIPS = 2;

/**
 * The colour an organiser's NAME is written in. The org colour itself stays
 * on the dots and chips, but plain `--accent` is 2.9:1 as small text on white,
 * so text that would use it takes `--accent-text` instead (5.9:1 in light,
 * plain accent in dark). The community violet already clears 4.5:1 in both.
 */
function orgTextColor(orgColor: string): string {
  return orgColor === orgColors.queerpulse ? "var(--accent-text)" : orgColor;
}

export function EventCardSkeleton() {
  return (
    <div className={styles.eventCard} aria-hidden>
      <div className={styles.ecStampSkeleton}>
        <SkeletonLine width={22} height={8} />
        <SkeletonLine width={26} height={20} />
        <SkeletonLine width={22} height={8} />
      </div>
      <div style={{ flex: 1 }}>
        <SkeletonLine width="40%" height={11} />
        <SkeletonLine width="80%" height={14.5} style={{ marginTop: 6 }} />
        <SkeletonLine width="55%" height={12.5} style={{ marginTop: 6 }} />
      </div>
    </div>
  );
}

/**
 * One event row. `dated` (the default) leads with its date stamp, for a
 * list that spans many days. `day` sits under a single picked day, where
 * repeating that day on every row says nothing, so it leads with the start
 * time instead (or "Still on" for a later day of a multi-day event).
 */
export function EventCard({
  event,
  variant = "dated",
  day,
}: {
  event: CalendarEvent;
  variant?: "dated" | "day";
  /** The picked day a `day` row sits under. */
  day?: Date;
}) {
  const navigate = useNavigate();
  const fmt = useFormat();
  const { t } = useTranslation();
  // The whole span, through the one shared formatter. A gathering with no
  // stated end still reads as a single start time, exactly as before.
  const when = gatheringWhen(
    event.date,
    event.endAt,
    fmt,
    t,
    undefined,
    HUB_TIME_OPTIONS,
  );
  const isDayRow = variant === "day";
  const isStartDay = !day || sameDay(event.date, day);
  const textColor = orgTextColor(event.orgColor);
  // A day row already leads with the start time, so its meta line keeps the
  // span only when the event has a stated end worth reading.
  const metaWhen = isDayRow
    ? event.endAt
      ? ` · ${when.timeText}${when.nextDayNote ? ` ${when.nextDayNote}` : ""}`
      : ""
    : ` · ${when.timeText}${when.nextDayNote ? ` ${when.nextDayNote}` : ""}`;
  return (
    <div
      className={`${styles.eventCard} ${isDayRow ? styles.eventCardDay : ""}`}
      onClick={() => void navigate(event.to)}
      role="link"
      tabIndex={0}
      onKeyDown={(keyEvent) => {
        if (keyEvent.key === "Enter" || keyEvent.key === " ") {
          keyEvent.preventDefault();
          void navigate(event.to);
        }
      }}
    >
      {isDayRow ? (
        <div className={styles.ecTime}>
          {isStartDay
            ? fmt.time(event.date, HUB_TIME_OPTIONS)
            : t("gatherings:calendar.stillOn")}
        </div>
      ) : (
        <EventDateStamp
          event={event}
          size="compact"
          surface="paper"
          isDecorative={false}
        />
      )}
      <div className={styles.ecBody}>
        <div className={styles.ecOrg} style={{ color: textColor }}>
          {event.org}
        </div>
        <div className={styles.ecTitle}>{event.title}</div>
        <div className={styles.ecMeta}>
          {event.hood}
          {metaWhen}
        </div>
      </div>
    </div>
  );
}

/** Discover's dots name who runs an event: QueerPulse in coral, everyone
 *  else in the community violet (the two-dot legend above the grid). */
function orgTone(orgColor: string): CalendarDotTone {
  return orgColor === orgColors.queerpulse ? "accent" : "violet";
}

/** From the desktop cutover a day cell names what is on: one line per event
 *  (time and title, led by its dot), then "+N more" for the rest. */
function DayChips({ events, day }: { events: CalendarEvent[]; day: Date }) {
  const fmt = useFormat();
  const { t } = useTranslation();
  return (
    <>
      {events.slice(0, MAX_DAY_CHIPS).map((event, eventIndex) => (
        <span key={eventIndex} className={styles.chip}>
          <CalendarDot tone={orgTone(event.orgColor)} />
          {sameDay(event.date, day) && (
            <span className={styles.chipTime}>
              {fmt.time(event.date, HUB_TIME_OPTIONS)}
            </span>
          )}
          <span className={styles.chipTitle}>{event.title}</span>
        </span>
      ))}
      {events.length > MAX_DAY_CHIPS && (
        <span className={styles.chipMore}>
          {t("gatherings:calendar.chipMore", {
            count: events.length - MAX_DAY_CHIPS,
          })}
        </span>
      )}
    </>
  );
}

/** Discover's month: the shared month calendar, framed as a paper panel. */
export function MonthGrid({
  view,
  today,
  selected,
  eventsForDate,
  changeMonth,
  goToToday,
  onSelect,
}: {
  view: { year: number; month: number };
  /** The hub's shared clock, so the ringed day and "past" agree with the
   *  upcoming list even when the tab stays open past midnight. */
  today: Date;
  selected: Date | null;
  eventsForDate: (date: Date) => CalendarEvent[];
  changeMonth: (delta: number) => void;
  goToToday: () => void;
  onSelect: (date: Date) => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <MonthCalendar<CalendarEvent>
      className={styles.grid}
      month={view}
      today={today}
      selectedDay={selected}
      getDayEvents={eventsForDate}
      getMarker={(event) => ({
        tone: orgTone(event.orgColor),
        label: event.title,
      })}
      onSelectDay={onSelect}
      getDayLabel={(date, { eventCount, isToday }) =>
        t(
          isToday
            ? "gatherings:calendar.dayAriaToday"
            : "gatherings:calendar.dayAria",
          {
            date: fmt.date(date, {
              weekday: "long",
              day: "numeric",
              month: "long",
            }),
            count: eventCount,
          },
        )
      }
      renderDayChips={(events, day) => <DayChips events={events} day={day} />}
      todayLabel={t("gatherings:calendar.today")}
      previousLabel={t("gatherings:calendar.prevMonth")}
      nextLabel={t("gatherings:calendar.nextMonth")}
      onToday={goToToday}
      onPrevious={() => changeMonth(-1)}
      onNext={() => changeMonth(1)}
    />
  );
}

/**
 * The upcoming events of the month on screen. It used to list every upcoming
 * event the hub had loaded, which on a phone repeated the whole Browse view
 * under the grid (about 25 cards). The month keeps it in step with the grid;
 * the caller adds a way to Browse for everything else.
 */
export function AllUpcomingEvents({
  loading,
  upcoming,
  monthLabel,
  isNothingUpcoming = false,
  hasMore = false,
  isLoadingMore = false,
  isLoadMoreError = false,
  onLoadMore,
}: {
  loading: boolean;
  /** The upcoming events that run in the month on screen. */
  upcoming: CalendarEvent[];
  /** The month on screen, as the heading names it ("December"). */
  monthLabel: string;
  /** Nothing upcoming is loaded at all, in any month: the full empty state
   *  shows in place of the month's one-line note. */
  isNothingUpcoming?: boolean;
  /** The month on screen may hold events not fetched yet (PRD-184). */
  hasMore?: boolean;
  isLoadingMore?: boolean;
  /** The latest next page failed (ENG-501): the footer says so inline and
   *  its button retries that page, with the loaded gatherings kept above. */
  isLoadMoreError?: boolean;
  onLoadMore?: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.allEvents} data-calendar-upcoming="">
      <h3>
        {t("gatherings:calendar.monthUpcomingTitle", { month: monthLabel })}
      </h3>
      <div className={styles.eventList}>
        {loading ? (
          Array.from({ length: 5 }).map((_, skeletonIndex) => (
            <EventCardSkeleton key={skeletonIndex} />
          ))
        ) : isNothingUpcoming ? (
          <EmptyState
            icon={<FiCalendar />}
            title={t("gatherings:calendar.emptyTitle")}
            description={t("gatherings:calendar.emptyDescription")}
            action={{
              label: t("gatherings:calendar.browseEventsCta"),
              to: routes.events,
            }}
          />
        ) : upcoming.length === 0 ? (
          <p className={styles.monthEmpty}>
            {t("gatherings:calendar.monthEmpty", { month: monthLabel })}
          </p>
        ) : (
          upcoming.map((event, index) => (
            <FadeIn
              key={`${event.to}-${event.date.getTime()}`}
              delay={Math.min(index, 8) * 60}
            >
              <EventCard event={event} />
            </FadeIn>
          ))
        )}
      </div>
      {hasMore && (
        <LoadMoreFooter
          className={styles.loadMore}
          size="sm"
          isFetchingNextPage={isLoadingMore}
          isFetchNextPageError={isLoadMoreError}
          onLoadMore={() => onLoadMore?.()}
          errorMessage={t("common:error.loadMore")}
          label={t("gatherings:calendar.loadMore")}
          loadingLabel={t("gatherings:calendar.loadingMore")}
        />
      )}
    </div>
  );
}
