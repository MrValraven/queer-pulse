import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiFilm, FiPlus } from "react-icons/fi";
import {
  Button,
  Collapse,
  FilterChips,
  LoadErrorState,
  SearchInput,
  SkeletonLine,
} from "../../../shared/components/ui";
import { useDebouncedValue } from "../../../shared/hooks";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  CINEMA_ADMIN_TITLE_FILTERS,
  CINEMA_LIMITS,
  type CinemaAdminTitleFilter,
} from "../../cinema/api/cinema.types";
import {
  AdminEmptyState,
  AdminPanel,
  AdminToolbar,
  adminToolbarClasses,
} from "../ui";
import {
  CINEMA_ADMIN_FILTER_LABEL_KEY,
  cinemaFailureCopyOf,
} from "./cinemaAdmin.model";
import { CinemaAdminFilmRow } from "./CinemaAdminFilmRow";
import { CinemaAdminNewFilmDialog } from "./CinemaAdminNewFilmDialog";
import { useCinemaAdminTitles } from "./hooks/useCinemaAdminTitles";
import css from "./CinemaAdminPage.module.css";

const SEARCH_DEBOUNCE_MS = 300;

function isTitleFilter(value: string): value is CinemaAdminTitleFilter {
  return (CINEMA_ADMIN_TITLE_FILTERS as readonly string[]).includes(value);
}

/** The Films tab: state filters, a title search, the film list 24 to a page
 *  and Add film. A new filter or search starts again at page 1. */
export function CinemaAdminFilms() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<CinemaAdminTitleFilter>("all");
  const [searchInput, setSearchInput] = useState("");
  const searchText = useDebouncedValue(searchInput, SEARCH_DEBOUNCE_MS).trim();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // The page belongs to the filter and search it was picked under, so a new
  // one reads page 1 without an effect resetting state.
  const scope = JSON.stringify([filter, searchText]);
  const [pageInScope, setPageInScope] = useState({ scope, page: 1 });
  const page = pageInScope.scope === scope ? pageInScope.page : 1;
  const query = useCinemaAdminTitles({ filter, q: searchText, page });
  const { data } = query;
  const rows = data?.items ?? [];
  const pageCount = data
    ? Math.max(1, Math.ceil(data.total / data.pageSize))
    : 1;
  const isListShown = data !== undefined && !query.isError;
  const emptyKey =
    filter === "all" && searchText === ""
      ? "admin:cinema.films.empty.all"
      : "admin:cinema.films.empty.filtered";
  const failureCopy = cinemaFailureCopyOf(query.error);
  const goToPage = (nextPage: number) =>
    setPageInScope({ scope, page: nextPage });

  return (
    <div className={css.section}>
      <AdminToolbar
        label={t("admin:cinema.tabs.films")}
        end={
          <Button variant="primary" onClick={() => setIsDialogOpen(true)}>
            <FiPlus aria-hidden /> {t("admin:cinema.films.addCta")}
          </Button>
        }
      >
        <SearchInput
          value={searchInput}
          onChange={(next) =>
            setSearchInput(next.slice(0, CINEMA_LIMITS.searchQueryMax))
          }
          ariaLabel={t("admin:cinema.films.searchLabel")}
          placeholder={t("admin:cinema.films.searchLabel")}
          className={adminToolbarClasses.search}
        />
        <FilterChips
          className={adminToolbarClasses.chips}
          label={t("admin:cinema.films.filterLabel")}
          value={filter}
          options={CINEMA_ADMIN_TITLE_FILTERS.map((option) => ({
            value: option,
            label: t(CINEMA_ADMIN_FILTER_LABEL_KEY[option]),
          }))}
          onChange={(next) => {
            if (isTitleFilter(next)) setFilter(next);
          }}
        />
      </AdminToolbar>
      <Collapse isOpen={query.isPending}>
        <div className={css.skeleton}>
          <SkeletonLine height={160} />
        </div>
      </Collapse>
      <Collapse isOpen={query.isError}>
        <LoadErrorState
          compact
          title={t("admin:cinema.films.loadFailed")}
          description={t(failureCopy.key, failureCopy.values)}
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
        />
      </Collapse>
      <Collapse isOpen={isListShown && rows.length === 0}>
        <AdminEmptyState size="inline" icon={FiFilm} title={t(emptyKey)} />
      </Collapse>
      <Collapse isOpen={isListShown && rows.length > 0}>
        <AdminPanel>
          <ul
            className={css.list}
            aria-label={t("admin:cinema.tabs.films")}
            aria-busy={query.isPlaceholderData || undefined}
          >
            {rows.map((row) => (
              <CinemaAdminFilmRow key={row.id} row={row} />
            ))}
          </ul>
          <Collapse isOpen={pageCount > 1}>
            <nav
              className={css.pager}
              aria-label={t("admin:cinema.tabs.films")}
            >
              <Button
                variant="ghost"
                size="sm"
                aria-disabled={page <= 1 || undefined}
                onClick={() => {
                  if (page > 1) goToPage(page - 1);
                }}
              >
                {t("admin:cinema.films.previousPage")}
              </Button>
              <span className={css.pagerLabel} aria-live="polite">
                {t("admin:cinema.films.page", { page, pageCount })}
              </span>
              <Button
                variant="ghost"
                size="sm"
                aria-disabled={page >= pageCount || undefined}
                onClick={() => {
                  if (page < pageCount) goToPage(page + 1);
                }}
              >
                {t("admin:cinema.films.nextPage")}
              </Button>
            </nav>
          </Collapse>
        </AdminPanel>
      </Collapse>
      <AnimatePresence>
        {isDialogOpen && (
          <CinemaAdminNewFilmDialog onClose={() => setIsDialogOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
