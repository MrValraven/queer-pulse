import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { CalendarHeaderProps } from "./monthCalendar.types";
import styles from "./MonthCalendar.module.css";

/**
 * The period on the left, every control together on the right (a Today pill,
 * then the previous and next arrows), so the arrows never move when a month
 * name is longer or shorter. A caller's extra controls take a row under it.
 * The label is a polite live region, so walking months is announced.
 */
export function CalendarHeader({
  label,
  todayLabel,
  previousLabel,
  nextLabel,
  onToday,
  onPrevious,
  onNext,
  extraControls,
}: CalendarHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.headerRow}>
        <div className={styles.periodLabel} aria-live="polite">
          {label}
        </div>
        <div className={styles.controls}>
          <button type="button" className={styles.todayPill} onClick={onToday}>
            {todayLabel}
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={onPrevious}
            aria-label={previousLabel}
          >
            <FiChevronLeft aria-hidden />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={onNext}
            aria-label={nextLabel}
          >
            <FiChevronRight aria-hidden />
          </button>
        </div>
      </div>
      {extraControls && (
        <div className={styles.extraControls}>{extraControls}</div>
      )}
    </div>
  );
}
