import { formatDate } from "../../../shared/lib/date";

/** The zone every staff workspace day is read in, as the server reads it. */
export const STAFF_TIME_ZONE = "Europe/Lisbon";

const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const lisbonDayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: STAFF_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** The `YYYY-MM-DD` of `now` in Europe/Lisbon: the day a follow-up or a due
 *  day is read against, as the server reads it. */
export function lisbonStaffDay(now: Date = new Date()): string {
  const parts = lisbonDayFormat.formatToParts(now);
  const partOf = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${partOf("year")}-${partOf("month")}-${partOf("day")}`;
}

/** The day `offsetDays` after `day` (negative goes back), by calendar
 *  arithmetic in UTC so no time zone shift can skip or repeat a day. Text
 *  that is no `YYYY-MM-DD` comes back as it was. */
export function shiftStaffDay(day: string, offsetDays: number): string {
  const match = DAY_PATTERN.exec(day);
  if (match === null) return day;
  const shifted = new Date(
    Date.UTC(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]) + offsetDays,
    ),
  );
  return shifted.toISOString().slice(0, 10);
}

/** How a day reads in a list cell this year: "Nov 8". */
export const STAFF_ROW_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
};

/** How a day from another year reads in a list cell: "Nov 8, 2025". */
export const STAFF_ROW_DATE_WITH_YEAR_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

/** A `YYYY-MM-DD` day in a list cell: "Nov 8" this year (in Lisbon), with
 *  the year once it falls in another one. */
export function staffRowDay(day: string, today: string, language: string) {
  const isThisYear = day.slice(0, 4) === today.slice(0, 4);
  return formatDate(
    day,
    language,
    isThisYear ? STAFF_ROW_DATE_OPTIONS : STAFF_ROW_DATE_WITH_YEAR_OPTIONS,
  );
}
