import { useCallback, useState } from "react";
import type { CalView } from "./myEvents.types";
import { clockToday } from "./myEvents.clock";
import { mondayOf } from "./myEvents.helpers";

export interface MyEventsCalendar {
  viewY: number;
  viewM: number;
  weekStart: Date;
  calView: CalView;
  shiftMonth: (dir: number) => void;
  goToday: () => void;
  setCalView: (v: CalView) => void;
  jumpMonth: (m: number) => void;
  /** Raw setters for deep-link focus (notification → jump the calendar). */
  setViewY: React.Dispatch<React.SetStateAction<number>>;
  setViewM: React.Dispatch<React.SetStateAction<number>>;
  setCalViewRaw: React.Dispatch<React.SetStateAction<CalView>>;
}

/** Calendar view state (month/week/year) + navigation actions. */
export function useMyEventsCalendar(): MyEventsCalendar {
  // Initialisers run after `useMyEventsState` has set the clock's mode. Both
  // modes open on the current month (the demo clock holds the real date).
  const [viewY, setViewY] = useState(() => clockToday().getFullYear());
  const [viewM, setViewM] = useState(() => clockToday().getMonth());
  const [weekStart, setWeekStart] = useState(() => mondayOf(clockToday()));
  const [calView, setCalViewState] = useState<CalView>("month");

  // Each step works out the next period from the values on screen and sets
  // them outright. The month step used to bump the year from INSIDE the month
  // updater, which React may run twice (Strict Mode does), so walking from
  // December could land in January two years on.
  const shiftMonth = useCallback(
    (dir: number) => {
      if (calView === "week") {
        const nextWeekStart = new Date(weekStart);
        nextWeekStart.setDate(nextWeekStart.getDate() + dir * 7);
        setWeekStart(nextWeekStart);
        setViewY(nextWeekStart.getFullYear());
        setViewM(nextWeekStart.getMonth());
      } else if (calView === "year") {
        setViewY(viewY + dir);
      } else {
        const nextMonthStart = new Date(viewY, viewM + dir, 1);
        setViewY(nextMonthStart.getFullYear());
        setViewM(nextMonthStart.getMonth());
      }
    },
    [calView, weekStart, viewY, viewM],
  );
  const goToday = useCallback(() => {
    const today = clockToday();
    setViewY(today.getFullYear());
    setViewM(today.getMonth());
    setWeekStart(mondayOf(today));
  }, []);
  const setCalView = useCallback((v: CalView) => setCalViewState(v), []);
  const jumpMonth = useCallback((m: number) => {
    setViewM(m);
    setCalViewState("month");
  }, []);

  return {
    viewY,
    viewM,
    weekStart,
    calView,
    shiftMonth,
    goToday,
    setCalView,
    jumpMonth,
    setViewY,
    setViewM,
    setCalViewRaw: setCalViewState,
  };
}
