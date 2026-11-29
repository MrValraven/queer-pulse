import { type Ref } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Collapse } from "../../shared/components/ui";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { type CalendarEvent } from "./data";
import { EventCard } from "./CalendarGrid";
import styles from "./CalendarSidebar.module.css";

/**
 * The picked day and what is on it. The desktop rail shows it beside the grid;
 * on phones and tablets `CalendarView` mounts it straight under the grid, so a
 * tap answers where the finger is. The heading takes focus on phones (through
 * `headingRef`), and the live region announces the day everywhere else.
 */
export function CalendarDayPanel({
  selected,
  selectedEvents,
  headingRef,
}: {
  selected: Date | null;
  selectedEvents: CalendarEvent[];
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();

  return (
    <div className={styles.dayPanel} data-calendar-day="">
      <div className={styles.eyebrow}>
        {t("gatherings:calendar.selectedDayLabel")}
      </div>
      <div aria-live="polite">
        <h3 ref={headingRef} tabIndex={-1} className={styles.dayHeading}>
          {selected
            ? fmt.date(selected, {
                weekday: "long",
                day: "numeric",
                month: "long",
              })
            : t("gatherings:calendar.selectDayPrompt")}
        </h3>
      </div>
      <Collapse isOpen={selected !== null}>
        <div className={styles.eventList}>
          {!selected ? null : selectedEvents.length > 0 ? (
            selectedEvents.map((event, index) => (
              <EventCard
                key={`${event.to}-${index}`}
                event={event}
                variant="day"
                day={selected}
              />
            ))
          ) : (
            <div className={styles.emptyDay}>
              {t("gatherings:calendar.noEventsDay")}
            </div>
          )}
        </div>
      </Collapse>
    </div>
  );
}

/** Where the member's own subscribable feed lives: the calendar in My events
 *  mints a signed feed link (`CalendarSubscribe`). Discover lists everyone's
 *  events, so the footer points to that one feed. */
const MY_EVENTS_FEED_PATH = `${routes.events}?tab=mine&mview=calendar`;

/** The quiet footer of the calendar: where to subscribe, and the host link. */
export function CalendarExtras() {
  const { t } = useTranslation();
  return (
    <div className={styles.extras}>
      {/* No email capture here. QueerPulse sends no mail. The feed itself is
          made in My events, so this note is one line and a link there, kept
          small so it never outranks the day's events. */}
      <div className={styles.subNote}>
        <p>{t("gatherings:calendar.feedNote")}</p>
        <Link to={MY_EVENTS_FEED_PATH} className={styles.feedLink}>
          {t("gatherings:calendar.feedCta")} <FiArrowRight aria-hidden />
        </Link>
      </div>
      <Link to={routes.host} className={styles.hostLink}>
        {t("gatherings:calendar.hostCta")} <FiArrowRight aria-hidden />
      </Link>
    </div>
  );
}

/** The desktop rail: the picked day, then the extras. */
export function CalendarSidebar({
  selected,
  selectedEvents,
}: {
  selected: Date | null;
  selectedEvents: CalendarEvent[];
}) {
  return (
    <div className={styles.side}>
      <CalendarDayPanel selected={selected} selectedEvents={selectedEvents} />
      <CalendarExtras />
    </div>
  );
}
