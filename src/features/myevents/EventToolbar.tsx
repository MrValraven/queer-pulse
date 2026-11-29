import { useCallback, useId, useState } from "react";
import { FiCheck, FiSearch } from "react-icons/fi";
import { LuRows2, LuRows4 } from "react-icons/lu";
import {
  ActiveFilters,
  RefineGroup,
  RefinePanel,
  RefineSplit,
  RefineToggle,
  Select,
} from "../../shared/components/ui";
import { FiltersSheet } from "../../shared/components/filterPage";
import { useMediaQuery, useRefineDrawer } from "../../shared/hooks";
import { mediaMax } from "../../shared/theme/breakpoints";
import { sx } from "./myEvents.styles";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMyEvents } from "./MyEventsContext";
import { EventPills } from "./EventPills";
import { EventFilterChips } from "./EventFilterChips";
import { DEFAULT_PILL, TOOLBAR_FILTERS } from "./myEvents.filters";
import { useMyEventsActiveFilters } from "./useMyEventsActiveFilters";
import { MobileViewToggle } from "./MobileViewToggle";
import { isViewerOnDisplayClock } from "./myEvents.timeZone";
import type { SortBy } from "./myEvents.types";

/** The phone cutover (`--md`): below it Refine opens the shared filters
 *  sheet, with a "Show N events" button, instead of the inline drawer. */
const PHONE_QUERY = mediaMax("md");

/**
 * The agenda's search field and its "Refine" drawer, over the chip row saying
 * what is currently applied, over the display controls.
 *
 * The bucket pills, the five filter chips and the sort select all sit in the
 * drawer for the reason the communities grid's groups do: standing open they
 * cost two rows above the first event, for choices most members make once or
 * never. Density and Select stay out of it, because neither changes WHICH
 * events are listed, only how they are drawn and acted on.
 */
export function EventToolbar() {
  const { t } = useTranslation();
  const c = useMyEvents();
  const refine = useRefineDrawer("qp.myevents.refineOpen");
  const filtersLabelId = useId();
  const sortLabelId = useId();
  const activeFilters = useMyEventsActiveFilters();
  // The search term reads in the field itself, so the badge counts only what
  // the shut drawer is actually hiding: a non-default bucket, plus the filters.
  const hiddenFilterCount =
    (c.pill === DEFAULT_PILL ? 0 : 1) +
    TOOLBAR_FILTERS.filter((filter) => c.activeFilters[filter.key]).length;
  const isCompact = c.density === "compact";
  // A fixed name plus aria-pressed: the label used to be the current state
  // ("Comfortable"), which a screen reader announced as if it were the action.
  const densityLabel = t("myevents:toolbar.density.compactView");
  // The sort select takes the full 44px trigger under a finger.
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  // On a phone the drawer pushed the agenda a screen down; the sheet keeps
  // the list where it is and says how many events the choices leave.
  const isPhone = useMediaQuery(PHONE_QUERY);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const resultCount = c.pillCounts?.[c.pill];
  // The note only says something when the viewer's clock differs from the
  // events' own (Lisbon); for a member on Lisbon time it repeated their clock.
  const shouldShowTimeZoneNote = !isViewerOnDisplayClock();
  // "Clear all" answers the chip row, so it drops the bucket too. Kept out of
  // `clearSecondary` on purpose: that also backs the empty state's own "clear
  // filters" button, which must not move you out of the bucket you opened.
  const { clearSecondary, setPill } = c;
  const clearEveryFilter = useCallback(() => {
    clearSecondary();
    setPill(DEFAULT_PILL);
  }, [clearSecondary, setPill]);

  // The bucket pills, the sort and the filter chips: inline in the drawer
  // from 640px, inside the filters sheet on a phone.
  const refineGroups = (
    <>
      <EventPills />

      <RefineSplit>
        <RefineGroup
          label={t("myevents:toolbar.sort.label")}
          labelId={sortLabelId}
        >
          <Select
            size={isCoarsePointer ? "md" : "sm"}
            labelledBy={sortLabelId}
            value={c.sortBy}
            onChange={(value) => c.setSort((value ?? "date") as SortBy)}
            options={[
              { value: "date", label: t("myevents:toolbar.sort.date") },
              {
                value: "community",
                label: t("myevents:toolbar.sort.community"),
              },
              { value: "status", label: t("myevents:toolbar.sort.status") },
            ]}
          />
        </RefineGroup>

        <RefineGroup
          label={t("myevents:toolbar.filter.groupLabel")}
          labelId={filtersLabelId}
          role="group"
          aria-labelledby={filtersLabelId}
        >
          <EventFilterChips />
        </RefineGroup>
      </RefineSplit>
    </>
  );

  return (
    <div className={sx("ev-toolbar")}>
      <div className={sx("ev-search-row")}>
        <div className={sx("ev-search-wrap")}>
          <FiSearch aria-hidden />
          <input
            className={sx("ev-search")}
            type="search"
            placeholder={t("myevents:toolbar.searchPlaceholder")}
            value={c.searchTerm}
            onChange={(e) => c.setSearch(e.target.value)}
            aria-label={t("myevents:toolbar.searchAria")}
          />
        </div>
        <RefineToggle
          {...refine.toggleProps}
          {...(isPhone
            ? { isOpen: isSheetOpen, onToggle: () => setIsSheetOpen(true) }
            : {})}
          activeCount={hiddenFilterCount}
          className={sx("ev-refine")}
        />
      </div>

      {!isPhone && (
        <RefinePanel {...refine.panelProps}>{refineGroups}</RefinePanel>
      )}
      {isPhone && isSheetOpen && (
        <FiltersSheet
          title={t("myevents:toolbar.filtersSheetTitle")}
          showResultsLabel={
            resultCount === undefined
              ? t("myevents:toolbar.showResultsLoading")
              : t("myevents:toolbar.showResults", { count: resultCount })
          }
          onClose={() => setIsSheetOpen(false)}
        >
          <div className={sx("refine-sheet")}>{refineGroups}</div>
        </FiltersSheet>
      )}

      <ActiveFilters
        filters={activeFilters}
        onClearFilters={clearEveryFilter}
      />

      <div className={sx("ev-controls")}>
        {/* The list view's copy of the List | Calendar switch (980px and
            below). The calendar view's copy sits above the calendar. */}
        <MobileViewToggle placement="toolbar" />
        <button
          type="button"
          className={sx(`ctrl-btn density-btn${isCompact ? " on" : ""}`)}
          aria-pressed={isCompact}
          onClick={c.toggleDensity}
        >
          {/* Boxed rows, so the icon-only phone button reads apart from the
              List tab's bare lines: two rows comfortable, four compact. */}
          {isCompact ? <LuRows4 aria-hidden /> : <LuRows2 aria-hidden />}
          {/* The density switch is hidden on a phone (CSS), where it cost the
              List | Calendar switch its place in this row. */}
          <span className={sx("ctrl-label")}>{densityLabel}</span>
        </button>
        <button
          type="button"
          className={sx(`ctrl-btn select-btn${c.selectMode ? " on" : ""}`)}
          onClick={c.toggleSelectMode}
        >
          <FiCheck aria-hidden />
          <span className={sx("select-label")}>
            {c.selectMode
              ? t("myevents:toolbar.select.done")
              : t("myevents:toolbar.select.select")}
          </span>
        </button>
        <span className={sx("ctrl-spacer")} />
        {shouldShowTimeZoneNote && (
          <span className={sx("tz-note")}>{t("myevents:toolbar.tzNote")}</span>
        )}
      </div>
    </div>
  );
}
