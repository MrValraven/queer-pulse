import { FilterChips } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CommunityKind } from "../communities/api/communities.api";
import styles from "./AdminCommunitiesPage.module.css";

export type AdminKindFilter = "all" | CommunityKind;

/** The Kind filter above the admin communities grid: All, Communities or
 *  Book clubs. Filtering happens on the client, over the list already loaded. */
export function AdminCommunityKindFilter({
  value,
  onChange,
}: {
  value: AdminKindFilter;
  onChange: (value: AdminKindFilter) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.kindFilter}>
      <FilterChips
        label={t("admin:communities.kindFilter.label")}
        options={[
          { value: "all", label: t("admin:communities.kindFilter.all") },
          {
            value: "community",
            label: t("admin:communities.kindFilter.community"),
          },
          {
            value: "book_club",
            label: t("admin:communities.kindFilter.bookClub"),
          },
        ]}
        value={value}
        onChange={(nextValue) => onChange(nextValue as AdminKindFilter)}
      />
    </div>
  );
}
