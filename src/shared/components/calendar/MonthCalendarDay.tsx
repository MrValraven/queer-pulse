import type { ReactNode } from "react";
import { CalendarDotRow } from "./CalendarDot";
import type { CalendarMarker } from "./monthCalendar.types";
import styles from "./MonthCalendar.module.css";

export interface MonthCalendarDayProps {
  date: Date;
  markers: CalendarMarker[];
  isToday: boolean;
  isPast: boolean;
  isSelected: boolean;
  isInteractive: boolean;
  /** The cell's accessible name (interactive cells only). */
  label: string;
  /** Desktop chips, already rendered by the caller. */
  chips?: ReactNode;
  onSelect: (day: Date) => void;
  onHover?: (day: Date | null, cell: HTMLElement | null) => void;
}

/**
 * One day of the month grid. Interactive days are toggle buttons
 * (`aria-pressed`); a day the caller does not offer stays plain text, out of
 * the tab order. `data-selected` and `data-past` let a caller's chip styles
 * follow the cell's state from their own stylesheet.
 */
export function MonthCalendarDay({
  date,
  markers,
  isToday,
  isPast,
  isSelected,
  isInteractive,
  label,
  chips,
  onSelect,
  onHover,
}: MonthCalendarDayProps) {
  const hasEvents = markers.length > 0;
  const className = [
    styles.day,
    hasEvents && styles.hasEvents,
    isPast && styles.past,
    isToday && styles.today,
    isSelected && styles.selected,
    isInteractive && styles.interactive,
  ]
    .filter(Boolean)
    .join(" ");
  const stateAttributes = {
    "data-selected": isSelected ? "" : undefined,
    "data-past": isPast ? "" : undefined,
  };
  const content = (
    <>
      <span className={styles.dayNumber}>{date.getDate()}</span>
      {hasEvents && <CalendarDotRow markers={markers} />}
      {hasEvents && chips && (
        <span className={styles.chips} aria-hidden="true">
          {chips}
        </span>
      )}
    </>
  );

  if (!isInteractive) {
    return (
      <div className={className} {...stateAttributes}>
        {content}
      </div>
    );
  }

  const hoverHandlers =
    onHover && hasEvents
      ? {
          onMouseEnter: (pointerEvent: React.MouseEvent<HTMLElement>) =>
            onHover(date, pointerEvent.currentTarget),
          onMouseLeave: () => onHover(null, null),
          onFocus: () => onHover(null, null),
        }
      : {};

  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      aria-pressed={isSelected}
      onClick={() => onSelect(date)}
      {...stateAttributes}
      {...hoverHandlers}
    >
      {content}
    </button>
  );
}
