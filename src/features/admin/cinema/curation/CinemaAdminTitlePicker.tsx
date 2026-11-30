import { useId, useState } from "react";
import { Button, Collapse, ImageSlot } from "../../../../shared/components/ui";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaTitleRow,
  type CinemaAdminTitleFilter,
} from "../../../cinema/api/cinema.types";
import {
  cinemaAdminTitleStateOf,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import { CinemaAdminStateChip } from "../CinemaAdminStateChip";
import { useCinemaAdminTitles } from "../hooks/useCinemaAdminTitles";
import css from "./CinemaAdminCuration.module.css";

const SEARCH_DEBOUNCE_MS = 250;
const MAX_VISIBLE_RESULTS = 8;

/** A search over the film catalogue for a collection entry or a programme
 *  pick: cover, title and state chip per result, films already chosen left
 *  out. The typed text is private, so the read keeps it off Sentry. */
export function CinemaAdminTitlePicker({
  label,
  onPick,
  excludeIds,
  filter,
}: {
  label: string;
  onPick: (row: AdminCinemaTitleRow) => void;
  excludeIds: readonly string[];
  filter: CinemaAdminTitleFilter;
}) {
  const { t } = useTranslation();
  const labelId = useId();
  const searchId = useId();
  const [query, setQuery] = useState("");
  const trimmedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS);
  const { data, isError, error } = useCinemaAdminTitles({
    filter,
    q: trimmedQuery,
    page: 1,
  });
  const results = (data?.items ?? [])
    .filter((row) => !excludeIds.includes(row.id))
    .slice(0, MAX_VISIBLE_RESULTS);
  const hasNoMatch =
    data !== undefined && results.length === 0 && trimmedQuery !== "";

  return (
    <div className={css.picker} role="group" aria-labelledby={labelId}>
      <label id={labelId} htmlFor={searchId} className={css.fieldLabel}>
        {label}
      </label>
      <input
        id={searchId}
        type="search"
        className={css.textInput}
        value={query}
        maxLength={CINEMA_LIMITS.searchQueryMax}
        placeholder={t("admin:cinema.titlePicker.searchLabel")}
        onChange={(event) => setQuery(event.target.value)}
      />
      <Collapse isOpen={results.length > 0}>
        <ul className={css.pickerResults}>
          {results.map((row) => (
            <li key={row.id}>
              <Button
                variant="ghost"
                size="sm"
                className={css.pickerResult}
                onClick={() => {
                  onPick(row);
                  setQuery("");
                }}
              >
                <span className={css.pickerThumb}>
                  <ImageSlot
                    src={row.coverImageUrl ?? undefined}
                    tint="plum"
                    width="100%"
                    height="100%"
                    placeholder=""
                  />
                </span>
                <span className={css.pickerTitle}>{row.title}</span>
                <CinemaAdminStateChip state={cinemaAdminTitleStateOf(row)} />
              </Button>
            </li>
          ))}
        </ul>
      </Collapse>
      <Collapse isOpen={isError}>
        <p className={css.error} role="alert">
          {cinemaFailureLine(t, "admin:cinema.titlePicker.searchFailed", error)}
        </p>
      </Collapse>
      <Collapse isOpen={hasNoMatch}>
        <p className={css.fieldHint} role="status">
          {t("admin:cinema.titlePicker.noResults", { query: trimmedQuery })}
        </p>
      </Collapse>
    </div>
  );
}
