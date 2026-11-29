/**
 * The one clock shape every event time on `/events` uses: a 24-hour "19:30"
 * in both languages, the way My events prints it. The shared formatter's
 * default leaves English on a 12-hour clock ("07:30 PM"), so every time
 * render in the Discover views spreads these options in.
 */
export const HUB_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
};

/** The hub clock with an event's own zone options laid over it (the zone
 *  name, the IANA zone), so a time abroad still says which clock it is on. */
export function hubTimeOptions(
  zoneTimeOptions: Intl.DateTimeFormatOptions = {},
): Intl.DateTimeFormatOptions {
  return { ...HUB_TIME_OPTIONS, ...zoneTimeOptions };
}
