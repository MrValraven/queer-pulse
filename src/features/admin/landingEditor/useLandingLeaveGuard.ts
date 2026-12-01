import { useUnsavedChangesGuard } from "../../../shared/hooks";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { LandingDraftApi } from "./landingDraft.types";

/**
 * Asks before the page is left with unsaved slot changes, Back included.
 * "Save and leave" is offered only while the save could pass: with a required
 * field empty or too long it would only come back refused.
 */
export function useLandingLeaveGuard(
  draft: LandingDraftApi,
  save: () => Promise<boolean>,
): void {
  const { t } = useTranslation();
  useUnsavedChangesGuard({
    active: draft.dirtyFeatureIds.length > 0,
    confirmMessage: t("admin:landing.workspace.leaveConfirm"),
    onSaveAndLeave: draft.hasBlockingErrors ? undefined : save,
    guardBackButton: true,
  });
}
