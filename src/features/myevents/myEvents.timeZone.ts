/** The zone every My events time is written in: the events' own wall clock
 *  (the toolbar note names it, "Times shown in Lisbon"). */
export const DISPLAY_TIME_ZONE = "Europe/Lisbon";

/**
 * Whether the viewer's own clock already reads the same as Lisbon's right
 * now, so the "Times shown in Lisbon" note would only repeat what their
 * device shows. Compares the wall clocks, not the zone names, so a zone that
 * shares Lisbon's offset (Madeira, the Canaries, London in winter) also
 * counts. Any failure of the Intl API keeps the note (returns false).
 */
export function isViewerOnDisplayClock(now: Date = new Date()): boolean {
  try {
    const viewerZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (viewerZone === DISPLAY_TIME_ZONE) return true;
    const clockOptions: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    };
    const displayClock = new Intl.DateTimeFormat("en-GB", {
      ...clockOptions,
      timeZone: DISPLAY_TIME_ZONE,
    }).format(now);
    const viewerClock = new Intl.DateTimeFormat("en-GB", clockOptions).format(
      now,
    );
    return displayClock === viewerClock;
  } catch {
    return false;
  }
}
