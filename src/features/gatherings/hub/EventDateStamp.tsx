import { useFormat } from "../../../shared/i18n/format";
import type { CalendarEvent } from "../data";
import { eventZoneFormat } from "../eventTimezone";
import styles from "./EventDateStamp.module.css";

/** `compact` is the list-row and card size (My events, the Browse phone row);
 *  `card` sits over a cover; `hero` heads the featured event. */
export type DateStampSize = "compact" | "card" | "hero";
export type DateStampSurface = "paper" | "onImage";
/** `stacked` (the default) sets month, numeral and weekday in one narrow
 *  column. `inline` lays the same three parts on one line, in the same
 *  order, for a row too short for the column. `inlineOnPhone` stacks on a
 *  wide screen and goes inline below the `--md` breakpoint, where a phone
 *  card folds the stamp into its top line. */
export type DateStampOrientation = "stacked" | "inline" | "inlineOnPhone";

/** The two fields the stamp reads, so a surface with its own event shape
 *  (My events) can hand it just a start instant. Every `CalendarEvent` fits. */
export type DateStampEvent = Pick<CalendarEvent, "date" | "timezone">;

export interface EventDateStampProps {
  event: DateStampEvent;
  size: DateStampSize;
  /** `onImage` is the cream ticket-stub chip that stays legible over any
   *  cover; `paper` is bare type for a card or row surface. */
  surface: DateStampSurface;
  /** True (the default) when the card names the date to assistive tech some
   *  other way, so the stamp is hidden from it. The ticket card and agenda
   *  row do this in their link's `aria-label` ("title, date"), since their
   *  visible text carries only a time. False names the full date here. */
  isDecorative?: boolean;
  orientation?: DateStampOrientation;
}

const ORIENTATION_CLASS: Record<DateStampOrientation, string | undefined> = {
  stacked: undefined,
  inline: styles.inline,
  inlineOnPhone: styles.inlineOnPhone,
};

const SIZE_CLASS: Record<DateStampSize, string | undefined> = {
  compact: styles.compact,
  card: styles.card,
  hero: styles.hero,
};

/** Intl prints some short months and weekdays with an abbreviation point
 *  ("out.", "ter."). A stamp sets them in small caps, where the point reads
 *  as noise. */
function withoutTrailingPoint(text: string): string {
  return text.replace(/\.$/, "");
}

/**
 * A printed date stamp: the day numeral large in Fraunces, the short month
 * above it and the short weekday below it in small caps. Every part reads in
 * the event's OWN zone (see `eventZoneFormat`), so a late gathering abroad does
 * not slide onto the reader's next day. A span across several days shows its
 * first day; the card's text carries the rest.
 *
 * Every date stamp on the events pages is this component, so they all read
 * month, numeral, weekday in the same type and casing. Each part carries a
 * `data-part` hook, so a host can drop one where its own heading already
 * says it (My events drops the month under "This week" on a phone).
 */
export function EventDateStamp({
  event,
  size,
  surface,
  isDecorative = true,
  orientation = "stacked",
}: EventDateStampProps) {
  const formatters = useFormat();
  const zone = eventZoneFormat(event.timezone, event.date);
  const dayNumeral = formatters.date(event.date, {
    day: "numeric",
    ...zone.dateOptions,
  });
  const shortMonth = withoutTrailingPoint(
    formatters.date(event.date, { month: "short", ...zone.dateOptions }),
  );
  const shortWeekday = withoutTrailingPoint(
    formatters.date(event.date, { weekday: "short", ...zone.dateOptions }),
  );
  const fullDate = formatters.date(event.date, {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...zone.dateOptions,
  });
  const className = [
    styles.stamp,
    SIZE_CLASS[size],
    surface === "onImage" ? styles.onImage : styles.paper,
    ORIENTATION_CLASS[orientation],
  ]
    .filter(Boolean)
    .join(" ");
  const accessibility = isDecorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": fullDate };

  return (
    <span className={className} {...accessibility}>
      <span className={styles.month} data-part="month">
        {shortMonth}
      </span>
      <span className={styles.day} data-part="day">
        {dayNumeral}
      </span>
      <span className={styles.weekday} data-part="weekday">
        {shortWeekday}
      </span>
    </span>
  );
}
