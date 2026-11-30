import { useSearchParams } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { Collapse, SearchInput } from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { TFunction, Language } from "../../../shared/i18n/types";
import {
  useCinemaFacets,
  useCinemaTitlesInfinite,
} from "../api/useCinemaBrowse";
import { CinemaShell } from "../CinemaShell";
import { SortDropdown } from "../CinemaBrowseControls";
import styles from "../CinemaBrowsePage.module.css";
import {
  countryName,
  FORMAT_LABEL_KEYS,
  languageName,
  MADE_BY_LABEL_KEYS,
  MOOD_LABEL_KEYS,
} from "../cinemaLabels";
import type {
  CinemaFormat,
  CinemaMadeBy,
  CinemaMood,
} from "../api/cinema.types";
import { activeBrowseChips, type BrowseChip } from "./browse/browseUrlState";
import { LiveBrowseFilterSheet } from "./browse/LiveBrowseFilterSheet";
import { LiveBrowseResults } from "./browse/LiveBrowseResults";
import { LiveBrowseSidebar } from "./browse/LiveBrowseSidebar";
import { useBrowseUrlState } from "./browse/useBrowseUrlState";

function chipLabelOf(chip: BrowseChip, t: TFunction, language: Language) {
  switch (chip.field) {
    case "formats":
      return t(FORMAT_LABEL_KEYS[chip.value as CinemaFormat]);
    case "madeBy":
      return t(MADE_BY_LABEL_KEYS[chip.value as CinemaMadeBy]);
    case "moods":
      return t(MOOD_LABEL_KEYS[chip.value as CinemaMood]);
    case "countries":
      return countryName(chip.value, language);
    case "captions":
      return languageName(chip.value, language);
    case "q":
      return chip.value;
  }
}

interface RemovableChipProps {
  label: string;
  onRemove: () => void;
}

function RemovableChip({ label, onRemove }: RemovableChipProps) {
  const { t } = useTranslation();
  return (
    <span className={styles.afChip}>
      {label}{" "}
      <span
        className={styles.x}
        role="button"
        tabIndex={0}
        aria-label={t("cinema:browse.removeChipAriaLabel", { chip: label })}
        onClick={onRemove}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onRemove();
          }
        }}
      >
        <FiX aria-hidden />
      </span>
    </span>
  );
}

/**
 * Live browse: every film the member can see, filtered and sorted through the
 * address bar, one page at a time. The filters are format, who made it,
 * country, caption language and mood.
 */
export function LiveCinemaBrowsePage() {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const urlState = useBrowseUrlState();
  const { query } = urlState;
  const [, setSearchParams] = useSearchParams();
  const titles = useCinemaTitlesInfinite(query);
  const facets = useCinemaFacets(query.kind);

  const chips = activeBrowseChips(query);
  const hasActiveChips = chips.length > 0 || query.kind !== null;
  const lastPage = titles.data?.pages.at(-1);
  const total = lastPage?.total;

  function removeKindChip() {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete("kind");
        return next;
      },
      { replace: true },
    );
  }

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.browse.metaTitle")}
        description={t("cinema:live.browse.metaDescription")}
        noIndex
      />
      <section className={styles.hero}>
        <div className="wrap">
          <div className={styles.eyebrow}>
            {t("cinema:browse.hero.eyebrow")}
          </div>
          <h1>
            <Translation
              i18nKey="cinema:live.browse.title"
              components={{ em: <em /> }}
            />
          </h1>
          <p>{t("cinema:live.browse.lead")}</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className="wrap">
          <div className={styles.layout}>
            <LiveBrowseSidebar
              query={query}
              facets={facets.data}
              onToggle={urlState.toggle}
              onClear={urlState.clear}
            />

            <div>
              <Collapse isOpen={hasActiveChips}>
                <div className={styles.activeFilters}>
                  <span className={styles.afLabel}>
                    {t("cinema:browse.activeLabel")}
                  </span>
                  {query.kind !== null && (
                    <RemovableChip
                      label={t(`cinema:live.browse.kindChip.${query.kind}`)}
                      onRemove={removeKindChip}
                    />
                  )}
                  {chips.map((chip) => (
                    <RemovableChip
                      key={`${chip.field}:${chip.value}`}
                      label={chipLabelOf(chip, t, language)}
                      onRemove={() => urlState.remove(chip.field, chip.value)}
                    />
                  ))}
                </div>
              </Collapse>

              <div className={styles.sortBar}>
                <SearchInput
                  className={styles.searchField}
                  value={urlState.searchText}
                  onChange={urlState.setSearch}
                  ariaLabel={t("cinema:live.browse.searchLabel")}
                  placeholder={t("cinema:live.browse.searchPlaceholder")}
                />
                <div
                  className={styles.results}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {total !== undefined && (
                    <>
                      <Translation
                        i18nKey="cinema:browse.results.showing"
                        values={{ count: total }}
                        components={{ strong: <strong /> }}
                        slots={{
                          count: (
                            <RollingNumber
                              value={fmt.number(total)}
                              numericValue={total}
                            />
                          ),
                        }}
                      />
                      {hasActiveChips
                        ? t("cinema:browse.results.matchingFilters")
                        : t("cinema:browse.results.inCatalogue")}
                    </>
                  )}
                </div>
                <LiveBrowseFilterSheet
                  query={query}
                  facets={facets.data}
                  onToggle={urlState.toggle}
                  onClear={urlState.clear}
                  activeCount={
                    chips.filter((chip) => chip.field !== "q").length
                  }
                />
                <SortDropdown value={query.sort} onChange={urlState.setSort} />
              </div>

              <LiveBrowseResults
                query={query}
                titles={titles}
                onClear={urlState.clear}
              />
            </div>
          </div>
        </div>
      </section>
    </CinemaShell>
  );
}
