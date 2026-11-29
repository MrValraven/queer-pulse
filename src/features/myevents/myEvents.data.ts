/**
 * The demo clock: the real date today, read once when the module loads, held
 * at 16:30. Live mode reads the real clock instead; `myEvents.clock.ts` picks
 * between them.
 *
 * Today is the real today, so My events and Discover name the same day, and
 * the calendar opens on the current month. The time of day stays pinned at
 * 16:30, so today's book club always reads "Starts in 2h 30m" and no demo card
 * turns into history while someone looks at it. The demo registry
 * (`myEvents.mock.ts`) dates every card as a day offset from this anchor, so
 * the Today, This week and Later groups hold whatever the date.
 */
export const DEMO_TODAY = new Date();
DEMO_TODAY.setHours(0, 0, 0, 0);
export const DEMO_NOW = new Date(DEMO_TODAY);
DEMO_NOW.setHours(16, 30, 0, 0);

/** The local `YYYY-MM-DD` day `offsetDays` from `DEMO_TODAY` (negative for
 *  the past), for the demo registry's dates. */
export function demoIsoDate(offsetDays: number): string {
  const day = demoDate(offsetDays);
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${dayOfMonth}`;
}

/** The local midnight `offsetDays` from `DEMO_TODAY`. */
export function demoDate(offsetDays: number): Date {
  const day = new Date(DEMO_TODAY);
  day.setDate(day.getDate() + offsetDays);
  return day;
}

/** The offset of the latest `weekday` (0 is Sunday) on or before
 *  `offsetDays`, for a demo card whose title names its day of the week. */
export function demoOffsetOnWeekday(
  offsetDays: number,
  weekday: number,
): number {
  const backDays = (demoDate(offsetDays).getDay() - weekday + 7) % 7;
  return offsetDays - backDays;
}

/** Avatar tint inline-styles, keyed by tint name. The initials use the
 *  text tokens (--accent-text, --jade-text), which clear 4.5:1 over the
 *  tinted disc; the brand --accent-ink and --jade read about 3.3:1 there. */
export const TINT_STYLE: Record<string, { background: string; color: string }> =
  {
    coral: {
      background: "rgba(var(--accent-rgb),.18)",
      color: "var(--accent-text)",
    },
    jade: {
      background: "rgba(var(--jade-rgb),.18)",
      color: "var(--jade-text)",
    },
    // --line-rgb and --text-strong flip in dark mode, so the plum disc stays
    // readable on the dark card instead of going plum on plum.
    plum: {
      background: "rgba(var(--line-rgb),.1)",
      color: "var(--text-strong)",
    },
  };

/**
 * Access / safety chip labels — i18n Pattern A. Chrome (a fixed taxonomy of
 * access flags), resolved by `EventCardExtras.tsx`'s `AccessRow` via `t()`.
 */
export const ACCESS_LABEL_KEYS: Record<string, string> = {
  sober: "myevents:access.label.sober",
  stepfree: "myevents:access.label.stepfree",
  quiet: "myevents:access.label.quiet",
  interpret: "myevents:access.label.interpret",
  bsl: "myevents:access.label.bsl",
  masks: "myevents:access.label.masks",
};
