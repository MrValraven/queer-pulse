import { FiCalendar, FiList } from "react-icons/fi";
import { sx } from "./myEvents.styles";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMyEvents } from "./MyEventsContext";
import type { MobileView } from "./myEvents.types";

/** Where this copy of the switch sits: in the toolbar's Refine row (list
 *  view) or above the calendar (calendar view). */
type TogglePlacement = "toolbar" | "calendar";

/** The switch for a view is drawn twice, once per column, and only the copy
 *  in the visible column shows. After a switch the clicked copy leaves the
 *  page, so focus moves to the same button in the copy that is now shown. */
function focusVisibleToggle(view: MobileView) {
  requestAnimationFrame(() => {
    const candidates = Array.from(
      document.querySelectorAll<HTMLButtonElement>(
        `[data-mview-button="${view}"]`,
      ),
    );
    candidates.find((button) => button.offsetParent !== null)?.focus();
  });
}

/**
 * List / Calendar switch, shown at 980px and below (CSS-gated), where only
 * one of the two columns fits. A compact pair of icon buttons: in list view it
 * ends the toolbar's Refine row, in calendar view it sits above the calendar,
 * so neither view spends a row of its own on it.
 */
export function MobileViewToggle({
  placement,
}: {
  placement: TogglePlacement;
}) {
  const { t } = useTranslation();
  const { mobileView, setMobileView } = useMyEvents();
  const select = (view: MobileView) => {
    if (view === mobileView) return;
    setMobileView(view);
    focusVisibleToggle(view);
  };
  const listLabel = t("myevents:mobileView.list");
  const calendarLabel = t("myevents:mobileView.calendar");
  return (
    <div
      className={sx(`mview mview-${placement}`)}
      role="group"
      aria-label={t("myevents:mobileView.groupAria")}
    >
      <button
        type="button"
        className={sx(`mview-btn${mobileView === "list" ? " on" : ""}`)}
        aria-pressed={mobileView === "list"}
        aria-label={listLabel}
        title={listLabel}
        data-mview-button="list"
        onClick={() => select("list")}
      >
        <FiList aria-hidden />
      </button>
      <button
        type="button"
        className={sx(`mview-btn${mobileView === "cal" ? " on" : ""}`)}
        aria-pressed={mobileView === "cal"}
        aria-label={calendarLabel}
        title={calendarLabel}
        data-mview-button="cal"
        onClick={() => select("cal")}
      >
        <FiCalendar aria-hidden />
      </button>
    </div>
  );
}
