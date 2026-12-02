import { useCallback } from "react";
import { describeErrorToast } from "../../shared/api/errorMessage";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { staffActionRefusalKey } from "./staffActionRefusals";

/**
 * The error toast for a staff action whose hook sets `meta.silentError`: a
 * known refusal (`staffActionRefusals.ts`) reads as its own line under the
 * surface's failure title, and any other failure keeps the reason
 * `describeErrorToast` finds (the same wording the global toast used).
 */
export function useStaffActionErrorToast() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  return useCallback(
    (failedTitle: string, error: unknown) => {
      const refusalKey = staffActionRefusalKey(error);
      showToast(
        refusalKey
          ? { title: failedTitle, detail: t(refusalKey) }
          : describeErrorToast(failedTitle, error),
        "error",
      );
    },
    [showToast, t],
  );
}
