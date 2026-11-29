import type { ReactNode } from "react";

/**
 * The one dot palette every month calendar draws from. A caller maps its own
 * meaning onto a tone (Discover: who runs the event; My events: the member's
 * status) and keeps the legend that names it.
 * - `accent`: coral
 * - `jade`: green
 * - `violet`: the community violet
 * - `muted`: a quiet grey, for what is over
 * - `hollow`: an outlined ring, for what is not settled yet
 */
export type CalendarDotTone = "accent" | "jade" | "violet" | "muted" | "hollow";

/** What one event puts in a day cell: a dot in a tone, named by its label
 *  (the dot's tooltip). */
export interface CalendarMarker {
  tone: CalendarDotTone;
  label: string;
}

/** What a caller needs to word a day cell's accessible name. */
export interface CalendarDayLabelDetails {
  eventCount: number;
  isToday: boolean;
}

/** The month on screen. `month` is zero-based, as in `Date`. */
export interface CalendarMonth {
  year: number;
  month: number;
}

export interface CalendarHeaderProps {
  /** The period on screen, already formatted ("December 2026"). */
  label: string;
  todayLabel: string;
  previousLabel: string;
  nextLabel: string;
  onToday: () => void;
  onPrevious: () => void;
  onNext: () => void;
  /** More controls under the label row (My events' Month/Week/Year switch). */
  extraControls?: ReactNode;
}

export interface MonthCalendarGridProps<TEvent> {
  month: CalendarMonth;
  /** Midnight of the caller's today: rings that cell, dims the days before. */
  today: Date;
  selectedDay: Date | null;
  /** Every event on a day, including later days of a multi-day event. */
  getDayEvents: (day: Date) => TEvent[];
  getMarker: (event: TEvent) => CalendarMarker;
  onSelectDay: (day: Date) => void;
  /** The accessible name of a day cell, in the caller's own words. */
  getDayLabel: (day: Date, details: CalendarDayLabelDetails) => string;
  /** False (the default) leaves a day with nothing on as plain text, out of
   *  the tab order. True makes every day a control (My events filters its
   *  list to any picked day, empty ones included). */
  isEveryDayInteractive?: boolean;
  /** Desktop chips: from the desktop cutover a day cell grows and shows what
   *  this returns in place of its dots. */
  renderDayChips?: (events: TEvent[], day: Date) => ReactNode;
  /** Pointer enters (a day and its cell) or leaves (nulls) a day with events. */
  onDayHover?: (day: Date | null, cell: HTMLElement | null) => void;
  /** Names the grid as a group for assistive tech. */
  gridLabel?: string;
  className?: string;
}

export type MonthCalendarProps<TEvent> = MonthCalendarGridProps<TEvent> &
  Omit<CalendarHeaderProps, "label"> & {
    /** Defaults to the month and year in the reader's locale. */
    label?: string;
  };
