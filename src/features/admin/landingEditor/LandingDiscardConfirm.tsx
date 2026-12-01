import { ConfirmDialog } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";

export interface LandingDiscardConfirmProps {
  isOpen: boolean;
  dirtyCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks before a section switch throws away the section's unsaved slots.
 *  Focus opens on "Keep editing", the safer of the two answers. */
export function LandingDiscardConfirm({
  isOpen,
  dirtyCount,
  onConfirm,
  onCancel,
}: LandingDiscardConfirmProps) {
  const { t } = useTranslation();
  if (!isOpen) return null;
  return (
    <ConfirmDialog
      open
      tone="destructive"
      initialFocus="cancel"
      title={t("admin:landing.workspace.switchConfirm.title")}
      description={t("admin:landing.workspace.switchConfirm.body", {
        count: dirtyCount,
      })}
      confirmLabel={t("admin:landing.workspace.switchConfirm.confirm")}
      cancelLabel={t("admin:landing.workspace.switchConfirm.cancel")}
      onConfirm={onConfirm}
      onClose={onCancel}
    />
  );
}
