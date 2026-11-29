import { Modal } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { sx } from "./myEvents.styles";
import type { MyEvent } from "./myEvents.types";
import type { MoreEntry } from "./moreMenu.items";

/**
 * The More menu as a bottom sheet, under 640px: the 194px popover hung off
 * the card's edge and covered half of the next card there. The shared Modal
 * already becomes a bottom sheet on a phone (as RsvpDetailsModal does), and
 * each row is a full-width 44px button. The caller mounts it inside
 * `AnimatePresence`, so closing plays the Modal's exit.
 */
export function MoreSheet({
  ev,
  entries,
  onClose,
}: {
  ev: MyEvent;
  entries: MoreEntry[];
  onClose: () => void;
}) {
  const { t } = useTranslation();
  return (
    <Modal
      eyebrow={t("myevents:moreMenu.sheetEyebrow")}
      title={ev.title}
      onClose={onClose}
    >
      <div className={sx("more-sheet")}>
        {entries.map((entry, index) =>
          entry === "sep" ? (
            <div key={`sep-${index}`} className={sx("mm-sep")} />
          ) : (
            <button
              key={entry.label}
              type="button"
              className={sx(`mm-item${entry.danger ? " danger" : ""}`)}
              onClick={entry.onClick}
            >
              {entry.icon}
              {entry.label}
            </button>
          ),
        )}
      </div>
    </Modal>
  );
}
