import { useMemo, useRef, useState, type RefObject } from "react";
import { sx } from "./myEvents.styles";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat, type Formatters } from "../../shared/i18n/format";
import type { TFunction } from "../../shared/i18n/types";
import {
  MonthCalendarGrid,
  type CalendarDotTone,
  type CalendarMarker,
} from "../../shared/components/calendar";
import { useMyEvents } from "./MyEventsContext";
import {
  eventDays,
  isInMonth,
  ymd,
  dotClass,
  parseDate,
} from "./myEvents.helpers";
import { clockToday } from "./myEvents.clock";
import type { MyEvent } from "./myEvents.types";

/** Distinct category dots for a given day. */
function Dots({ events }: { events: MyEvent[] }) {
  const seen = new Set<string>();
  const cls: string[] = [];
  events.forEach((e) => {
    const c = dotClass(e.category);
    if (!seen.has(c)) {
      seen.add(c);
      cls.push(c);
    }
  });
  if (!cls.length) return null;
  return (
    <div className={sx("cal-dots")}>
      {cls.map((c) => (
        <span key={c} className={sx(`cal-dot ${c}`)} />
      ))}
    </div>
  );
}

/** The 12-month year overview grid. */
function CalendarYearView({
  events,
  viewY,
  fmt,
  jumpMonth,
}: {
  events: MyEvent[];
  viewY: number;
  fmt: Formatters;
  jumpMonth: (m: number) => void;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const today = clockToday();
  return (
    <div className={sx("cal-grid cal-year")} ref={gridRef}>
      {Array.from({ length: 12 }, (_, m) => {
        // Every month the gathering touches, so one that runs across a month
        // boundary marks both rather than only the one it opened in.
        const evs = events.filter((event) => isInMonth(event, viewY, m));
        const now = viewY === today.getFullYear() && m === today.getMonth();
        const name = fmt.date(new Date(viewY, m, 1), { month: "short" });
        return (
          <button
            key={m}
            type="button"
            className={sx(`cy-m${now ? " now" : ""}`)}
            onClick={() => jumpMonth(m)}
          >
            <div className={sx("cy-name")}>{name}</div>
            <div className={sx("cy-dots")}>
              {evs.length ? (
                <Dots events={evs} />
              ) : (
                <span className={sx("cy-empty")} aria-hidden />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

/** The Monday to Sunday week grid. */
function CalendarWeekView({
  weekStart,
  byDate,
  fmt,
  t,
  selectDay,
}: {
  weekStart: Date;
  byDate: Record<string, MyEvent[]>;
  fmt: Formatters;
  t: TFunction;
  selectDay: (ds: string) => void;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const todayTime = clockToday().getTime();
  const days = Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(weekStart);
    dt.setDate(dt.getDate() + i);
    return dt;
  });
  return (
    <div className={sx("cal-grid cal-week")} ref={gridRef}>
      {days.map((dt) => {
        const ds = ymd(dt);
        const evs = byDate[ds] || [];
        const isTd = dt.getTime() === todayTime;
        const inner = (
          <>
            <div className={sx("cw-date")}>
              <div className={sx("cw-dow")}>
                {fmt.date(dt, { weekday: "short" })}
              </div>
              <div className={sx("cw-num")}>{dt.getDate()}</div>
            </div>
            <div className={sx("cw-evs")}>
              {evs.length ? (
                evs.map((e) => (
                  <div key={e.id} className={sx("cw-ev")}>
                    <span className={sx(`cal-dot ${dotClass(e.category)}`)} />
                    {/* The clock belongs to the day the gathering opened, so a
                        later day of a festival says it is still running
                        instead of repeating a time that already passed. */}
                    {e.date === ds ? e.start : t("myevents:calendar.stillOn")} ·{" "}
                    {e.title}
                  </div>
                ))
              ) : (
                <div className={sx("cw-none")}>
                  {t("myevents:calendar.nothingPlanned")}
                </div>
              )}
            </div>
          </>
        );
        return evs.length ? (
          <button
            key={ds}
            type="button"
            className={sx(`cw-day${isTd ? " today" : ""}`)}
            onClick={() => selectDay(ds)}
          >
            {inner}
          </button>
        ) : (
          <div
            key={ds}
            className={sx(`cw-day empty-day${isTd ? " today" : ""}`)}
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}

/** The shared palette's tone for each status the legend names. */
const STATUS_TONE: Record<string, CalendarDotTone> = {
  hosting: "accent",
  going: "jade",
  past: "muted",
  pending: "hollow",
};

function statusMarker(event: MyEvent): CalendarMarker {
  return {
    tone: STATUS_TONE[dotClass(event.category)] ?? "hollow",
    label: event.title,
  };
}

/**
 * The month grid: the shared month calendar Discover uses too, with every day
 * a control (picking any day filters the list to it, behind the "Showing"
 * chip), plus the hover "peek" popover of a day's events.
 */
function CalendarMonthView({
  viewY,
  viewM,
  byDate,
  selectedDate,
  selectDay,
  cardRef,
  t,
  fmt,
}: {
  viewY: number;
  viewM: number;
  byDate: Record<string, MyEvent[]>;
  selectedDate: string | null;
  selectDay: (ds: string) => void;
  cardRef: RefObject<HTMLElement | null>;
  t: TFunction;
  fmt: Formatters;
}) {
  const [peek, setPeek] = useState<{
    items: MyEvent[];
    left: number;
    top: number;
  } | null>(null);

  const showPeek = (day: Date | null, cell: HTMLElement | null) => {
    const items = day ? byDate[ymd(day)] : undefined;
    if (!cell || !items?.length || !cardRef.current) {
      setPeek(null);
      return;
    }
    const cardRect = cardRef.current.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    setPeek({
      items,
      left: cellRect.left - cardRect.left + cellRect.width / 2,
      top: cellRect.top - cardRect.top - 10,
    });
  };

  return (
    <>
      <MonthCalendarGrid<MyEvent>
        month={{ year: viewY, month: viewM }}
        today={clockToday()}
        selectedDay={selectedDate ? parseDate(selectedDate) : null}
        getDayEvents={(day) => byDate[ymd(day)] ?? []}
        getMarker={statusMarker}
        onSelectDay={(day) => selectDay(ymd(day))}
        getDayLabel={(day, { eventCount, isToday }) =>
          fmt.date(day, { day: "numeric", month: "long", year: "numeric" }) +
          (isToday ? t("myevents:calendar.cellAriaToday") : "") +
          ", " +
          (eventCount
            ? t("myevents:calendar.cellEventCount", { count: eventCount })
            : t("myevents:calendar.cellNoEvents"))
        }
        isEveryDayInteractive
        onDayHover={showPeek}
        gridLabel={t("myevents:calendar.gridAria")}
      />
      <div
        className={`${sx("cal-peek")} ${peek ? sx("show") : ""}`}
        style={
          peek
            ? {
                left: peek.left,
                top: peek.top,
                transform: "translate(-50%,-100%)",
              }
            : undefined
        }
      >
        {peek?.items.map((x) => (
          <div key={x.id} className={sx("cpk-row")}>
            <span className={sx(`cpk-dot ${dotClass(x.category)}`)} />
            <span>{x.title}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export function CalendarGrid({
  cardRef,
}: {
  cardRef: RefObject<HTMLElement | null>;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const {
    events,
    viewY,
    viewM,
    weekStart,
    calView,
    selectedDate,
    selectDay,
    jumpMonth,
  } = useMyEvents();

  // Keyed by every day a gathering RUNS, so a three-day festival fills all
  // three cells. Keying it by its start day alone left the week row for day two
  // reading "Nothing planned" while the member was still at it.
  const byDate = useMemo(() => {
    const byDay: Record<string, MyEvent[]> = {};
    events.forEach((event) => {
      for (const day of eventDays(event)) {
        (byDay[day] = byDay[day] || []).push(event);
      }
    });
    return byDay;
  }, [events]);

  if (calView === "year") {
    return (
      <CalendarYearView
        events={events}
        viewY={viewY}
        fmt={fmt}
        jumpMonth={jumpMonth}
      />
    );
  }

  if (calView === "week") {
    return (
      <CalendarWeekView
        weekStart={weekStart}
        byDate={byDate}
        fmt={fmt}
        t={t}
        selectDay={selectDay}
      />
    );
  }

  return (
    <CalendarMonthView
      viewY={viewY}
      viewM={viewM}
      byDate={byDate}
      selectedDate={selectedDate}
      selectDay={selectDay}
      cardRef={cardRef}
      t={t}
      fmt={fmt}
    />
  );
}
