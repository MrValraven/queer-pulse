import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type { CalendarEvent } from "../data";
import { CalendarView } from "./CalendarView";

/**
 * The Calendar tab of the Events Hub.
 *
 * It used to ask two questions that a multi-day gathering cannot answer. "All
 * upcoming" kept only gatherings whose START was still ahead, throwing away
 * exactly the running ones `filter=upcoming` goes out of its way to send; and
 * each day cell asked which day a gathering STARTS on, so a three-day festival
 * showed a single dot and clicking day two claimed the day was empty.
 */

function gathering(overrides: Partial<CalendarEvent>): CalendarEvent {
  return {
    date: new Date(2026, 9, 17, 23, 0),
    org: "Community",
    orgColor: "var(--violet)",
    title: "A gathering",
    hood: "Anjos",
    to: "/gatherings/a-gathering",
    kind: "gathering",
    ...overrides,
  };
}

/** 01:00 on Sunday 18 October, an hour into the overnight party. */
const DURING_THE_PARTY = new Date(2026, 9, 18, 1, 0);

const OVERNIGHT_PARTY = gathering({
  title: "Overnight party",
  date: new Date(2026, 9, 17, 23, 0),
  endAt: new Date(2026, 9, 18, 4, 0),
});

const FESTIVAL = gathering({
  title: "Three-day festival",
  date: new Date(2026, 9, 17, 12, 0),
  endAt: new Date(2026, 9, 19, 22, 0),
  to: "/gatherings/three-day-festival",
});

const LAST_NIGHT = gathering({
  title: "Last night's supper",
  date: new Date(2026, 9, 16, 19, 0),
  to: "/gatherings/last-nights-supper",
});

function renderCalendar(events: CalendarEvent[], now: Date) {
  return render(<CalendarView events={events} now={now} />, {
    wrapper: TestProviders,
  });
}

/** The "All upcoming events" list. Day cells and the picked-day panel can
 *  name the same event, so list assertions look inside this one region. */
function upcomingList(container: HTMLElement) {
  const list = container.querySelector<HTMLElement>("[data-calendar-upcoming]");
  if (!list) throw new Error("The upcoming list did not render");
  return within(list);
}

/** The picked-day panel (the rail on desktop, under the grid on phones). */
function dayPanel(container: HTMLElement) {
  const panel = container.querySelector<HTMLElement>("[data-calendar-day]");
  if (!panel) throw new Error("The picked-day panel did not render");
  return within(panel);
}

describe("CalendarView", () => {
  it("keeps a gathering that is running under all upcoming", () => {
    const { container } = renderCalendar([OVERNIGHT_PARTY], DURING_THE_PARTY);
    expect(
      upcomingList(container).getByText("Overnight party"),
    ).toBeInTheDocument();
  });

  it("still drops a gathering that has ended", () => {
    const { container } = renderCalendar([LAST_NIGHT], DURING_THE_PARTY);
    expect(
      upcomingList(container).queryByText("Last night's supper"),
    ).not.toBeInTheDocument();
  });

  it("dots every day a three-day festival runs on", () => {
    const { container } = renderCalendar([FESTIVAL], DURING_THE_PARTY);
    expect(
      container.querySelectorAll('[title="Three-day festival"]'),
    ).toHaveLength(3);
  });

  it("dots only the start day when a gathering has no stated end", () => {
    const { container } = renderCalendar(
      [gathering({ title: "Supper club", date: new Date(2026, 9, 20, 19, 0) })],
      DURING_THE_PARTY,
    );
    expect(container.querySelectorAll('[title="Supper club"]')).toHaveLength(1);
  });

  it("opens on today when an event is running today", () => {
    const { container } = renderCalendar([FESTIVAL], DURING_THE_PARTY);
    // Today (the 18th) is the festival's second day, so it is picked already.
    expect(
      dayPanel(container).getByText("Three-day festival"),
    ).toBeInTheDocument();
  });

  it("opens on the next day with events when today has none", () => {
    const { container } = renderCalendar(
      [gathering({ title: "Supper club", date: new Date(2026, 9, 20, 19, 0) })],
      new Date(2026, 9, 10, 12, 0),
    );
    expect(dayPanel(container).getByText("Supper club")).toBeInTheDocument();
  });

  it("lists a festival under each later day of its run", () => {
    const { container } = renderCalendar([FESTIVAL], DURING_THE_PARTY);
    fireEvent.click(screen.getByText("19"));
    expect(
      dayPanel(container).getByText("Three-day festival"),
    ).toBeInTheDocument();
  });

  it("leaves a day with nothing on out of the tab order", () => {
    const { container } = renderCalendar([FESTIVAL], DURING_THE_PARTY);
    // October 2026 has 31 days; only the festival's three are controls.
    expect(container.querySelectorAll("[aria-pressed]")).toHaveLength(3);
  });
});
