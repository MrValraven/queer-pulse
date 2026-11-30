import { ChipSelect, type ChipOption } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaBrowseFacets, CinemaFacet } from "../../api/cinema.types";
import {
  CINEMA_FORMATS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_MOODS,
} from "../../api/cinema.types";
import type { CinemaBrowseQuery } from "../../api/cinemaBrowseQuery";
import { FilterGroup } from "../../CinemaBrowseControls";
import styles from "../../CinemaBrowsePage.module.css";
import {
  countryName,
  FORMAT_LABEL_KEYS,
  languageName,
  MADE_BY_LABEL_KEYS,
  MOOD_LABEL_KEYS,
} from "../../cinemaLabels";
import type { BrowseListField } from "./browseUrlState";

interface LiveBrowseSidebarProps {
  query: CinemaBrowseQuery;
  /** Undefined while the facets load or when their read failed. */
  facets: CinemaBrowseFacets | undefined;
  onToggle: (field: BrowseListField, value: string) => void;
  onClear: () => void;
}

/** One chip: its value, its plain label and, once the facets loaded, its count. */
interface FacetChip {
  value: string;
  label: string;
  count: number | null;
}

function countOf<V extends string>(
  facets: readonly CinemaFacet<V>[],
  value: V,
): number {
  return facets.find((facet) => facet.value === value)?.count ?? 0;
}

/**
 * A fixed vocabulary lists every value while the facets are unknown. Once
 * they load, a value nobody holds drops out unless the member selected it, so
 * a selected chip can always be undone.
 */
function fixedVocabularyChips<V extends string>(
  vocabulary: readonly V[],
  facets: readonly CinemaFacet<V>[] | undefined,
  selectedValues: readonly string[],
  labelOf: (value: V) => string,
): FacetChip[] {
  const chips: FacetChip[] = [];
  for (const value of vocabulary) {
    const count = facets === undefined ? null : countOf(facets, value);
    const isSelected = selectedValues.includes(value);
    if (count === 0 && !isSelected) continue;
    chips.push({ value, label: labelOf(value), count });
  }
  return chips;
}

/**
 * An open list (countries, caption languages) lists what the facets carry,
 * plus any selected value the facets no longer hold.
 */
function openListChips(
  facets: readonly CinemaFacet<string>[] | undefined,
  selectedValues: readonly string[],
  labelOf: (value: string) => string,
): FacetChip[] {
  const chips: FacetChip[] = (facets ?? [])
    .filter((facet) => facet.count > 0 || selectedValues.includes(facet.value))
    .map((facet) => ({
      value: facet.value,
      label: labelOf(facet.value),
      count: facet.count,
    }));
  for (const value of selectedValues) {
    if (!chips.some((chip) => chip.value === value)) {
      chips.push({ value, label: labelOf(value), count: null });
    }
  }
  return chips;
}

/** The surface the chips sit on: a dark Cinema surface or a light one. */
export type FacetTint = "light" | "dark";

interface FacetGroupProps {
  label: string;
  chips: FacetChip[];
  selectedValues: readonly string[];
  onToggle: (value: string) => void;
  tone?: "plum" | "jade";
  tint: FacetTint;
}

function FacetGroup({
  label,
  chips,
  selectedValues,
  onToggle,
  tone,
  tint,
}: FacetGroupProps) {
  const { t } = useTranslation();
  if (chips.length === 0) return null;
  const options: ChipOption[] = chips.map((chip) => ({
    value: chip.value,
    label:
      chip.count === null
        ? chip.label
        : t("cinema:live.browse.facetOption", {
            label: chip.label,
            count: chip.count,
          }),
  }));
  return (
    <FilterGroup label={label}>
      {(labelId) => (
        <ChipSelect
          tint={tint}
          tone={tone}
          tick={false}
          options={options}
          selected={new Set(selectedValues)}
          onToggle={onToggle}
          labelledBy={labelId}
        />
      )}
    </FilterGroup>
  );
}

interface LiveBrowseFilterGroupsProps {
  query: CinemaBrowseQuery;
  facets: CinemaBrowseFacets | undefined;
  onToggle: (field: BrowseListField, value: string) => void;
  /** The surface the chips sit on. The Cinema sidebar and the phone sheet are
   *  both plum, so both pass "dark". */
  tint: FacetTint;
}

/**
 * The live browse filter groups: format, who made it, country, caption
 * language and mood. Each is a multi-select that writes to the address bar
 * through `onToggle`. Counts come from the facets read, never from the page in
 * view. The sidebar and the phone sheet both render these.
 */
export function LiveBrowseFilterGroups({
  query,
  facets,
  onToggle,
  tint,
}: LiveBrowseFilterGroupsProps) {
  const { t, language } = useTranslation();

  return (
    <>
      <FacetGroup
        tint={tint}
        label={t("cinema:browse.filters.groupFormat")}
        chips={fixedVocabularyChips(
          CINEMA_FORMATS,
          facets?.formats,
          query.formats,
          (value) => t(FORMAT_LABEL_KEYS[value]),
        )}
        selectedValues={query.formats}
        onToggle={(value) => onToggle("formats", value)}
      />
      <FacetGroup
        tint={tint}
        label={t("cinema:browse.filters.groupMadeBy")}
        chips={fixedVocabularyChips(
          CINEMA_MADE_BY_VALUES,
          facets?.madeBy,
          query.madeBy,
          (value) => t(MADE_BY_LABEL_KEYS[value]),
        )}
        selectedValues={query.madeBy}
        onToggle={(value) => onToggle("madeBy", value)}
      />
      <FacetGroup
        tint={tint}
        label={t("cinema:browse.filters.groupCountry")}
        chips={openListChips(facets?.countries, query.countries, (code) =>
          countryName(code, language),
        )}
        selectedValues={query.countries}
        onToggle={(value) => onToggle("countries", value)}
      />
      <FacetGroup
        tint={tint}
        label={t("cinema:live.browse.groupCaptions")}
        tone="jade"
        chips={openListChips(facets?.captionLanguages, query.captions, (code) =>
          languageName(code, language),
        )}
        selectedValues={query.captions}
        onToggle={(value) => onToggle("captions", value)}
      />
      <FacetGroup
        tint={tint}
        label={t("cinema:browse.filters.groupMood")}
        chips={fixedVocabularyChips(
          CINEMA_MOODS,
          facets?.moods,
          query.moods,
          (value) => t(MOOD_LABEL_KEYS[value]),
        )}
        selectedValues={query.moods}
        onToggle={(value) => onToggle("moods", value)}
      />
    </>
  );
}

/**
 * The live browse sidebar on tablets and up. Phones hide it and open the same
 * groups in a sheet from the Filters button.
 */
export function LiveBrowseSidebar({
  query,
  facets,
  onToggle,
  onClear,
}: LiveBrowseSidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className={`${styles.sidebar} ${styles.sidebarLive}`}>
      <div className={styles.sfHead}>
        <h3>
          <Translation
            i18nKey="cinema:browse.filters.heading"
            components={{ em: <em /> }}
          />
        </h3>
        <span
          className={styles.clear}
          role="button"
          tabIndex={0}
          onClick={onClear}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onClear();
            }
          }}
        >
          {t("cinema:browse.filters.clearAll")}
        </span>
      </div>
      <LiveBrowseFilterGroups
        query={query}
        facets={facets}
        onToggle={onToggle}
        tint="dark"
      />
    </aside>
  );
}
