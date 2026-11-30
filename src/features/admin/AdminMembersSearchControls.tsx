import { FilterChips, SearchInput, Select } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { AdminToolbar, adminToolbarClasses } from "./ui";
import { MEMBER_SORTS, type MemberSort } from "./api/adminMembers.api";

export type StatusFilter = "all" | "verified" | "new";

/**
 * The "All members" tab's own controls: name search, the status filter chips
 * and the roster order, laid out by the shared admin toolbar. Extracted from
 * `AdminMembersPage` to keep that component under the repo's 200-line limit;
 * the page still owns the state and hands it to the roster query, which
 * searches on the server.
 */
export function AdminMembersSearchControls({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
}: {
  search: string;
  onSearchChange: (search: string) => void;
  filter: StatusFilter;
  onFilterChange: (filter: StatusFilter) => void;
  sort: MemberSort;
  onSortChange: (sort: MemberSort) => void;
}) {
  const { t } = useTranslation();
  const filterOptions: { value: StatusFilter; label: string }[] = [
    { value: "all", label: t("admin:members.filters.all") },
    { value: "verified", label: t("admin:members.filters.verified") },
    { value: "new", label: t("admin:members.filters.new") },
  ];

  return (
    <AdminToolbar label={t("admin:members.toolbarAriaLabel")}>
      <SearchInput
        className={adminToolbarClasses.search}
        value={search}
        onChange={onSearchChange}
        placeholder={t("admin:members.searchPlaceholder")}
        ariaLabel={t("admin:members.searchAriaLabel")}
      />
      <FilterChips
        className={adminToolbarClasses.chips}
        label={t("admin:members.filterAriaLabel")}
        options={filterOptions}
        value={filter}
        onChange={(value) => onFilterChange(value as StatusFilter)}
      />
      <Select
        size="sm"
        className={adminToolbarClasses.select}
        label={t("admin:members.sort.label")}
        value={sort}
        options={MEMBER_SORTS.map((option) => ({
          value: option,
          label: t(`admin:members.sort.${option}`),
        }))}
        onChange={(next) => onSortChange((next ?? sort) as MemberSort)}
      />
    </AdminToolbar>
  );
}
