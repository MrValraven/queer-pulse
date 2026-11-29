import { useCallback, useState } from "react";
import type { SortBy, Density, MobileView, FilterKey } from "./myEvents.types";

export interface MyEventsToolbar {
  searchTerm: string;
  activeFilters: Record<FilterKey, boolean>;
  sortBy: SortBy;
  density: Density;
  mobileView: MobileView;
  setSearch: (v: string) => void;
  toggleFilter: (k: FilterKey) => void;
  clearSecondary: () => void;
  setSort: (v: SortBy) => void;
  toggleDensity: () => void;
  setMobileView: React.Dispatch<React.SetStateAction<MobileView>>;
  hasSecondary: boolean;
}

/** The URL param that opens the dashboard on one side of the List |
 *  Calendar switch (980px and below): `/events?tab=mine&mview=calendar`
 *  lands on the calendar and its subscribe controls, which is where
 *  Discover's "Subscribe in My events" link points. */
export const MOBILE_VIEW_PARAM = "mview";
const MOBILE_VIEW_CALENDAR_VALUE = "calendar";

/** The List | Calendar side the page opens on: the calendar when the URL asks
 *  for it, the list otherwise. Wider screens show both, so it only matters
 *  at 980px and below. */
function initialMobileView(): MobileView {
  if (typeof window === "undefined") return "list";
  const requested = new URLSearchParams(window.location.search).get(
    MOBILE_VIEW_PARAM,
  );
  return requested === MOBILE_VIEW_CALENDAR_VALUE ? "cal" : "list";
}

/** Search / filter / sort / density / mobile-view toolbar state. */
export function useMyEventsToolbar(): MyEventsToolbar {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilters, setActiveFilters] = useState<
    Record<FilterKey, boolean>
  >({
    inperson: false,
    online: false,
    free: false,
    paid: false,
    month: false,
  });
  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [density, setDensity] = useState<Density>("comfortable");
  const [mobileView, setMobileView] = useState<MobileView>(initialMobileView);

  const setSearch = useCallback((v: string) => setSearchTerm(v), []);
  const toggleFilter = useCallback(
    (k: FilterKey) => setActiveFilters((f) => ({ ...f, [k]: !f[k] })),
    [],
  );
  const clearSecondary = useCallback(() => {
    setSearchTerm("");
    setActiveFilters({
      inperson: false,
      online: false,
      free: false,
      paid: false,
      month: false,
    });
  }, []);
  const setSort = useCallback((v: SortBy) => setSortBy(v), []);
  const toggleDensity = useCallback(
    () => setDensity((d) => (d === "comfortable" ? "compact" : "comfortable")),
    [],
  );

  const hasSecondary =
    !!searchTerm || Object.values(activeFilters).some(Boolean);

  return {
    searchTerm,
    activeFilters,
    sortBy,
    density,
    mobileView,
    setSearch,
    toggleFilter,
    clearSecondary,
    setSort,
    toggleDensity,
    setMobileView,
    hasSecondary,
  };
}
