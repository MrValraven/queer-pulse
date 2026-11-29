import { useFormat } from "../../i18n/format";
import { CalendarHeader } from "./CalendarHeader";
import { MonthCalendarGrid } from "./MonthCalendarGrid";
import type { MonthCalendarProps } from "./monthCalendar.types";

/**
 * The month header and grid together, for a calendar that only ever shows a
 * month. A calendar that switches views (My events) keeps one
 * `CalendarHeader` mounted across them and swaps the grid under it instead.
 */
export function MonthCalendar<TEvent>({
  label,
  todayLabel,
  previousLabel,
  nextLabel,
  onToday,
  onPrevious,
  onNext,
  extraControls,
  ...gridProps
}: MonthCalendarProps<TEvent>) {
  const formatters = useFormat();
  const periodLabel =
    label ??
    formatters.date(new Date(gridProps.month.year, gridProps.month.month, 1), {
      month: "long",
      year: "numeric",
    });
  return (
    <>
      <CalendarHeader
        label={periodLabel}
        todayLabel={todayLabel}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
        onToday={onToday}
        onPrevious={onPrevious}
        onNext={onNext}
        extraControls={extraControls}
      />
      <MonthCalendarGrid {...gridProps} />
    </>
  );
}
