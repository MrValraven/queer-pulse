import { useMemo } from "react";
import { useFormat } from "../../i18n/format";
import { MonthCalendarDay } from "./MonthCalendarDay";
import {
  dayStartTime,
  isSameCalendarDay,
  monthLayout,
  weekdayLabels,
} from "./monthCalendar.helpers";
import type { MonthCalendarGridProps } from "./monthCalendar.types";
import styles from "./MonthCalendar.module.css";

/**
 * The shared month grid: a Monday-first weekday row, blank cells before day 1
 * and after the last day, and one cell per day. It owns every cell state (the
 * coral today ring, the solid picked-day fill, dimmed past days, the dots and
 * their "+N" cap, 44px-plus targets, focus rings) so each calendar that uses
 * it looks and behaves the same. The caller owns what an event means: its
 * tone, its label and the legend that names them.
 */
export function MonthCalendarGrid<TEvent>({
  month,
  today,
  selectedDay,
  getDayEvents,
  getMarker,
  onSelectDay,
  getDayLabel,
  isEveryDayInteractive = false,
  renderDayChips,
  onDayHover,
  gridLabel,
  className,
}: MonthCalendarGridProps<TEvent>) {
  const formatters = useFormat();
  const weekdays = useMemo(() => weekdayLabels(formatters), [formatters]);
  const { leadingBlankCount, dayCount, trailingBlankCount } =
    monthLayout(month);
  const todayStart = dayStartTime(today);
  const rootClassName = [
    styles.grid,
    renderDayChips && styles.withChips,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const groupAttributes = gridLabel
    ? { role: "group", "aria-label": gridLabel }
    : {};

  return (
    <div className={rootClassName} {...groupAttributes}>
      <div className={styles.weekdays} aria-hidden="true">
        {weekdays.map((weekday) => (
          <div key={weekday} className={styles.weekday}>
            {weekday}
          </div>
        ))}
      </div>
      <div className={styles.days}>
        {Array.from({ length: leadingBlankCount }, (_, blankIndex) => (
          <div
            key={`lead-${blankIndex}`}
            className={`${styles.day} ${styles.blank}`}
            aria-hidden="true"
          />
        ))}
        {Array.from({ length: dayCount }, (_, dayIndex) => {
          const date = new Date(month.year, month.month, dayIndex + 1);
          const events = getDayEvents(date);
          const dateTime = date.getTime();
          const isToday = dateTime === todayStart;
          const isInteractive = isEveryDayInteractive || events.length > 0;
          return (
            <MonthCalendarDay
              key={dayIndex}
              date={date}
              markers={events.map(getMarker)}
              isToday={isToday}
              isPast={dateTime < todayStart}
              isSelected={
                selectedDay !== null && isSameCalendarDay(date, selectedDay)
              }
              isInteractive={isInteractive}
              label={
                isInteractive
                  ? getDayLabel(date, { eventCount: events.length, isToday })
                  : ""
              }
              chips={
                renderDayChips && events.length > 0
                  ? renderDayChips(events, date)
                  : undefined
              }
              onSelect={onSelectDay}
              onHover={onDayHover}
            />
          );
        })}
        {Array.from({ length: trailingBlankCount }, (_, blankIndex) => (
          <div
            key={`trail-${blankIndex}`}
            className={`${styles.day} ${styles.blank}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
