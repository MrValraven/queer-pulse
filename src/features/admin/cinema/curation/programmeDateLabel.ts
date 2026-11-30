/** A plain `YYYY-MM-DD` date as text in `locale`. It reads the date as UTC and
 *  prints it as UTC, so no timezone moves the day. */
export function programmeDateLabel(locale: string, isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}
