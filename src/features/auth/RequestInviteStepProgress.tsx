import { useTranslation } from "../../shared/i18n/useTranslation";
import type { RequestInviteStep } from "./useRequestInviteDraft";
import styles from "./auth.module.css";

const TOTAL_STEPS = 3;

/**
 * "Step 2 of 3" over a slim bar. The bar is decoration: the words carry the
 * position for a screen reader, so the bar itself is hidden from it.
 */
export function RequestInviteStepProgress({
  step,
}: {
  step: RequestInviteStep;
}) {
  const { t } = useTranslation();
  const filledPercent = (step / TOTAL_STEPS) * 100;
  return (
    <div className={styles.stepProgress}>
      {/* Also the step heading's description, so focus landing on the
          heading reads out the position too. */}
      <p id="ri-step-progress" className={styles.stepProgressLabel}>
        {t("auth:requestInvite.steps.progress", {
          current: step,
          total: TOTAL_STEPS,
        })}
      </p>
      <div className={styles.stepProgressTrack} aria-hidden="true">
        <div
          className={styles.stepProgressFill}
          style={{ width: `${filledPercent}%` }}
        />
      </div>
    </div>
  );
}
