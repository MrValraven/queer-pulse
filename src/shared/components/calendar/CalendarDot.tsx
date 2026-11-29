import { MAX_VISIBLE_DAY_DOTS } from "./monthCalendar.helpers";
import type { CalendarDotTone, CalendarMarker } from "./monthCalendar.types";
import styles from "./MonthCalendar.module.css";

const TONE_CLASS: Record<CalendarDotTone, string | undefined> = {
  accent: styles.toneAccent,
  jade: styles.toneJade,
  violet: styles.toneViolet,
  muted: styles.toneMuted,
  hollow: styles.toneHollow,
};

/**
 * One event dot in the shared palette. A day cell draws its dots with it, and
 * a caller's desktop chip can lead with the same dot, so the picked-day ring
 * and past dimming reach both.
 */
export function CalendarDot({
  tone,
  title,
}: {
  tone: CalendarDotTone;
  /** The dot's tooltip (the event's name). */
  title?: string;
}) {
  return <span className={`${styles.dot} ${TONE_CLASS[tone]}`} title={title} />;
}

/** A day's dots at the foot of its cell, capped with a "+N" for the rest. */
export function CalendarDotRow({ markers }: { markers: CalendarMarker[] }) {
  const hiddenCount = markers.length - MAX_VISIBLE_DAY_DOTS;
  return (
    <span className={styles.dots} aria-hidden="true">
      {markers.slice(0, MAX_VISIBLE_DAY_DOTS).map((marker, markerIndex) => (
        <CalendarDot
          key={markerIndex}
          tone={marker.tone}
          title={marker.label}
        />
      ))}
      {hiddenCount > 0 && (
        <span className={styles.moreDots}>+{hiddenCount}</span>
      )}
    </span>
  );
}
