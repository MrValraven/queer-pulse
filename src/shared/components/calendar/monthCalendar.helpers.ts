import type { Formatters } from "../../i18n/format";
import type { CalendarMonth } from "./monthCalendar.types";

/** On a day cell only this many dots show; the rest fold into "+N". */
export const MAX_VISIBLE_DAY_DOTS = 3;

/** Midnight of a date in the reader's own zone, as a comparable number. */
export function dayStartTime(date: Date): number {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
}

/** Whether two dates fall on the same calendar day. */
export function isSameCalendarDay(first: Date, second: Date): boolean {
  return dayStartTime(first) === dayStartTime(second);
}

/**
 * The blank cells before day 1 and after the last day, Monday first. The
 * trailing blanks finish the last week, so the last row is as whole as the
 * first.
 */
export function monthLayout(month: CalendarMonth): {
  leadingBlankCount: number;
  dayCount: number;
  trailingBlankCount: number;
} {
  const leadingBlankCount =
    (new Date(month.year, month.month, 1).getDay() + 6) % 7;
  const dayCount = new Date(month.year, month.month + 1, 0).getDate();
  const trailingBlankCount = (7 - ((leadingBlankCount + dayCount) % 7)) % 7;
  return { leadingBlankCount, dayCount, trailingBlankCount };
}

/** Monday to Sunday short weekday names in the reader's locale. 1 January
 *  2024 was a Monday, a stable anchor to walk the week from. */
export function weekdayLabels(formatters: Formatters): string[] {
  return Array.from({ length: 7 }, (_, dayOffset) =>
    formatters.date(new Date(2024, 0, 1 + dayOffset), { weekday: "short" }),
  );
}
