import { useMemo } from "react";
import { useFormat, type Formatters } from "../../../../shared/i18n/format";
import type { TFunction } from "../../../../shared/i18n/types";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaLabelContext } from "../../api/cinema.adapters";
import type { CinemaHome } from "../../api/cinema.types";

const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})/;

/** Reads an ISO day as that calendar day in the member's own time zone. */
function calendarDayOf(isoDay: string): Date | null {
  const match = ISO_DAY.exec(isoDay);
  if (match === null) return null;
  const day = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  return Number.isNaN(day.getTime()) ? null : day;
}

/** "Week of 8 June", or null when there is no programme week. */
export function weekLabelOf(
  week: CinemaHome["week"],
  t: TFunction,
  fmt: Formatters,
): string | null {
  if (week === null) return null;
  const startDay = calendarDayOf(week.startsOn);
  if (startDay === null) return null;
  return t("cinema:live.hub.weekOf", {
    date: fmt.date(startDay, { day: "numeric", month: "long" }),
  });
}

/** The translation, language and formatters the adapters take. */
export function useHubLabels(): CinemaLabelContext {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  return useMemo(() => ({ t, language, fmt }), [t, language, fmt]);
}
