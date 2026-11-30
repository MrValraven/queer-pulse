import { useState } from "react";
import { FiSliders } from "react-icons/fi";
import { Button, Modal } from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaBrowseFacets } from "../../api/cinema.types";
import type { CinemaBrowseQuery } from "../../api/cinemaBrowseQuery";
import styles from "../../CinemaBrowsePage.module.css";
import { LiveBrowseFilterGroups } from "./LiveBrowseSidebar";
import type { BrowseListField } from "./browseUrlState";

interface LiveBrowseFilterSheetProps {
  query: CinemaBrowseQuery;
  facets: CinemaBrowseFacets | undefined;
  onToggle: (field: BrowseListField, value: string) => void;
  onClear: () => void;
  /** Filters set inside the sheet, shown on the button as a count. */
  activeCount: number;
}

/**
 * The phone path to the browse filters. A Filters button, which the stylesheet
 * shows only where the sidebar is hidden, opens the same groups in a bottom
 * sheet. The sheet is the shared Modal, so it slides in and out, keeps focus
 * inside, closes on Escape and hands focus back to the button.
 */
export function LiveBrowseFilterSheet({
  query,
  facets,
  onToggle,
  onClear,
  activeCount,
}: LiveBrowseFilterSheetProps) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const [isOpen, setIsOpen] = useState(false);
  const closeSheet = () => setIsOpen(false);

  return (
    <>
      <Button
        variant="ghost-dark"
        size="sm"
        className={styles.filtersToggle}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <FiSliders aria-hidden />
        {t("cinema:live.browse.filtersButton")}
        {activeCount > 0 && (
          <span
            className={styles.filtersCount}
            aria-label={t("cinema:live.browse.filtersActiveAria", {
              count: activeCount,
            })}
          >
            {fmt.number(activeCount)}
          </span>
        )}
      </Button>
      {isOpen && (
        <Modal
          title={t("cinema:live.browse.filtersButton")}
          onClose={closeSheet}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={onClear}>
                {t("cinema:browse.filters.clearAll")}
              </Button>
              <Button variant="primary" size="sm" onClick={closeSheet}>
                {t("cinema:live.browse.filtersDone")}
              </Button>
            </>
          }
        >
          <div className={styles.sheetFilters}>
            <LiveBrowseFilterGroups
              query={query}
              facets={facets}
              onToggle={onToggle}
              tint="light"
            />
          </div>
        </Modal>
      )}
    </>
  );
}
