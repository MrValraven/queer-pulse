import { useRef } from "react";
import { sx } from "./myEvents.styles";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat, type Formatters } from "../../shared/i18n/format";
import { CalendarHeader } from "../../shared/components/calendar";
import { useMyEvents } from "./MyEventsContext";
import { CalendarGrid } from "./CalendarGrid";
import { CalendarSubscribe } from "./CalendarSubscribe";
import { InsightsCard } from "./InsightsCard";
import type { CalView } from "./myEvents.types";

const VIEWS: { key: CalView; labelKey: string }[] = [
  { key: "month", labelKey: "myevents:calendar.view.month" },
  { key: "week", labelKey: "myevents:calendar.view.week" },
  { key: "year", labelKey: "myevents:calendar.view.year" },
];

function monthLabel(
  calView: CalView,
  viewY: number,
  viewM: number,
  weekStart: Date,
  fmt: Formatters,
): string {
  if (calView === "year") return String(viewY);
  if (calView === "week") {
    const end = new Date(weekStart);
    end.setDate(end.getDate() + 6);
    const startLabel = `${weekStart.getDate()} ${fmt.date(weekStart, { month: "short" })}`;
    const endLabel = `${end.getDate()} ${fmt.date(end, { month: "short" })}`;
    return `${startLabel} – ${endLabel}`;
  }
  return fmt.date(new Date(viewY, viewM, 1), {
    month: "long",
    year: "numeric",
  });
}

/** The right-hand calendar aside: the shared calendar header (the same Today
 *  pill and arrows as Discover's month, with the Month/Week/Year switch under
 *  them), the grid, legend, subscribe and insights. The header stays mounted
 *  across views, so switching keeps focus on the switch. */
export function CalendarCard() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const c = useMyEvents();
  const cardRef = useRef<HTMLElement>(null);
  const label = monthLabel(c.calView, c.viewY, c.viewM, c.weekStart, fmt);

  return (
    <aside className={sx("cal-card")} ref={cardRef}>
      <CalendarHeader
        label={label}
        todayLabel={t("myevents:calendar.today")}
        previousLabel={t("myevents:calendar.prevAria")}
        nextLabel={t("myevents:calendar.nextAria")}
        onToday={c.goToday}
        onPrevious={() => c.shiftMonth(-1)}
        onNext={() => c.shiftMonth(1)}
        extraControls={
          <div className={sx("cal-views")}>
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                className={sx(
                  `cal-view-btn${c.calView === v.key ? " on" : ""}`,
                )}
                aria-pressed={c.calView === v.key}
                onClick={() => c.setCalView(v.key)}
              >
                {t(v.labelKey)}
              </button>
            ))}
          </div>
        }
      />

      <CalendarGrid cardRef={cardRef} />

      <div className={sx("cal-legend")}>
        <div className={sx("cal-leg")}>
          <span className={sx("ld hosting")} />{" "}
          {t("myevents:calendar.legend.hosting")}
        </div>
        <div className={sx("cal-leg")}>
          <span className={sx("ld going")} />{" "}
          {t("myevents:calendar.legend.going")}
        </div>
        <div className={sx("cal-leg")}>
          <span className={sx("ld pending")} />{" "}
          {t("myevents:calendar.legend.pending")}
        </div>
        <div className={sx("cal-leg")}>
          <span className={sx("ld past")} />{" "}
          {t("myevents:calendar.legend.past")}
        </div>
      </div>

      <CalendarSubscribe />
      <InsightsCard />
    </aside>
  );
}
