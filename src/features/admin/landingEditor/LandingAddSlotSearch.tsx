import { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import {
  Avatar,
  LoadErrorState,
  SearchInput,
  SkeletonLine,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  initialsFromName,
  leadingInitials,
} from "../../../shared/lib/initials";
import { isPersonSection } from "../adminLandingCopyFields.utils";
import type {
  AdminEligibleEntityDTO,
  LandingSection,
} from "../api/landingFeatures.api";
import { useLandingEligible } from "../api/useLandingFeatures";
import { AdminEmptyState } from "../ui";
import styles from "./LandingAddSlotPopover.module.css";

const SEARCH_DEBOUNCE_MS = 300;

/** Members, communities and changemakers are searched by name; events and
 *  stories by title, so they carry their own search wording. */
function searchCopyKeysFor(section: LandingSection) {
  if (section === "gathering" || section === "story") {
    return {
      placeholder: `admin:landing.picker.searchPlaceholder.${section}`,
      ariaLabel: `admin:landing.picker.searchAriaLabel.${section}`,
    };
  }
  return {
    placeholder: "admin:landing.picker.searchPlaceholder",
    ariaLabel: "admin:landing.picker.searchAriaLabel",
  };
}

export interface LandingAddSlotSearchProps {
  section: LandingSection;
  /** Kept by the popover, so Back to search finds the same query. */
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  onPick: (option: AdminEligibleEntityDTO) => void;
}

/**
 * The search step of the add popover: a debounced search over everyone the
 * section can feature and is not featuring yet, with the opt-in note above
 * the results. Picking a result moves on to the copy step.
 */
export function LandingAddSlotSearch({
  section,
  searchInput,
  onSearchInputChange,
  onPick,
}: LandingAddSlotSearchProps) {
  const { t } = useTranslation();
  const [debouncedSearch, setDebouncedSearch] = useState(() =>
    searchInput.trim(),
  );
  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedSearch(searchInput.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  const { options, isLoading, isError, isFetching, refetch } =
    useLandingEligible(section, debouncedSearch);
  const searchCopyKeys = searchCopyKeysFor(section);
  const isPerson = isPersonSection(section);

  let results;
  if (isError) {
    results = (
      <LoadErrorState
        compact
        onRetry={() => void refetch()}
        isRetrying={isFetching}
        title={t("admin:landing.list.loadError.title")}
        description={t("admin:landing.list.loadError.body")}
      />
    );
  } else if (isLoading) {
    results = (
      <div className={styles.skeletons} aria-hidden>
        <SkeletonLine
          height={44}
          style={{ borderRadius: "var(--radius-10)" }}
        />
        <SkeletonLine
          height={44}
          style={{ borderRadius: "var(--radius-10)" }}
        />
      </div>
    );
  } else if (options.length === 0) {
    results = (
      <AdminEmptyState
        size="inline"
        icon={FiSearch}
        title={
          debouncedSearch
            ? t("admin:landing.picker.noResults", { search: debouncedSearch })
            : t(`admin:landing.picker.empty.${section}`)
        }
      />
    );
  } else {
    results = (
      <ul className={styles.results}>
        {options.map((option) => (
          <li key={option.targetId}>
            <button
              type="button"
              className={styles.result}
              onClick={() => onPick(option)}
            >
              <Avatar
                initials={
                  isPerson
                    ? initialsFromName(option.name)
                    : leadingInitials(option.name)
                }
                src={option.avatarUrl ?? undefined}
                size={32}
              />
              <span className={styles.resultName}>{option.name}</span>
              <FiPlus aria-hidden className={styles.resultIcon} />
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={styles.searchStep}>
      <SearchInput
        value={searchInput}
        onChange={onSearchInputChange}
        placeholder={t(searchCopyKeys.placeholder)}
        ariaLabel={t(searchCopyKeys.ariaLabel)}
      />
      <p className={styles.helper}>{t(`admin:landing.helper.${section}`)}</p>
      {results}
    </div>
  );
}
