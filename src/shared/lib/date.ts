/**
 * Date helpers shared across features. Absolute dates round-tripped through
 * `<input type="date">` are ISO `yyyy-mm-dd` strings; `formatDate` also accepts
 * full ISO timestamps, epoch numbers, and `Date` objects so adapters can drop
 * their hand-rolled `toLocaleDateString` calls onto one helper.
 */

import type { Formatters } from "../i18n/format";

/** Today as `yyyy-mm-dd`, for seeding date inputs. */
export const todayIso = (): string => new Date().toISOString().slice(0, 10);

/** A bare `yyyy-mm-dd` (what a date input emits) — parsed at local midnight so
 *  it never slips a day across time zones, unlike a full ISO timestamp. */
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Format a date as a readable string. Accepts a bare ISO `yyyy-mm-dd` string
 * (parsed at local midnight), a full ISO timestamp, an epoch number, or a
 * `Date`. An empty string stays empty; an unparseable string is returned
 * unchanged and any other unparseable value becomes `""`.
 *
 * `locale` is forwarded straight to `Intl` — omit it (or pass `undefined`) to
 * use the runtime default locale, or pass an explicit tag like `"en-GB"` or the
 * active app language.
 */
export function formatDate(
  value: string | number | Date,
  locale?: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  if (value === "") return "";
  const parsedDate =
    typeof value === "string" && DATE_ONLY_PATTERN.test(value)
      ? new Date(`${value}T00:00:00`)
      : new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return typeof value === "string" ? value : "";
  }
  return parsedDate.toLocaleDateString(locale, options);
}

/** A bare `yyyy-mm` — what an `<input type="month">` emits. */
const MONTH_ONLY_PATTERN = /^\d{4}-\d{2}$/;

/** A bare `yyyy-mm-dd` — what a day picker emits. */
const DAY_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Format a stored item date for display: a `yyyy-mm-dd` day as a short
 * localized date ("17 Oct 2026" / "17/10/2026"), a `yyyy-mm` month through
 * `formatMonthYear`, and anything else (free text like "Sundays") unchanged.
 */
export function formatItemDate(value: string, locale?: string): string {
  if (!DAY_ONLY_PATTERN.test(value)) return formatMonthYear(value, locale);
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format a `yyyy-mm` month value (what `<input type="month">` emits) as a
 * localized "Month Year" — `2025-07` → "July 2025" / "julho de 2025". Anything
 * that isn't a bare `yyyy-mm` (empty, or legacy free text like "July 2025" or
 * "Ongoing") is returned unchanged, so dates authored before the month picker
 * still render exactly as they were written.
 */
export function formatMonthYear(value: string, locale?: string): string {
  if (!MONTH_ONLY_PATTERN.test(value)) return value;
  const parsed = new Date(`${value}-01T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(locale, { month: "long", year: "numeric" });
}

/** Past this many days a compact age reads as a calendar date instead. */
const COMPACT_AGE_MAX_DAYS = 28;

/**
 * Compact age for tight card heads: "2h", "5d", "3w" (en) or "2 h", "5 dias"
 * (pt), from `Intl.NumberFormat` narrow units so each locale owns its marks.
 * Older than four weeks it shows a short date ("12 Oct"). Returns `""` for an
 * unparseable value.
 */
export function formatRelativeCompact(
  iso: string,
  formatters: Formatters,
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const narrow = { unitDisplay: "narrow" } as const;
  const differenceInSeconds = Math.max(
    0,
    Math.round((Date.now() - date.getTime()) / 1000),
  );
  if (differenceInSeconds < 60) {
    return formatters.unit(differenceInSeconds, "second", narrow);
  }
  const differenceInMinutes = Math.round(differenceInSeconds / 60);
  if (differenceInMinutes < 60) {
    return formatters.unit(differenceInMinutes, "minute", narrow);
  }
  const differenceInHours = Math.round(differenceInMinutes / 60);
  if (differenceInHours < 24) {
    return formatters.unit(differenceInHours, "hour", narrow);
  }
  const differenceInDays = Math.round(differenceInHours / 24);
  if (differenceInDays < 7) {
    return formatters.unit(differenceInDays, "day", narrow);
  }
  if (differenceInDays <= COMPACT_AGE_MAX_DAYS) {
    return formatters.unit(Math.round(differenceInDays / 7), "week", narrow);
  }
  return formatters.date(date, { day: "numeric", month: "short" });
}

/**
 * "2 hours ago" style relative label from an ISO timestamp, localized through
 * the caller's `Formatters` (backed by `Intl.RelativeTimeFormat`, so it reads
 * "há 2 horas" in PT). Lifted here from the feed adapter so every relative-time
 * site shares one implementation. Returns `""` for an unparseable value.
 */
export function formatRelative(iso: string, formatters: Formatters): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const differenceInSeconds = Math.round((Date.now() - date.getTime()) / 1000);
  if (differenceInSeconds < 60) {
    return formatters.relativeTime(-differenceInSeconds, "second");
  }
  const differenceInMinutes = Math.round(differenceInSeconds / 60);
  if (differenceInMinutes < 60) {
    return formatters.relativeTime(-differenceInMinutes, "minute");
  }
  const differenceInHours = Math.round(differenceInMinutes / 60);
  if (differenceInHours < 24) {
    return formatters.relativeTime(-differenceInHours, "hour");
  }
  const differenceInDays = Math.round(differenceInHours / 24);
  return formatters.relativeTime(-differenceInDays, "day");
}
