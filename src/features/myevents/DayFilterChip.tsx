import { FiX } from "react-icons/fi";
import { sx } from "./myEvents.styles";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { useMyEvents } from "./MyEventsContext";
import { parseDate } from "./myEvents.helpers";

/** The "Showing <day>" chip shown when a calendar day is selected. */
export function DayFilterChip() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { selectedDate, clearDay } = useMyEvents();
  if (!selectedDate) return null;
  const dt = parseDate(selectedDate);
  const label = fmt.date(dt, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return (
    <div className={`${sx("dayfilter")} ${sx("show")}`}>
      <span className={sx("dayfilter-label")}>
        <Translation
          i18nKey="myevents:dayFilter.showing"
          components={{ strong: <strong /> }}
          values={{ label }}
        />
      </span>
      <button
        type="button"
        className={sx("dayfilter-clear")}
        onClick={clearDay}
      >
        <FiX className={sx("dayfilter-x")} aria-hidden />
        {t("myevents:dayFilter.showAll")}
      </button>
    </div>
  );
}
